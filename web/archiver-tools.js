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
    [/\b(?:population of|how many people (?:live|are|are there) in)\s+(.+)$/i, 'P1082', 'population'],
    [/\bcapital(?: city)? of\s+(.+)$/i, 'P36', 'capital'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:prime minister|premier|chancellor|head of government|mayor|governor) of\s+(.+)$/i, 'P6', 'head of government'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:president|king|queen|monarch|emperor|head of state) of\s+(.+)$/i, 'P35', 'head of state'],
    [/\bwho(?:'?s| is) (?:the )?(?:current )?(?:ceo|chief executive|boss) (?:of|at)\s+(.+)$/i, 'P169', 'chief executive'],
    [/\bwhen (?:was|is)\s+(.+?)\s+born$/i, 'P569', 'date of birth'],
    [/\bwhere (?:was|is)\s+(.+?)\s+born$/i, 'P19', 'place of birth'],
    [/\bhow old (?:is|was)\s+(?!the\b|this\b|that\b|my\b)(.+)$/i, 'P569', 'date of birth'],
    [/\bwhen did\s+(.+?)\s+(?:die|pass away)$/i, 'P570', 'date of death'],
    [/\bhow (?:tall|high) (?:is|was)\s+(.+)$/i, 'P2048|P2044', 'height'],
    [/\b(?:when was|what year was)\s+(.+?)\s+(?:founded|established|created|formed|started)$/i, 'P571', 'founded'],
    [/\bwho (?:founded|started|created)\s+(.+)$/i, 'P112|P170|P178', 'founder'],
    [/\bwho (?:wrote|is the author of|authored)\s+(.+)$/i, 'P50', 'author'],
    [/\bwho won\s+(?:the\s+)?(.+)$/i, 'P1346', 'winner'],
    [/\bwho directed\s+(.+)$/i, 'P57', 'director'],
    [/\b(?:when did|when was|what year did|what year was)\s+(.+?)\s+(?:come out|released?|premiere)$/i, 'P577', 'release date'],
    [/\b(?:what(?:'?s| is) the )?currency (?:of|in|used in)\s+(.+)$/i, 'P38', 'currency'],
    [/\bhow (?:big|large) is\s+(.+)$|\barea of\s+(.+)$/i, 'P2046', 'area']
  ];
  function factArgs(text) {
    var t = core(text).replace(/[?.!\s]+$/, '').replace(/\s+(?:right now|now|today|currently|at the moment)$/i, '');
    if (t.length > 140) return null;
    for (var i = 0; i < FACTS.length; i++) {
      var m = t.match(FACTS[i][0]);
      if (m) {
        var s = (m[1] || m[2] || '').replace(/^["'“‘]|["'”’]$/g, '').trim();
        if (!s || /^(?:he|she|it|they|him|her|that|this|you|i|we)$/i.test(s)) return null;
        return { subject: s, props: FACTS[i][1].split('|'), label: FACTS[i][2], age: /\bhow old\b/i.test(t) };
      }
    }
    return null;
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

  var NET = {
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
      var s = await get('https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=1&prop=pageprops|info&inprop=url&ppprop=wikibase_item&format=json&origin=*&gsrsearch=' + q(a.subject), ctx.signal);
      var pages = (s && s.query && s.query.pages) || {}, page = pages[Object.keys(pages)[0]], id = page && page.pageprops && page.pageprops.wikibase_item;
      if (!id) throw ToolError('no entry for “' + clean(a.subject).slice(0, 60) + '” was found', 'none');
      var e = await get('https://www.wikidata.org/w/api.php?action=wbgetentities&props=claims&format=json&origin=*&ids=' + id, ctx.signal);
      var claims = (e && e.entities && e.entities[id] && e.entities[id].claims) || {};
      var live = function (p) {
        var list = (claims[p] || []).filter(function (c) { return c.rank !== 'deprecated' && c.mainsnak && c.mainsnak.datavalue; });
        var best = list.filter(function (c) { return c.rank === 'preferred'; });
        if (best.length) return best;
        var open = list.filter(function (c) { return !(c.qualifiers && c.qualifiers.P582); });
        return open.length ? open : list;
      };
      var prop = a.props.filter(function (p) { return live(p).length; })[0];
      if (!prop) throw ToolError('Wikidata does not list that for ' + clean(page.title), 'none');
      var found = live(prop), when = function (c) { var x = c.qualifiers && (c.qualifiers.P585 || c.qualifiers.P580); return x && x[0].datavalue ? x[0].datavalue.value.time : ''; };
      if (prop === 'P1082' || prop === 'P6' || prop === 'P35' || prop === 'P169') found = found.sort(function (x, y) { return when(y) > when(x) ? 1 : -1; }).slice(0, 1);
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

  var NAMES = { weather: 'the weather service', zone: 'the place finder', currency: 'the exchange-rate service', define: 'the dictionary', fact: 'Wikidata', news: 'the news sources', read: 'that page' };

  /* Runs one routed network tool. Never throws except when the reader pressed Stop:
     a tool that fails says what failed, in words the answer can use. */
  async function run(step, ctx) {
    try { return { items: await NET[step.tool](step.args, ctx || {}), failed: null }; } catch (e) {
      if (e && e.name === 'AbortError') throw e;
      return { items: [], failed: { tool: step.tool, name: NAMES[step.tool] || step.tool, kind: (e && e.kind) || 'failed', why: (e && e.message) || 'it failed' } };
    }
  }

  /* -------------------------------------------------------------- passages --- */

  var STOP = /^(?:a|an|the|of|in|on|at|to|for|and|or|is|was|were|are|be|been|did|does|do|has|have|had|who|what|where|when|which|why|how|it|its|he|she|his|her|they|them|their|this|that|these|those|with|by|from|about|as|me|my|you|your|i|we|tell|explain|much|many|can|could|would|should|will|there|not|but|if|so|than|then|also|into|page|article|summarise|summarize|summary|say|says|read)$/;
  function terms(s) { return (String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[\p{L}\p{N}]+/gu) || []).filter(function (w) { return !STOP.test(w); }).map(stem); }
  function stem(w) { return w.length > 4 ? w.replace(/(?:ing|edly|ed|ies|es|s|ly)$/, '') : w; }
  /* The words an article uses for what a question asks. */
  var ALSO = { climb: ['ascent', 'summit'], caus: ['due', 'led', 'result', 'because', 'fail'], won: ['win', 'winner', 'beat', 'defeat', 'victory'], win: ['won', 'beat'], wrote: ['author', 'written', 'novel'], write: ['author', 'novel', 'publish'],
    invent: ['inventor', 'patent', 'develop'], discover: ['discovery'], work: ['transfer', 'convert', 'principl', 'mechanism'], die: ['death', 'died'], born: ['birth'], why: ['because', 'due', 'reason', 'caus', 'scatter'], differ: ['whereas', 'unlike', 'while'] };
  /* The parts of a long text that bear on a question: BM25 over short runs of
     sentences, best first, returned in the order they stand in the text. */
  function passages(text, question, max, subject) {
    var chunks = [], lead = 0;
    String(text || '').split(/\n+/).forEach(function (para) {
      if (!lead && chunks.length && /^==/.test(para)) lead = chunks.length;   // an article's opening ends at its first heading
      para = para.replace(/^=+.*=+$/, '').replace(/^#+\s*/, '').trim();
      if (para.length < 30) return;
      var run = '';
      (para.match(/[^.!?]+(?:[.!?]+["')\]]*(?=\s|$)|[.!?](?=\S)|$)/g) || [para]).forEach(function (s) {
        if (run && run.length + s.length > 420) { chunks.push(run.trim()); run = ''; }
        run += s;
      });
      if (run.trim()) chunks.push(run.trim());
    });
    if (!chunks.length) return cut(clean(text), max);
    chunks = chunks.slice(0, 1200);
    if (!terms(question).length) return cut(chunks.slice(0, 8).map(clean).join(' '), max);
    var want = terms(question).filter(function (w, i, all) { return all.indexOf(w) === i; }), extra = {}, df = {}, bags = chunks.map(function (c) { var b = {}; terms(c).forEach(function (w) { b[w] = (b[w] || 0) + 1; }); want.forEach(function (w) { if (b[w]) df[w] = (df[w] || 0) + 1; }); return b; });
    want.concat(/\bwhy\b/i.test(question) ? ['why'] : []).forEach(function (w) { (ALSO[w] || []).forEach(function (x) { extra[stem(x)] = 1; }); });
    /* "who first climbed": the sentence about the first ascent, not the many about somebody
       who was the first from one country. */
    /* "how does a refrigerator work": the opening explains it, and "work" itself finds
       every factory with Works in its name. */
    var explains = /\bhow (?:do|does|did)\b.*\bworks?\b/i.test(question);
    if (explains && want.length > 1) want = want.filter(function (w) { return w !== 'work'; });
    var did = /\bfirst\b/i.test(question) ? want.filter(function (w) { return w !== 'first'; }).concat(Object.keys(extra)) : [];
    if (did.length && want.length > 1) want = want.filter(function (w) { return w !== 'first'; });
    var oneFact = /^\s*(?:who|when|where|which|what year)\b/i.test(question);
    /* In the article about Everest, the word Everest says nothing about which part to read. */
    var about = {}; if (want.length > terms(subject).length) terms(subject).forEach(function (w) { about[w] = 1; });
    var firstTo = did.length ? new RegExp('\\bfirst (?:\\w+ )?(?:' + did.join('|') + ')', 'i') : null;
    var scored = chunks.map(function (c, i) {
      var s = 0; Object.keys(extra).forEach(function (w) { if (bags[i][w]) s += 0.8; });
      if (/^\s*who\b/i.test(question) && /[A-Z][a-z]+ [A-Z][a-z]+/.test(c)) s += 0.5; want.forEach(function (w) { if (bags[i][w]) s += (about[w] ? 0.25 : 1) * Math.log(1 + (chunks.length - df[w] + 0.5) / (df[w] + 0.5)) * (bags[i][w] * 2.2) / (bags[i][w] + 1.2 * (0.4 + 0.6 * c.length / 300)); });
      if (i < lead) s += explains ? 2.4 : oneFact ? 2 : 1.2;                                  // the opening is the article's own summary
      if (firstTo && firstTo.test(c)) s += /\bfirst (?:documented|recorded|confirmed|successful|known|reported|people|person|humans?)\b/i.test(c) ? 3.5 : 2;
      if (/^\d{1,2} \w+ \d{4}\s*:|^\d{4}\s*:/.test(c)) s -= 2;            // one line of a timeline
      if (/^\s*(?:when|what year)\b/i.test(question) && /\b\d{3,4}\b|\b\d+ (?:AD|BC|CE|BCE)\b|\bAD \d/.test(c)) s += 1.2;
      return { c: c, i: i, s: s + (i === 0 ? 0.6 : i === 1 ? 0.2 : 0) };
    }).sort(function (a, b) { return b.s - a.s || a.i - b.i; });
    /* One fact is wanted: only the parts nearly as good as the best one. */
    var keep = oneFact ? 0.6 : 0.35;
    var out = [], size = 0;
    /* An article opens by saying what the thing is, when and where: that part always goes along. */
    if (lead) { var opening = cut(clean(chunks[0]), Math.floor(max * 0.45)); out.push({ i: 0, c: opening, s: 1e9 }); size = opening.length + 1; }
    for (var k = 0; k < scored.length; k++) {
      var c = clean(scored[k].c); if (!c || (lead && scored[k].i === 0)) continue;
      if (out.length && (size + c.length > max || scored[k].s < scored[0].s * keep)) { if (size + 80 > max || scored[k].s < scored[0].s * keep) break; continue; }
      out.push({ i: scored[k].i, c: cut(c, max) }); size += c.length + 1;
    }
    /* ... and the best one first, because a small model leans on what it reads first. */
    return (oneFact ? out.sort(function (a, b) { return (b.i < lead) - (a.i < lead); }) : out.sort(function (a, b) { return a.i - b.i; })).map(function (x) { return x.c; }).join(' ');
  }

  root.ArkvenTools = {
    local: local, route: route, run: run, passages: passages, clean: clean, cut: cut, core: core, terms: terms, link: linkIn,
    math: math, units: units, dates: dates, zones: zones, letters: letters, pageText: pageText
  };
})(typeof self !== 'undefined' ? self : this);
