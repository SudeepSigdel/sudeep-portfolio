/**
 * "Field notes": each project explained as a short trail of stops, in plain language. Facts were re-checked against the
 * projects' own repositories and docs (the commit is named in `checked`). Keep every trail to five stops or fewer.
 */
export type Icon =
  | 'seed' | 'flame' | 'basket' | 'sun' | 'eye' | 'wind' | 'gate' | 'lantern' | 'footprint'
  | 'compass' | 'letter' | 'drop' | 'web' | 'leaf' | 'fence' | 'roots' | 'mountain' | 'feather';

/** stone: does the work · gate: a fixed check that only ever says yes or no · wind: the model's idea, never trusted */
export type StopKind = 'stone' | 'gate' | 'wind';

export type Stop = { title: string; text: string; icon: Icon; kind?: StopKind };
export type Lane = { label?: string; note?: string; stops: Stop[] };
export type Aside = { icon: Icon; label: string; text: string };
export type BarRow = { label: string; k: number; n: number; tone?: 'main' | 'base' | 'dim' };

export type FieldNotes = {
  title: string;
  lede: string;
  lanes: Lane[];
  asides?: Aside[];
  /** a short results panel, shown as growing stems */
  numbers?: { title: string; groups: { label: string; rows: BarRow[] }[]; caveats: string[] };
  /** a single honest number on a coin-flip scale */
  gauge?: { value: number; label: string; text: string };
  checked: string;
};

export const notes: Record<string, FieldNotes> = {
  AegisWeb: {
    title: 'Two paths, one gate',
    lede: 'A plain-rules router decides whether to read the page, act on it, or both. Reading never gets to act.',
    lanes: [
      {
        label: 'Reading the page',
        note: 'Can read, search and highlight. Cannot click.',
        stops: [
          { title: 'Snapshot', text: 'The page’s text, cut into blocks that each get an id.', icon: 'eye' },
          { title: 'Find evidence', text: 'Searches by keyword or meaning, and falls back to keywords.', icon: 'compass' },
          { title: 'Answer', text: 'A local model summarises or answers. Its output is checked, and the sources light up.', icon: 'wind', kind: 'wind' },
        ],
      },
      {
        label: 'Acting on the page',
        note: 'Can click and type, but only through the gate.',
        stops: [
          { title: 'See the controls', text: 'Buttons and fields get ids. This is the only place a target can come from.', icon: 'eye' },
          { title: 'Propose', text: 'A local model suggests one action.', icon: 'wind', kind: 'wind' },
          { title: 'Check', text: 'A strict shape, and the page must not have changed since it was seen.', icon: 'gate', kind: 'gate' },
          { title: 'Authorize', text: 'Policy read from the page decides. No model involved.', icon: 'gate', kind: 'gate' },
          { title: 'Do it', text: 'Click, type, select, scroll or navigate. Then look again.', icon: 'footprint' },
        ],
      },
    ],
    asides: [
      { icon: 'fence', label: 'Understanding has no authority', text: 'Ids from reading can never become targets for acting.' },
      { icon: 'roots', label: 'All on your machine', text: 'It runs inside Chrome with a small local model, so nothing leaves the browser.' },
      { icon: 'lantern', label: 'One honest exception', text: 'The email composer path skips the authorization gate. It is marked rather than hidden.' },
    ],
    checked: 'Alpha-Intellects · commit a5d580a · 16 Aug 2026',
  },

  CrisisCare: {
    title: 'From a cry for help to a volunteer',
    lede: 'A request, an offer, and the nearest match, confirmed by a volunteer.',
    lanes: [
      {
        stops: [
          { title: 'Ask', text: 'Someone posts a request: food, medical or shelter, with a location.', icon: 'lantern' },
          { title: 'Offer', text: 'Donors list what they have: water, clothes or food.', icon: 'basket' },
          { title: 'Match', text: 'The nearest available offer within a radius is chosen.', icon: 'compass' },
          { title: 'Notify', text: 'A volunteer gets an email with a confirmation link.', icon: 'letter' },
          { title: 'Confirm', text: 'They confirm, and the person who asked is told help is coming.', icon: 'footprint' },
        ],
      },
    ],
    asides: [{ icon: 'fence', label: 'Three roles', text: 'People, volunteers and admins sign in with JWT, and the role decides what each can do.' }],
    checked: 'crisis-care · commit f70b62b · 31 Dec 2025',
  },

  HumanSign: {
    title: 'From a keystroke to a proof',
    lede: 'Write as usual. The proof shows a person was at the keyboard.',
    lanes: [
      {
        stops: [
          { title: 'Write', text: 'The extension notes the rhythm of your typing while you work.', icon: 'feather' },
          { title: 'Seal', text: 'It signs a proof file tied to a fingerprint of the finished document.', icon: 'seed' },
          { title: 'Check the seal', text: 'The decoder verifies the signature and that the document is unchanged since sealing.', icon: 'gate', kind: 'gate' },
          { title: 'Read the rhythm', text: 'Timing statistics and a model score whether the typing looks human.', icon: 'wind', kind: 'wind' },
        ],
      },
    ],
    asides: [{ icon: 'fence', label: 'Edit it afterwards and it fails', text: 'A document changed after sealing is rejected: “Document was modified after sealing”.' }],
    checked: 'HumanSign · commit 22af2e8 · 30 Jan 2026',
  },

  WebGuard: {
    title: 'Crawl, probe, report',
    lede: 'It maps a site, tries the doors, and writes down which ones opened.',
    lanes: [
      {
        stops: [
          { title: 'Sign in', text: 'Optional. For apps behind a login, like DVWA, it logs in first and keeps the session.', icon: 'leaf' },
          { title: 'Crawl', text: 'Follows links on the same site, collecting pages, forms and fields.', icon: 'web' },
          { title: 'Probe', text: 'Tries SQL injection and reflected XSS on fields and URL parameters, and flags POST forms with no CSRF token.', icon: 'drop' },
          { title: 'Report', text: 'Findings are saved, with plain-English explanations and fixes.', icon: 'basket' },
        ],
      },
    ],
    asides: [
      { icon: 'seed', label: 'Built to be read', text: 'Simple on purpose, an educational scanner rather than an enterprise one.' },
      { icon: 'sun', label: 'Time-boxed', text: 'A scan stops after 180 seconds and returns what it found so far.' },
    ],
    checked: 'Webguard · commit 198aae8 · 24 May 2026',
  },
};
