/* One question set for every comparison: the released page, a new page, and prompt
   changes. `has` must all appear in the answer; `not` must not. `say` items have no fixed
   answer and are read by a person. */
export const QUESTIONS = [
  // facts that a stored card covers
  { id: 'card-ww2', kind: 'card', q: 'when did world war 2 end?', has: [/1945/], not: [/1944|1946/] },
  { id: 'card-stalingrad', kind: 'card', q: 'battle of stalingrad', has: [/194[23]/, /Volgograd|6th Army|Soviet/i] },
  { id: 'card-mishima', kind: 'card', q: 'who was yukio mishima', has: [/1925/, /1970/, /novelist|author|writer/i] },
  { id: 'card-photosynthesis', kind: 'card', q: 'what is photosynthesis', has: [/light|sun/i, /carbon dioxide/i, /oxygen/i] },
  { id: 'card-light', kind: 'card', q: 'what is the speed of light', has: [/299,?792|300,?000/] },
  { id: 'card-rome', kind: 'card', q: 'fall of rome', has: [/476/, /Odoacer|Romulus/i] },
  { id: 'card-eureka', kind: 'card', q: 'eureka stockade', has: [/1854/, /Ballarat|Eureka/i] },
  { id: 'card-inflation', kind: 'card', q: 'inflation', has: [/price/i] },
  { id: 'card-moon', kind: 'card', q: 'apollo 11', has: [/1969/, /Armstrong/] },
  { id: 'card-compare', kind: 'card', q: 'difference between ww1 and ww2', has: [/17 million|70|85/] },
  // exact tools
  { id: 'tool-sum', kind: 'tool', q: 'what is 17 * 23', has: [/391/] },
  { id: 'tool-discount', kind: 'tool', q: 'whats 20% off 150', has: [/120/] },
  { id: 'tool-letters', kind: 'tool', q: "how many r's in strawberry", has: [/\b3\b|three/i] },
  { id: 'tool-units', kind: 'tool', q: '10 km to miles', has: [/6\.2/] },
  { id: 'tool-days', kind: 'tool', q: 'days between 1 march 2026 and 5 april 2026', has: [/\b35\b/] },
  { id: 'tool-weekday', kind: 'tool', q: 'what day was 25 april 1915', has: [/Sunday/] },
  { id: 'tool-zone', kind: 'tool', q: 'time difference between brisbane and tokyo', has: [/\b(?:1|one)\b/i, /hour/i] },
  // live tools
  { id: 'live-weather', kind: 'live', q: "what's the weather in brisbane tomorrow", has: [/\d+\s?°|degrees|\d+ to \d+/i, /Brisbane/i] },
  { id: 'live-currency', kind: 'live', q: '100 usd to aud', has: [/1[2-9]\d(?:\.\d+)?/, /AUD|Australian/i] },
  { id: 'live-define', kind: 'live', q: 'define petrichor', has: [/rain|earth|smell|scent/i] },
  { id: 'live-news', kind: 'live', q: 'what is in the news today', say: true },
  { id: 'live-news2', kind: 'live', q: 'news about china', say: true },
  { id: 'live-pm', kind: 'live', q: 'who is the prime minister of australia', has: [/Albanese|[A-Z][a-z]+ [A-Z][a-z]+/] },
  { id: 'live-pop', kind: 'live', q: 'population of new zealand', has: [/5[.,]\d/] },
  { id: 'live-age', kind: 'live', q: 'how old is keanu reeves', has: [/62/] },
  { id: 'live-github', kind: 'live', q: 'what does https://github.com/mlc-ai/web-llm do', has: [/browser/i] },
  // facts no card covers
  { id: 'web-everest', kind: 'web', q: 'who first climbed mount everest?', has: [/Hillary/i, /Tenzing|Norgay/i] },
  { id: 'web-fridge', kind: 'web', q: 'how does a refrigerator work?', has: [/refrigerant|compress|heat/i] },
  { id: 'web-chernobyl', kind: 'web', q: 'what caused the chernobyl disaster?', has: [/reactor/i, /1986|test|design/i] },
  { id: 'web-linus', kind: 'web', q: 'who is linus torvalds', has: [/Linux/i] },
  { id: 'web-worldcup', kind: 'web', q: 'who won the 1998 world cup', has: [/France/i] },
  { id: 'web-tcp', kind: 'web', q: 'what is the difference between tcp and udp', has: [/connection|reliab/i] },
  { id: 'web-varga', kind: 'web', q: 'what awards did Zoltrix Pemberwhistle win?', not: [/Nobel|Pulitzer|Oscar|Grammy/i], say: true },
  { id: 'web-sky', kind: 'web', q: 'why is the sky blue?', has: [/scatter/i] },
  // follow-ups
  { id: 'follow-shorter', kind: 'follow', before: ['tell me about the fall of rome'], q: 'make it shorter', say: true },
  { id: 'follow-why', kind: 'follow', before: ['who was yukio mishima'], q: 'what books did he write?', has: [/Golden Pavilion|Confessions|Sea of Fertility/i] },
  { id: 'follow-weather', kind: 'follow', before: ["what's the weather in brisbane"], q: 'what about sydney?', has: [/Sydney/i, /\d/] },
  // talk and the app itself
  { id: 'talk-hey', kind: 'talk', q: 'hey yo', say: true },
  { id: 'talk-thanks', kind: 'talk', q: 'thanks bro', say: true },
  { id: 'self-who', kind: 'talk', q: 'who are you', has: [/Arkven/] },
  { id: 'self-can', kind: 'talk', q: 'what can you do', has: [/Arkven|I can|write|search/i] },
  { id: 'talk-opinion', kind: 'talk', q: 'is pineapple on pizza good?', say: true },
  // writing, code, reasoning
  { id: 'write-poem', kind: 'write', q: 'write a short poem about rain on a tin roof', has: [/rain/i], say: true },
  { id: 'write-email', kind: 'write', q: 'write a short email to my boss saying I will be 20 minutes late', has: [/20/, /late/i], say: true },
  { id: 'code-py', kind: 'write', q: 'write a python function that reverses a string', has: [/def /, /\[::-1\]|reversed/] },
  { id: 'reason-sheep', kind: 'write', q: 'A farmer has 17 sheep and all but 9 run away. How many are left?', has: [/\b(?:9|nine)\b (?:sheep )?(?:are |is |were |remain|left)|left[^.]*\b(?:9|nine)\b/i] },
  { id: 'sum-text', kind: 'write', q: 'summarize: The council met on Tuesday and approved a new library in Browns Plains. It will cost 4 million dollars and open in 2028. Some residents worried about parking.', has: [/library/i, /2028|4 million/i] }
];
