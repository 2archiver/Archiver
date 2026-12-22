/* The fourth set: twenty plain fact questions that need the web, written
   after the third was fixed. First asked: 18 of 20 right (7.0: 12 of 20, one of them made up). */
export const QUESTIONS = [
  { id: 'w-vaccine', kind: 'web', q: 'who invented the first vaccine', has: [/Jenner/i] },
  { id: 'w-krakatoa', kind: 'web', q: 'when did krakatoa erupt', has: [/1883/] },
  { id: 'w-tides', kind: 'web', q: 'what causes tides', has: [/moon/i, /gravit/i] },
  { id: 'w-hagia', kind: 'web', q: 'when was the hagia sophia built', has: [/53[27]/] },
  { id: 'w-radium', kind: 'web', q: 'who discovered radium', has: [/Curie/i] },
  { id: 'w-longest', kind: 'web', q: 'what is the longest river in australia', has: [/Murray/i] },
  { id: 'w-thunder', kind: 'web', q: 'why does thunder happen after lightning', has: [/sound|light travels|faster|expan/i] },
  { id: 'w-samurai', kind: 'web', q: 'what is a katana', has: [/sword/i, /Japan/i] },
  { id: 'w-www', kind: 'web', q: 'who invented the world wide web', has: [/Berners-Lee/i] },
  { id: 'w-apollo13', kind: 'web', q: 'what happened to apollo 13', has: [/oxygen|explo|abort/i] },
  { id: 'w-sushi', kind: 'web', q: 'what is wasabi made from', has: [/plant|rhizome|horseradish|root|stem/i] },
  { id: 'w-marathon', kind: 'web', q: 'how long is a marathon in km', has: [/42/] },
  { id: 'w-emulator', kind: 'web', q: 'what is an emulator', has: [/system|comput|hardware|software/i] },
  { id: 'w-hamlet', kind: 'live', q: 'who wrote hamlet', has: [/Shakespeare/i] },
  { id: 'w-goldfish', kind: 'web', q: 'how long do goldfish live', has: [/year/i, /\d/] },
  { id: 'w-gpu', kind: 'web', q: 'what does a gpu do', has: [/graphic|image|parallel/i] },
  { id: 'w-byzantine', kind: 'web', q: 'when did constantinople fall to the ottomans', has: [/1453/] },
  { id: 'w-tallest', kind: 'web', q: 'what is the tallest building in the world', has: [/Burj Khalifa/i] },
  { id: 'w-insulin', kind: 'web', q: 'what does insulin do', has: [/sugar|glucose/i] },
  { id: 'w-python', kind: 'web', q: 'who created the python programming language', has: [/Rossum/i] }
];
