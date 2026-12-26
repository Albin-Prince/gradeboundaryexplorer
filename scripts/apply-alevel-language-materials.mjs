// Attaches official language materials (listening audio, transcripts, speaking
// materials and teacher scripts when published) to the A-Level subject pages.
//
// Sources:
//   - Pearson A-Level Algolia export in scripts/.cache/pearson-alevel-all.json
//   - AQA assessment-resources pages (cached in
//     scripts/.cache/aqa-alevel-language-materials.json; refetched with
//     --fetch or when the cache is missing)
//
// The script is deterministic and can run again after build-alevel-papers.mjs.
// It only touches language subject pages, leaves qp/ms/er untouched (except
// moving Paper 3 speaking-material ZIPs out of qp), recalculates document
// counts and rewrites the A-Level index entries for those subjects.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "data", "a-level");
const INDEX = path.join(ROOT, "src", "data", "a-level-papers-index.json");
const PEARSON_RAW = path.join(ROOT, "scripts", ".cache", "pearson-alevel-all.json");
const AQA_CACHE = path.join(ROOT, "scripts", ".cache", "aqa-alevel-language-materials.json");
const EXCEPTIONS_PATH = path.join(ROOT, "src", "data", "materials-exceptions-alevel.json");
const FETCH = process.argv.includes("--fetch");
const SKIP_EXCEPTIONS = process.argv.includes("--no-exceptions");

const MATERIAL_FIELDS = ["audio", "transcript", "speaking", "script"];
const CORE_FIELDS = ["qp", "ms", "er"];
const UA = "GradeExplorer/1.0 (+https://gradeboundaryexplorer.pages.dev)";
const PEARSON_PREFIX = "https://qualifications.pearson.com";

// Current Edexcel A-Level language specifications. `listeningCode` is the
// externally examined component with a listening recording for each subject.
// Only the first six subjects have a separate Paper 3 speaking test.
const EDEXCEL_LANGUAGES = {
  French: {
    slug: "french",
    spec: "9fr0",
    tag: "al16-french",
    listeningCode: "01",
    speakingCode: "03",
  },
  German: {
    slug: "german",
    spec: "9gn0",
    tag: "al16-german",
    listeningCode: "01",
    speakingCode: "03",
  },
  Spanish: {
    slug: "spanish",
    spec: "9sp0",
    tag: "al16-spanish",
    listeningCode: "01",
    speakingCode: "03",
  },
  Chinese: {
    slug: "chinese",
    spec: "9cn0",
    tag: "al17-chinese",
    listeningCode: "01",
    speakingCode: "03",
  },
  Italian: {
    slug: "italian",
    spec: "9in0",
    tag: "al17-italian",
    listeningCode: "01",
    speakingCode: "03",
  },
  Russian: {
    slug: "russian",
    spec: "9ru0",
    tag: "al17-russian",
    listeningCode: "01",
    speakingCode: "03",
  },
  Arabic: {
    slug: "arabic",
    spec: "9aa0",
    tag: "al18-arabic",
    listeningCode: "03",
    speakingCode: null,
  },
  Greek: {
    slug: "greek",
    spec: "9gk0",
    tag: "al18-greek",
    listeningCode: "03",
    speakingCode: null,
  },
  Gujarati: {
    slug: "gujarati",
    spec: "9gu0",
    tag: "al18-gujarati",
    listeningCode: "03",
    speakingCode: null,
  },
  Japanese: {
    slug: "japanese",
    spec: "9ja0",
    tag: "al18-japanese",
    listeningCode: "03",
    speakingCode: null,
  },
  Persian: {
    slug: "persian",
    spec: "9pn0",
    tag: "al18-persian",
    listeningCode: "03",
    speakingCode: null,
  },
  Portuguese: {
    slug: "portuguese",
    spec: "9pg0",
    tag: "al18-portuguese",
    listeningCode: "03",
    speakingCode: null,
  },
  Turkish: {
    slug: "turkish",
    spec: "9tu0",
    tag: "al18-turkish",
    listeningCode: "03",
    speakingCode: null,
  },
  Urdu: { slug: "urdu", spec: "9ur0", tag: "al18-urdu", listeningCode: "03", speakingCode: null },
};

// AQA A-Level language specifications. The listening paper is Paper 1 for the
// three large MFL specifications and Paper 3 for the small-language suite.
// AQA only publishes public Paper 3 speaking candidate materials for the three
// large MFL specifications. Biblical Hebrew (7677) has no public audio.
const AQA_LANGUAGES = {
  7652: {
    subject: "French",
    slug: "french",
    page: "https://www.aqa.org.uk/subjects/french/a-level/french-7652/assessment-resources",
    listeningCode: "1",
    speakingCode: "3",
  },
  7662: {
    subject: "German",
    slug: "german",
    page: "https://www.aqa.org.uk/subjects/german/a-level/german-7662/assessment-resources",
    listeningCode: "1",
    speakingCode: "3",
  },
  7692: {
    subject: "Spanish",
    slug: "spanish",
    page: "https://www.aqa.org.uk/subjects/spanish/a-level/spanish-7692/assessment-resources",
    listeningCode: "1",
    speakingCode: "3",
  },
  7637: {
    subject: "Bengali",
    slug: "bengali",
    page: "https://www.aqa.org.uk/subjects/bengali/a-level/bengali-7637/assessment-resources",
    listeningCode: "3",
    speakingCode: null,
  },
  7682: {
    subject: "Panjabi",
    slug: "panjabi",
    page: "https://www.aqa.org.uk/subjects/panjabi/a-level/panjabi-7682/assessment-resources",
    listeningCode: "3",
    speakingCode: null,
  },
  7687: {
    subject: "Polish",
    slug: "polish",
    page: "https://www.aqa.org.uk/subjects/polish/a-level/polish-7687/assessment-resources",
    listeningCode: "3",
    speakingCode: null,
  },
  7672: {
    subject: "Modern Hebrew",
    slug: "modern-hebrew",
    page: "https://www.aqa.org.uk/subjects/hebrew-modern/a-level/hebrew-modern-7672/assessment-resources",
    listeningCode: "3",
    speakingCode: null,
  },
  7677: {
    subject: "Biblical Hebrew",
    slug: "biblical-hebrew",
    page: "https://www.aqa.org.uk/subjects/hebrew-(biblical)/a-level/hebrew-(biblical)-7677/assessment-resources",
    listeningCode: null,
    speakingCode: null,
  },
};

const OCR_LANGUAGES = [
  { subject: "Classical Greek", slug: "classical-greek" },
  { subject: "Latin", slug: "latin" },
];

const MONTHS = {
  JAN: "January",
  FEB: "February",
  MAR: "March",
  APR: "April",
  MAY: "May",
  JUN: "June",
  JUNE: "June",
  JUL: "July",
  AUG: "August",
  SEP: "September",
  OCT: "October",
  NOV: "November",
  DEC: "December",
};

function isOfficialUrl(url) {
  if (typeof url !== "string" || !url.startsWith("https://")) return false;
  try {
    const parsed = new URL(url);
    if (parsed.username || parsed.password) return false;
    if (parsed.hostname === "qualifications.pearson.com") {
      return (
        parsed.pathname.startsWith("/content/dam/pdf/") && !/\/secure\//i.test(parsed.pathname)
      );
    }
    if (parsed.hostname === "cdn.sanity.io") {
      return parsed.pathname.startsWith("/files/p28bar15/");
    }
    return false;
  } catch {
    return false;
  }
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, value, pretty = false) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, pretty ? 2 : undefined));
}

function seriesId(month, year) {
  return `${year}-${month.toLowerCase()}`;
}

function pearsonSeriesId(raw) {
  const m = String(raw ?? "").match(/^(January|June|November|October|March)-(\d{4})$/);
  if (!m) return null;
  return seriesId(m[1], Number(m[2]));
}

function pearsonCode(hit, fileName, unitCode, spec) {
  // Prefer the paper number directly after the specification code, e.g.
  // 9FR0_01_recording... or 2010_9AA0_03.mp3. Older files put the year first,
  // so the unit tag is the fallback. Legacy exemplar transcripts in 2019 use
  // Unit-1 for Paper 1 (01).
  const specCode = spec
    ? fileName.match(new RegExp(`${spec}[-_ ]?(\\d{1,2})(?=[-_. ])`, "i"))
    : null;
  const rawCode = specCode ? specCode[1] : unitCode;
  return rawCode ? rawCode.padStart(2, "0") : null;
}

function addAssignment(map, key, field, url, rank = 0) {
  if (!isOfficialUrl(url)) return;
  const existing = map.get(key) ?? {};
  const current = existing[`_${field}`];
  if (!current || rank < current.rank) {
    existing[field] = url;
    existing[`_${field}`] = { rank, url };
  }
  map.set(key, existing);
}

/* ----------------------------- Edexcel ---------------------------------- */

function buildEdexcelAssignments() {
  const raw = readJson(PEARSON_RAW);
  const map = new Map();

  for (const hit of raw) {
    const cats = hit.category ?? [];
    const url = hit.url?.startsWith("http") ? hit.url : `${PEARSON_PREFIX}${hit.url ?? ""}`;
    if (!isOfficialUrl(url)) continue;
    const subject = cats
      .find((cat) => cat.startsWith("Pearson-UK:Qualification-Subject/"))
      ?.split("/")
      .pop();
    const cfg = EDEXCEL_LANGUAGES[subject];
    if (!cfg) continue;
    if (!cats.includes(`Pearson-UK:Specification-Code/${cfg.tag}`)) continue;

    const series = pearsonSeriesId(
      cats
        .find((cat) => cat.startsWith("Pearson-UK:Exam-Series/"))
        ?.split("/")
        .pop(),
    );
    if (!series) continue;
    const file = decodeURIComponent(url.split("/").pop() ?? "");
    const fileLower = file.toLowerCase();
    const title = String(hit.title ?? "");
    const docType = (
      cats
        .find((cat) => cat.startsWith("Pearson-UK:Document-Type/"))
        ?.split("/")
        .pop() ?? ""
    ).toLowerCase();
    const unit =
      cats
        .find((cat) => cat.startsWith("Pearson-UK:Unit/"))
        ?.split("/")
        .pop() ?? "";
    const unitCode = (() => {
      const m = unit.match(/^(?:Paper|Unit)-(\d+)$/i);
      return m ? m[1].padStart(2, "0") : null;
    })();
    const ext = (fileLower.match(/\.([a-z0-9]+)$/)?.[1] ?? "").toLowerCase();
    const hasCurrentSpec = fileLower.includes(cfg.spec);

    // Listening recordings: MP3 files or official recording ZIP packs. A few
    // series (for example October 2020 and Chinese June 2019) are tagged by
    // Pearson as exemplar recordings; those MP3 files are still the official
    // Paper 1 listening recordings for the series. WAV exemplar recordings are
    // not linked in the MP3 audio field.
    const isListeningDoc = docType === "listening-examinations-mp3";
    const isExemplarRecording = docType === "exemplar-materials-speaking-recordings";
    if (
      (isListeningDoc || isExemplarRecording) &&
      (ext === "mp3" || (isListeningDoc && ext === "zip")) &&
      hasCurrentSpec &&
      cfg.listeningCode
    ) {
      const code = pearsonCode(hit, file, unitCode, cfg.spec);
      if (code === cfg.listeningCode) {
        // Chinese publishes Mandarin and Cantonese recordings. The data model
        // holds one audio link, so link the Mandarin recording.
        if (subject === "Chinese" && /cantonese/i.test(`${file} ${title}`)) continue;
        const rank =
          (isListeningDoc ? 0 : 5) + (ext === "mp3" ? 0 : 10) + (/tracked/i.test(file) ? 1 : 0);
        addAssignment(map, `${cfg.slug}|${series}|${code}`, "audio", url, rank);
      }
    }

    // Paper 3 speaking-material ZIPs (Booklet and Exam-support records).
    if (
      cfg.speakingCode &&
      unitCode === cfg.speakingCode &&
      ext === "zip" &&
      (docType === "booklet" || docType === "exam-support") &&
      /speaking|booklet|exam materials/i.test(`${title} ${file}`) &&
      !/modified/i.test(title)
    ) {
      addAssignment(map, `${cfg.slug}|${series}|${unitCode}`, "speaking", url, 0);
    }

    // Listening transcripts: only records explicitly labelled as transcripts
    // for the current specification code.
    if (
      ext === "pdf" &&
      hasCurrentSpec &&
      cfg.listeningCode &&
      /\btranscript\b/i.test(`${title} ${file}`) &&
      !/specimen|sample/i.test(title)
    ) {
      const code = pearsonCode(hit, file, unitCode, cfg.spec);
      if (code && code === cfg.listeningCode) {
        addAssignment(map, `${cfg.slug}|${series}|${code}`, "transcript", url, 0);
      }
    }

    // Teacher scripts, only if Pearson explicitly labels a file as one.
    if (
      ext === "pdf" &&
      hasCurrentSpec &&
      /\bteacher(?:'s)?\s+script\b/i.test(`${title} ${file}`) &&
      !/\btranscript\b/i.test(`${title} ${file}`)
    ) {
      const code = pearsonCode(hit, file, unitCode, cfg.spec);
      if (code) addAssignment(map, `${cfg.slug}|${series}|${code}`, "script", url, 0);
    }
  }

  return map;
}

/* ------------------------------ AQA ------------------------------------- */

function parseAqaAssets(html) {
  const text = html.split('\\"').join('"').split("\\/").join("/");
  const re =
    /"originalFilename":"([^"]+)"[\s\S]{0,1200}?"url":"(https:\/\/cdn\.sanity\.io\/files\/[^"]+)"/gi;
  const assets = [];
  const seen = new Set();
  let m;
  while ((m = re.exec(text))) {
    if (seen.has(m[2])) continue;
    seen.add(m[2]);
    assets.push({ filename: m[1], url: m[2] });
  }
  return assets
    .filter((asset) => isOfficialUrl(asset.url))
    .sort((a, b) => a.url.localeCompare(b.url));
}

async function fetchAqaPage(entry) {
  const res = await fetch(entry.page, {
    headers: { "user-agent": UA, accept: "text/html" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`${entry.page} -> ${res.status}`);
  return parseAqaAssets(await res.text());
}

async function loadAqaPage(code, entry, cache) {
  const cached = cache.pages?.[code];
  if (cached?.assets?.length && !FETCH) return cached;
  try {
    const assets = await fetchAqaPage(entry);
    return { subject: entry.subject, page: entry.page, assets };
  } catch (error) {
    if (cached?.assets?.length) {
      console.warn(
        `warning: ${entry.subject} AQA page fetch failed; using cache (${error.message})`,
      );
      return cached;
    }
    throw error;
  }
}

function parseAqaFilename(asset) {
  const m = asset.filename.match(/^AQA-(\d{4})(\d)-(.+)\.([A-Za-z0-9]+)$/i);
  if (!m) return null;
  const code = m[1];
  const paper = m[2];
  const tokens = m[3].toUpperCase().split("-");
  const ext = m[4].toLowerCase();
  const seriesToken = tokens.find((token) => {
    const sm = token.match(/^([A-Z]{3,4})(\d{2})$/);
    return Boolean(sm && MONTHS[sm[1]]);
  });
  let series = null;
  if (seriesToken) {
    const sm = seriesToken.match(/^([A-Z]{3,4})(\d{2})$/);
    series = seriesId(MONTHS[sm[1]], 2000 + Number(sm[2]));
  }
  return {
    code,
    paper,
    tokens,
    tokenText: tokens.join("-"),
    ext,
    series,
    filename: asset.filename,
    url: asset.url,
  };
}

function buildAqaAssignments(pagesByCode) {
  const map = new Map();
  for (const [code, entry] of Object.entries(AQA_LANGUAGES)) {
    const assets = (pagesByCode[code]?.assets ?? []).map(parseAqaFilename).filter(Boolean);
    for (const asset of assets) {
      if (asset.code !== code || !asset.series) continue;
      const key = `${entry.slug}|${asset.series}|${asset.paper}`;

      if (entry.listeningCode && asset.paper === entry.listeningCode) {
        const isSound =
          asset.tokens.includes("SF") ||
          asset.tokens.includes("SOUND") ||
          asset.tokens.includes("SSF");
        if (isSound && (asset.ext === "mp3" || asset.ext === "zip")) {
          // Prefer the untracked MP3 over a tracked ZIP pack.
          const rank =
            (asset.ext === "mp3" ? 0 : 10) +
            (asset.tokens.includes("TRACKED") ? 1 : 0) +
            (asset.tokens.includes("SSF") ? 5 : 0);
          addAssignment(map, key, "audio", asset.url, rank);
        }
        if (asset.ext === "pdf" && asset.tokens.includes("TR")) {
          addAssignment(map, key, "transcript", asset.url, 0);
        }
      }

      if (entry.speakingCode && asset.paper === entry.speakingCode) {
        const modified = asset.tokens.some((token) => token.startsWith("MQP"));
        const candidate =
          asset.tokens.includes("CM") ||
          (asset.tokens.includes("C") && asset.tokens.includes("CARDS"));
        if (
          asset.ext === "pdf" &&
          candidate &&
          !modified &&
          !asset.tokens.includes("TN") &&
          !asset.tokens.includes("EX")
        ) {
          addAssignment(map, key, "speaking", asset.url, 0);
        }
      }
    }
  }
  return map;
}

async function buildAqaMaterialData() {
  let cache = { pages: {} };
  if (fs.existsSync(AQA_CACHE)) {
    try {
      cache = readJson(AQA_CACHE);
      if (!cache.pages) cache.pages = {};
    } catch {
      cache = { pages: {} };
    }
  }
  const pages = {};
  for (const [code, entry] of Object.entries(AQA_LANGUAGES)) {
    pages[code] = await loadAqaPage(code, entry, cache);
  }
  writeJson(AQA_CACHE, { pages }, true);
  return pages;
}

/* ----------------------------- Applying --------------------------------- */

function countDocuments(paper) {
  return [...CORE_FIELDS, ...MATERIAL_FIELDS].reduce(
    (count, field) => count + Number(Boolean(paper[field])),
    0,
  );
}

function resetRowMaterials(data) {
  for (const series of data.series ?? []) {
    for (const row of series.papers ?? []) {
      // Re-running the script after a speaking ZIP moved out of qp: restore
      // qp first so the assignment applies idempotently.
      if (
        !row.qp &&
        typeof row.speaking === "string" &&
        /\.zip$/i.test(row.speaking) &&
        /speaking|booklet|exam-materials/i.test(row.speaking)
      ) {
        row.qp = row.speaking;
      }
      for (const field of MATERIAL_FIELDS) delete row[field];
    }
  }
}

function applyRowAssignments(data, assignments, prefix) {
  let applied = 0;
  for (const series of data.series ?? []) {
    for (const row of series.papers ?? []) {
      const entry = assignments.get(`${prefix}|${series.id}|${row.code}`);
      if (!entry) continue;
      for (const field of MATERIAL_FIELDS) {
        if (entry[field]) {
          row[field] = entry[field];
          applied += 1;
        }
      }
      if (entry.speaking && row.qp === entry.speaking) row.qp = null;
      // Paper 3 speaking-material ZIPs belong in the speaking field, not qp.
      if (
        entry.speaking &&
        typeof row.qp === "string" &&
        /\.zip$/i.test(row.qp) &&
        /speaking|booklet|exam-materials/i.test(row.qp)
      ) {
        row.qp = null;
      }
    }
  }
  return applied;
}

function recomputeCounts(data) {
  let papers = 0;
  let documents = 0;
  for (const series of data.series ?? []) {
    papers += series.papers.length;
    for (const row of series.papers) documents += countDocuments(row);
  }
  data.counts = {
    series: data.series.length,
    papers,
    documents,
  };
}

/* --------------------------- Exceptions --------------------------------- */

function materialRows(data, field, code) {
  const rows = [];
  for (const series of data.series ?? []) {
    for (const row of series.papers ?? []) {
      if (code && row.code !== code) continue;
      if (!code) continue;
      if (!row[field]) rows.push(`${series.label} ${row.label}`);
    }
  }
  return rows;
}

function allRows(data) {
  let total = 0;
  for (const series of data.series ?? []) total += series.papers?.length ?? 0;
  return total;
}

function pushException(list, entry) {
  list.push({
    level: "AL",
    board: entry.board,
    subject: entry.subject,
    material: entry.material,
    reason: "not published by the board",
    missingRows: entry.missingRows,
    ...(entry.missingSeries?.length ? { missingSeries: entry.missingSeries } : {}),
    note: entry.note,
  });
}

function buildExceptions(touchedData) {
  const exceptions = [];

  for (const [board, data, cfg] of touchedData) {
    const subject = data.subject ?? cfg.subject;
    if (board === "Edexcel") {
      const listeningCode = cfg.listeningCode;
      const speakingCode = cfg.speakingCode;

      if (listeningCode) {
        const missingAudio = materialRows(data, "audio", listeningCode);
        if (missingAudio.length) {
          const wavOnly = missingAudio.some((row) => /June 2019/.test(row));
          pushException(exceptions, {
            board,
            subject,
            material: "audio",
            missingRows: missingAudio.length,
            missingSeries: missingAudio,
            note:
              `Pearson does not list a public MP3 or recording ZIP for these ${listeningCode === "01" ? "Paper 1" : "Paper 3"} rows in its public exam-materials index. Where a recording is published, this page links the official MP3 (or the official recording ZIP pack when no MP3 is published).` +
              (wavOnly
                ? " For June 2019 Pearson publishes only WAV exemplar recordings, which are not linked in the MP3 audio field."
                : ""),
          });
        }
        const missingTranscript = materialRows(data, "transcript", listeningCode);
        if (missingTranscript.length) {
          pushException(exceptions, {
            board,
            subject,
            material: "transcript",
            missingRows: missingTranscript.length,
            missingSeries: missingTranscript,
            note: "Pearson publishes listening transcripts for only part of this specification's public series; no transcript is listed in its public exam-materials index for these rows.",
          });
        }
      }

      if (speakingCode) {
        const missingSpeaking = materialRows(data, "speaking", speakingCode);
        if (missingSpeaking.length) {
          pushException(exceptions, {
            board,
            subject,
            material: "speaking",
            missingRows: missingSpeaking.length,
            missingSeries: missingSpeaking,
            note: "Pearson publishes this Paper 3 speaking material as a ZIP pack for 2023-2025 (linked here). For earlier series the candidate booklet is published as a PDF question paper (linked under QP), and no separate speaking-materials ZIP is published.",
          });
        }
      } else {
        pushException(exceptions, {
          board,
          subject,
          material: "speaking",
          missingRows: 0,
          note: "Pearson publishes no speaking materials for this specification in its public exam-materials index.",
        });
      }

      pushException(exceptions, {
        board,
        subject,
        material: "script",
        missingRows: allRows(data),
        note: "Pearson publishes no teacher scripts publicly for this specification.",
      });
      continue;
    }

    if (board === "AQA") {
      const listeningCode = cfg.listeningCode;
      const speakingCode = cfg.speakingCode;
      if (listeningCode) {
        const missingAudio = materialRows(data, "audio", listeningCode);
        if (missingAudio.length) {
          pushException(exceptions, {
            board,
            subject,
            material: "audio",
            missingRows: missingAudio.length,
            missingSeries: missingAudio,
            note: "AQA's public assessment-resources page does not list a listening recording (MP3 or tracked ZIP) for these rows.",
          });
        }
        const missingTranscript = materialRows(data, "transcript", listeningCode);
        if (missingTranscript.length) {
          pushException(exceptions, {
            board,
            subject,
            material: "transcript",
            missingRows: missingTranscript.length,
            missingSeries: missingTranscript,
            note: "AQA's public assessment-resources page does not list a listening transcript for these rows.",
          });
        }
      } else {
        pushException(exceptions, {
          board,
          subject,
          material: "audio",
          missingRows: 0,
          note: "AQA's public assessment-resources page for this specification lists no listening audio; the specification has no public listening recording.",
        });
        pushException(exceptions, {
          board,
          subject,
          material: "transcript",
          missingRows: 0,
          note: "AQA's public assessment-resources page for this specification lists no listening transcript.",
        });
      }

      if (speakingCode) {
        const missingSpeaking = materialRows(data, "speaking", speakingCode);
        if (missingSpeaking.length) {
          pushException(exceptions, {
            board,
            subject,
            material: "speaking",
            missingRows: missingSpeaking.length,
            missingSeries: missingSpeaking,
            note: "AQA publishes Paper 3 speaking candidate materials as PDF cards for the June series where available (linked here). No candidate material is published for these rows, and AQA does not publish per-series speaking ZIP packs.",
          });
        }
      } else {
        pushException(exceptions, {
          board,
          subject,
          material: "speaking",
          missingRows: 0,
          note: "AQA publishes no speaking materials for this specification on its public assessment-resources page.",
        });
      }

      pushException(exceptions, {
        board,
        subject,
        material: "script",
        missingRows: allRows(data),
        note: "AQA publishes teacher notes and guidance for some series, but no teacher scripts publicly for this specification.",
      });
    }
  }

  // OCR classical languages: no listening/speaking assessment and no language
  // materials published. Record the gaps for both subjects.
  for (const cfg of OCR_LANGUAGES) {
    for (const material of ["audio", "transcript", "speaking", "script"]) {
      pushException(exceptions, {
        board: "OCR",
        subject: cfg.subject,
        material,
        missingRows: 0,
        note: "OCR's classical language specifications have no listening or speaking assessment; OCR publishes no listening audio, transcripts, speaking materials or teacher scripts for this subject.",
      });
    }
  }

  exceptions.sort(
    (a, b) =>
      a.board.localeCompare(b.board) ||
      a.subject.localeCompare(b.subject) ||
      a.material.localeCompare(b.material),
  );
  return exceptions;
}

/* ------------------------------- Main ----------------------------------- */

async function main() {
  const pearsonAssignments = buildEdexcelAssignments();
  const aqaPages = await buildAqaMaterialData();
  const aqaAssignments = buildAqaAssignments(aqaPages);

  const assignments = new Map();
  for (const [key, value] of pearsonAssignments) assignments.set(`Edexcel|${key}`, value);
  for (const [key, value] of aqaAssignments) assignments.set(`AQA|${key}`, value);

  const touched = []; // [board, data, cfg, slug]
  const targets = [
    ...Object.entries(EDEXCEL_LANGUAGES).map(([subject, cfg]) => ({
      board: "Edexcel",
      subject,
      cfg,
    })),
    ...Object.entries(AQA_LANGUAGES).map(([code, cfg]) => ({
      board: "AQA",
      subject: cfg.subject,
      code,
      cfg,
    })),
  ];

  const materialTotals = { audio: 0, transcript: 0, speaking: 0, script: 0 };
  const movedFromQp = [];
  let appliedTotal = 0;

  for (const target of targets) {
    const file = path.join(OUT, target.board.toLowerCase(), `${target.cfg.slug}.json`);
    if (!fs.existsSync(file)) {
      console.warn(`warning: missing subject page ${file}`);
      continue;
    }
    const data = readJson(file);
    resetRowMaterials(data);
    const prefix = `${target.board}|${target.cfg.slug}`;
    appliedTotal += applyRowAssignments(data, assignments, prefix);
    recomputeCounts(data);
    writeJson(file, data);

    for (const series of data.series ?? []) {
      for (const row of series.papers ?? []) {
        for (const field of MATERIAL_FIELDS) if (row[field]) materialTotals[field] += 1;
        if (!row.qp && row.speaking && /\.zip$/i.test(row.speaking)) {
          movedFromQp.push(`${target.board} ${data.subject} ${series.label} ${row.label}`);
        }
      }
    }
    touched.push([target.board, data, { ...target.cfg, subject: target.subject }, target.cfg.slug]);
  }

  // Update index counts for the language pages only.
  const index = readJson(INDEX);
  for (const [board, data, cfg, slug] of touched) {
    const boardIndex = index.boards?.[board];
    if (!boardIndex) continue;
    const entry = boardIndex.subjects.find((item) => item.slug === slug);
    if (!entry) continue;
    entry.count = data.counts.documents;
    entry.series = data.counts.series;
    entry.papers = data.counts.papers;
    entry.specs = data.specs.length;
  }
  writeJson(INDEX, index, true);

  if (!SKIP_EXCEPTIONS) {
    const exceptions = buildExceptions(touched.map(([board, data, cfg]) => [board, data, cfg]));
    writeJson(
      EXCEPTIONS_PATH,
      {
        note: "Documented gaps for A-Level language materials that the boards do not publish publicly. Materials are attached to the matching series and component row; official HTTPS links only.",
        linkNotes: [
          "Edexcel A-Level Chinese Paper 1 publishes separate Mandarin and Cantonese recordings; the audio field links the Mandarin recording.",
          "Edexcel Paper 3 speaking materials are linked in the speaking field as ZIP packs for 2023-2025; earlier candidate booklets remain linked under QP as published.",
          "AQA publishes Paper 3 speaking candidate materials as PDF cards rather than ZIP packs; where a per-series candidate material PDF exists it is linked in the speaking field.",
        ],
        exceptions,
      },
      true,
    );
  }

  console.log(
    `language materials: ${appliedTotal} links applied across ${touched.length} subjects ` +
      `(audio ${materialTotals.audio}, transcript ${materialTotals.transcript}, ` +
      `speaking ${materialTotals.speaking}, script ${materialTotals.script})`,
  );
  if (movedFromQp.length) {
    console.log(`speaking ZIPs moved from qp to speaking: ${movedFromQp.length}`);
  }
}

export {
  AQA_LANGUAGES,
  EDEXCEL_LANGUAGES,
  buildAqaAssignments,
  buildEdexcelAssignments,
  parseAqaAssets,
  parseAqaFilename,
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
