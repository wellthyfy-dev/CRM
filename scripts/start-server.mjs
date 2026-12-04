// Runs the API and the background worker side by side in one container (one Render web service).
// If either process exits, the other is stopped and this exits non-zero, so Render restarts the whole service.
// SIGTERM/SIGINT are forwarded to both so in-flight jobs finish gracefully (the worker waits up to 30 s).
import { spawn } from 'node:child_process';

// Starter instances have 512 MB; cap each V8 heap so the two processes together stay inside it.
const heapMb = Number(process.env.SERVER_HEAP_MB || 200);

const children = new Map();
let stopping = false;

function start(name, entry) {
  const child = spawn(process.execPath, ['--enable-source-maps', `--max-old-space-size=${heapMb}`, entry], {
    stdio: 'inherit',
    env: process.env,
  });
  children.set(name, child);
  child.on('exit', (code, signal) => {
    children.delete(name);
    if (!stopping) {
      console.error(`[server] ${name} exited (code ${code}, signal ${signal}); stopping the service`);
      stopAll('SIGTERM', 1);
    } else if (children.size === 0) {
      process.exit(process.exitCode ?? 0);
    }
  });
}

function stopAll(signal, exitCode = 0) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children.values()) child.kill(signal);
  if (children.size === 0) process.exit(exitCode);
  // Hard stop if a child hangs past the worker's own 30 s graceful window.
  setTimeout(() => process.exit(exitCode || 1), 40_000).unref();
}

process.on('SIGTERM', () => stopAll('SIGTERM'));
process.on('SIGINT', () => stopAll('SIGINT'));

start('api', 'apps/api/dist/index.js');
start('worker', 'apps/worker/dist/index.js');
