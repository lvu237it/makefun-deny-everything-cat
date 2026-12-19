import fs from 'node:fs';

const text = `I deny everything. The cat stepped on my keyboard, filed the report, deployed to prod, and replied-all with "mrrrp." I was merely a witness. Any keystrokes attributed to me were paws-on-keyboard autocomplete, including the resignation letter and the 47 Slack emojis. I demand paw-print forensics, a tuna-based plea deal, and immediate acquittal.`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
