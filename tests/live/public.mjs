/* Questions nobody on this project wrote.
     nq     Natural Questions (open): what people typed into Google, answered from
            Wikipedia. CC BY-SA 3.0. https://huggingface.co/datasets/google-research-datasets/nq_open
     svamp  SVAMP: short sums told as a story. MIT. https://huggingface.co/datasets/ChilleD/SVAMP
   ASK_SET is "nq-dev:60" or "nq-test:100": a fixed pick, the same for every version. The
   dev and test picks come from different rows. */
const API = 'https://datasets-server.huggingface.co/rows?';
async function rows(dataset, config, split, from, to) {
  const out = [];
  for (let at = from; at < to; at += 100) {
    const u = API + new URLSearchParams({ dataset, config, split, offset: at, length: Math.min(100, to - at) });
    for (let k = 0; ; k++) {
      const r = await fetch(u);
      if (r.ok) { out.push(...(await r.json()).rows.map((x) => x.row)); break; }
      if (k > 6) throw new Error(dataset + ' ' + r.status);
      await new Promise((ok) => setTimeout(ok, 3000 * (k + 1)));
    }
  }
  return out;
}
function pick(list, n, seed) {
  let s = seed; const rand = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const all = list.slice(); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all.slice(0, n);
}
export const flat = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/(\d),(?=\d{3})/g, '$1').replace(/[^a-z0-9.]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\b(?:a|an|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
export async function publicSet(name) {
  const [set, count] = name.split(':'), n = Number(count) || 50, test = /-test$/.test(set);
  if (/^nq/.test(set)) {
    const list = test ? await rows('google-research-datasets/nq_open', 'nq_open', 'validation', 1800, 2800) : await rows('google-research-datasets/nq_open', 'nq_open', 'validation', 0, 1000);
    return pick(list, n, test ? 71 : 17).map((r, i) => {
      const want = r.answer.map(flat).filter(Boolean);
      return { id: set + '-' + i, kind: 'nq', q: r.question, want, has: [{ test: (t) => { const f = ' ' + flat(t) + ' '; return want.some((w) => f.includes(' ' + w + ' ')); }, toString: () => want.slice(0, 3).join(' / ') }] };
    });
  }
  const list = test ? await rows('ChilleD/SVAMP', 'default', 'test', 0, 300) : await rows('ChilleD/SVAMP', 'default', 'train', 0, 300);
  return pick(list, n, test ? 72 : 18).map((r, i) => {
    const v = Number(r.Answer), body = String(r.Body).trim();
    return { id: set + '-' + i, kind: 'svamp', q: body + (/[.?!]$/.test(body) ? ' ' : '. ') + String(r.question_concat && !r.Question ? r.question_concat : r.Question).trim(), want: [String(v)], eq: r.Equation,
      has: [{ test: (t) => { const nums = (String(t).replace(/(\d),(?=\d{3})/g, '$1').match(/-?\d+(?:\.\d+)?/g) || []).map(Number); return nums.length > 0 && nums[nums.length - 1] === v; }, toString: () => String(v) }] };
  });
}
