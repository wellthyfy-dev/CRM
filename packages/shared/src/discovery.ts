import { SEGMENT_LABELS, type OrgType, type Segment } from './constants';
import { normaliseDomain } from './email';

// Discovery: turn search results into candidate organisations. Pure and unit-tested.

/** Social media, directories, news, job boards, marketplaces and other non-official sites. */
export const EXCLUDED_DOMAINS = [
  'facebook.com',
  'instagram.com',
  'linkedin.com',
  'twitter.com',
  'x.com',
  'youtube.com',
  'wikipedia.org',
  'justdial.com',
  'indiamart.com',
  'tradeindia.com',
  'sulekha.com',
  'shiksha.com',
  'collegedunia.com',
  'careers360.com',
  'getmyuni.com',
  'collegedekho.com',
  'collegesearch.in',
  'universitykart.com',
  'zaubacorp.com',
  'tofler.in',
  'crunchbase.com',
  'glassdoor.com',
  'glassdoor.co.in',
  'naukri.com',
  'indeed.com',
  'monster.com',
  'foundit.in',
  'shine.com',
  'apna.co',
  'ambitionbox.com',
  'quora.com',
  'reddit.com',
  'medium.com',
  'thehindu.com',
  'timesofindia.indiatimes.com',
  'indiatimes.com',
  'ndtv.com',
  'hindustantimes.com',
  'economictimes.com',
  'deccanchronicle.com',
  'news18.com',
  'yourstory.com',
  'inc42.com',
  'google.com',
  'maps.google.com',
  'amazon.in',
  'flipkart.com',
  'mapsofindia.com',
  'yellowpages.in',
  'asklaila.com',
  'mbbscouncil.com',
  'collegebatch.com',
  'targetstudy.com',
  'indiastudychannel.com',
  'edufever.com',
] as const;

const EXCLUDED_PATTERNS = [
  /news/,
  /jobs?\./,
  /careers?\d*\./,
  /directory/,
  /listing/,
  /review/,
  /blogspot\./,
  /wordpress\.com$/,
  /-dt\.gov\.in$/, // NIC district portals: lists of institutions, not an institution
  /\.nic\.in$/, // NIC-hosted government portals (districts, departments)
];

/** Titles of ranking/list pages rather than an organisation's own site. */
const LIST_TITLE = /^(list of|top \d+|\d+ (best|top)\b)|\b(rankings?|directory|list of)\b/i;

/**
 * Words that describe a kind of organisation or a list, not one particular organisation. A name made only of these
 * (plus words from the search itself, such as the state) is a category or list page: "Colleges", "College Names",
 * "Government Colleges", "Colleges/Universities", "Pharma Companies in Chennai".
 */
const GENERIC_WORDS = new Set(
  (
    'college colleges university universities institute institutes institution institutions educational education ' +
    'school schools polytechnic polytechnics academy academies campus campuses government govt private aided ' +
    'autonomous affiliated self financing deemed state central district list lists names name all top best ' +
    'leading popular famous rank ranking rankings directory details information info contact contacts address ' +
    'addresses admission admissions course courses engineering arts science sciences commerce management mba ' +
    'business medical nursing law pharmacy technology technical women men company companies firm firms ' +
    'manufacturer manufacturers supplier suppliers distributor distributors industry industries fmcg otc pharma ' +
    'pharmaceutical pharmaceuticals startup startups b2b consumer healthcare products services ltd limited pvt ' +
    'india indian in of the and for at with a an to near'
  ).split(' '),
);

/** True when a name is only generic words (or words from the search query), i.e. not one specific organisation. */
export function isGenericName(name: string, query = ''): boolean {
  const fromQuery = new Set(query.toLowerCase().match(/[a-z0-9]+/g) ?? []);
  const words = name.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return words.every((w) => GENERIC_WORDS.has(w) || fromQuery.has(w) || /^\d+$/.test(w));
}

const ACADEMIC_DOMAIN = /\.(ac|edu)\.in$|\.edu$/;
const PLURAL_OR_LIST =
  /\b(colleges|universities|institutes|institutions|schools|companies|names|list|rankings?)\b/i;

/**
 * A generic-sounding name is still one organisation when it is singular and on an academic domain:
 * "Government Arts College, Coimbatore" on gacbe.ac.in.
 */
function isListPageName(name: string, domain: string, query: string): boolean {
  if (!isGenericName(name, query)) return false;
  return !(ACADEMIC_DOMAIN.test(domain) && !PLURAL_OR_LIST.test(name));
}

/** A snippet naming many institutions ("X College, Y College, Z College, …") belongs to a list page. */
function snippetListsMany(snippet: string): boolean {
  return (snippet.match(/\b(college|university)\b/gi) ?? []).length >= 4;
}

export function isExcludedDomain(domain: string): boolean {
  const d = domain.toLowerCase();
  if (EXCLUDED_DOMAINS.some((x) => d === x || d.endsWith(`.${x}`))) return true;
  return EXCLUDED_PATTERNS.some((re) => re.test(d));
}

export interface SearchResult {
  title: string;
  link: string;
  snippet?: string;
}

export interface Candidate {
  name: string;
  website: string;
  domain: string;
  snippet: string;
  query: string;
}

/** Clean a search-result title into an organisation name ("PSG College – Home | Coimbatore" → "PSG College"). */
export function nameFromTitle(title: string): string {
  const first = title.split(/\s[|–—-]\s|\s::\s/)[0] ?? title;
  return (
    first
      .replace(/\b(home|official (web)?site|welcome to)\b/gi, '')
      .replace(/\s{2,}/g, ' ')
      .trim() || title.trim()
  );
}

/** Normalise domains, drop excluded sites, existing organisations and duplicates. */
export function filterSearchResults(
  results: SearchResult[],
  query: string,
  existingDomains: Set<string>,
  seen: Set<string> = new Set(),
): Candidate[] {
  const out: Candidate[] = [];
  for (const r of results) {
    const domain = normaliseDomain(r.link);
    if (!domain || isExcludedDomain(domain) || existingDomains.has(domain) || seen.has(domain)) continue;
    const name = nameFromTitle(r.title);
    const snippet = r.snippet ?? '';
    // Keep only pages that are one specific organisation's own site, not lists, rankings or category pages.
    if (LIST_TITLE.test(r.title.trim()) || isListPageName(name, domain, query) || snippetListsMany(snippet))
      continue;
    seen.add(domain);
    let website = r.link;
    try {
      website = `${new URL(r.link).protocol}//${new URL(r.link).host}/`;
    } catch {
      /* keep link */
    }
    out.push({ name, website, domain, snippet, query });
  }
  return out;
}

const SEGMENT_TERMS: Record<Segment, string> = {
  arts_science: 'arts and science college',
  engineering: 'engineering college',
  mba_commerce: 'MBA business school',
  other_college: 'college',
  fmcg: 'FMCG company',
  otc: 'OTC consumer healthcare company',
  pharma: 'pharmaceutical company',
  startup_b2b: 'B2B startup',
  other_company: 'company',
};

/** Search queries for a discovery run (a few variants to widen recall). */
export function buildDiscoveryQueries(p: {
  orgType: OrgType;
  segment?: Segment | null;
  state: string;
  city?: string | null;
  keywords?: string | null;
}): string[] {
  const what = p.segment
    ? SEGMENT_TERMS[p.segment]
    : p.orgType === 'college_university'
      ? 'college'
      : 'company';
  const where = [p.city, p.state].filter(Boolean).join(' ');
  const kw = p.keywords?.trim() ? ` ${p.keywords.trim()}` : '';
  const base = `${what}${kw} in ${where}`;
  const extra =
    p.orgType === 'college_university'
      ? [`${base} official website`, `${base} placement cell`]
      : [`${base} official website`, `${base} sales team head office`];
  // Segment "Any": also search each segment by name, so results are not limited to the top hits for "college".
  const perSegment = p.segment
    ? []
    : (p.orgType === 'college_university' ? ANY_COLLEGE_TERMS : ANY_COMPANY_TERMS).map(
        (term) => `${term}${kw} in ${where}`,
      );
  return [base, ...perSegment, ...extra];
}

const ANY_COLLEGE_TERMS = [
  'arts and science college',
  'engineering college',
  'MBA college',
  'university',
  'polytechnic college',
];
const ANY_COMPANY_TERMS = ['FMCG company', 'pharmaceutical company', 'manufacturing company', 'B2B startup'];

export function describeDiscovery(p: {
  orgType: OrgType;
  segment?: Segment | null;
  state: string;
  city?: string | null;
}): string {
  return `${p.segment ? SEGMENT_LABELS[p.segment] : p.orgType} · ${[p.city, p.state].filter(Boolean).join(', ')}`;
}
