/* A second set, written after the prompts and rules were settled on the first one. 20 of 24
   were right when it was first asked; what it showed was then fixed. */
export const QUESTIONS = [
  { id: 'n-everyday', kind: 'web', q: 'how long do you boil an egg for', has: [/\d+/, /minute/i] },
  { id: 'n-capital', kind: 'live', q: "what's the capital of mongolia", has: [/Ulaanbaatar|Ulan Bator/i] },
  { id: 'n-tree', kind: 'web', q: 'who wrote the book thief', has: [/Zusak/i] },
  { id: 'n-penicillin', kind: 'web', q: 'who discovered penicillin', has: [/Fleming/i] },
  { id: 'n-titanic', kind: 'web', q: 'when did the titanic sink', has: [/15 April|April 15|14 April|April 14/i, /1912/] },
  { id: 'n-berlin', kind: 'web', q: 'when did the berlin wall fall', has: [/1989/] },
  { id: 'n-volcano', kind: 'web', q: 'what causes volcanoes to erupt', has: [/magma|pressure/i] },
  { id: 'n-ozone', kind: 'web', q: 'what is the ozone layer', has: [/ultraviolet|UV/i] },
  { id: 'n-president', kind: 'live', q: 'who is the king of denmark', has: [/Frederik/i] },
  { id: 'n-temp', kind: 'live', q: 'how hot is it in perth right now', has: [/\d+\s*(?:°|degrees)/i, /Perth/i] },
  { id: 'n-yen', kind: 'live', q: 'how much is 5000 yen in aussie dollars', has: [/\b[3-7]\d(?:\.\d+)?/] },
  { id: 'n-percent', kind: 'tool', q: "what's 7.5% of 640", has: [/\b48\b/] },
  { id: 'n-divide', kind: 'tool', q: 'split 137.50 between 4 people', has: [/34\.3[78]/] },
  { id: 'n-feet', kind: 'tool', q: "how tall is 6'2 in cm", has: [/18[78]/] },
  { id: 'n-count', kind: 'tool', q: 'how many days since 1 january 2000', has: [/9[,.]?\d{3}/] },
  { id: 'n-time', kind: 'tool', q: 'what time is it in new york', has: [/\d{1,2}:\d\d/] },
  { id: 'n-word', kind: 'live', q: 'what does sonder mean', has: [/life|lives|people|stranger/i] },
  { id: 'n-soup', kind: 'web', q: 'what is pho', has: [/Vietnam/i] },
  { id: 'n-linkin', kind: 'live', q: 'what is https://en.wikipedia.org/wiki/Capybara about', has: [/rodent/i] },
  { id: 'n-follow', kind: 'follow', before: ['who was marie curie'], q: 'where was she born?', has: [/Warsaw|Poland/i] },
  { id: 'n-fake', kind: 'web', q: 'when was the battle of Quonset Marrow', not: [/\b(?:was|were) fought (?:on|in)\b/i], has: [/not|n't|couldn|unable|no /i] },
  { id: 'n-grammar', kind: 'text', q: 'fix the grammar: me and him was going to the shops yesterday', has: [/were going/i] },
  { id: 'n-list', kind: 'write', q: 'give me 3 name ideas for a black cat', has: [/\n/] },
  { id: 'n-train', kind: 'think', q: 'I have 3 boxes with 12 eggs each and I break 5. How many eggs are left?', has: [/\b31\b/] }
];
