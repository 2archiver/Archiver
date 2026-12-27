/* Arkven — the tools.

   The model that writes the answers is small. It is good at wording and poor at sums,
   dates, counting letters, and knowing which facts it has. So this file, not the model,
   decides which tool a question needs, runs it, and hands back short plain facts for the
   model to write from.

   Two rules hold everywhere here:

   * Only the reader's own message chooses a tool. Text that came back from the web is
     data: it is never routed, never executed and never followed to another address.
   * Exact work happens on the device. Network tools run only while Web is on.

   Sources, all keyless and all readable by a page on another site (checked in a browser
   by tests/live/ask.mjs):
     Open-Meteo      weather and place names    CC BY 4.0, non-commercial use
     Frankfurter     exchange rates             free, daily central-bank rates
     Wikidata        single facts               CC0
     Wiktionary      definitions                CC BY-SA
     Wikipedia       the news lists             CC BY-SA
     GitHub          a repository's README      the repository's own licence
     Hacker News     a linked discussion        Algolia's public search API            */
(function (root) {
  'use strict';

  var MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  var DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  var DAY_MS = 86400000;
  var NET_MS = 7000;

  /* ------------------------------------------------------------------ text --- */

  /* Web text on its way into a prompt: no markup, no chat-template markers (a page that
     contains "<|im_start|>" must not be able to open a new turn), one line. */
  function clean(text) {
    return String(text == null ? '' : text)
      .replace(/<\|[^|>]{0,40}\|>/g, ' ')
      .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]{1,400}>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;|&#x27;/g, "'")
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
      .replace(/<\|/g, ' ')
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function cut(text, max) {
    var s = String(text || '');
    if (s.length <= max) return s;
    var part = s.slice(0, max);
    var stop = Math.max(part.lastIndexOf('. '), part.lastIndexOf('! '), part.lastIndexOf('? '));
    if (stop > max * 0.5) return part.slice(0, stop + 1);
    var sp = part.lastIndexOf(' ');
    return (sp > max * 0.5 ? part.slice(0, sp) : part).replace(/[,;:\s]+$/, '') + '…';
  }
  function fmt(n, digits) {
    var v = Number(Number(n).toPrecision(12));
    return v.toLocaleString('en-AU', { maximumFractionDigits: digits == null ? 10 : digits });
  }
  function title(s) { return String(s || '').replace(/(^|[\s-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }

  /* The question without its small talk: "hey can you tell me what 5 + 5 is?" */
  function core(text) {
    return String(text || '').trim()
      .replace(/^(?:(?:hey|hi|yo|ok|okay|so|um|please|pls|bro|dude|arkven|also|and)[\s,]+)+/i, '')
      .replace(/^(?:can|could|would|will) (?:you|u)\s+(?:please\s+|pls\s+)?/i, '')
      .replace(/^(?:tell me|show me|give me|let me know|do you know|i want to know|i wanna know)\s+/i, '')
      .replace(/[\s,]+(?:please|pls|thanks|thx|bro|dude)\s*([?.!]*)$/i, '$1')
      .trim();
  }

  /* ------------------------------------------------------------- arithmetic --- */

  function evaluate(expr) {
    var s = expr.replace(/\s+/g, ''), i = 0;
    function primary() {
      var v, m;
      if (s[i] === '(') { i++; v = sum(); if (s[i++] !== ')') throw new Error('bracket'); }
      else if (s.slice(i, i + 4) === 'sqrt') { i += 4; v = Math.sqrt(primary()); }
      else { m = s.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)/); if (!m) throw new Error('number'); i += m[0].length; v = Number(m[0]); }
      for (;;) {
        if (s[i] === '%') { i++; v /= 100; } else if (s[i] === '!') { i++; v = factorial(v); } else break;
      }
      return v;
    }
    function power() { var l = primary(); if (s[i] === '^') { i++; return Math.pow(l, unary()); } return l; }
    function unary() { if (s[i] === '+') { i++; return unary(); } if (s[i] === '-') { i++; return -unary(); } return power(); }
    function product() { var v = unary(); while (s[i] === '*' || s[i] === '/') { var op = s[i++], r = unary(); v = op === '*' ? v * r : v / r; } return v; }
    function sum() { var v = product(); while (s[i] === '+' || s[i] === '-') { var op = s[i++], r = product(); v = op === '+' ? v + r : v - r; } return v; }
    var out = sum();
    if (i !== s.length) throw new Error('rest');
    return out;
  }
  function factorial(n) {
    if (n < 0 || n > 170 || Math.floor(n) !== n) throw new Error('factorial');
    var v = 1; for (var k = 2; k <= n; k++) v *= k; return v;
  }

  var MATH_LEAD = /^(?:what(?:'?s| is| are)?|whats|calculate|calc|compute|work out|solve|evaluate|how much is|how many is|find)\s+/i;
  function math(text) {
    var raw = core(text).replace(/[?=\s.!]+$/, function (x) { return x.indexOf('!') >= 0 && !/[?.]/.test(x) ? '!' : ''; }).replace(/\s+(?:is|equals?|equal to|makes?)$/i, '');
    var t = raw.replace(MATH_LEAD, '').replace(/^the\s+/i, '').replace(/(\d),(?=\d{3}(?:\D|$))/g, '$1').toLowerCase()
      .replace(/(\d)\s*(?:dollars?|bucks|aud|usd|quid|pounds|euros?)$/, '$1');
    var m, a, b;
    if (t.length > 200 || !/\d/.test(t)) return null;
    var NUM = '\\$?(-?\\d+(?:\\.\\d+)?)';
    if ((m = t.match(new RegExp('^' + NUM + '\\s*(?:%|percent)\\s+(?:discount\\s+)?(?:off|discount on)\\s+(?:of\\s+)?' + NUM + '$')))) {
      a = +m[1]; b = +m[2];
      return fact('maths', 'A price of ' + fmt(b) + ' with ' + a + '% off is ' + fmt(b * (1 - a / 100)) + '.', [fmt(b * (1 - a / 100))]);
    }
    if ((m = t.match(new RegExp('^(?:split|divide|share)\\s+(?:a\\s+)?' + NUM + '(?:\\s+(?:dollars?|bucks|bill|dinner))*\\s+(?:evenly\\s+|equally\\s+)?(?:between|among|amongst|by|into)\\s+(\\d+)(?:\\s+(?:of us|people|friends|ways|mates|parts|persons|guys))?$')))
      || (m = t.match(new RegExp('^(?:split\\s+)?' + NUM + '\\s+(?:split\\s+)?(\\d+)\\s+ways$')))) {
      a = +m[1]; b = +m[2]; if (!b) return null;
      return fact('maths', fmt(a) + ' split ' + b + ' ways is ' + fmt(a / b, Number.isInteger(a / b) ? 0 : 2) + ' each.', [fmt(a / b, Number.isInteger(a / b) ? 0 : 2)]);
    }
    if ((m = t.match(new RegExp('^(?:a\\s+)?' + NUM + '\\s*(?:%|percent)\\s+tip\\s+(?:on|for|of)\\s+(?:a\\s+)?' + NUM + '(?:\\s+(?:bill|meal|dinner))?$')))) {
      a = +m[1]; b = +m[2];
      return fact('maths', 'A ' + a + '% tip on ' + fmt(b) + ' is ' + fmt(b * a / 100) + ', which makes ' + fmt(b * (1 + a / 100)) + ' in total.', [fmt(b * a / 100)]);
    }
    if ((m = t.match(new RegExp('^(?:add\\s+)?' + NUM + '\\s*(?:%|percent)\\s+(?:to|on top of|added to)\\s+' + NUM + '$')))) {
      a = +m[1]; b = +m[2];
      return fact('maths', fmt(b) + ' plus ' + a + '% is ' + fmt(b * (1 + a / 100)) + '.', [fmt(b * (1 + a / 100))]);
    }
    if ((m = t.match(new RegExp('^' + NUM + '\\s+(?:is|as)\\s+(?:what|a)\\s*(?:%|percent|percentage)\\s+of\\s+' + NUM + '$')))) {
      if (+m[2] === 0) return null;
      return fact('maths', fmt(+m[1]) + ' is ' + fmt(+m[1] / +m[2] * 100, 4) + '% of ' + fmt(+m[2]) + '.', [fmt(+m[1] / +m[2] * 100, 4)]);
    }
    var e = ' ' + t + ' ';
    e = e.replace(/\bsquare root of\s+/g, ' sqrt ').replace(/√\s*/g, ' sqrt ')
      .replace(/\bcube of\s+(-?[\d.]+)/g, '($1)^3').replace(/\bsquare of\s+(-?[\d.]+)/g, '($1)^2')
      .replace(/\s+squared\b/g, '^2').replace(/\s+cubed\b/g, '^3')
      .replace(/\s+(?:to the power of|raised to(?: the power of)?)\s+/g, '^').replace(/\*\*/g, '^')
      .replace(/\s+factorial\b/g, '!')
      .replace(/\b(?:percent|per cent)\b/g, '%').replace(/%\s+of\s+/g, '%*')
      .replace(/\bmultiplied by\b|\btimes\b|(\d)\s*[x×]\s*(?=[\d(])/g, function (m0, d) { return d ? d + '*' : '*'; })
      .replace(/\bdivided by\b|\bover\b|÷/g, '/').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-')
      .replace(/[−–]/g, '-').replace(/\$/g, '').replace(/·/g, '*').trim();
    if (!/^(?:sqrt|[\d\s+*/^%().!-])+$/.test(e)) return null;
    if (!/[+*/^%!-]|sqrt/.test(e.replace(/^\s*-/, ''))) return null;
    /* A date, a range of years or "24/7" is not a sum. */
    if (/^\d{4}-\d{1,2}(?:-\d{1,2})?$|^\d{1,2}\/\d{1,2}\/\d{2,4}$|^\d{4}\s*-\s*\d{4}$|^24\/7$|^9\/11$/.test(e.trim())) return null;
    try {
      var v = evaluate(e.replace(/sqrt\s*/g, 'sqrt'));
      if (isNaN(v) || !isFinite(v)) return fact('maths', 'That calculation has no defined answer: ' + pretty(e) + ' (for example, dividing by zero).', []);
      return fact('maths', pretty(e) + ' = ' + fmt(v), [fmt(v)]);
    } catch (_) { return null; }
  }
  function pretty(e) {
    return e.replace(/\s+/g, '').replace(/\d{4,}(?:\.\d+)?/g, function (n) { return fmt(+n); }).replace(/sqrt\(?([\d.,]+)\)?/g, '√$1').replace(/([+*/])/g, ' $1 ').replace(/([\d)%!])-/g, '$1 - ').replace(/\*/g, '×').replace(/\//g, '÷').trim();
  }
  function fact(tool, text, exact, extra) {
    return Object.assign({ tool: tool, text: text, exact: exact || null, local: true }, extra || {});
  }

  /* ------------------------------------------------------------------ units --- */

  var U = {};
  function unit(dim, factor, label, names) { names.forEach(function (n) { U[n] = { dim: dim, f: factor, label: label }; }); }
  unit('length', 0.001, 'mm', ['mm', 'millimetre', 'millimeter', 'millimetres', 'millimeters']);
  unit('length', 0.01, 'cm', ['cm', 'centimetre', 'centimeter', 'centimetres', 'centimeters']);
  unit('length', 1, 'm', ['m', 'metre', 'meter', 'metres', 'meters']);
  unit('length', 1000, 'km', ['km', 'kms', 'kilometre', 'kilometer', 'kilometres', 'kilometers', 'ks']);
  unit('length', 0.0254, 'inches', ['in', 'inch', 'inches', '"']);
  unit('length', 0.3048, 'feet', ['ft', 'foot', 'feet', "'"]);
  unit('length', 0.9144, 'yards', ['yd', 'yard', 'yards']);
  unit('length', 1609.344, 'miles', ['mi', 'mile', 'miles']);
  unit('length', 1852, 'nautical miles', ['nmi', 'nautical mile', 'nautical miles']);
  unit('length', 9.4607304725808e15, 'light-years', ['ly', 'light year', 'light years', 'light-year', 'light-years', 'lightyear', 'lightyears']);
  unit('mass', 0.000001, 'mg', ['mg', 'milligram', 'milligrams']);
  unit('mass', 0.001, 'g', ['g', 'gram', 'grams']);
  unit('mass', 1, 'kg', ['kg', 'kgs', 'kilo', 'kilos', 'kilogram', 'kilograms']);
  unit('mass', 1000, 'tonnes', ['t', 'tonne', 'tonnes', 'metric ton', 'metric tons']);
  unit('mass', 0.45359237, 'pounds', ['lb', 'lbs', 'pound', 'pounds']);
  unit('mass', 0.028349523125, 'ounces', ['oz', 'ounce', 'ounces']);
  unit('mass', 6.35029318, 'stone', ['st', 'stone', 'stones']);
  unit('volume', 0.001, 'ml', ['ml', 'millilitre', 'milliliter', 'millilitres', 'milliliters']);
  unit('volume', 1, 'litres', ['l', 'litre', 'liter', 'litres', 'liters']);
  unit('volume', 3.785411784, 'US gallons', ['gal', 'gallon', 'gallons', 'us gallon', 'us gallons']);
  unit('volume', 4.54609, 'imperial gallons', ['imperial gallon', 'imperial gallons', 'uk gallons']);
  unit('volume', 0.25, 'cups (250 ml)', ['cup', 'cups']);
  unit('volume', 0.02, 'tablespoons (Australian, 20 ml)', ['tbsp', 'tablespoon', 'tablespoons']);
  unit('volume', 0.005, 'teaspoons', ['tsp', 'teaspoon', 'teaspoons']);
  unit('volume', 0.473176473, 'US pints', ['pint', 'pints']);
  unit('volume', 0.0295735295625, 'US fluid ounces', ['fl oz', 'fluid ounce', 'fluid ounces']);
  unit('speed', 1 / 3.6, 'km/h', ['kmh', 'km/h', 'kph', 'kilometres per hour', 'kilometers per hour']);
  unit('speed', 0.44704, 'mph', ['mph', 'miles per hour']);
  unit('speed', 1, 'm/s', ['m/s', 'mps', 'metres per second', 'meters per second']);
  unit('speed', 0.514444444, 'knots', ['kn', 'knot', 'knots']);
  unit('area', 1, 'm²', ['m2', 'm²', 'sqm', 'square metre', 'square meter', 'square metres', 'square meters']);
  unit('area', 0.09290304, 'square feet', ['ft2', 'ft²', 'sqft', 'square foot', 'square feet']);
  unit('area', 10000, 'hectares', ['ha', 'hectare', 'hectares']);
  unit('area', 4046.8564224, 'acres', ['acre', 'acres']);
  unit('area', 1e6, 'km²', ['km2', 'km²', 'square kilometre', 'square kilometer', 'square kilometres', 'square kilometers']);
  unit('area', 2589988.110336, 'square miles', ['mi2', 'square mile', 'square miles']);
  unit('data', 1, 'bytes', ['byte', 'bytes']);
  unit('data', 1e3, 'KB', ['kb', 'kilobyte', 'kilobytes']);
  unit('data', 1e6, 'MB', ['mb', 'megabyte', 'megabytes']);
  unit('data', 1e9, 'GB', ['gb', 'gigabyte', 'gigabytes']);
  unit('data', 1e12, 'TB', ['tb', 'terabyte', 'terabytes']);
  unit('data', 1048576, 'MiB', ['mib']); unit('data', 1073741824, 'GiB', ['gib']);
  unit('time', 1, 'seconds', ['s', 'sec', 'secs', 'second', 'seconds']);
  unit('time', 60, 'minutes', ['min', 'mins', 'minute', 'minutes']);
  unit('time', 3600, 'hours', ['h', 'hr', 'hrs', 'hour', 'hours']);
  unit('time', 86400, 'days', ['day', 'days']);
  unit('time', 604800, 'weeks', ['week', 'weeks']);
  unit('time', 31557600, 'years (of 365.25 days)', ['year', 'years']);
  unit('energy', 1, 'kJ', ['kj', 'kilojoule', 'kilojoules']);
  unit('energy', 4.184, 'kcal', ['kcal', 'cal', 'calorie', 'calories', 'kilocalories']);
  unit('pressure', 1, 'kPa', ['kpa']); unit('pressure', 6.894757293, 'psi', ['psi']); unit('pressure', 100, 'bar', ['bar', 'bars']);
  unit('temp', 0, '°C', ['c', '°c', 'celsius', 'degrees c', 'degrees celsius', 'centigrade']);
  unit('temp', 0, '°F', ['f', '°f', 'fahrenheit', 'degrees f', 'degrees fahrenheit']);
  unit('temp', 0, 'K', ['k', 'kelvin']);
  var UNIT_RE = Object.keys(U).sort(function (a, b) { return b.length - a.length; })
    .map(function (s) { return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'); }).join('|');

  function convert(v, from, to) {
    if (from.dim === 'temp') {
      var c = from.label === '°C' ? v : from.label === '°F' ? (v - 32) * 5 / 9 : v - 273.15;
      return to.label === '°C' ? c : to.label === '°F' ? c * 9 / 5 + 32 : c + 273.15;
    }
    return v * from.f / to.f;
  }
  function units(text) {
    var t = core(text).toLowerCase().replace(/[?=.\s]+$/, '').replace(/(\d),(?=\d{3}(?:\D|$))/g, '$1')
      .replace(/^(?:convert|what(?:'?s| is| are)|whats|how much is|how (?:far|long|tall|heavy|hot|cold|big|fast) is)\s+/, '');
    var m, v, from, to;
    /* 6'2", 6 ft 2 (in) to cm */
    if ((m = t.match(/^(\d+)\s*(?:'|ft|foot|feet)\s*(\d+(?:\.\d+)?)\s*(?:"|''|in|inch|inches)?\s+(?:to|in|into|as)\s+(cm|m|centimet(?:er|re)s?|met(?:er|re)s?)$/))) {
      v = (+m[1] * 12 + +m[2]) * 0.0254; to = U[m[3]];
      return fact('units', m[1] + ' ft ' + m[2] + ' in = ' + fmt(v / to.f, 4) + ' ' + to.label, [fmt(v / to.f, 4)]);
    }
    if ((m = t.match(new RegExp('^how many (' + UNIT_RE + ')s? (?:are |is )?(?:there )?(?:in |per |make |makes )?(?:an? |one |(-?\\d+(?:\\.\\d+)?) ?)?(' + UNIT_RE + ')$')))) {
      v = m[2] ? +m[2] : 1; from = U[m[3]]; to = U[m[1]];
    } else if ((m = t.match(new RegExp('^(-?\\d+(?:\\.\\d+)?|an?) ?(' + UNIT_RE + ') (?:to|in|into|as) (' + UNIT_RE + ')$')))) {
      v = /^a/.test(m[1]) ? 1 : +m[1]; from = U[m[2]]; to = U[m[3]];
    } else return null;
    if (!from || !to || from.dim !== to.dim || from === to) return null;
    var out = convert(v, from, to);
    var digits = Math.abs(out) >= 100 ? 2 : Math.abs(out) >= 1 ? 4 : 8;
    return fact('units', fmt(v) + ' ' + from.label + ' = ' + fmt(out, digits) + ' ' + to.label, [fmt(out, digits)]);
  }

  /* ------------------------------------------------------------------ dates --- */

  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, n = Math.floor((a + 11 * h + 22 * l) / 451),
      p = h + l - 7 * n + 114;
    return [Math.floor(p / 31) - 1, p % 31 + 1];
  }
  var NAMED = {
    'christmas eve': [11, 24], 'christmas day': [11, 25], christmas: [11, 25], xmas: [11, 25], 'boxing day': [11, 26],
    "new year's eve": [11, 31], 'new years eve': [11, 31], "new year's day": [0, 1], 'new years day': [0, 1], "new year's": [0, 1], 'new years': [0, 1], 'new year': [0, 1],
    halloween: [9, 31], "valentine's day": [1, 14], 'valentines day': [1, 14], 'australia day': [0, 26], 'anzac day': [3, 25],
    "saint patrick's day": [2, 17], "st patrick's day": [2, 17], 'st patricks day': [2, 17], 'independence day': [6, 4], '4th of july': [6, 4], 'fourth of july': [6, 4]
  };
  function day(y, m, d) {
    var x = new Date(Date.UTC(y, m, d));
    return x.getUTCMonth() === m && x.getUTCDate() === d ? x : null;
  }
  function todayOf(now) { return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())); }
  /* A date the way people type one. `dir` settles a date without a year: 1 = the next
     one, -1 = the last one. Slashes are read day first, as in Australia and Britain. */
  function parseDate(text, now, dir) {
    var t = String(text || '').toLowerCase().replace(/[?.!,]+$/, '').replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/g, '$1').replace(/,/g, ' ')
      .replace(/^(?:the|on)\s+/, '').replace(/\s+/g, ' ').trim();
    var today = todayOf(now), m, y, mo;
    if (t === 'today' || t === 'now') return today;
    if (t === 'tomorrow') return new Date(+today + DAY_MS);
    if (t === 'yesterday') return new Date(+today - DAY_MS);
    function settle(month, d, year) {
      if (year != null) return day(year, month, d);
      y = today.getUTCFullYear();
      var x = day(y, month, d);
      if (x && dir > 0 && x < today) x = day(y + 1, month, d);
      if (x && dir < 0 && x > today) x = day(y - 1, month, d);
      return x;
    }
    if ((m = t.match(/^(.*?)(?:\s+(?:of\s+)?(\d{4}))?$/)) && (NAMED[m[1]] || /^easter(?: sunday)?$/.test(m[1]))) {
      if (NAMED[m[1]]) return settle(NAMED[m[1]][0], NAMED[m[1]][1], m[2] ? +m[2] : null);
      y = m[2] ? +m[2] : today.getUTCFullYear(); var e = easter(y), x = day(y, e[0], e[1]);
      if (!m[2] && dir > 0 && x < today) { e = easter(y + 1); x = day(y + 1, e[0], e[1]); }
      return x;
    }
    if ((m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) return day(+m[1], +m[2] - 1, +m[3]);
    if ((m = t.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{2,4})$/))) {
      y = +m[3]; if (y < 100) y += y > 50 ? 1900 : 2000;
      return +m[2] > 12 ? day(y, +m[1] - 1, +m[2]) : day(y, +m[2] - 1, +m[1]);
    }
    var month = function (s) { for (var k = 0; k < 12; k++) if (MONTHS[k] === s || (s.length >= 3 && MONTHS[k].slice(0, s.length) === s)) return k; return -1; };
    if ((m = t.match(/^(\d{1,2})(?: of)? ([a-z]+)(?: (\d{4}))?$/)) && (mo = month(m[2])) >= 0) return settle(mo, +m[1], m[3] ? +m[3] : null);
    if ((m = t.match(/^([a-z]+) (\d{1,2})(?: (\d{4}))?$/)) && (mo = month(m[1])) >= 0) return settle(mo, +m[2], m[3] ? +m[3] : null);
    if ((m = t.match(/^(?:next |this |coming )?([a-z]+)$/)) && DAYS.indexOf(m[1]) >= 0) {
      var ahead = (DAYS.indexOf(m[1]) - today.getUTCDay() + 7) % 7 || 7;
      return new Date(+today + ahead * DAY_MS);
    }
    return null;
  }
  function longDate(d) { return title(DAYS[d.getUTCDay()]) + ' ' + d.getUTCDate() + ' ' + title(MONTHS[d.getUTCMonth()]) + ' ' + d.getUTCFullYear(); }
  function shift(d, n, unitName) {
    if (/^day/.test(unitName)) return new Date(+d + n * DAY_MS);
    if (/^week/.test(unitName)) return new Date(+d + n * 7 * DAY_MS);
    var months = /^year/.test(unitName) ? n * 12 : n;
    var y = d.getUTCFullYear(), m = d.getUTCMonth() + months, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), last)));
  }
  function plural(n, s) { return fmt(n) + ' ' + s + (Math.abs(n) === 1 ? '' : 's'); }
  function ageOn(born, on) {
    var a = on.getUTCFullYear() - born.getUTCFullYear();
    if (on.getUTCMonth() < born.getUTCMonth() || (on.getUTCMonth() === born.getUTCMonth() && on.getUTCDate() < born.getUTCDate())) a--;
    return a;
  }

  function dates(text, now) {
    var t = core(text).toLowerCase().replace(/[?.!\s]+$/, '').replace(/\bwhats\b|\bwhat's\b/g, 'what is').replace(/\btill\b|\bbefore\b/g, 'until').replace(/\s+/g, ' ');
    var today = todayOf(now), m, a, b, n;
    if (/^(?:what (?:is )?(?:the |today'?s )?(?:date|day)(?: is it| today)?(?: today| of the week)?|(?:the )?date(?: today)?|today'?s date|what (?:day|date) is (?:it|today)(?: today)?)$/.test(t)) {
      return fact('dates', 'Today is ' + longDate(today) + '.', [String(today.getUTCDate())]);
    }
    if (/^(?:what (?:is the |the )?time(?: is it)?(?: now| right now)?|what time is it(?: now| right now)?|(?:the )?(?:current )?time(?: now)?)$/.test(t)) {
      var clock = now.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit' });
      return fact('dates', 'The time on this device is ' + clock + ', on ' + longDate(today) + '.', [clock.replace(/\s*[ap]m$/i, '')]);
    }
    if ((m = t.match(/^(?:how (?:many (days|weeks|months)|long)(?: is it| are there| left| is there)? (?:until|to|til)|(days|weeks) until|countdown to) (.+)$/)) && (a = parseDate(m[3], now, 1))) {
      n = Math.round((a - today) / DAY_MS);
      var asked = m[1] || m[2] || 'days';
      if (n < 0) return fact('dates', longDate(a) + ' was ' + plural(-n, 'day') + ' ago.', [fmt(-n)]);
      return fact('dates', 'From today, ' + longDate(today) + ', to ' + longDate(a) + ' is ' + plural(n, 'day')
        + (asked !== 'days' || n >= 21 ? ' (' + Math.floor(n / 7) + ' weeks and ' + plural(n % 7, 'day') + ')' : '') + '.', [fmt(n)]);
    }
    if ((m = t.match(/^(?:how (?:many days|long)(?: has it been| is it| ago was)?|days) (?:since|from) (.+)$/)) && (a = parseDate(m[1], now, -1)) && a <= today) {
      n = Math.round((today - a) / DAY_MS);
      return fact('dates', 'Since ' + longDate(a) + ' it has been ' + plural(n, 'day') + (n > 730 ? ', or ' + ageOn(a, today) + ' full years' : '') + '.', [fmt(n)]);
    }
    if ((m = t.match(/^(?:how many days(?: are there| is it)? |days |(?:what is )?(?:the )?(?:difference|number of days) )(?:between|from) (.+?) (?:and|to|until) (.+)$/)) && (a = parseDate(m[1], now, 0)) && (b = parseDate(m[2], now, 0))) {
      n = Math.abs(Math.round((b - a) / DAY_MS));
      return fact('dates', 'Between ' + longDate(a) + ' and ' + longDate(b) + ' there are ' + plural(n, 'day') + '.', [fmt(n)]);
    }
    if ((m = t.match(/^(?:what|which) (?:day|weekday|day of the week) (?:is|was|will|does|did)(?: it)?(?: be)?(?: on)? (.+?)(?: be| fall(?: on)?| on)*$/)) && (a = parseDate(m[1], now, 1))) {
      return fact('dates', longDate(a).replace(/^(\w+) (.+)$/, '$2 ' + (a < today ? 'was' : 'is') + ' a $1') + '.', [title(DAYS[a.getUTCDay()])]);
    }
    if ((m = t.match(/^(?:what (?:is |will )?(?:the )?(?:date|day)(?: is| will)?(?: it)?(?: be)? ?)?(?:in )?(\d+) (days?|weeks?|months?|years?)(?: (from now|from today|ago|from|after|until) ?(.*))?$/)) && (/^what|^in /.test(t) || m[3])) {
      a = m[4] ? parseDate(m[4], now, 1) : today;
      if (a) {
        n = +m[1] * (m[3] === 'ago' || (m[3] === 'until' && m[4]) ? -1 : 1);
        b = shift(a, n, m[2]);
        return fact('dates', plural(+m[1], m[2].replace(/s$/, '')) + (n < 0 ? ' before ' : ' after ') + longDate(a) + ' is ' + longDate(b) + '.', [String(b.getUTCDate())]);
      }
    }
    if ((m = t.match(/^(?:how old (?:am i|is (?:someone|a person)|would (?:i|someone) be|are you)(?: if)?(?: (?:i was|i'?m|they were|he was|she was|who was))? born|age (?:if|of someone) born)(?: on| in)? (.+)$/))) {
      a = parseDate(m[1], now, -1) || (/^\d{4}$/.test(m[1]) ? null : null);
      if (a && a <= today) return fact('dates', 'Someone born on ' + longDate(a) + ' is ' + ageOn(a, today) + ' today.', [String(ageOn(a, today))]);
      if (/^\d{4}$/.test(m[1])) { n = today.getUTCFullYear() - +m[1]; if (n >= 0 && n < 130) return fact('dates', 'Someone born in ' + m[1] + ' turns ' + n + ' in ' + today.getUTCFullYear() + ', so is ' + (n - 1) + ' or ' + n + ' now.', [String(n)]); }
    }
    if ((m = t.match(/^is (\d{4}) a leap year$/))) {
      n = +m[1]; var leap = (n % 4 === 0 && n % 100 !== 0) || n % 400 === 0;
      return fact('dates', n + ' is ' + (leap ? '' : 'not ') + 'a leap year.', leap ? [] : ['not']);
    }
    return null;
  }

  /* ------------------------------------------------------------- time zones --- */

  var ZONE = {
    utc: 'UTC', gmt: 'UTC', est: 'America/New_York', edt: 'America/New_York', et: 'America/New_York', cst: 'America/Chicago', ct: 'America/Chicago', mst: 'America/Denver',
    pst: 'America/Los_Angeles', pdt: 'America/Los_Angeles', pt: 'America/Los_Angeles', bst: 'Europe/London', cet: 'Europe/Paris', ist: 'Asia/Kolkata', jst: 'Asia/Tokyo',
    aest: 'Australia/Brisbane', aedt: 'Australia/Sydney', awst: 'Australia/Perth', acst: 'Australia/Darwin', nzst: 'Pacific/Auckland', nzt: 'Pacific/Auckland',
    'new york city': 'America/New_York', nyc: 'America/New_York', la: 'America/Los_Angeles', california: 'America/Los_Angeles', 'san francisco': 'America/Los_Angeles', seattle: 'America/Los_Angeles',
    texas: 'America/Chicago', dallas: 'America/Chicago', houston: 'America/Chicago', miami: 'America/New_York', florida: 'America/New_York', boston: 'America/New_York', 'washington dc': 'America/New_York',
    uk: 'Europe/London', england: 'Europe/London', britain: 'Europe/London', scotland: 'Europe/London', france: 'Europe/Paris', germany: 'Europe/Berlin', munich: 'Europe/Berlin', spain: 'Europe/Madrid',
    barcelona: 'Europe/Madrid', italy: 'Europe/Rome', milan: 'Europe/Rome', greece: 'Europe/Athens', ukraine: 'Europe/Kyiv', kyiv: 'Europe/Kyiv', kiev: 'Europe/Kyiv', turkey: 'Europe/Istanbul',
    japan: 'Asia/Tokyo', osaka: 'Asia/Tokyo', korea: 'Asia/Seoul', 'south korea': 'Asia/Seoul', china: 'Asia/Shanghai', beijing: 'Asia/Shanghai', india: 'Asia/Kolkata', delhi: 'Asia/Kolkata', 'new delhi': 'Asia/Kolkata', mumbai: 'Asia/Kolkata',
    thailand: 'Asia/Bangkok', vietnam: 'Asia/Ho_Chi_Minh', philippines: 'Asia/Manila', malaysia: 'Asia/Kuala_Lumpur', bali: 'Asia/Makassar', uae: 'Asia/Dubai', israel: 'Asia/Jerusalem', pakistan: 'Asia/Karachi', iran: 'Asia/Tehran',
    queensland: 'Australia/Brisbane', 'gold coast': 'Australia/Brisbane', nsw: 'Australia/Sydney', canberra: 'Australia/Sydney', victoria: 'Australia/Melbourne', tasmania: 'Australia/Hobart', 'new zealand': 'Pacific/Auckland', wellington: 'Pacific/Auckland', hawaii: 'Pacific/Honolulu', 'south africa': 'Africa/Johannesburg', egypt: 'Africa/Cairo'
  };
  var zonesByCity = null;
  function zoneOf(place) {
    var p = String(place || '').toLowerCase().replace(/[?.!,]+$/, '').replace(/^the\s+/, '').trim();
    if (ZONE[p]) return ZONE[p];
    if (!zonesByCity) {
      zonesByCity = {};
      try { Intl.supportedValuesOf('timeZone').forEach(function (z) { zonesByCity[z.split('/').pop().replace(/_/g, ' ').toLowerCase()] = z; }); } catch (_) {}
    }
    return zonesByCity[p] || null;
  }
  function inZone(date, zone) {
    return new Intl.DateTimeFormat('en-AU', { timeZone: zone, weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }).format(date).replace(/,/g, '').replace(/ at /, ' ');
  }
  function clockIn(date, zone) { return new Intl.DateTimeFormat('en-AU', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(date); }
  function dayIn(date, zone) { return new Intl.DateTimeFormat('en-AU', { timeZone: zone, weekday: 'long', day: 'numeric', month: 'long' }).format(date); }
  /* The moment at which a wall clock in `zone` shows h:min on the given day there. */
  function momentAt(h, min, zone, now) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now).forEach(function (x) { p[x.type] = +x.value; });
    var guess = Date.UTC(p.year, p.month - 1, p.day, h, min);
    for (var k = 0; k < 2; k++) {
      var q = {};
      new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(guess)).forEach(function (x) { q[x.type] = +x.value; });
      guess += Date.UTC(p.year, p.month - 1, p.day, h, min) - Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute);
    }
    return new Date(guess);
  }
  var TIME_IN = /^(?:what(?:'?s| is)?(?: the)? (?:current |local )?time(?: is it)?(?: now| right now)?|(?:the )?(?:current |local )?time(?: now)?|what time is it(?: now| right now)?) (?:in|at|for|over in) (.+?)(?: (?:right )?now| at the moment)?[?.!\s]*$/i;
  function zones(text, now) {
    var t = core(text).replace(/[?.!\s]+$/, ''), m, z, z2, d;
    if ((m = t.match(TIME_IN))) {
      z = zoneOf(m[1]);
      if (z) return fact('time zones', 'In ' + title(m[1]) + ' it is ' + clockIn(now, z) + ' on ' + dayIn(now, z) + '.', [clockIn(now, z).replace(/\s*[ap]m$/i, '')]);
      return { need: 'zone', place: m[1] };
    }
    m = t.match(/^(?:what(?:'?s| is)?\s+|when(?:'?s| is)\s+|convert\s+)?(?:time is\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s+(?:in\s+)?([a-z][a-z .]*?)(?:\s+time)?\s+(?:in|to|into)\s+([a-z][a-z .]*?)(?:\s+time)?$/i);
    if (m && (m[3] || m[2]) && (z = zoneOf(m[4])) && (z2 = zoneOf(m[5]))) {
      var h = +m[1] % 24; if (/pm/i.test(m[3] || '') && h < 12) h += 12; if (/am/i.test(m[3] || '') && h === 12) h = 0;
      d = momentAt(h, +(m[2] || 0), z, now);
      return fact('time zones', clockIn(d, z) + ' in ' + place(m[4]) + ' is ' + clockIn(d, z2) + ' in ' + place(m[5]) + (dayIn(d, z) === dayIn(d, z2) ? ', the same day' : ', on ' + dayIn(d, z2)) + '.', [clockIn(d, z2).replace(/\s*[ap]m$/i, '')]);
    }
    m = t.match(/^(?:what(?:'?s| is) the )?time difference (?:between|from) (.+?) (?:and|to) (.+)$/i);
    if (m && (z = zoneOf(m[1])) && (z2 = zoneOf(m[2]))) {
      var base = Math.floor(+now / 60000) * 60000, off = function (zone) {
        var q = {}; new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(base)).forEach(function (x) { q[x.type] = +x.value; });
        return (Date.UTC(q.year, q.month - 1, q.day, q.hour, q.minute) - base) / 3600000;
      };
      var diff = off(z2) - off(z);
      return fact('time zones', title(m[2]) + ' is ' + (diff === 0 ? 'on the same time as ' : plural(Math.abs(diff), 'hour') + (diff > 0 ? ' ahead of ' : ' behind ')) + title(m[1]) + ' at the moment.', diff ? [fmt(Math.abs(diff))] : []);
    }
    return null;
  }
  function place(s) { return /^[a-z]{2,4}$/i.test(s) && ZONE[s.toLowerCase()] ? s.toUpperCase() : title(s.toLowerCase()); }

  /* ------------------------------------------------------ chance and letters --- */

  function chance(text) {
    var t = core(text), m, n, k;
    var pick = function (max) {
      try { var a = new Uint32Array(1); root.crypto.getRandomValues(a); return a[0] % max; } catch (_) { return Math.floor(Math.random() * max); }
    };
    if (/\b(?:flip|toss)\b.*\bcoin\b|\bcoin\b.*\b(?:flip|toss)\b|^heads or tails/i.test(t) && t.length < 60) { k = pick(2) ? 'heads' : 'tails'; return fact('chance', 'The coin landed on ' + k + '.', [k]); }
    if ((m = t.match(/^roll\s+(?:an?\s+|the\s+)?(?:(\d+)\s*)?(?:d\s*(\d+)|dice|die)\b/i)) || (m = t.match(/^(\d+)\s*d\s*(\d+)$/i))) {
      n = Math.max(1, Math.min(10, +(m[1] || 1))); var faces = Math.max(2, Math.min(1000, +(m[2] || 6))), rolls = [];
      for (k = 0; k < n; k++) rolls.push(1 + pick(faces));
      var total = rolls.reduce(function (a, b) { return a + b; }, 0);
      return fact('chance', 'Rolled ' + n + ' ' + faces + '-sided ' + (n === 1 ? 'die' : 'dice') + ': ' + rolls.join(', ') + (n > 1 ? '. Total ' + total : '') + '.', [String(total)]);
    }
    if ((m = t.match(/\b(?:random number|pick a number|number)\s+(?:between|from)\s+(\d+)\s+(?:and|to)\s+(\d+)/i)) && +m[2] > +m[1]) { k = +m[1] + pick(+m[2] - +m[1] + 1); return fact('chance', 'The random number between ' + m[1] + ' and ' + m[2] + ' is ' + fmt(k) + '.', [fmt(k)]); }
    return null;
  }
  function letters(text) {
    var t = core(text).replace(/[?.!\s]+$/, ''), m, n, w;
    if ((m = t.match(/^how many (?:letter )?["'“‘]?([a-z])["'”’]?(?:'?s)?(?: letters?)?(?: are)?(?: there)? (?:in|does) (?:the word |the name )?["'“‘]?([\p{L}' -]+?)["'”’]?(?: have| contain)?$/iu))) {
      w = m[2]; n = w.toLowerCase().split(m[1].toLowerCase()).length - 1;
      return fact('letters', 'The letter "' + m[1].toLowerCase() + '" appears ' + plural(n, 'time') + ' in "' + w + '" (' + w.split('').join('-') + ').', [String(n)]);
    }
    if ((m = t.match(/^(?:how many (?:letters|characters)(?: are)?(?: there)? in|count the letters in) (?:the word |the name )?["'“‘]?([\p{L}'-]+)["'”’]?$/iu))) {
      n = m[1].replace(/[^\p{L}]/gu, '').length; return fact('letters', '"' + m[1] + '" has ' + plural(n, 'letter') + '.', [String(n)]);
    }
    if ((m = t.match(/^(?:spell|write|say|reverse)(?: the word)? ["'“‘]?([\p{L}'-]+)["'”’]?(?: backwards?| in reverse)?$/iu)) && /revers|backward/i.test(t)) {
      w = Array.from(m[1]).reverse().join(''); return fact('letters', '"' + m[1] + '" backwards is "' + w + '".', [w]);
    }
    if ((m = String(text).match(/^\s*(?:count (?:the )?words|how many words(?: are)?(?: there)?(?: in)?)(?: in)?(?: this| the following)?(?: text)?\s*[:\n]\s*([\s\S]+)$/i))) {
      n = (m[1].match(/\S+/g) || []).length; return fact('letters', 'That text has ' + plural(n, 'word') + ' and ' + fmt(m[1].trim().length) + ' characters.', [fmt(n)]);
    }
    return null;
  }

  function local(text, now) {
    var t = String(text || '');
    if (t.length > 4000) return null;
    now = now || new Date();
    var z = zones(t, now);
    return math(t) || units(t) || dates(t, now) || (z && !z.need ? z : null) || letters(t) || chance(t);
  }

  /* ---------------------------------------------------------------- routing --- */

  var CUR = {
    usd: 'USD', 'us dollars': 'USD', 'us dollar': 'USD', 'american dollars': 'USD', 'american dollar': 'USD', 'us$': 'USD', aud: 'AUD', 'australian dollars': 'AUD', 'australian dollar': 'AUD', 'aussie dollars': 'AUD', 'aussie dollar': 'AUD', a$: 'AUD', au$: 'AUD',
    eur: 'EUR', euro: 'EUR', euros: 'EUR', '€': 'EUR', gbp: 'GBP', 'british pounds': 'GBP', 'pounds sterling': 'GBP', quid: 'GBP', '£': 'GBP', jpy: 'JPY', yen: 'JPY', 'japanese yen': 'JPY', '¥': 'JPY',
    cny: 'CNY', rmb: 'CNY', yuan: 'CNY', inr: 'INR', rupees: 'INR', 'indian rupees': 'INR', cad: 'CAD', 'canadian dollars': 'CAD', 'canadian dollar': 'CAD', nzd: 'NZD', 'new zealand dollars': 'NZD', 'nz dollars': 'NZD', 'kiwi dollars': 'NZD',
    chf: 'CHF', 'swiss francs': 'CHF', sgd: 'SGD', 'singapore dollars': 'SGD', hkd: 'HKD', 'hong kong dollars': 'HKD', krw: 'KRW', won: 'KRW', 'korean won': 'KRW', thb: 'THB', baht: 'THB', idr: 'IDR', rupiah: 'IDR', php: 'PHP', 'philippine pesos': 'PHP',
    myr: 'MYR', ringgit: 'MYR', sek: 'SEK', nok: 'NOK', dkk: 'DKK', pln: 'PLN', zloty: 'PLN', zar: 'ZAR', rand: 'ZAR', mxn: 'MXN', brl: 'BRL', try: 'TRY', lira: 'TRY', ils: 'ILS', shekels: 'ILS'
  };
  var CUR_RE = Object.keys(CUR).concat(['dollars', 'dollar', 'bucks', 'pounds', '\u0024']).sort(function (a, b) { return b.length - a.length; }).map(function (s) { return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'); }).join('|');
  function homeZone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) { return ''; } }
  function currencyCode(s) {
    var k = String(s || '').toLowerCase().trim();
    if (CUR[k]) return CUR[k];
    if (k === 'pounds') return 'GBP';
    if (/^(?:dollars?|bucks|\$)$/.test(k)) return /^Australia\//.test(homeZone()) ? 'AUD' : 'USD';
    return null;
  }
  function currencyArgs(text) {
    var t = core(text).toLowerCase().replace(/[?.!\s]+$/, '').replace(/(\d),(?=\d{3}(?:\D|$))/g, '$1');
    var m, a, b;
    if ((m = t.match(new RegExp('(?:^|\\s)(' + CUR_RE + ')?\\s*(\\d+(?:\\.\\d+)?)\\s*(k|thousand|million|m)?\\s*(' + CUR_RE + ')?\\s+(?:to|in|into|worth in|as)\\s+(' + CUR_RE + ')$')))) {
      if (!m[1] && !m[4]) return null;
      a = currencyCode(m[4] && !/^(?:dollars?|bucks|\$)$/.test(m[4]) ? m[4] : (m[1] && m[1] !== '$' ? m[1] : m[4] || m[1])); b = currencyCode(m[5]);
      if (a === b && /^(?:dollars?|bucks|\$)$/.test(m[4] || m[1])) a = b === 'USD' ? 'AUD' : 'USD';
      var scale = m[3] ? (/^k|thou/.test(m[3]) ? 1e3 : 1e6) : 1;
      return a && b && a !== b ? { amount: +m[2] * scale, from: a, to: b } : null;
    }
    if ((m = t.match(new RegExp('(?:exchange rate|conversion rate|rate)\\b.*?\\b(' + CUR_RE + ')\\s*(?:to|and|/|-|vs|against|for|in)?\\s*(' + CUR_RE + ')\\b')))
      || (m = t.match(new RegExp('^(' + CUR_RE + ')\\s*(?:to|/|vs)\\s*(' + CUR_RE + ')(?:\\s+(?:exchange )?rate)?$')))) {
      a = currencyCode(m[1]); b = currencyCode(m[2]);
      return a && b && a !== b ? { amount: 1, from: a, to: b } : null;
    }
    return null;
  }

  var WEATHER = /\b(?:weather|forecast|temperature|humidity|umbrella|sunny|raining|(?:need|take|bring|wear) (?:a |an |my )?(?:jacket|coat|raincoat|jumper)|how (?:hot|cold|warm|windy|humid)|(?:will|is) it (?:going to |gonna )?(?:be )?(?:rain|raining|snow|snowing|hot|cold|storm|stormy|sunny|windy))\b/i;
  function weatherArgs(text) {
    var t = core(text);
    if (!WEATHER.test(t) || t.length > 140) return null;
    if (/\b(?:temperature of|boiling|melting|sun's|surface|oven|body|history of|what is (?:a |the )?(?:weather|forecast|humidity|temperature)\??$|why|how does|explain|poem|story|song|climate change|weather balloon|underground)\b/i.test(t)) return null;
    var when = (t.match(/\b(today|tonight|tomorrow|this week|next few days|week|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i) || [])[1];
    var m = t.match(/\b(?:in|for|at|near|around)\s+(?!the (?:next|coming|morning|afternoon|evening|week)|(?:the )?weekend|today|tomorrow|tonight|this|next|\d)([\p{L}][\p{L}' .,-]*?)(?=\s+(?:today|tonight|tomorrow|this|next|on|right|now|like|at|over|for|be|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|[?.!]*$)/iu)
      || t.match(/^([\p{L}][\p{L}' .-]*?)\s+(?:weather|forecast)\b/iu);
    var where = m ? m[1].replace(/[\s,]+$/, '').trim() : '';
    if (/^(?:what|what's|whats|how|how's|is|the|my|today'?s?|tomorrow'?s?|current|local|check|get|weather|week|weekend)\b/i.test(where)) where = '';
    return { place: where, when: (when || '').toLowerCase() };
  }

  function defineArgs(text) {
    var t = core(text).replace(/[?.!\s]+$/, ''), m;
    m = t.match(/^(?:define|definition of|meaning of|dictionary)\s+(?:the (?:word|term)\s+)?["'“‘]?([\p{L}][\p{L} '-]{1,40}?)["'”’]?$/iu)
      || t.match(/^(?:what(?:'?s| is) the (?:definition|meaning) of|what does)\s+(?:the (?:word|term)\s+)?["'“‘]?([\p{L}][\p{L} '-]{1,40}?)["'”’]?(?:\s+mean)?$/iu);
    if (!m || (/^what does/i.test(t) && !/\bmean$/i.test(t))) return null;
    var w = m[1].trim().replace(/^(?:a|an|the)\s+/i, '');
    return w.split(/\s+/).length <= 3 && !/^(?:it|that|this|life)$/i.test(w) ? { word: w } : null;
  }

  function newsArgs(text) {
    var t = core(text).replace(/[?.!\s]+$/, '');
    if (!/\b(?:news|headlines|what(?:'?s| is) happening|what happened (?:today|this week)|current events)\b/i.test(t) || t.length > 140) return null;
    if (/\b(?:poem|story|write|fake news|newspaper|news anchor|what is news)\b/i.test(t)) return null;
    var m = t.match(/\b(?:news|headlines|happening|happened)\b.*?\b(?:about|on|in|from|with|regarding|for)\s+(?:the\s+)?(.+?)(?:\s+(?:today|now|right now|this week|lately|recently))?$/i)
      || t.match(/^(?:what(?:'?s| is) the\s+)?(?:the\s+)?(?:any\s+)?(?:latest|recent|todays|today'?s|breaking|top|current)?\s*(.+?)\s+(?:news|headlines)\b/i);
    var topic = m ? m[1].replace(/^(?:the|any|latest|recent|today'?s|breaking|top|current|some|what'?s|is|in|world|global)\s*/i, '').trim() : '';
    topic = topic.replace(/^(?:what(?:'?s| is| are)?|tell me|give me|show me|is there|any|the|in|latest|recent)(?:\s+(?:is|are|in|on|the|any|some|latest|recent|today'?s))*(?:\s+|$)/i, '');
    if (/^(?:the world|world|today|now|news|latest|recent|any|the|what|whats|current|breaking|top)?$/i.test(topic)) topic = '';
    return { topic: topic };
  }

  var FACTS = [
    [/\b(?:highest|tallest|biggest) (?:mountain|peak|point|summit)s? (?:in|of|on)\s+(.+)$/i, 'P610', 'highest point'],
    [/\b(?:population of|how many people (?:live|are|are there) in)\s+(.+)$/i, 'P1082', 'population'],
    [/\bcapital(?: city)? of\s+(.+)$/i, 'P36', 'capital'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:prime minister|premier|chancellor|head of government|mayor|governor) of\s+(.+)$/i, 'P6', 'head of government'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:president|king|queen|monarch|emperor|head of state) of\s+(.+)$/i, 'P35', 'head of state'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:ceo|chief executive|boss) (?:of|at)\s+(.+)$/i, 'P169', 'chief executive'],
    [/\bwhen (?:was|is)\s+(.+?)\s+born$/i, 'P569', 'date of birth'],
    [/\bwhere (?:was|is)\s+(.+?)\s+born$/i, 'P19', 'place of birth'],
    [/\bhow old (?:is|was)\s+(?!the\b|this\b|that\b|my\b)(.+)$/i, 'P569', 'date of birth'],
    [/\bwhen did\s+(.+?)\s+(?:die|pass away)$/i, 'P570', 'date of death'],
    [/\bwhere did\s+(.+?)\s+die$/i, 'P20', 'place of death'],
    [/\bhow did\s+(.+?)\s+die$/i, 'P509|P1196', 'cause of death'],
    [/\bhow (?:tall|high) (?:is|was)\s+(.+)$/i, 'P2048|P2044', 'height'],
    [/\bhow long is (?:the )?(.+ (?:river|bridge|wall|tunnel|canal|railway))$/i, 'P2043', 'length'],
    [/\b(?:when was|what year was)\s+(.+?)\s+(?:founded|established|created|formed|started)$/i, 'P571', 'founded'],
    [/\bwho (?:founded|started|created)\s+(.+)$/i, 'P112|P170|P178', 'founder'],
    [/\bwho (?:invented|discovered)\s+(.+)$/i, 'P61', 'discoverer or inventor'],
    [/\bwho (?:wrote|is the author of|authored)\s+(.+)$/i, 'P50', 'author'],
    [/\bwho (?:sang|sings|sung|performed)\s+(.+)$/i, 'P175', 'performer'],
    [/\bwho composed\s+(.+)$/i, 'P86', 'composer'],
    [/\bwho won\s+(?:the\s+)?(.+)$/i, 'P1346', 'winner'],
    [/\bwho directed\s+(.+)$/i, 'P57', 'director'],
    [/\b(?:who|what company|which company) (?:made|makes|developed|develops)\s+(.+)$/i, 'P178|P176', 'developer'],
    [/\bwho (?:is|was|'s)\s+(.+?)(?:'s)? (?:wife|husband|spouse|married to)$/i, 'P26', 'spouse'],
    [/\b(?:when did|when was|what year did|what year was)\s+(.+?)\s+(?:come out|(?:first )?released?|premiere|published)$/i, 'P577', 'release date'],
    [/\b(?:what|which) (?:is the |are the )?(?:official )?(?:languages?|language) (?:is |are |do (?:they|people) )?(?:spoken in|speak in|of|used in)\s+(.+)$/i, 'P37', 'official language'],
    [/\b(?:what|which) languages? (?:do|does)\s+(.+?)\s+speak$/i, 'P37', 'official language'],
    [/\b(?:what(?:'?s| is) the )?currency (?:of|in|used in|does|do they use in)\s+(.+?)(?: use| have)?$/i, 'P38', 'currency'],
    [/\b(?:what(?:'?s| is) the )?(?:chemical )?symbol (?:of|for)\s+(.+)$/i, 'P246', 'chemical symbol'],
    [/\b(?:what(?:'?s| is) the )?atomic number of\s+(.+)$/i, 'P1086', 'atomic number'],
    [/\bhow many seasons (?:of|does|did|are there of|are in|has)\s+(.+?)(?: have| had| are there| run| got)?$/i, 'P2437', 'number of seasons'],
    [/\bhow many episodes (?:of|does|did|are there of|are there in|are in|has)\s+(.+?)(?: have| had| are there| run| got)?$/i, 'P1113', 'number of episodes'],
    [/\bhow (?:big|large) is\s+(.+)$|\barea of\s+(.+)$/i, 'P2046', 'area']
  ];
  function factArgs(text) {
    var t = core(text).replace(/[?.!\s]+$/, '').replace(/\s+(?:right now|now|today|currently|at the moment)$/i, '');
    if (t.length > 140) return null;
    for (var i = 0; i < FACTS.length; i++) {
      var m = t.match(FACTS[i][0]);
      if (m) {
        var s = (m[1] || m[2] || '').replace(/^["'“‘]|["'”’]$/g, '').replace(/^the\s+(?=(?:telephone|radio|light bulb|car|television|internet|wheel|steam engine|printing press|aeroplane|airplane|computer|camera)$)/i, '').trim();
        if (!s || /^(?:he|she|it|they|him|her|that|this|you|i|we)$/i.test(s) || s.split(/\s+/).length > 9) return null;
        return { subject: s, props: FACTS[i][1].split('|'), label: FACTS[i][2], age: /\bhow old\b/i.test(t) };
      }
    }
    return null;
  }

  /* The plan for a question that holds more than one. A model this small does not plan
     well (tests/live), so the page does it by the shape of the sentence:
       "who wrote Dune and when was it published"        two questions, one after the other
       "when was the author of The Hobbit born"          one fact first, then the question */
  var ROLE = { capital: 'P36', 'capital city': 'P36', author: 'P50', writer: 'P50|P58', director: 'P57', founder: 'P112', inventor: 'P61', creator: 'P170|P178|P112', president: 'P35', 'prime minister': 'P6', king: 'P35', queen: 'P35', ceo: 'P169', composer: 'P86', singer: 'P175', developer: 'P178', birthplace: 'P19', wife: 'P26', husband: 'P26' };
  function inside(text) {
    var t = core(text).replace(/[?.!\s]+$/, '');
    var m = t.match(/^(.+?\b)the (?:current )?(capital city|capital|author|writer|director|founder|inventor|creator|president|prime minister|king|queen|ceo|composer|singer|developer|birthplace|wife|husband) of (?:the (?=film|movie|book|song|novel|game)(?:film|movie|book|song|novel|game) )?(.+?)(\s+(?:born|die|died|live|living|from|located|founded|married|grow up|go to (?:school|university)|win|won|direct|write|have|speak).*)?$/i);
    if (!m || !(m[4] || '').trim() && /^(?:(?:and )?(?:who|what|where)(?:'?s| is| was| are| were)?|tell me|name|give me|find|show me|define)\s*$/i.test(m[1].trim())) return null;
    if (/\b(?:is|are|was|were) $/i.test(m[1]) && !m[4]) return null;
    return { role: m[2].toLowerCase(), subject: m[3].trim(), props: ROLE[m[2].toLowerCase()].split('|'), before: m[1], after: m[4] || '' };
  }
  function split(text) {
    var t = core(text).replace(/[?.!\s]+$/, '');
    if (t.length > 200) return null;
    var m = t.match(/^((?:who|what|when|where|which|how|whats|what's|who's)\b.{4,}?)(?:,? and |, |; |\? (?:and )?)((?:who|what|when|where|which|how|whats|what's|who's)\b.{2,})$/i);
    if (!m) return null;
    var f = factArgs(m[1]), subject = f ? f.subject : (m[1].replace(/^(?:who|what|when|where|which|how)(?:'?s)?\s+(?:is|was|were|are|did|does|do)?\s*(?:the\s+)?/i, '').replace(/\s+(?:born|die|made|released|founded|published|built|located|happen(?:ed)?|start(?:ed)?|end(?:ed)?|come out)$/i, ''));
    var second = m[2], person = /^who\b/i.test(m[1]);
    return { first: m[1], subject: subject, second: function (found) {
      var s = second;
      if (/\bthere\b/i.test(s) && !/\b(?:are|is|were|was) there\b/i.test(s)) s = s.replace(/\b(?:in )?there\b/i, 'in ' + (found || subject));
      else if (/\b(?:he|she|him)\b/i.test(s)) s = s.replace(/\b(?:he|she|him)\b/i, (person && found) || subject);
      else if (/\b(?:his|her)\b/i.test(s)) s = s.replace(/\b(?:his|her)\b/i, ((person && found) || subject) + '’s');
      else if (/\b(?:it|they|them)\b/i.test(s)) s = s.replace(/\b(?:do|does|did) (?:it|they)\b/i, function (x) { return x.split(' ')[0] + ' ' + subject; }).replace(/\b(?:it|they|them)\b/i, subject);
      else if (/\bits\b|\btheir\b/i.test(s)) s = s.replace(/\bits\b|\btheir\b/i, subject + '’s');
      return s;
    } };
  }

  /* "When is my exam?" The answer may be something the reader wrote in an earlier chat, which
     this browser still holds. Finds their own sentence that says it: a statement and not a
     question, about them, sharing the words of the question. The newest wins. `chats` is
     [{ title, said: [{ text, at }] }]. Nothing here goes into a web search. */
  var ABOUT_ME = /\b(?:my|mine|our)\b|\b(?:did|do|have|am|was|had|should) (?:i|we)\b|\b(?:i|we) (?:say|said|tell|told|mention|mentioned|ask|asked|need|have|like|live|work)\b/i;
  function aboutMe(text) {
    var t = String(text || '');
    return t.length < 200 && ABOUT_ME.test(t) && (/\?\s*$/.test(t) || /^(?:what|when|where|who|whose|which|how|did|do|does|is|are|was|am|have|remind me|tell me)\b/i.test(t.trim()));
  }
  function recall(question, chats) {
    if (!aboutMe(question)) return null;
    var skip = /^(?:tell|told|said|say|mention|ask|remind|remember|name|call|again|earlier|before|last|time|chat)$/, base = function (x) { return terms(x).map(function (w) { return w.length > 3 ? w.replace(/s$/, '') : w; }); }, raw = base(question), want = raw.filter(function (w, i) { return !skip.test(w) && raw.indexOf(w) === i; });
    if (!want.length) return null;
    var top = null;
    (chats || []).forEach(function (c) {
      (c.said || []).forEach(function (m) {
        if (!m || !m.text || String(m.text).length > 4000) return;
        sentences(String(m.text)).forEach(function (line) {
          if (line.length > 300 || /\?\s*$/.test(line) || !/\b(?:my|mine|our|i|i['’]m|i['’]ve|we)\b/i.test(line) || /^(?:write|make|create|give|show|find|search|tell|explain|what|when|where|who|how|can|could|please)\b/i.test(line)) return;
          var have = base(line), hit = want.filter(function (w) { return have.indexOf(w) >= 0; }).length;
          if (hit / want.length < 0.6) return;
          if (have.length - hit < 1) return;                     // it says nothing more than the question
          var score = hit / want.length;
          if (!top || score > top.score || (score === top.score && (m.at || 0) >= top.at)) top = { score: score, at: m.at || 0, text: clean(line), title: c.title || 'an earlier chat' };
        });
      });
    });
    return top;
  }

  /* A sum told as a story. The model reads the story and writes one line of arithmetic;
     the page does the arithmetic. */
  var WORDNUM = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, hundred: 100, dozen: 12, half: 2, twice: 2, double: 2, triple: 3, week: 7, weeks: 7, hour: 60, hours: 60 };
  function numbersOf(text) {
    var t = String(text).toLowerCase().replace(/(\d),(?=\d{3})/g, '$1'), out = (t.match(/\d+(?:\.\d+)?/g) || []).map(Number);
    (t.match(/[a-z]+/g) || []).forEach(function (w) { if (WORDNUM[w] && Object.prototype.hasOwnProperty.call(WORDNUM, w)) out.push(WORDNUM[w]); });
    return out;
  }
  function isStorySum(text) {
    var t = String(text || '');
    if (t.length > 700 || !/\bhow (?:many|much|long|old|far|fast)\b|\bwhat(?:'s| is) the (?:total|cost|change|difference|average)\b/i.test(t)) return false;
    var n = numbersOf(t.replace(/\b(?:1[5-9]|20)\d\d\b/g, ' ')).length;
    return n >= 2 && (/[.!,;]\s+\S/.test(t.replace(/(\d)[.,](?=\d)/g, '$1')) || /\beach\b|\bper\b|\bif\b/i.test(t));
  }
  /* Each example says what is asked before the sum. A model this small picks better numbers
     when it has just named the thing it is counting (25 of 40 public sums against 24, and
     fewer that use a number only there to distract). */
  var SUM_SHOTS = [['A bus has 30 people. 11 get off and 4 get on. How many people are on the bus?', '30 - 11 + 4'], ['Sam buys 3 packs of pens with 10 pens in each pack. How many pens are there?', '3 * 10'],
    ['45 kids go in 5 vans, the same number in each van. How many kids are in each van?', '45 / 5'], ['A shop sold 12 cakes and has 7 left. How many cakes did it have at first?', '12 + 7'],
    ['Lena has 20 stickers and Max has 13. How many more stickers does Lena have than Max?', '20 - 13'], ['A shirt costs $15 and a hat costs $8. How much do 2 shirts and 3 hats cost?', '2 * 15 + 3 * 8'],
    ['There are 14 boys and 9 girls in a class with 30 chairs. How many more boys than girls are there?', '14 - 9'], ['Ann had some money. She was given $6 and now has $21. How much did she have at first?', '21 - 6'],
    ['A farm has 8 rows of 12 trees and 5 cows. How many trees are on the farm?', '8 * 12'], ['Ben ate 3 apples and 7 grapes in the morning and 4 apples at night. How many apples did he eat?', '3 + 4'],
    ['72 eggs are packed into boxes. Each box holds 6 eggs. How many boxes are needed?', '72 / 6']];
  function asked(q) { return String(q).split(/[.!,]\s+/).pop().replace(/^How (?:many|much) /i, '').replace(/\?$/, ''); }
  function sumPrompt(text) {
    var out = [{ role: 'system', content: 'Turn the problem into one line of arithmetic. First say in a few words what is asked, then write the arithmetic after an equals sign. Ignore numbers that are not needed.' }];
    SUM_SHOTS.forEach(function (s) { out.push({ role: 'user', content: s[0] }, { role: 'assistant', content: 'Asked: ' + asked(s[0]) + ' = ' + s[1] }); });
    out.push({ role: 'user', content: String(text).slice(0, 700) }); return out;
  }
  /* The story's numbers that count the thing asked about: for "how many pens did he sell",
     the 106 and the 14 in "51 books and 106 pens, then 82 books and 14 pens". */
  function counted(text) {
    var t = String(text).toLowerCase().replace(/(\d),(?=\d{3})/g, '$1'), q = t.match(/\bhow many (?:more |fewer |less |other |of the )?((?:[a-z]+ ){0,2}[a-z]+)/), out = [];
    if (!q || /\bthan\b/.test(t.slice(q.index))) return out;
    var stop = /^(?:did|does|do|are|is|were|was|will|would|can|could|has|have|had|in|on|at|than|more|there|left|of|the|to|he|she|they|it|now|must|should|still|each)$/, name = [];
    q[1].split(' ').some(function (w) { if (stop.test(w)) return true; name.push(w.replace(/(?:es|s)$/, '')); });
    if (!name.length) return out;
    var story = t.slice(0, q.index), re = /(\d+(?:\.\d+)?)((?:\s+[a-z]+){1,4})/g, m;
    while ((m = re.exec(story))) {
      var after = m[2].trim().split(/\s+/).map(function (w) { return w.replace(/(?:es|s)$/, ''); });
      if (name.every(function (n) { return after.indexOf(n) >= 0; })) out.push(Number(m[1]));
    }
    return out;
  }
  /* The model's line, if it is arithmetic made of the problem's own numbers. */
  function readSum(line, text) {
    var rest = String(text).match(/\ball but (\w+)\b/i), left = rest && (WORDNUM[rest[1].toLowerCase()] || Number(rest[1]));
    if (left && /\b(?:left|remain|stay|still)/i.test(text) && numbersOf(text).length === 2) return { expr: String(left), value: left };
    var e = String(line || '').split('\n')[0].replace(/^\s*asked:[^=]*=/i, '').replace(/=.*$/, '').replace(/[×x]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/[$,£€]/g, '').replace(/(\d)\s*%/g, '($1/100)').trim().replace(/\.$/, '');
    if (!/^[\d\s.+*/()-]+$/.test(e) || !/\d/.test(e)) return null;
    var have = numbersOf(text), used = numbersOf(e);
    if (!used.every(function (n) { return have.indexOf(n) >= 0 || n === 100; })) return null;
    if (!/[+*/-]/.test(e.replace(/^-/, ''))) return null;
    var two = e.match(/^(\d+(?:\.\d+)?)\s*([+*/-])\s*(\d+(?:\.\d+)?)$/);
    if (two) {
      var x = Number(two[1]), op = two[2], y = Number(two[3]), of = counted(text);
      /* Two numbers count the thing asked about, and the sum took another one. */
      if (/[+-]/.test(op) && of.length === 2 && of[0] !== of[1] && !(of.indexOf(x) >= 0 && of.indexOf(y) >= 0)) { x = of[0]; y = of[1]; }
      /* No story asks for fewer than none. */
      if (op === '-' && x < y) { var z = x; x = y; y = z; }
      e = x + ' ' + op + ' ' + y;
    }
    try { var v = evaluate(e.replace(/\s+/g, '')); return isFinite(v) ? { expr: e, value: v } : null; } catch (_) { return null; }
  }

  function linkIn(text) {
    var m = String(text || '').match(/\bhttps?:\/\/[^\s<>"'“”]+/i);
    if (!m) return null;
    try {
      var u = new URL(m[0].replace(/[).,;:!?\]]+$/, ''));
      if (u.username || u.password) return null;
      if (/^(?:localhost|.*\.local|.*\.internal|\[.*\]|\d{1,3}(?:\.\d{1,3}){3})$/i.test(u.hostname) || u.hostname.indexOf('.') < 0) return null;
      u.protocol = 'https:';
      return u;
    } catch (_) { return null; }
  }

  /* What a message needs. `before` is the reader's previous message, so "and tomorrow?"
     after a weather question is a weather question. Returns the exact facts already worked
     out here, and the network tools to run if Web is on. */
  function route(text, options) {
    var o = options || {}, now = o.now || new Date(), t = String(text || '').trim();
    var out = { facts: [], net: [] };
    var link = linkIn(t);
    if (link) { out.net.push({ tool: 'read', args: { url: link.href, about: t.replace(/\bhttps?:\/\/\S+/ig, ' ').trim() } }); return out; }
    var here = local(t, now);
    if (here) { out.facts.push(here); return out; }
    var z = t.length < 160 ? zones(t, now) : null;
    if (z && z.need) { out.net.push({ tool: 'zone', args: { place: z.place } }); return out; }
    var a;
    if (t.length > 300) return out;
    if ((a = currencyArgs(t))) { out.net.push({ tool: 'currency', args: a }); return out; }
    if ((a = weatherArgs(t))) { out.net.push({ tool: 'weather', args: a }); return out; }
    if ((a = newsArgs(t))) { out.net.push({ tool: 'news', args: a }); return out; }
    if ((a = codeArgs(t))) { out.net.push({ tool: 'code', args: a }); return out; }
    if ((a = defineArgs(t))) { out.net.push({ tool: 'define', args: a }); return out; }
    if ((a = factArgs(t))) { out.net.push({ tool: 'fact', args: a }); return out; }
    if (o.before && t.length < 60 && /^(?:and|what about|how about|and for|same for|or)\b/i.test(t)) {
      var prev = route(o.before, { now: now });
      var rest = t.replace(/^(?:and\s+)?(?:what about|how about|for|same for|or|and)?\s*(?:in\s+)?/i, '').replace(/[?.!\s]+$/, '');
      var p = prev.net[0];
      if (p && p.tool === 'weather' && rest) {
        var isDay = /^(?:today|tonight|tomorrow|this week|(?:the |this )?weekend|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)$/i.test(rest);
        out.net.push({ tool: 'weather', args: isDay ? { place: p.args.place, when: rest.replace(/^(?:on|the|this)\s+(?!week$)/i, '').toLowerCase() } : { place: rest, when: p.args.when } });
      } else if (p && p.tool === 'currency' && currencyCode(rest)) {
        out.net.push({ tool: 'currency', args: { amount: p.args.amount, from: p.args.from, to: currencyCode(rest) } });
      } else if (p && p.tool === 'fact' && rest) {
        out.net.push({ tool: 'fact', args: Object.assign({}, p.args, { subject: rest }) });
      } else if (prev.facts[0] && prev.facts[0].tool === 'time zones' && zoneOf(rest)) {
        out.facts.push(zones('what time is it in ' + rest, now));
      }
    }
    return out;
  }

  /* ---------------------------------------------------------------- network --- */

  /* The words of a name that tell it apart, with small numbers written one way. */
  var SMALLNUM = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', ii: '2', iii: '3', iv: '4', vi: '6', vii: '7', viii: '8' };
  function nameWords(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]s\b/g, '').replace(/['’.]/g, '').split(/[^a-z0-9]+/)
      .filter(function (w) { return w && !/^(?:the|a|an|of|and|in|on|for|to|movie|film|song|book|novel|album|band|game|video|show|tv|series|city|country|state|town|company|original|first|new)$/.test(w); })
      .map(function (w) { return SMALLNUM[w] || w; });
  }

  function ToolError(message, kind) { var e = new Error(message); e.kind = kind || 'failed'; return e; }
  async function get(url, signal, as, ms) {
    if (signal && signal.aborted) throw new DOMException('Stopped', 'AbortError');
    if (root.navigator && root.navigator.onLine === false) throw ToolError('this device is offline', 'offline');
    var ctl = new AbortController(), late = false;
    var stop = function () { ctl.abort(); };
    if (signal) signal.addEventListener('abort', stop, { once: true });
    var timer = setTimeout(function () { late = true; ctl.abort(); }, ms || NET_MS);
    try {
      var res = await fetch(url, { signal: ctl.signal, mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok) throw ToolError(res.status === 404 ? 'nothing was found' : res.status === 429 ? 'it is limiting requests right now' : 'it answered with an error (' + res.status + ')', res.status === 404 ? 'none' : 'failed');
      return as === 'text' ? await res.text() : await res.json();
    } catch (err) {
      if (signal && signal.aborted) throw new DOMException('Stopped', 'AbortError');
      if (late) throw ToolError('it did not answer in time', 'timeout');
      if (err && err.kind) throw err;
      throw ToolError('it could not be reached from this page', 'network');
    } finally { clearTimeout(timer); if (signal) signal.removeEventListener('abort', stop); }
  }
  var q = encodeURIComponent;

  var SKY = { 0: 'clear', 1: 'mostly clear', 2: 'partly cloudy', 3: 'overcast', 45: 'fog', 48: 'icy fog', 51: 'light drizzle', 53: 'drizzle', 55: 'heavy drizzle', 56: 'freezing drizzle', 57: 'freezing drizzle', 61: 'light rain', 63: 'rain', 65: 'heavy rain', 66: 'freezing rain', 67: 'freezing rain', 71: 'light snow', 73: 'snow', 75: 'heavy snow', 77: 'snow grains', 80: 'light showers', 81: 'showers', 82: 'heavy showers', 85: 'snow showers', 86: 'heavy snow showers', 95: 'thunderstorms', 96: 'thunderstorms with hail', 99: 'thunderstorms with heavy hail' };

  async function findPlace(name, signal) {
    var parts = String(name).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var data = await get('https://geocoding-api.open-meteo.com/v1/search?count=8&language=en&format=json&name=' + q(parts[0]), signal);
    var hits = (data && data.results) || [];
    if (!hits.length) throw ToolError('no place called “' + clean(name).slice(0, 60) + '” was found', 'none');
    if (parts[1]) {
      var want = parts[1].toLowerCase();
      hits.sort(function (x, y) { return score(y) - score(x); });
    }
    function score(h) { return [h.admin1, h.country, h.country_code].some(function (s) { return s && String(s).toLowerCase().indexOf(want) === 0; }) ? 1 : 0; }
    return hits[0];
  }
  function placeName(p) { return [p.name, p.admin1 !== p.name ? p.admin1 : '', p.country].filter(Boolean).map(clean).join(', '); }

  /* A question about code, for Stack Overflow. */
  var CODE_TAG = [[/\bpython\b/i, 'python'], [/\bpandas\b/i, 'pandas'], [/\b(?:javascript|js)\b/i, 'javascript'], [/\btypescript\b/i, 'typescript'], [/\breact(?:\.?js)?\b(?=.*\b(?:component|hooks?|state|props|render|useeffect|usestate)\b)/i, 'reactjs'], [/\bnode(?:\.?js)\b/i, 'node.js'],
    [/\bc\+\+/i, 'c++'], [/\bc#/i, 'c#'], [/\bjava\b/i, 'java'], [/\bphp\b/i, 'php'], [/\bkotlin\b/i, 'kotlin'], [/\brust\b(?=.*\b(?:string|vec|struct|trait|cargo|borrow|error|code|loop|function|crate)\b)/i, 'rust'], [/\bgolang\b/i, 'go'],
    [/\b(?:my)?sql(?:ite)?\b/i, 'sql'], [/\bpostgres(?:ql)?\b/i, 'postgresql'], [/\bcss\b/i, 'css'], [/\bhtml\b/i, 'html'], [/\bgit\b/i, 'git'], [/\bdocker\b/i, 'docker'], [/\bbash\b|\bshell script\b/i, 'bash'], [/\bpowershell\b/i, 'powershell'], [/\bregex\b/i, 'regex'], [/\bvim\b/i, 'vim']];
  function codeArgs(text) {
    var t = core(text).replace(/[?.!\s]+$/, '');
    if (t.length > 200 || /\n/.test(t) || /^how (?:long|big|many|old|tall|heavy|dangerous|fast)\b/i.test(t)) return null;
    var tag = CODE_TAG.filter(function (x) { return x[0].test(t); })[0];
    if (!tag || /^(?:what(?:'?s| is| are)|who|when|where|tell me about|define|why was|history)\b(?!.*\b(?:difference|best way|error|command|syntax)\b)/i.test(t)) return null;
    if (!/^(?:how|why|what|which|is there|can i)\b|\b(?:error|exception|undefined|not working|fails?|fix|convert|remove|check|sort|reverse|merge|delete|rename|undo|read|parse|split|join|loop|count|find|replace|cent(?:er|re))\b/i.test(t)) return null;
    return { q: t.replace(/^(?:how (?:do|can|would|should) (?:i|you|we)|how to|is there a way to|what(?:'?s| is) the (?:best way|command|syntax) (?:to|for))\s+/i, ''), tag: tag[1] };
  }
  /* The text of an answer with its code kept as it was written. The document made here is
     inert: it runs no scripts and loads nothing. */
  function answerText(html, max) {
    if (typeof DOMParser !== 'function') return clean(html).slice(0, max);
    var doc = new DOMParser().parseFromString(String(html || ''), 'text/html'), out = '', code = false;
    Array.prototype.forEach.call(doc.body ? doc.body.children : [], function (n) {
      var pre = n.tagName === 'PRE', t = pre ? n.textContent.replace(/\s+$/, '') : clean(n.textContent);
      if (!t || (out && out.length + t.length > max) || (code && !pre && out.length > max * 0.5)) return;
      if (pre) { t = '\n```\n' + (t.length > max ? t.slice(0, t.lastIndexOf('\n', max)) : t).replace(/<\|[^|>]*\|>/g, ' ') + '\n```\n'; code = true; }
      out += (out && !pre ? ' ' : '') + t;
    });
    return out.trim();
  }

  var NET = {
    code: async function (a, ctx) {
      var api = 'https://api.stackexchange.com/2.3/', tail = '&site=stackoverflow';
      var found = await get(api + 'search/advanced?order=desc&sort=relevance&answers=1&pagesize=8&tagged=' + encodeURIComponent(a.tag) + '&q=' + encodeURIComponent(a.q) + tail, ctx.signal);
      var want = terms(a.q), list = ((found && found.items) || []).filter(function (x) { return x && x.answer_count && x.title; }).map(function (x) {
        var t = terms(clean(x.title)), hit = want.filter(function (w) { return t.indexOf(w) >= 0; }).length;
        return { x: x, score: hit / Math.max(1, want.length) - 0.03 * Math.max(0, t.length - hit) + 0.06 * Math.log10(1 + Math.max(0, x.score || 0)) };
      }).sort(function (p, q) { return q.score - p.score; });
      if (!list.length || list[0].score < 0.45) throw ToolError('no question like this was found there', 'none');
      var top = list[0].x, got = await get(api + 'questions/' + Number(top.question_id) + '/answers?order=desc&sort=votes&pagesize=3&filter=withbody' + tail, ctx.signal);
      var answers = (got && got.items) || [], best = answers.filter(function (x) { return x.is_accepted && x.score * 3 >= answers[0].score; })[0] || answers[0];
      var text = best && answerText(best.body, 420);
      if (!text) throw ToolError('no question like this was found there', 'none');
      return [{ tool: 'code', text: 'An answer on Stack Overflow to “' + clean(top.title) + '”: ' + text, source: { title: clean(top.title), url: 'https://stackoverflow.com/a/' + Number(best.answer_id), source: 'Stack Overflow', text: clean(text) } }];
    },
    weather: async function (a, ctx) {
      var guessed = !a.place;
      var name = a.place || homeZone().split('/').pop().replace(/_/g, ' ');
      if (!name || /^UTC$/i.test(name)) throw ToolError('no place was named, so there is no weather to look up. Name a town or city', 'need');
      var p = await findPlace(name, ctx.signal);
      var imperial = p.country_code === 'US';
      var w = await get('https://api.open-meteo.com/v1/forecast?latitude=' + p.latitude + '&longitude=' + p.longitude
        + '&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=7&timezone=auto'
        + (imperial ? '&temperature_unit=fahrenheit&wind_speed_unit=mph' : ''), ctx.signal);
      var deg = imperial ? '°F' : '°C', speed = imperial ? ' mph' : ' km/h', c = w.current || {}, d = w.daily || {}, days = d.time || [];
      var r = function (n) { return Math.round(Number(n)); };
      var line = function (i) {
        var x = new Date(days[i] + 'T00:00:00Z');
        return (i === 0 ? 'Today' : i === 1 ? 'Tomorrow (' + title(DAYS[x.getUTCDay()]) + ')' : title(DAYS[x.getUTCDay()])) + ': ' + (SKY[d.weather_code[i]] || 'mixed') + ', '
          + 'low of ' + r(d.temperature_2m_min[i]) + deg + ', high of ' + r(d.temperature_2m_max[i]) + deg + ', ' + (d.precipitation_probability_max[i] == null ? '' : r(d.precipitation_probability_max[i]) + '% chance of rain');
      };
      var idx = days.map(function (_, i) { return i; }), when = a.when || '', wd = DAYS.indexOf(when), text = placeName(p) + (guessed ? ' (guessed from this device’s time zone)' : '') + '. ';
      if (!when || /today|tonight/.test(when)) text += 'Now: ' + (SKY[c.weather_code] || 'mixed') + ', ' + r(c.temperature_2m) + deg + ', feels like ' + r(c.apparent_temperature) + deg + ', wind ' + r(c.wind_speed_10m) + speed + ', humidity ' + r(c.relative_humidity_2m) + '%. ' + line(0) + (when ? '' : '. ' + line(1)) + '.';
      else if (when === 'tomorrow') text += line(1) + '.';
      else if (wd >= 0) text += idx.filter(function (i) { return new Date(days[i] + 'T00:00:00Z').getUTCDay() === wd; }).slice(0, 1).map(line).join('') + '.';
      else if (/weekend/.test(when)) text += idx.filter(function (i) { var g = new Date(days[i] + 'T00:00:00Z').getUTCDay(); return g === 0 || g === 6; }).map(line).join('. ') + '.';
      else text += idx.slice(0, 6).map(line).join('. ') + '.';
      return [{ tool: 'weather', text: text, figures: true, source: { title: 'Weather for ' + p.name, url: 'https://open-meteo.com/', source: 'Open-Meteo' } }];
    },
    zone: async function (a, ctx) {
      var p = await findPlace(a.place, ctx.signal), now = ctx.now || new Date();
      return [fact('time zones', 'In ' + placeName(p) + ' it is ' + clockIn(now, p.timezone) + ' on ' + dayIn(now, p.timezone) + '.', [clockIn(now, p.timezone).replace(/\s*[ap]m$/i, '')], { local: false, source: { title: 'Time zone of ' + p.name, url: 'https://open-meteo.com/', source: 'Open-Meteo' } })];
    },
    currency: async function (a, ctx) {
      var d = await get('https://api.frankfurter.dev/v1/latest?base=' + a.from + '&symbols=' + a.to, ctx.signal);
      var rate = d && d.rates && d.rates[a.to];
      if (!rate) throw ToolError('there is no rate for ' + a.from + ' to ' + a.to, 'none');
      var total = a.amount * rate, shown = total.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: total < 1 ? 4 : 2 });
      return [{ tool: 'currency', text: fmt(a.amount) + ' ' + a.from + ' is worth ' + shown + ' ' + a.to + '. That uses the central-bank rate of ' + longDate(new Date(d.date + 'T00:00:00Z')) + '.', exact: [shown], source: { title: a.from + ' to ' + a.to + ' exchange rate', url: 'https://frankfurter.dev/', source: 'Frankfurter' } }];
    },
    define: async function (a, ctx) {
      var d, word = a.word;
      try { d = await get('https://en.wiktionary.org/api/rest_v1/page/definition/' + q(word.replace(/ /g, '_')), ctx.signal); } catch (e) {
        if (e.kind !== 'none' || word === word.toLowerCase()) throw e;
        word = word.toLowerCase(); d = await get('https://en.wiktionary.org/api/rest_v1/page/definition/' + q(word.replace(/ /g, '_')), ctx.signal);
      }
      var lines = [];
      ((d && d.en) || []).slice(0, 3).forEach(function (part) {
        (part.definitions || []).map(function (x) { return clean(x.definition); }).filter(function (s) { return s.length > 3; }).slice(0, 2).forEach(function (s) { lines.push(clean(part.partOfSpeech).toLowerCase() + ': ' + cut(s, 220)); });
      });
      if (!lines.length) throw ToolError('Wiktionary has no English entry for “' + clean(a.word) + '”', 'none');
      return [{ tool: 'dictionary', text: '“' + word + '” — ' + lines.slice(0, 4).join('; '), source: { title: word, url: 'https://en.wiktionary.org/wiki/' + q(word.replace(/ /g, '_')), source: 'Wiktionary' } }];
    },
    fact: async function (a, ctx) {
      /* The first hit is not always the thing meant: "Alien" led with "Alien: Romulus".
         Three likely articles are compared, and the first that has the fact is used. */
      var s = await get('https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=6&prop=pageprops&ppprop=wikibase_item|disambiguation&format=json&origin=*&gsrsearch=' + q(a.subject), ctx.signal);
      var hits = Object.keys((s && s.query && s.query.pages) || {}).map(function (k) { return s.query.pages[k]; }).filter(function (p) { return p.pageprops && p.pageprops.wikibase_item && p.pageprops.disambiguation == null; })
        .sort(function (x, y) { return x.index - y.index; });
      var choose = root.ArchiverBrowserSearch && root.ArchiverBrowserSearch.choosePages;
      if (choose) { var order = choose([hits.map(function (p) { return { title: p.title }; })], a.subject).map(function (p) { return p.title; }); hits.sort(function (x, y) { return order.indexOf(x.title) - order.indexOf(y.title); }); }
      /* The page has to be the thing asked for, not one that mentions it: Alabama and not
         Jefferson County, Alabama; Half-Life 2: Episode Two and not Half-Life 2. */
      var asked = nameWords(a.subject);
      hits.forEach(function (p) {
        var t = nameWords(String(p.title).replace(/\s*\([^)]*\)\s*$/, '')), all = nameWords(p.title);
        p.lost = asked.filter(function (w) { return all.indexOf(w) < 0; }).length; p.more = t.filter(function (w) { return asked.indexOf(w) < 0; }).length;
        /* Beethoven is the composer before he is a film about a dog. */
        p.other = /\([^)]*\)\s*$/.test(p.title) && p.index !== 1 && !terms(p.title.replace(/^.*\(|\)\s*$/g, '')).some(function (w) { return terms(ctx.asked || a.subject).indexOf(w) >= 0; });
      });
      var exact = hits.filter(function (p) { return !p.lost && !p.more && !p.other; }), whole = hits.filter(function (p) { return !p.lost; }).sort(function (x, y) { return x.index - y.index; });
      hits = (exact.length ? exact : whole.length ? whole : hits.filter(function (p) { return p.index === 1 || p.lost < asked.length && p.lost <= 1 && !p.more; })).slice(0, 3);
      if (!hits.length) throw ToolError('no entry for “' + clean(a.subject).slice(0, 60) + '” was found', 'none');
      var e = await get('https://www.wikidata.org/w/api.php?action=wbgetentities&props=claims&format=json&origin=*&ids=' + hits.map(function (p) { return p.pageprops.wikibase_item; }).join('|'), ctx.signal);
      var page = hits[0], id = page.pageprops.wikibase_item, claims = {};
      var live = function (p) {
        var list = (claims[p] || []).filter(function (c) { return c.rank !== 'deprecated' && c.mainsnak && c.mainsnak.datavalue; });
        var best = list.filter(function (c) { return c.rank === 'preferred'; });
        if (best.length) return best;
        var open = list.filter(function (c) { return !(c.qualifiers && c.qualifiers.P582); });
        return open.length ? open : list;
      };
      var prop = null;
      for (var n0 = 0; n0 < hits.length && !prop; n0++) {
        var ent = e && e.entities && e.entities[hits[n0].pageprops.wikibase_item];
        claims = (ent && ent.claims) || {}; prop = a.props.filter(function (p) { return live(p).length; })[0] || null;
        if (prop) { page = hits[n0]; id = page.pageprops.wikibase_item; }
      }
      if (!prop) throw ToolError('Wikidata does not list that for ' + clean(page.title), 'none');
      var found = live(prop), when = function (c) { var x = c.qualifiers && (c.qualifiers.P585 || c.qualifiers.P580); return x && x[0].datavalue ? x[0].datavalue.value.time : ''; };
      if (prop === 'P1082' || prop === 'P6' || prop === 'P35' || prop === 'P169') found = found.sort(function (x, y) { return when(y) > when(x) ? 1 : -1; }).slice(0, 1);
      /* One release or founding date, the first: later ones are other countries and editions. */
      if (/^P5(?:77|71)$/.test(prop) && found.length > 1) found = found.sort(function (x, y) { var a = x.mainsnak.datavalue.value.time, b = y.mainsnak.datavalue.value.time; return a < b ? -1 : a > b ? 1 : 0; }).slice(0, 1);
      var ids = []; found = found.slice(0, 3);
      found.forEach(function (c) { var v = c.mainsnak.datavalue.value; if (v && v.id) ids.push(v.id); if (v && v.unit && /Q\d+$/.test(v.unit)) ids.push(v.unit.match(/Q\d+$/)[0]); });
      var labels = {};
      if (ids.length) {
        var l = await get('https://www.wikidata.org/w/api.php?action=wbgetentities&props=labels&languages=en&format=json&origin=*&ids=' + ids.join('|'), ctx.signal);
        ids.forEach(function (x) { var n = l && l.entities && l.entities[x]; labels[x] = clean(n && n.labels && n.labels.en && n.labels.en.value); });
      }
      var time = function (v) { var m = String(v.time).match(/^([+-])0*(\d+)-(\d\d)-(\d\d)/); if (!m) return ''; var y = m[2] + (m[1] === '-' ? ' BC' : ''); return v.precision >= 11 ? +m[4] + ' ' + title(MONTHS[+m[3] - 1]) + ' ' + y : v.precision === 10 ? title(MONTHS[+m[3] - 1]) + ' ' + y : y; };
      var value = found.map(function (c) {
        var v = c.mainsnak.datavalue.value;
        /* "France men's national association football team" is how Wikidata files it. */
        if (v.id) return labels[v.id].replace(/ (?:men's |women's )?national (?:[a-z]+ ){0,3}team$/, ''); if (v.time) return time(v);
        if (v.amount) return fmt(+v.amount, 2) + (v.unit && labels[(v.unit.match(/Q\d+$/) || [])[0]] ? ' ' + labels[v.unit.match(/Q\d+$/)[0]] + (Math.abs(+v.amount) === 1 ? '' : 's') : '');
        return clean(v.text || v);
      }).filter(Boolean);
      if (!value.length) throw ToolError('Wikidata does not list that for ' + clean(page.title), 'none');
      var asOf = prop === 'P1082' && when(found[0]) ? ' (' + when(found[0]).slice(1, 5) + ')' : '';
      var text = clean(page.title) + ' — ' + a.label + ': ' + value.join(', ') + asOf + '.', exact = [value[0].replace(/ (?:metre|square kilometre)s?$/, '')];
      if (a.age && prop === 'P569') {
        var birth = found[0].mainsnak.datavalue.value, dead = live('P570')[0], b = birth.precision >= 11 && new Date(birth.time.slice(1, 11) + 'T00:00:00Z');
        if (b && !dead) { var years = ageOn(b, todayOf(ctx.now || new Date())); text = clean(page.title) + ' is ' + years + ' years old, born ' + value[0] + '.'; exact = [String(years)]; }
        else if (b && dead && dead.mainsnak.datavalue.value.precision >= 11) { var dd = dead.mainsnak.datavalue.value; years = ageOn(b, new Date(dd.time.slice(1, 11) + 'T00:00:00Z')); text = clean(page.title) + ' was born ' + value[0] + ' and died ' + time(dd) + ', aged ' + years + '.'; exact = [String(years)]; }
      }
      return [{ tool: 'facts', text: text, exact: exact, source: { title: clean(page.title), url: 'https://www.wikidata.org/wiki/' + id, source: 'Wikidata' }, page: page.title,
        entity: found[0].mainsnak.datavalue.value.id ? value[0] : clean(page.title) }];
    },
    /* With no topic: the news list on Wikipedia's front page. With one: the last days of
       Wikipedia's current-events log, whose every line links the newspaper it came from,
       and then recent Hacker News stories, which covers technology. */
    news: async function (a, ctx) {
      var items = [], failed = null, now = ctx.now || new Date(), d, k;
      if (!a.topic) {
        d = await get('https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=Template:In_the_news&format=json&origin=*', ctx.signal, 'json', 10000);
        var pages = (d && d.query && d.query.pages) || {};
        (Object.keys(pages).map(function (x) { return pages[x].extract || ''; })[0] || '').split('\n').forEach(function (line) {
          line = clean(line.replace(/\s*\([^)]*pictured[^)]*\)/gi, ''));
          if (line.length > 25 && items.length < 6) items.push({ tool: 'news', text: cut(line, 260), source: { title: 'In the news', url: 'https://en.wikipedia.org/wiki/Portal:Current_events', source: 'Wikipedia' } });
        });
        if (!items.length) throw ToolError('the news list was empty', 'none');
        items.forEach(function (x, n) { if (n) x.source = null; });
        return items;
      }
      var want = terms(a.topic), days = [];
      for (k = 0; k < 7; k++) { var x = new Date(+now - k * DAY_MS); days.push('Portal:Current events/' + x.getUTCFullYear() + ' ' + title(MONTHS[x.getUTCMonth()]) + ' ' + x.getUTCDate()); }
      try {
        d = await get('https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&formatversion=2&format=json&origin=*&titles=' + days.map(q).join('|'), ctx.signal, 'json', 10000);
        var byTitle = {};
        ((d && d.query && d.query.pages) || []).forEach(function (p) { byTitle[p.title] = p.revisions && p.revisions[0] && p.revisions[0].slots && p.revisions[0].slots.main.content || ''; });
        days.forEach(function (name) {
          (byTitle[name] || '').split('\n').forEach(function (line) {
            if (!/^\*/.test(line) || items.length >= 4) return;
            var ext = line.match(/\[(https?:\/\/[^\s\]]+)\s+\(?([^\])]+)\)?\]/), text = clean(line.replace(/^\*+/, '').replace(/\[https?:[^\]]*\]/g, ' ').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{[^}]*\}\}/g, ' ').replace(/'{2,}/g, ''));
            if (text.length < 40) return;
            var bag = terms(text), hit = want.filter(function (w) { return bag.indexOf(w) >= 0; }).length;
            if (!hit || hit < want.length * 0.6) return;
            items.push({ tool: 'news', text: name.split('/')[1].replace(/^\d+ (\w+) (\d+)$/, '$2 $1') + ': ' + cut(text, 260), source: { title: cut(text, 110), url: (ext && safeUrl(ext[1])) || 'https://en.wikipedia.org/wiki/Portal:Current_events', source: ext ? clean(ext[2]).slice(0, 40) : 'Wikipedia' } });
          });
        });
      } catch (e) { if (e.name === 'AbortError') throw e; failed = e; }
      if (!items.length) {
        try {
          d = await get('https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=12&numericFilters=points%3E10&query=' + q(a.topic), ctx.signal);
          ((d && d.hits) || []).forEach(function (h) {
            var t = clean(h.title), bag = terms(t), u = safeUrl(h.url) || 'https://news.ycombinator.com/item?id=' + h.objectID, when = new Date(h.created_at);
            if (items.length >= 4 || +now - when > 14 * DAY_MS || !want.every(function (w) { return bag.indexOf(w) >= 0; })) return;
            items.push({ tool: 'news', text: when.getUTCDate() + ' ' + title(MONTHS[when.getUTCMonth()]) + ': ' + cut(t, 200), source: { title: cut(t, 110), url: u, source: 'Hacker News' } });
          });
        } catch (e2) { if (e2.name === 'AbortError') throw e2; failed = failed || e2; }
      }
      if (!items.length) throw failed || ToolError('they had nothing recent about “' + clean(a.topic).slice(0, 60) + '”', 'none');
      return items;
    },
    read: async function (a, ctx) {
      var u = new URL(a.url), host = u.hostname.replace(/^www\./, ''), text = '', name = host, m, d;
      if ((m = u.hostname.match(/^([a-z-]+)(?:\.m)?\.wikipedia\.org$/)) && /^\/wiki\//.test(u.pathname)) {
        name = decodeURIComponent(u.pathname.slice(6)).replace(/_/g, ' ');
        d = await get('https://' + m[1] + '.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&origin=*&titles=' + q(name), ctx.signal);
        var pages = (d && d.query && d.query.pages) || {}; text = Object.keys(pages).map(function (k) { return pages[k].extract || ''; })[0] || '';
      } else if (host === 'github.com' && (m = u.pathname.match(/^\/([\w.-]+)\/([\w.-]+)(?:\/blob\/([^/]+)\/(.+))?\/?$/))) {
        name = m[1] + '/' + m[2] + (m[4] ? '/' + m[4] : '');
        text = await get('https://raw.githubusercontent.com/' + m[1] + '/' + m[2] + '/' + (m[4] ? m[3] + '/' + m[4] : 'HEAD/README.md'), ctx.signal, 'text');
      } else if (host === 'news.ycombinator.com' && (m = u.search.match(/[?&]id=(\d+)/))) {
        d = await get('https://hn.algolia.com/api/v1/items/' + m[1], ctx.signal); name = clean(d.title) || 'Hacker News';
        text = name + '.\n\n' + clean(d.text) + '\n\n' + (d.children || []).slice(0, 8).map(function (c) { return clean(c.author) + ' says: ' + cut(clean(c.text), 400); }).join('\n\n');
      } else {
        try { text = await get(u.href, ctx.signal, 'text'); } catch (e) {
          if (e.name === 'AbortError' || e.kind === 'offline') throw e;
          throw ToolError(host + ' does not let another site read its pages. Copy the text and paste it here', 'closed');
        }
        var page = pageText(text); text = page.text; name = page.title || host;
      }
      text = plainMarkdown(String(text || ''));
      if (clean(text).length < 40) throw ToolError('there was no readable text at that address', 'none');
      return [{ tool: 'page', text: '', long: text, about: a.about, source: { title: cut(clean(name), 120), url: a.url, source: host } }];
    }
  };
  function safeUrl(u) { try { var x = new URL(String(u)); return /^https?:$/.test(x.protocol) && !x.username ? x.href : ''; } catch (_) { return ''; } }

  /* A README opens with badges, logos and link lists. Keep the sentences. */
  function plainMarkdown(text) {
    return text.replace(/```[\s\S]*?```/g, '\n').replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<[^>\n]{1,400}>/g, ' ').replace(/^\s*[|:-]{3,}.*$/gm, '').replace(/[*_`]{1,3}/g, '');
  }

  /* HTML to text with the browser's own parser. A document made this way is inert: it
     runs no scripts and loads nothing. */
  function pageText(html) {
    if (!/<[a-z!/]/i.test(html)) return { title: '', text: html };
    if (typeof DOMParser !== 'function') return { title: '', text: clean(html) };
    var doc = new DOMParser().parseFromString(html, 'text/html');
    doc.querySelectorAll('script,style,noscript,template,nav,header,footer,aside,form,svg,iframe,button').forEach(function (n) { n.remove(); });
    var main = doc.querySelector('article') || doc.querySelector('main') || doc.body;
    var blocks = main ? Array.prototype.map.call(main.querySelectorAll('h1,h2,h3,p,li,pre,blockquote,td'), function (n) { return n.textContent.replace(/\s+/g, ' ').trim(); }).filter(function (s) { return s.length > 2; }) : [];
    return { title: (doc.title || '').trim(), text: blocks.length > 2 ? blocks.join('\n') : (main ? main.textContent : '') };
  }

  var NAMES = { weather: 'the weather service', zone: 'the place finder', currency: 'the exchange-rate service', define: 'the dictionary', fact: 'Wikidata', news: 'the news sources', read: 'that page', code: 'Stack Overflow' };

  /* Runs one routed network tool. Never throws except when the reader pressed Stop:
     a tool that fails says what failed, in words the answer can use. */
  async function run(step, ctx) {
    try { return { items: await NET[step.tool](step.args, ctx || {}), failed: null }; } catch (e) {
      if (e && e.name === 'AbortError') throw e;
      return { items: [], failed: { tool: step.tool, name: NAMES[step.tool] || step.tool, kind: (e && e.kind) || 'failed', why: (e && e.message) || 'it failed' } };
    }
  }

  /* -------------------------------------------------------------- passages --- */

  var STOP = /^(?:a|an|the|of|in|on|at|to|for|and|or|is|was|were|are|be|been|being|did|does|do|has|have|had|who|whom|whose|what|where|when|which|why|how|it|its|he|she|his|her|they|them|their|this|that|these|those|with|by|from|about|as|me|my|you|your|i|we|tell|explain|much|many|can|could|would|should|will|there|not|but|if|so|than|then|also|into|page|article|summarise|summarize|summary|say|says|read|name|called|s|t)$/;
  function terms(s) { return (String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[\p{L}\p{N}]+/gu) || []).filter(function (w) { return !STOP.test(w); }).map(stem); }
  function stem(w) {
    if (w.length < 5) return w;
    var x = w.replace(/(?:edly|ing|ed|ies|es|s|ly)$/, '');
    if (x.length > 6) x = x.replace(/([ptsc])ion$/, '$1');              // eruption, invention: erupt, invent
    return x.length > 4 ? x.replace(/([^aeiou])y$/, '$1') : x;           // discovery: discover
  }
  /* The words an article uses for what a question asks. */
  var ALSO = { play: ['starring', 'cast', 'portray', 'role', 'actor', 'voiced'], sing: ['sung', 'vocal', 'recorded', 'song', 'artist'], sang: ['sung', 'vocal', 'recorded', 'artist'], win: ['won', 'winner', 'beat', 'champion', 'title'], end: ['final', 'last', 'ended', 'until'], start: ['began', 'begin', 'first', 'founded'], begin: ['began', 'started', 'first'], made: ['created', 'produced', 'developed', 'manufactur'], make: ['created', 'produced', 'developed', 'manufactur'], live: ['lifespan', 'lived', 'inhabit', 'population'], speak: ['language', 'spoken'], money: ['currency'], big: ['largest', 'area'], biggest: ['largest', 'area'], tall: ['height'], high: ['height', 'elevation'], releas: ['came', 'premier', 'launch', 'published'], com: ['released', 'premier'], old: ['born', 'age'], locat: ['situated', 'lies', 'in'], found: ['established', 'created'], erupt: ['eruption', 'explosion'], sink: ['sank', 'sunk'], fall: ['fell', 'collapse'], marri: ['wife', 'husband', 'spouse'], wife: ['married', 'spouse'], husband: ['married', 'spouse'], climb: ['ascent', 'summit'], caus: ['due', 'led', 'result', 'because', 'fail'], won: ['win', 'winner', 'beat', 'defeat', 'victory', 'champion'], wrote: ['author', 'written', 'novel'], write: ['author', 'novel', 'publish'],
    invent: ['inventor', 'patent', 'develop'], discover: ['discovery'], work: ['transfer', 'convert', 'principl', 'mechanism'], die: ['death', 'died'], born: ['birth'], why: ['because', 'due', 'reason', 'caus', 'scatter'], differ: ['whereas', 'unlike', 'while'] };
  /* An article as short pieces that each make sense alone: one to three sentences of
     prose, or a run of list lines ("Bryan Cranston as Walter White") under its heading. */
  function pieces(text, name, size) {
    var out = [], section = '', lead = true, list = '', most = size || W.piece;
    function put(t) { t = t.trim(); if (t.length >= 12) out.push({ text: t, section: section, page: name || '', lead: lead, at: out.length }); }
    function flush() { if (list) { put(list); list = ''; } }
    String(text || '').split(/\n+/).forEach(function (line) {
      var h = line.match(/^\s*(={2,6})\s*(.*?)\s*\1\s*$/) || line.match(/^\s*(#{1,6})\s+(.*)$/);
      if (h) { flush(); if (out.length || h[1][0] === '=') lead = false; section = clean(h[2]); return; }
      line = line.trim(); if (!line) return;
      if (line.length < 90 && !/[.!?]["”)]*$/.test(line)) {
        if (list && list.length + line.length > most) flush();
        list += (list ? '; ' : '') + line; return;
      }
      flush();
      var run = '';
      sentences(line).forEach(function (s) { if (run && run.length + s.length > most) { put(run); run = ''; } run += s; });
      if (run.trim()) put(run);
    });
    flush();
    return out;
  }
  /* "J. R. R. Tolkien", "St. Helens", "c. 1500" and "3.5" do not end a sentence. */
  function sentences(text) {
    var out = [], from = 0, m, re = /[.!?]+["'”’)\]]*(?=\s|$)/g;
    while ((m = re.exec(text))) {
      var end = m.index + m[0].length, before = text.slice(from, m.index);
      if (m[0][0] === '.' && /(?:^|[\s(."“])(?:[A-Z]|St|Mt|Mr|Mrs|Ms|Dr|Prof|Sr|Jr|vs|No|c|ca|approx|e\.g|i\.e|etc|Inc|Ltd|Co|Lt|Gen|Col|Capt|Sgt|Rev|Fr|U\.S|U\.K)$/.test(before) && /^\s+\S/.test(text.slice(end))) continue;
      out.push(text.slice(from, end)); from = end;
    }
    if (text.slice(from).trim()) out.push(text.slice(from));
    return out;
  }

  /* What an answer has to contain, going by how the question is asked. */
  function wanted(question) {
    var t = ' ' + String(question || '').toLowerCase() + ' ';
    if (/\b(?:who|whose|whom)\b|\bwhat (?:actor|actress|singer|author|player)\b|\bname of the (?:actor|actress|singer|man|woman|guy|girl|person)\b/.test(t)) return 'who';
    if (/\bwhen\b|\b(?:what|which) (?:year|date|day|month|century)\b|\bhow long ago\b/.test(t)) return 'when';
    if (/\bhow (?:many|much|long|tall|high|old|far|fast|big|deep|heavy|wide|large|hot|cold|often)\b|\bwhat (?:age|percentage|percent|temperature|number|size|distance|speed)\b|\bpopulation\b/.test(t)) return 'number';
    if (/\bwhere\b|\b(?:what|which) (?:country|city|state|place|town|continent)\b/.test(t)) return 'where';
    if (/\b(?:why|how (?:do|does|did|is|are|was|were|can|to)|explain|what causes?|what caused|difference)\b/.test(t)) return 'explain';
    return 'what';
  }
  var DATEISH = /\b(?:1\d{3}|20\d\d)\b|\b\d{1,4} (?:BC|AD|BCE|CE)\b|\bAD \d|\b(?:January|February|March|April|May|June|July|August|September|October|November|December) \d|\b\d(?:st|nd|rd|th) century\b/;
  var NAMEISH = /\b[A-Z][\p{L}'’.-]+(?: (?:de|da|van|von|der|of|bin|al|la|le|du|el|Mc|Mac))* [A-Z][\p{L}'’-]+/u;

  /* How much each sign counts. Set by trying many mixes on public questions
     (tests/live/retrieve.mjs), and checked on others. */
  var W = { piece: 220, bm: 1.2, cover: 2, pair: 0.2, section: 0.5, title: 0.9, also: 0.65, type: 1.2, open: 0.5, lead: 0.5, fact: 0.8, prior: 1.2, web: 1.6, floor: 3 };

  /* The best pieces of several texts for one question. Each doc is { name, text, prior,
     facts }; facts are "Label: value" lines from an infobox. A word of the question
     counts wherever the reader would see it: in the piece, in its heading, or in the
     name of its page. */
  function rank(question, docs) {
    var kind = wanted(question), seen = {};
    var want = terms(question).filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; });
    if (kind === 'explain') want = want.filter(function (w) { return w !== 'work' && w !== 'caus'; });
    var extra = {}; want.concat(kind === 'explain' ? ['why'] : []).forEach(function (w) { (ALSO[w] || []).forEach(function (x) { var k = stem(x); if (!seen[k]) extra[k] = 1; }); });
    var all = [];
    docs.forEach(function (d, n) {
      var prior = d.prior == null ? 1 / (n + 1) : d.prior;
      pieces(d.text, d.name).slice(0, 1500).forEach(function (p) { p.prior = prior; p.doc = n; p.web = d.web; if (d.web) p.lead = false; all.push(p); });
      (d.facts || []).forEach(function (f) { all.push({ text: f, section: '', page: d.name, prior: prior, doc: n, lead: false, fact: true, at: 0 }); });
    });
    if (!all.length || !want.length) return all;
    var df = {}, total = 0;
    all.forEach(function (p) { p.bag = {}; var t = terms(p.text); p.len = t.length || 1; total += p.len; p.pairs = {}; t.forEach(function (w, i) { p.bag[w] = (p.bag[w] || 0) + 1; if (i) p.pairs[t[i - 1] + ' ' + w] = 1; }); p.near = {}; terms(p.section).forEach(function (w) { p.near[w] = 1; }); want.forEach(function (w) { if (p.bag[w]) df[w] = (df[w] || 0) + 1; }); });
    var mean = total / all.length, N = all.length, titles = docs.map(function (d) { var o = {}; terms(d.name).forEach(function (w) { o[w] = 1; }); return o; });
    /* "Who first climbed Everest": the sentence on the first ascent, not the many on the
       first from one country. */
    var did = /\bfirst\b/i.test(question) ? want.filter(function (w) { return w !== 'first'; }).concat(Object.keys(extra)) : [];
    var firstTo = did.length ? new RegExp('\\bfirst (?:[\\w-]+ ){0,4}(?:' + did.join('|') + ')', 'i') : null;
    /* How much one word of the question tells: rare in what was read, much; everywhere, little. */
    var idf = {}, sum = 0; want.forEach(function (w) { idf[w] = Math.max(0.15, Math.log(1 + (N - (df[w] || 0) + 0.5) / ((df[w] || 0) + 0.5))); sum += idf[w]; });
    var asked = String(question).toLowerCase(), qt = terms(question), pairs = qt.slice(1).map(function (w, i) { return qt[i] + ' ' + w; });
    all.forEach(function (p) {
      var bm = 0, cover = 0, title = titles[p.doc];
      want.forEach(function (w) {
        if (p.bag[w]) { bm += idf[w] * (p.bag[w] * 2.2) / (p.bag[w] + 1.2 * (0.35 + 0.65 * p.len / mean)); cover += idf[w]; }
        else if (p.near[w]) cover += idf[w] * W.section;
        else if (title[w]) cover += idf[w] * W.title;
      });
      var s = W.bm * bm / Math.max(1, sum) + W.cover * cover / sum, type = 0, also = 0; Object.keys(extra).forEach(function (w) { if (p.bag[w]) also++; }); s += W.also * Math.min(1.5, also);
      if (pairs.length) s += W.pair * pairs.filter(function (x) { return p.pairs[x]; }).length / Math.sqrt(pairs.length);
      if (kind === 'when') type = DATEISH.test(p.text) ? 0.9 : -0.6;
      else if (kind === 'number') type = /\d|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|hundred|thousand|million)\b/i.test(p.text) ? 0.7 : -0.6;
      else if (kind === 'who') { var m = p.text.match(NAMEISH); type = m && asked.indexOf(m[0].toLowerCase()) < 0 ? 0.6 : m ? 0.2 : -0.4; }
      else if (kind === 'where') type = /\b(?:in|at|near|from|of|on) (?:the )?[A-Z]/.test(p.text) ? 0.4 : -0.3;
      else if (kind === 'explain') type = /\b(?:because|due to|caus|result|so that|therefore|when|by)\b/i.test(p.text) ? 0.3 : 0;
      s += W.type * type;
      if (p.lead) s += p.at === 0 ? W.open : W.lead;
      if (firstTo && firstTo.test(p.text)) s += /\bfirst (?:\w+ )?(?:documented|recorded|confirmed|successful|known|reported|people|person|humans?|ascent|to have succeeded)\b/i.test(p.text) ? 1.4 : 0.6;
      if (p.fact) s += cover / sum > 0.75 ? W.fact : -0.5;
      if (p.web) s -= W.web;
      if (p.text.length < 40 && !p.fact) s -= 0.4;
      s += W.prior * p.prior;
      p.score = s;
    });
    return all.sort(function (a, b) { return b.score - a.score || a.doc - b.doc || a.at - b.at; });
  }
  /* The best pieces that fit, no two saying the same, grouped by page, best page first. */
  function best(question, docs, max, most) {
    var list = rank(question, docs), out = [], size = 0, floor = list.length ? list[0].score - W.floor : 0;
    for (var i = 0; i < list.length && out.length < (most || 8); i++) {
      var p = list[i], t = clean(p.text); if (p.score < floor) break;
      if (size && size + t.length > max) { if (max - size < 120) break; continue; }
      var bag = Object.keys(p.bag || {}); if (out.some(function (o) { return o.doc === p.doc && bag.length && bag.filter(function (w) { return o.bag[w]; }).length / bag.length > 0.8; })) continue;
      t = cut(t, max); if (!/[.!?…]['"”’)]*$/.test(t)) t += '.'; out.push({ text: t, doc: p.doc, page: p.page, section: p.section, at: p.at, lead: p.lead, fact: p.fact, score: p.score, bag: p.bag || {} }); size += t.length + 1;
    }
    return out;
  }
  function passages(text, question, max, subject) {
    var doc = { name: subject || '', text: text, prior: 1 };
    if (!terms(question).length) return cut(pieces(text).slice(0, 8).map(function (p) { return clean(p.text); }).join(' '), max);
    var got = best(question, [doc], max);
    if (!got.length) return cut(clean(text), max);
    return got.map(function (p) { return p.text; }).join(' ');
  }

  /* The infobox of a Wikipedia article as "Label: value" lines. Its raw text is the only
     form that has them: the plain-text extract leaves the box out. */
  function infobox(wikitext) {
    var s = String(wikitext || '').replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>/]*\/>/gi, '').replace(/<ref[\s\S]*?<\/ref>/gi, ''), i = s.search(/\{\{\s*(?:infobox|taxobox|speciesbox|automatic taxobox|chembox)/i);
    if (i < 0) return [];
    var depth = 0, link = 0, from = i, parts = [], k;
    for (k = i; k < s.length; k++) {
      var two = s.substr(k, 2);
      if (two === '{{') { depth++; k++; } else if (two === '}}') { depth--; k++; if (!depth) { parts.push(s.slice(from, k - 1)); break; } }
      else if (two === '[[') { link++; k++; } else if (two === ']]') { link--; k++; }
      else if (s[k] === '|' && depth === 1 && link <= 0) { parts.push(s.slice(from, k)); from = k + 1; }
    }
    var out = [];
    parts.slice(1).forEach(function (p) {
      var e = p.indexOf('='); if (e < 0) return;
      var key = p.slice(0, e).trim().toLowerCase(), val = plainWiki(p.slice(e + 1));
      if (!val || val.length > 220 || /image|caption|logo|alt$|^map|coord|website|url|^name$|signature|footnote|_ref|native_name|module|pushpin|embed|color|width|size$|flag|coat|seal|_type$|_note|^lat|^long|onlinesource|homepage|icon|audio|ipa|pronunc/.test(key)) return;
      key = LABEL[key.replace(/\d+$/, '').replace(/[_\s]+$/, '')] || key.replace(/_/g, ' ').replace(/\d+$/, '').trim();
      if (key.length > 1) out.push(key.charAt(0).toUpperCase() + key.slice(1) + ': ' + val);
    });
    return out.slice(0, 45);
  }
  var LABEL = { starring: 'starring, played by', num_seasons: 'number of seasons', num_episodes: 'number of episodes', first_aired: 'first aired', last_aired: 'last aired, ended', birth_date: 'born, birth date', birth_place: 'born in, birthplace', death_date: 'died, death date', death_place: 'died in', death_cause: 'cause of death', released: 'released, came out', release_date: 'released, came out', pub_date: 'published', population_total: 'population', population_estimate: 'population', population_census: 'population', elevation_m: 'height, elevation in metres', elevation_ft: 'height, elevation in feet', length_km: 'length in km', area_total_km2: 'area in km²', area_km2: 'area in km²', official_languages: 'official languages, spoken', currency: 'currency, money', writer: 'written by, writer', author: 'written by, author', director: 'directed by', producer: 'produced by', music: 'music by', composer: 'composed by, music by', artist: 'sung by, artist', spouse: 'married to, spouse', network: 'network, channel', established_date: 'established', opened: 'opened', date: 'date', result: 'result, who won', champion: 'champion, winner', 'champions': 'champion, winner', combatant: 'side', leader_name: 'leader', symbol: 'symbol', inventor: 'invented by', founder: 'founded by', founded: 'founded', developer: 'developed by, made by', manufacturer: 'made by, manufacturer', publisher: 'published by', height_m: 'height in metres', height: 'height', lifespan: 'lifespan', gdp_nominal: 'GDP', term_start: 'in office from', term_end: 'in office until', office: 'office', successor: 'succeeded by', predecessor: 'preceded by' };
  function plainWiki(v) {
    var t = String(v).replace(/<br\s*\/?>/gi, ', ').replace(/\{\{\s*(?:start date|birth date|death date|film date|end date|start date and age|birth date and age|death date and age|birth-date and age|dts)[^|}]*\|([^{}]*)\}\}/gi, function (m, a) {
      var n = a.split('|').filter(function (x) { return /^\s*\d+\s*$/.test(x); }).map(Number); if (!n.length) return a.split('|').filter(function (x) { return x.indexOf('=') < 0; })[0] || '';
      var one = function (y, mo, d) { return (d ? d + ' ' : '') + (mo ? title(MONTHS[mo - 1]) + ' ' : '') + y; };
      return one(n[0], n[1] <= 12 ? n[1] : 0, n[2] <= 31 ? n[2] : 0);
    }).replace(/\{\{\s*(?:convert|cvt)\s*\|([^|}]*)\|([^|}]*)[^}]*\}\}/gi, '$1 $2');
    for (var i = 0; i < 6 && /\{\{[^{}]*\}\}/.test(t); i++) t = t.replace(/\{\{([^{}]*)\}\}/g, function (m, a) {
      var p = a.split('|'), n = p[0].trim().toLowerCase();
      if (/^(?:plainlist|flatlist|hlist|ubl|unbulleted list|plain list|nowrap|small|nobr|lang|native name|start and end dates|abbr|ill|val|formatnum|marriage|url)$|^lang-|list/.test(n)) return p.slice(n === 'lang' ? 2 : 1).filter(function (x) { return !/^\s*[\w-]+\s*=/.test(x); }).slice(0, n === 'marriage' ? 1 : 8).join(', ');
      return ' ';
    });
    return clean(t.replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, ' ').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[https?:\S+\s*([^\]]*)\]/g, '$1').replace(/\s*\n\s*\*+\s*/g, ', ').replace(/'{2,}/g, '').replace(/\{\{|\}\}|\|/g, ' ')).replace(/(?:\s*,\s*)+/g, ', ').replace(/^[,\s]+|[,\s]+$/g, '');
  }

  root.ArkvenTools = {
    local: local, route: route, split: split, inside: inside, isStorySum: isStorySum, sumPrompt: sumPrompt, readSum: readSum, counted: counted, codeArgs: codeArgs, answerText: answerText, aboutMe: aboutMe, recall: recall, pretty: pretty, fmt: fmt, run: run, passages: passages, rank: rank, best: best, pieces: pieces, sentences: sentences, wanted: wanted, infobox: infobox, weights: W, clean: clean, cut: cut, core: core, terms: terms, link: linkIn,
    math: math, units: units, dates: dates, zones: zones, letters: letters, pageText: pageText
  };
})(typeof self !== 'undefined' ? self : this);
