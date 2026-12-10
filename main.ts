// One Sentence to Grow AgentQuest: writes the entry line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Give every badge a public streak shield that a friend can gift once a month, so holders check in daily to protect their streak and invite friends who must mint a badge to send one.';

try {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', LINE + '\n');
} catch {
  writeFileSync('entry.txt', LINE + '\n');
}
