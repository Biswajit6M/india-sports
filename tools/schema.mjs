// Checks for the sections in data/content.json.

export const BLOCKS = {
  site: "Site status & What's new",
  events: "Event cards",
  chess: "Chess scorecard",
  indiaWatch: "India watch (tournament tracker)",
  recentWins: "Recent wins"
};
const HISTORY = 15;
const MAX_BYTES = 200_000;

/* ---------- tiny schema checker ---------- */
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const T = {
  str: (max = 600) => ({ kind: "str", max }),
  date: { kind: "date" },
  bool: { kind: "bool" },
  int: { kind: "int" },
  num: { kind: "num" },
  url: { kind: "url" },
  oneOf: (...vals) => ({ kind: "oneOf", vals }),
  arr: (of, max = 200) => ({ kind: "arr", of, max }),
  tuple: (...of) => ({ kind: "tuple", of }),
  obj: (req, opt = {}) => ({ kind: "obj", req, opt })
};

function check(v, s, path, errs) {
  const bad = msg => { errs.push(`${path}: ${msg}`); return undefined; };
  switch (s.kind) {
    case "str": if (typeof v !== "string") return bad("should be text"); if (v.length > s.max) return bad(`longer than ${s.max} characters`); return v.trim();
    case "date": if (typeof v !== "string" || !DATE.test(v) || isNaN(Date.parse(v))) return bad("should be a date like 2026-12-31"); return v;
    case "bool": if (typeof v !== "boolean") return bad("should be true or false"); return v;
    case "dt": if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return bad("should be an India time like 2026-12-09T19:30"); return v;
    case "num": if (typeof v !== "number" || !(v > 0) || v > 24) return bad("should be a number of hours, e.g. 2.5"); return v;
    case "int": if (!Number.isInteger(v) || v < 0 || v > 9999) return bad("should be a whole number"); return v;
    case "url": if (v === "") return v; if (typeof v !== "string" || !/^https:\/\/\S+$/.test(v)) return bad("should start with https://"); return v;
    case "oneOf": if (!s.vals.includes(v)) return bad(`should be one of ${s.vals.map(x => JSON.stringify(x)).join(", ")}`); return v;
    case "arr": {
      if (!Array.isArray(v)) return bad("should be a list");
      if (v.length > s.max) return bad(`has more than ${s.max} items`);
      return v.map((x, i) => check(x, s.of, `${path}[${i + 1}]`, errs));
    }
    case "tuple": {
      if (!Array.isArray(v) || v.length > s.of.length) return bad(`should be a list of up to ${s.of.length} values`);
      return v.map((x, i) => check(x, s.of[i], `${path}[${i + 1}]`, errs));
    }
    case "obj": {
      if (!v || typeof v !== "object" || Array.isArray(v)) return bad("should be an object { }");
      const out = {};
      for (const [k, ks] of Object.entries(s.req)) {
        if (v[k] === undefined || v[k] === null) { bad(`"${k}" is missing`); continue; }
        out[k] = check(v[k], ks, `${path}.${k}`, errs);
      }
      for (const [k, ks] of Object.entries(s.opt)) if (v[k] !== undefined && v[k] !== null) out[k] = check(v[k], ks, `${path}.${k}`, errs);
      const extra = Object.keys(v).filter(k => !(k in s.req) && !(k in s.opt));
      if (extra.length) bad(`unknown field${extra.length > 1 ? "s" : ""} ${extra.map(k => `"${k}"`).join(", ")}`);
      return out;
    }
  }
}

const SCHEMAS = {
  events: T.arr(T.obj(
    { type: T.oneOf("domestic", "intl", "abroad"), sport: T.str(60), name: T.str(140), start: T.date, end: T.date },
    {
      level: T.str(80), venue: T.str(200), note: T.str(400), badge: T.str(40), when: T.str(40), strip: T.date, gamesStart: T.date,
      tba: T.bool, results: T.bool, points: T.arr(T.str(300), 12), winner: T.str(100), dur: T.num,
      sessions: T.arr({ kind: "dt" }, 60),
      sections: T.arr(T.obj({ t: T.str(80), rows: T.arr(T.tuple(T.str(80), T.str(80)), 12) }, { sub: T.str(80) }), 12),
      medals: T.obj({ g: T.int, s: T.int, b: T.int }),
      score: T.obj({ a: T.str(60), b: T.str(60), as: T.int, bs: T.int, after: T.str(80), next: T.str(80) })
    }
  )),
  chess: T.obj(
    { name: T.str(120), start: T.date, end: T.date, venue: T.str(160), a: T.str(60), ac: T.str(40), b: T.str(60), bc: T.str(40),
      games: T.arr(T.tuple(T.str(12), T.oneOf("G", "S", "D", "L", "")), 30) },
    { rest: T.arr(T.str(12), 20), start_time: T.str(80), note: T.str(600) }
  ),
  indiaWatch: T.obj(
    { event: T.str(120), start: T.date, end: T.date, updated: T.str(60),
      seeds: T.arr(T.obj({ ev: T.str(40), p: T.arr(T.tuple(T.str(80), T.int, T.oneOf("in", "out"), T.str(20)), 20) }), 10),
      results: T.arr(T.obj({ win: T.bool, who: T.str(100), vs: T.str(100), score: T.str(60), ev: T.str(120) }), 20) },
    { summary: T.str(160), source: T.url, today: T.arr(T.obj({ who: T.str(100), vs: T.str(100), ev: T.str(120) }), 20), todayNote: T.str(500) }
  ),
  recentWins: T.arr(T.obj(
    { sport: T.str(60), title: T.str(80), text: T.str(300), date: T.date },
    { medal: T.str(20), tone: T.oneOf("g", "s", "b"), where: T.str(80) }
  ), 40),
  site: T.obj(
    { updated: T.str(60), changes: T.arr(T.obj({ d: T.str(12), t: T.str(240) }, { go: T.str(80) }), 40) },
    { maintenance: T.obj({ on: T.bool, title: T.str(80), msg: T.str(300) }) }
  )
};

export function validateBlock(block, value) {
  if (!SCHEMAS[block]) return { ok: false, errors: [`Unknown section "${block}"`] };
  if (JSON.stringify(value ?? null).length > MAX_BYTES) return { ok: false, errors: ["Too large (over 200 KB)"] };
  const errors = [];
  const clean = check(value, SCHEMAS[block], block, errors);
  // Cross-field checks
  const ranges = block === "events" ? (Array.isArray(clean) ? clean : []) : ["chess", "indiaWatch"].includes(block) && clean ? [clean] : [];
  ranges.forEach((e, i) => { if (e && e.start && e.end && e.end < e.start) errors.push(`${block}${block === "events" ? `[${i + 1}]` : ""}: end is before start`); });
  return errors.length ? { ok: false, errors: errors.slice(0, 12) } : { ok: true, value: clean };
}

