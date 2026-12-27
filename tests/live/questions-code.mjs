/* Questions about code, for the Stack Overflow tool. Tuned on. */
export const QUESTIONS = [
  { id: 'c-rev', kind: 'code', q: 'how do i reverse a list in python', has: [/\[::-1\]|reverse\(|reversed\(/] },
  { id: 'c-undo', kind: 'code', q: 'how do i undo the last git commit', has: [/git reset/] },
  { id: 'c-key', kind: 'code', q: 'how to check if a key exists in a python dictionary', has: [/\bin\b[^.\n]*(?:dict|\bd\b|adict)|\.get\(/i] },
  { id: 'c-vim', kind: 'code', q: 'how do i exit vim', has: [/:q|:x|ZZ/] },
  { id: 'c-merge', kind: 'code', q: 'how do i merge two dictionaries in python', has: [/\*\*|\.update\(| \| /] },
  { id: 'c-splice', kind: 'code', q: 'remove an item from an array in javascript', has: [/splice|filter/] },
  { id: 'c-center', kind: 'code', q: 'how to center a div horizontally in css', has: [/margin|justify-content/] },
  { id: 'c-branch', kind: 'code', q: 'how do i rename a local git branch', has: [/branch (?:-m|--move)/i] },
  { id: 'c-dup', kind: 'code', q: 'how do i delete duplicate rows in sql', has: [/delete/i, /row_number|min\(|max\(|group by|distinct/i] },
  { id: 'c-json', kind: 'code', q: 'how to read a json file in python', has: [/json\.load/] }
];
