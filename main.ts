import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Turn $25 Into More in 7 Days: One Line
// One concrete, checkable flip: five $5 thrift-store board games,
// listed at $15 the same morning, cut to $10 on day 5 if unsold.
const text =
  'Buy five complete $5 thrift-store board games, photograph and list each at $15 on Facebook Marketplace the same morning; cut any unsold to $10 on day 5 — $25 becomes $50–$75 by day 7.';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text, 'utf8');
