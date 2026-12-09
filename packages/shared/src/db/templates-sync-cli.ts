// Update the stored email templates to the standard wording in templates/seed-data.ts.
// Usage: npm run templates:sync   (new versions are recorded; old wording stays in template_versions)
import { loadEnv } from '../server/env';
import { createDb } from './client';
import { syncSeedTemplates } from './seed';

loadEnv();
const handle = await createDb(process.env.DATABASE_URL ?? '', { max: 1 });
try {
  const changed = await syncSeedTemplates(handle.db);
  console.log(changed.length ? `Templates updated: ${changed.join(', ')}` : 'Templates already up to date.');
} finally {
  await handle.close();
}
