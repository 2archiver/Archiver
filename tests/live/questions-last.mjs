/* The third set: written after the last change to the prompts and rules, asked once, and
   reported as it came out. */
export const QUESTIONS = [
  { id: 'l-moonwalkers', kind: 'web', q: 'who was the second person to walk on the moon', has: [/Aldrin/i], not: [/second person[^.]*Armstrong/i] },
  { id: 'l-canberra', kind: 'live', q: 'what is the capital of kazakhstan', has: [/Astana/i] },
  { id: 'l-lava', kind: 'web', q: 'what is the difference between magma and lava', has: [/surface|erupt/i] },
  { id: 'l-hobbit', kind: 'live', q: 'who wrote the hobbit', has: [/Tolkien/i] },
  { id: 'l-pompeii', kind: 'web', q: 'when was pompeii destroyed', has: [/\b79\b/] },
  { id: 'l-hiccups', kind: 'web', q: 'what causes hiccups', has: [/diaphragm/i] },
  { id: 'l-godfather', kind: 'live', q: 'who directed the godfather', has: [/Coppola/i] },
  { id: 'l-telephone', kind: 'web', q: 'who invented the telephone', has: [/Bell/] },
  { id: 'l-hobart', kind: 'live', q: 'will it rain in hobart tomorrow', has: [/Hobart/i, /\d+\s*%|rain|shower|dry|clear|sunny|cloud/i] },
  { id: 'l-gbp', kind: 'live', q: 'convert 80 pounds to aud', has: [/\b1[4-7]\d\.\d\d/] },
  { id: 'l-tip', kind: 'tool', q: '12% tip on 85 dollars', has: [/10\.2/] },
  { id: 'l-square', kind: 'tool', q: 'what is 43 squared', has: [/1,?849/] },
  { id: 'l-lbs', kind: 'tool', q: '64 kg in pounds', has: [/141\./] },
  { id: 'l-weekday', kind: 'tool', q: 'what day of the week is 9 march 2027', has: [/Tuesday/] },
  { id: 'l-vowels', kind: 'tool', q: 'how many s in mississippi', has: [/\b4\b|four/i] },
  { id: 'l-def', kind: 'live', q: 'define obstreperous', has: [/nois|unruly|loud|bois/i] },
  { id: 'l-russia', kind: 'card', q: 'why did napoleon lose in russia', has: [/winter|supply|suppl|retreat|scorched/i] },
  { id: 'l-follow', kind: 'follow', before: ['what is the capital of peru'], q: 'how many people live there?', has: [/\d{1,2}(?:[.,]\d+)?\s*million|\d{1,2},\d{3},\d{3}/i] },
  { id: 'l-fake', kind: 'web', q: 'who was Admiral Tobbleworth Grinnick', has: [/not |n't|unable|no /i] },
  { id: 'l-rewrite', kind: 'text', q: 'make this more polite: send me the file now', has: [/please|could|would/i, /file/i] },
  { id: 'l-gym', kind: 'write', q: 'give me 4 chest exercises with dumbbells', has: [/press|fly/i, /\n/] },
  { id: 'l-think', kind: 'think', q: 'A train leaves with 40 people. 12 get off and 7 get on. How many are on it now?', has: [/\b35\b/] }
];
