// Attaches official Pearson Edexcel GCSE language materials to the matching
// series and component rows in src/data/papers.json.
//
// Pearson publishes modern-language listening recordings as ZIP archives of MP3
// files (and, for A-Level, as single MP3 files). Speaking materials are public
// ZIP packs of teacher/candidate booklets. Some legacy speaking-material zips
// were previously stored as the question paper (`qp`); this script moves them to
// the separate `speaking` field. Material links are never put in `qp`/`ms`/`er`
// and always open directly instead of in the PDF viewer.
//
// The script is deterministic: run it again and papers.json is unchanged. It
// also writes src/data/materials-exceptions-gcse.json with the gaps that the
// boards do not publish publicly.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PEARSON_ORIGIN = "https://qualifications.pearson.com";

/** Pearson GCSE specification key -> subject key in src/data/papers.json. */
export const GCSE_LANGUAGE_SPECS = Object.freeze({
  "gcse-16-french": "French (1FR0)",
  "gcse16-german": "German (1GN0)",
  "gcse16-spanish": "Spanish (1SP0)",
  "gcse17-arabic": "Arabic (Foundation) (1F 2F 3F 4F)",
  "gcse17-chinese": "Chinese (Foundation) (1F 2F 3F 4F)",
  "gcse17-greek": "Greek (Foundation) (1F 2F 3F 4F)",
  "gcse17-italian": "Italian (Foundation) (1F 2F 3F 4F)",
  "gcse17-japanese": "Japanese (Foundation) (1F 2F 3F 4F)",
  "gcse17-russian": "Russian (Foundation) (1F 2F 3F 4F)",
  "gcse17-urdu": "Urdu (Foundation) (1F 2F 3F 4F)",
  "gcse18-gujarati": "Gujarati (Foundation) (1F 2F 3F 4F)",
  "gcse18-persian": "Persian (Foundation) (1F 2F 3F 4F)",
  "gcse18-portuguese": "Portuguese (Foundation) (1F 2F 3F 4F)",
  "gcse18-turkish": "Turkish (Foundation) (1F 2F 3F 4F)",
});

// Official AQA GCSE language listening audio (MP3) and listening transcripts.
// Extracted from AQA's public assessment-resources pages on 26 December 2026:
//   Italian 8633, Bengali 8638, Urdu 8648, Chinese (Spoken Mandarin) 8673,
//   Modern Hebrew 8678, Panjabi 8683, Polish 8688.
// AQA stores these files on its Sanity CDN: replace {hash} with the 40-character
// hash below and use .mp3 for audio and .pdf for the transcript. Values are
// [audioHash, transcriptHash]. Standard-duration MP3 sound files are preferred;
// transcript hashes are null where AQA does not publish a transcript.
const AQA_GCSE_MATERIALS = {
  Bengali: {
    "2020-nov": {
      LF: ["dd83f48d2464164b88b8e04e71aab01b782c2c77", null],
      LH: ["64521f09b97d393a12d51d338e21f00854cfc7cc", "ac72cd298f24a989928395902f2c66fb0a54334f"],
    },
    "2021-nov": {
      LF: ["56dee6bc45de3b8568d019a44eead15653f81d9d", "5015f0dfae19c69d18ee73aaee6dfb9683dfc046"],
      LH: ["47ec283927441f02c494d1c98231cdaff1cd1a26", "139723c695c764e14f8778755bd36fb140405387"],
    },
    "2022-jun": {
      LF: ["1720809f76af8cb28ed0e439323cc6e4bd824fe5", "ea747d8f7830dba47345df6c4f9c6952bc39599c"],
      LH: ["ccdfdf0b417fd42e171c32173b33eaf17230ba05", "3ea8eea0dccc2f30f331fea3400b08391d4d6137"],
    },
    "2023-jun": {
      LF: ["3fcdc7a5eafb7666461a47c943d264fa78e4325b", "a78e8c52ffd62e784fbe016a59ba547cab14743a"],
      LH: ["e863e17a0a3d21c2c551f050f7e50ffe311dc9bd", "77ae9d02ddc8b1a4a70b601f742ad668d64ab3c0"],
    },
    "2024-jun": {
      LF: ["41595abd93a2238511e4ddbdc9c53e8b0ba71967", "316b3dc9047aa347a2a9ffeb50531a445b6a0f99"],
      LH: ["592a948e50b00deec14f49d087b908861f505fd1", "3f71bb404ae6f23e15395fe72ee3926534f491d2"],
    },
    "2025-jun": {
      LF: ["0f564ad8c990c9f344c3c871ac1cdbdcc23dac91", "2b66e7f75baca9670e13906d928c97c5e2175b0f"],
      LH: ["329d0b8efe2e965aab6ab763aa3e95c326b1632c", "3c011b8fa727ab4e973ff6a6147f9a7b96137d1d"],
    },
  },
  "Chinese (Spoken Mandarin)": {
    "2020-nov": {
      LF: ["41d1e2d742a33eb31c818c71f0368287443c5050", "81fad5499190c06b5a46bb60a627e8ee17955f7c"],
      LH: ["75c472762ad821360fb5cc7e64a681fea88f93d3", "5b40fae824498f7d2ef7676452c09bdae8fe423e"],
    },
    "2021-nov": {
      LF: ["4b1aab5f983f97dafbcb7527a8a8ecd88fe12f40", "c3be91b3fe01383db26ca6493d97474bd7a58a54"],
      LH: ["9e9e37f3279ea70ed42384bb3463f4633f076d5c", "1628ba065bce07e7600b9b0f2c8e02f4949a22a7"],
    },
    "2022-jun": {
      LF: ["98d1bcdf9c8ac75e69519b6545d1f46fb15af692", "42ad43afa6ee0bf23543771a7476aae341ac2f69"],
      LH: ["983a781f01c5a22cc7bb8007680335db4eddf481", "df909a317943919f327b289918ea0b4ac9955dc4"],
    },
    "2023-jun": {
      LF: ["dd1d70a92e7c7338a0fc496bbba9d672854df843", "df5c8f8753facf7026ecc66e652bb3fab9ab40af"],
      LH: ["141057f04f5149e2e5ddb86921139f7fea9d1b1d", "8350458bee02bff4e495b530ff599886b20dac57"],
    },
    "2024-jun": {
      LF: ["44cbe47f55edb3313b791689294957569213067e", "f7ec74ca40d19db1a19555b341a2fa8b51e70058"],
      LH: ["a7eebbe9c5bf9194019f498bd8e49f46d7293249", "dcbeea553857ae1def536bdb2feb0909ef805116"],
    },
    "2025-jun": {
      LF: ["fc6dea8ac7ef249055995561c7d466d7d86aed95", "940c017511783730d021bdae7ac99658d7aec894"],
      LH: ["e67d10206228ef59c167cc7510e352f65d084b00", "f804cb9261705634068d2cc8fa98b77d390f91a9"],
    },
  },
  Italian: {
    "2020-nov": {
      LF: ["330a2c575417df645c28cf7971824b98dde55ff5", "2ef24b01efbe54a467b87964f462d2bdbdf1c38a"],
      LH: ["b5be4cc3c0647d4ce997e4d1ed6983d7d1c4e287", "9d9181f4f7672e66b3ec6e4ce0d499823411d13c"],
    },
    "2021-nov": {
      LF: ["584505cf91ff8e925c52c6d2aaf2d385861c15f1", null],
      LH: ["70ac40a4fa64db7320eda36e00443e4baa9c8ec3", "76a97af25fb8fc3d288b11b820cbbdeeb371f4c6"],
    },
    "2022-jun": {
      LF: ["2192efabb71dedbb65ee4e9775663136a082c9dd", "2f1154ae85374cac77e2586d9e9170085f48f575"],
      LH: ["95f41a7ea370d1e4c74b3e1a8c8ccdef96baf07a", "7ea666d397026d6201d506b27e7f3e0bf7955024"],
    },
    "2023-jun": {
      LF: ["c13b24fa75265b062fe52c42b1fd2a61bdd484e4", "7fdfd816a9d52f8ecef4cb9cc2e5a703f7e72164"],
      LH: ["0be72d16659edfea1c554bcbadeb3cb748adf36a", "4b9936eab20d5bdc41f53b687415b13849ad17ca"],
    },
    "2024-jun": {
      LF: ["59bfca0b595c972d3cbe2154df0653a3df023927", "c65518d9f97eb0d3c23c7caedc3f7fa330720214"],
      LH: ["9588b7658aff02dddca5e8125a4cb24cd4e0bb5c", "5489eace2c09cf71ea052c48c393aeeed9bdc15a"],
    },
    "2025-jun": {
      LF: ["52542f728aeddea0086fb90c5459a38305ba2dd7", null],
      LH: ["ad0bc322d551a3fe9dac36dc6ced5c217f93e802", "69c02ec7f2a56f11687ab071d00389a0d813103b"],
    },
  },
  "Modern Hebrew": {
    "2020-nov": {
      LF: ["68e184bd001f4d3718c6180455336272fcd75cc4", "b0ece8852eb6145a6bd981ec1dddcdc4a3272cb0"],
      LH: ["6ee51e3770139ef8e2f9f08a0fe5a755101ba778", "74c90c06d94269b7a0cf7e96b9b8d57b63881ab7"],
    },
    "2021-nov": {
      LF: ["47664a487b004dc2bbbf2c4c198019b933c14a8a", "e68a36cf2142edaeadcdb05835480d2f470cb4a6"],
      LH: ["04a1bc76634da2d80458cd6e0ed5ff92017731e5", "dee28058c11773a1ab8885fa792d287c9c11f6d1"],
    },
    "2022-jun": {
      LF: ["fa32583ff4ce20973969cff85adebeb260bc237b", "e989fdcfb753707bf233a065e17d2af27d071fb6"],
      LH: ["4690d1c09ced507382ff118d24b60b7d39cae448", "30d16eb3d169311467e754536c0fb0b6e1aa1656"],
    },
    "2023-jun": {
      LF: ["61f749a62d47f985681a20f7392410b69a6e4332", "7937dcdb097a54528453facefbec0d621a1b647d"],
      LH: ["1a10762a83459ecc1f0b45d2c526845b672afe26", "3454bbcab2102f1978c0ad0b584fc485a895dcd9"],
    },
    "2024-jun": {
      LF: ["55aa1ae0ba3e6f350f026ccbf7ac800bd526d92c", "e02f8781d23acbe7e3bf19ce211f3eb4de774c62"],
      LH: ["aca817aa8f6cbbf45493ef5e46063970a8dc7186", "b269b5dda3133b0149e3ab91568b0f40d86e7437"],
    },
    "2025-jun": {
      LF: ["38a2fe941f89989b94ef45dfa3ce601b16e5f16d", null],
      LH: ["2682f90828b4511d2fa2439a696dc94dc6ce5d75", "8da4b41d733090f6b3c7ca12cdfdbbdfbf3b535b"],
    },
  },
  Panjabi: {
    "2020-nov": {
      LF: ["4683a41a4b6381aa0eac1d1d1574a024631dfbc4", null],
      LH: ["650134dfbdbb482857cf3ec50ac94bb334223583", "dee83782e5c2bbf9f01bbea81d43c0d531c782d8"],
    },
    "2021-nov": {
      LF: ["6fbf09887b13de03f66686e2c38d0452b211ad90", "b97e58bf7fdf62bed36fbbe6117695b2f5aad81f"],
      LH: ["a0f25f55fd21d766bca0fb5d917c0b9840ca7821", "8b747a3224f82fc467ae6d6fe245fa4eccd982fd"],
    },
    "2022-jun": {
      LF: ["4916bdc0a0be18a718cde7767573b81b913607c6", "722ab3ceb1f3d34d6b98bc1ec8481b1abd6a5239"],
      LH: ["853bad65506ebd8434b8b6f1f140418cc84f740c", "55f3c24bc0c1c52c989c6a49e5c1fefca1e243dc"],
    },
    "2023-jun": {
      LF: ["4a833c8ad958f0cec37003659c92690310a717d3", "1163ba3407f52ce4c4427a4a71847ed8afc365d6"],
      LH: ["b3ea36df49f0b7e961aba845656364e7eaa56e3c", "4152ac10e61c74b9716ba9c1d284cba9f8e02766"],
    },
    "2024-jun": {
      LF: ["445ab06739fd54b457484915bfab2872c746116b", "701e2c01909adb5f66d2652d35eb3c5b706dcc5a"],
      LH: ["36e6029d69a59b1481f999de1e9e09dbd55c5f08", "f75199c97ad655f2ea68cc06f3aebb398a24d63b"],
    },
    "2025-jun": {
      LF: ["a26600f7c7e691d170f866c6ab8baa19e6c30a45", null],
      LH: ["e6d2613ba32188c29d404f4b838014abcdb64230", null],
    },
  },
  Polish: {
    "2020-nov": {
      LF: ["7a98d19312ded67f3a25fd0400ad4f817d05aaf0", "e9db4d33e80dffc44a1ec4872dbe35a8add10246"],
      LH: ["df2296ef0736091911b49e606c80927fd01e8ff4", "118eae4bef47a8d43b832dafb8f5b1c926a29258"],
    },
    "2021-nov": {
      LF: ["4170e24abdaa873fc17d9533869bb064631c2652", "ee64c53a9c7589df9c9a8788b669f52a3b42ee56"],
      LH: ["7166a47c3b1e59c6922990b3a3450588065eca34", "75c0732b65ebfab6a1c5d1c36c28aaf0c01d484e"],
    },
    "2022-jun": {
      LF: ["dee77f5664b890d940f81697a2e9e437ae831565", "f2253ae663992ed958a7a681b14a6fa39b6335b4"],
      LH: ["058863f89621aa59f5b4b9eab65cc43e41f40308", "75605f3352c35cf860bbc7422ef6a588fec9a90e"],
    },
    "2023-jun": {
      LF: ["5bf29afe4af2b1ac73eaed8092054dff74e54274", "119b84a771ee8ebbf1905a9f3bf52fa321235535"],
      LH: ["615c23e1c9b9d4ec2dbc0eb2c452c7d9ab8bc448", "0ae55e07cd1f4c26fbb8f0ef8f345b5060eaafbf"],
    },
    "2024-jun": {
      LF: ["9b744c63cbf845e0538b4c77aedd576c17d6a088", "7b5152e2887c637c50c0b43ff723ba5b1abe0e41"],
      LH: ["a3be3edaf800b1dee6975eb73aaa1efb0ce7fc05", "86fb604ed554e3d4d3d4ead9b8b3e35f7e77bd0b"],
    },
    "2025-jun": {
      LF: ["d4760a3f5597125f183cdb1bbb7f175faa911a43", null],
      LH: ["651ac7c4c7afab4364401fcc43a76ad679f9d914", null],
    },
  },
  Urdu: {
    "2020-nov": {
      LF: ["adc81ecfb6b1a3b1a358845c17677163ec69a8a4", "40b2e865d834bb6cb8228f5a266141ec4896eaae"],
      LH: ["f0fe68e0b668a3b5821b954c6efba8f664d9472a", "bff439c1b5c1b23e129ffcd417a7efe4efca3ceb"],
    },
    "2021-nov": {
      LF: ["e84f993c111b01d15b1b42ca8badc49ed8b682c5", null],
      LH: ["d23f0e28b5a5ec07830bcc39498ae61bc77e861d", "7c65be8ffcaff147a9ba6e920c333ca80307a601"],
    },
    "2022-jun": {
      LF: ["3fffc26e010ae012716864c2407184149c1a211a", "1034a39332add35da3326fd1cb139db06c20f26c"],
      LH: ["5c0aa60e5f2c4f4a6e8f6927800d637bd7bef393", "6d5b19b9f80ee6e63ee64c35225d14db3e550e7b"],
    },
    "2023-jun": {
      LF: ["6bd73d41b1c39a3f3c80ce152ab28262b4904b9e", "a19d92b40022e1595e4ecfec5a1ee797c0f0ada8"],
      LH: ["586497b308db48e40d74697d5d8b589afe54611c", "aaf4d70e2e4d12fbcc297d1183e8e732ce764acb"],
    },
    "2024-jun": {
      LF: ["f08030281bfce348c785088fe3f408660ff7d0c0", "d8d4fd93d2bf891442c31406a1924519f68c9aa6"],
      LH: ["25190d4417b030216e1ab0378bd0ad5b01c4d46d", "63013b107d1439ab2337ea738331e47d3473dcf3"],
    },
    "2025-jun": {
      LF: ["c1a84f760d73775b8b2858e76f6a7fb98352c4f7", null],
      LH: ["cf44c09f16c9fe15bc1ec2d3501a353cb0684977", "74b48f1c70145dccc586fb1e7fccbf169ca00088"],
    },
  },
};
const AQA_SANITY_PREFIX = "https://cdn.sanity.io/files/p28bar15/green/";

const MATERIAL_ORDER = ["speaking", "audio", "transcript", "script"];

function cacheDir(root) {
  return path.join(root, "scripts", ".cache");
}

/** Additional Pearson index export with every GCSE ZIP/audio record. */
export function loadSupplementalGcseRecords(root = process.cwd()) {
  const file = path.join(cacheDir(root), "gcse-speaking-zips.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function category(record, prefix) {
  return (record.categories ?? []).find((item) => item.startsWith(prefix));
}

function lastPart(value) {
  return value ? value.slice(value.lastIndexOf("/") + 1) : "";
}

function specKeys(record) {
  return [
    ...new Set(
      (record.categories ?? [])
        .filter((item) => item.startsWith("Pearson-UK:Specification-Code/"))
        .map(lastPart)
        .filter((item) => item && !/^\d{4}$/.test(item)),
    ),
  ];
}

/** Only accepts public Pearson /content/dam/pdf URLs; never secure copies. */
export function normalizePearsonMaterialUrl(raw) {
  if (typeof raw !== "string") return null;
  let url = raw.trim();
  if (url.startsWith("/content/dam/")) url = PEARSON_ORIGIN + url;
  if (!/^https:\/\/qualifications\.pearson\.com\/content\/dam\/pdf\//i.test(url)) return null;
  if (/\/secure\//i.test(url)) return null;
  return url;
}

function examSeriesId(record) {
  const raw = lastPart(category(record, "Pearson-UK:Exam-Series/"));
  const match = raw.match(/^(January|June|November)-((?:19|20)\d{2})$/i);
  if (!match) return null;
  const month = match[1].toLowerCase();
  if (month === "november") return `${match[2]}-nov`;
  if (month === "june") return `${match[2]}-jun`;
  return null;
}

/** Normalises a paper code such as "Paper 1F" to "Paper 1F" (or null). */
export function normalizeComponent(value) {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  const direct = text.match(/^Paper\s+([12])\s*([FH])$/i);
  if (direct) return `Paper ${direct[1]}${direct[2].toUpperCase()}`;
  const unit = text.match(/^(?:Paper[- ])?([12])[- ]?([FH])$/i);
  if (unit) return `Paper ${unit[1]}${unit[2].toUpperCase()}`;
  return null;
}

function componentOf(record) {
  const unit = lastPart(category(record, "Pearson-UK:Unit/"));
  const fromUnit = normalizeComponent(unit);
  if (fromUnit) return fromUnit;

  const title = String(record.title ?? "");
  const titlePaper = title.match(/\bPaper\s+([12])\s*[- ]?\s*([FH])\b/i);
  if (titlePaper) return `Paper ${titlePaper[1]}${titlePaper[2].toUpperCase()}`;
  const titleTier = title.match(/\b([12])([FH])\b/i);
  if (titleTier) return `Paper ${titleTier[1]}${titleTier[2].toUpperCase()}`;

  const file = decodeURIComponent(
    String(record.url ?? "")
      .split("/")
      .pop() ?? "",
  );
  const fileTier = file.match(/(?:^|[-_ ])([12])([FH])(?=[-_. ]|$)/i);
  if (fileTier) return `Paper ${fileTier[1]}${fileTier[2].toUpperCase()}`;
  return null;
}

function materialKinds(record, url, component) {
  const title = String(record.title ?? "");
  const file = decodeURIComponent(url.split("/").pop() ?? "");
  const dt = lastPart(category(record, "Pearson-UK:Document-Type/")).toLowerCase();
  const kinds = [];
  const isZip = /\.zip$/i.test(file);
  const isAudio = /\.(mp3|m4a)$/i.test(file);
  const isTranscript = /transcript/i.test(title) || /transcript/i.test(file);

  if (isTranscript) kinds.push("transcript");

  // Listening recordings: Paper 1 is the listening component for Edexcel GCSE
  // languages. Pearson publishes them as ZIP archives of MP3s (or .mp3 files).
  if (
    (isZip || isAudio) &&
    /^Paper 1[FH]$/i.test(component) &&
    /^listening-examinations-mp3$/i.test(dt) &&
    !/speaking/i.test(title)
  ) {
    kinds.push("audio");
  }

  // Speaking materials: Paper 2 is the speaking component. Pearson's public
  // packs are ZIPs of teacher/candidate booklets or combined exam materials.
  // Russian June 2019 booklets were mislabelled Listening-Examinations-MP3 in
  // the Pearson index, but their title and component clearly say speaking.
  const speakingDocType =
    /^(speaking-assessments|booklet|exam-support)$/i.test(dt) &&
    /speaking|booklet|exam[- ]materials?/i.test(`${title} ${file}`);
  const speakingMislabelled =
    /^listening-examinations-mp3$/i.test(dt) && /^speaking\b/i.test(title);
  if (isZip && /^Paper 2[FH]$/i.test(component) && (speakingDocType || speakingMislabelled)) {
    kinds.push("speaking");
  }

  // Teacher scripts would be clearly labelled as such; teacher instructions
  // are not scripts and are not linked under this label.
  if (/teacher[\s_-]*(?:script|transcript)/i.test(title)) kinds.push("script");

  return kinds;
}

/**
 * Collects material candidates keyed by subject|series|component|material.
 * Values are sorted best-first.
 */
export function collectGcseLanguageMaterials(records) {
  const buckets = new Map();
  for (const record of records) {
    const url = normalizePearsonMaterialUrl(record.url);
    if (!url) continue;
    const subjects = [
      ...new Set(
        specKeys(record)
          .map((spec) => GCSE_LANGUAGE_SPECS[spec])
          .filter(Boolean),
      ),
    ];
    if (subjects.length === 0) continue;
    const seriesId = examSeriesId(record);
    if (!seriesId) continue;
    const component = componentOf(record);
    if (!component) continue;
    const kinds = materialKinds(record, url, component);
    if (kinds.length === 0) continue;
    const dt = lastPart(category(record, "Pearson-UK:Document-Type/")).toLowerCase();

    for (const subject of subjects) {
      for (const material of kinds) {
        const key = `${subject}|${seriesId}|${component}|${material}`;
        if (!buckets.has(key)) buckets.set(key, []);
        const list = buckets.get(key);
        if (list.some((item) => item.url === url)) continue;
        list.push({
          url,
          title: String(record.title ?? ""),
          docType: dt,
          seriesId,
          component,
          material,
        });
      }
    }
  }

  for (const list of buckets.values()) {
    list.sort((a, b) => candidateRank(a) - candidateRank(b) || a.url.localeCompare(b.url));
  }
  return buckets;
}

function speakingScore(candidate) {
  const text = `${candidate.title} ${candidate.url.split("/").pop() ?? ""}`.toLowerCase();
  if (/teacher and candidate booklet/.test(text)) return 60;
  if (/speaking materials/.test(text)) return 50;
  if (/exam[- ]materials?|exam material/.test(text)) return 45;
  if (/speaking assessment materials/.test(text)) return 40;
  if (/speaking examination booklets/.test(text)) return 30;
  if (/booklet/.test(text)) return 20;
  if (/speaking/.test(text)) return 15;
  return 10;
}

function candidateRank(candidate) {
  if (candidate.material === "audio") {
    // Prefer a real MP3 over a ZIP pack; then prefer the tracked recording pack.
    const ext = /\.mp3$/i.test(candidate.url) ? 0 : 1;
    const tracked = /recording tracked/i.test(candidate.title) ? 0 : 1;
    return ext * 10 + tracked;
  }
  if (candidate.material === "speaking") return 100 - speakingScore(candidate);
  return 0;
}

/**
 * Picks the material links for one series/component row. `preferredSpeaking`
 * preserves a speaking-material ZIP that the old importer had put in `qp`.
 */
export function pickLanguageMaterials(
  buckets,
  subject,
  seriesId,
  component,
  { preferredSpeaking = null, keepUnlistedPreferred = false } = {},
) {
  const result = { speaking: null, audio: null, transcript: null, script: null };
  if (!subject || !seriesId || !component) return result;
  for (const material of MATERIAL_ORDER) {
    const list = buckets.get(`${subject}|${seriesId}|${component}|${material}`) ?? [];
    if (material === "speaking" && preferredSpeaking) {
      if (list.some((item) => item.url === preferredSpeaking)) {
        result.speaking = preferredSpeaking;
        continue;
      }
      if (keepUnlistedPreferred) {
        result.speaking = preferredSpeaking;
        continue;
      }
    }
    result[material] = list[0]?.url ?? null;
  }
  return result;
}

function hasMaterials(row) {
  return MATERIAL_ORDER.some((key) => Boolean(row[key]));
}

function applyMaterialsToRow(row, picked) {
  for (const material of MATERIAL_ORDER) {
    const url = picked[material];
    if (url) row[material] = url;
  }
}

/**
 * Returns a new papers object with Edexcel GCSE language materials attached.
 * The input object is not modified.
 */
export function attachGcseLanguageMaterials(papers, buckets) {
  const output = structuredClone(papers);
  const stats = {
    rows: 0,
    movedFromQp: 0,
    speaking: 0,
    audio: 0,
    transcript: 0,
    script: 0,
    bySubject: {},
    unmatchedPreferredSpeaking: [],
  };
  const languageSubjects = new Set(Object.values(GCSE_LANGUAGE_SPECS));
  for (const [subject, entry] of Object.entries(output.Edexcel ?? {})) {
    if (!languageSubjects.has(subject)) continue;
    const subjectStats = { speaking: 0, audio: 0, transcript: 0, script: 0, movedFromQp: 0 };
    for (const series of entry.papers ?? []) {
      for (const row of series.papers ?? []) {
        const { qpPriority, ...cleanRow } = row;
        const component = normalizeComponent(cleanRow.code) ?? normalizeComponent(cleanRow.label);
        const wasSpeakingQp = /\.zip$/i.test(cleanRow.qp ?? "") && component?.startsWith("Paper 2");
        const fallbackSpeaking = wasSpeakingQp ? cleanRow.qp : null;
        if (wasSpeakingQp) {
          cleanRow.qp = null;
          if (!buckets.has(`${subject}|${series.id}|${component}|speaking`)) {
            // It came from the vetted official cache; keep it even if the
            // supplementary cache missed the record.
            stats.unmatchedPreferredSpeaking.push(`${subject}|${series.id}|${component}`);
          }
        }
        const picked = pickLanguageMaterials(buckets, subject, series.id, component);
        applyMaterialsToRow(cleanRow, picked);
        if (!cleanRow.speaking && fallbackSpeaking) cleanRow.speaking = fallbackSpeaking;
        if (wasSpeakingQp) {
          stats.movedFromQp += 1;
          subjectStats.movedFromQp += 1;
        }
        stats.rows += 1;
        for (const material of MATERIAL_ORDER) {
          if (cleanRow[material]) {
            stats[material] += 1;
            subjectStats[material] += 1;
          }
        }
        // Replace the row in place so object key order stays stable.
        for (const key of Object.keys(row)) delete row[key];
        Object.assign(row, cleanRow);
      }
    }
    stats.bySubject[subject] = subjectStats;
  }
  return { papers: output, stats };
}

function seriesOrder(series) {
  const year = Number(series.year ?? String(series.id ?? "").slice(0, 4)) || 0;
  const month = /nov/i.test(`${series.month ?? ""} ${series.id ?? ""}`) ? 11 : 6;
  return year * 100 + month;
}

/** Series labels that contain at least one of `rows`, oldest first. */
function uniqueSeriesLabels(rows, entry) {
  const rowSet = new Set(rows);
  return [...(entry.papers ?? [])]
    .filter((series) => (series.papers ?? []).some((row) => rowSet.has(row)))
    .sort((a, b) => seriesOrder(a) - seriesOrder(b))
    .map((series) => series.label);
}

/** Human-readable list of missing rows, grouped by component code. */
function describeRows(rows, entry) {
  const labels = new Map();
  for (const series of entry.papers ?? []) {
    for (const row of series.papers ?? []) {
      if (!rows.includes(row)) continue;
      const list = labels.get(row.code) ?? [];
      list.push(series.label);
      labels.set(row.code, list);
    }
  }
  return [...labels.entries()].map(([code, list]) => `${code} (${list.join(", ")})`).join("; ");
}

/**
 * Attaches AQA's public listening MP3s and transcripts to the matching
 * series/component rows. Mutates the passed papers object and returns counts.
 */
export function attachAqaLanguageMaterials(papers) {
  const stats = { audio: 0, transcript: 0, bySubject: {} };
  for (const [subject, entry] of Object.entries(papers.AQA ?? {})) {
    const subjectMap = AQA_GCSE_MATERIALS[subject];
    if (!subjectMap) continue;
    const subjectStats = { audio: 0, transcript: 0 };
    for (const series of entry.papers ?? []) {
      const seriesMap = subjectMap[series.id];
      if (!seriesMap) continue;
      for (const row of series.papers ?? []) {
        const pair = seriesMap[row.code];
        if (!pair || !pair[0]) continue;
        row.audio = `${AQA_SANITY_PREFIX}${pair[0]}.mp3`;
        if (pair[1]) {
          row.transcript = `${AQA_SANITY_PREFIX}${pair[1]}.pdf`;
        }
        subjectStats.audio += 1;
        if (pair[1]) subjectStats.transcript += 1;
      }
    }
    stats.bySubject[subject] = subjectStats;
    stats.audio += subjectStats.audio;
    stats.transcript += subjectStats.transcript;
  }
  return stats;
}

function rowCode(row) {
  return normalizeComponent(row.code) ?? row.code;
}

function buildGcseMaterialExceptions(papers) {
  const exceptions = [];
  const push = (board, subject, material, note, count, reason = "not published by the board") => {
    const item = {
      level: "GCSE",
      board,
      subject,
      material,
      reason,
      note,
    };
    if (typeof count === "number") item.count = count;
    exceptions.push(item);
  };

  const MATERIAL_LABELS = {
    audio: "listening audio (MP3)",
    transcript: "listening transcript",
    speaking: "speaking materials (ZIP)",
    script: "teacher script",
  };

  // Edexcel language subjects that have a paper page (plus Biblical Hebrew,
  // a classical language with no listening or speaking assessment).
  const edexcelSubjects = [...new Set(Object.values(GCSE_LANGUAGE_SPECS))].filter(
    (subject) => papers.Edexcel?.[subject],
  );
  if (papers.Edexcel?.["Biblical Hebrew (01 02)"]) edexcelSubjects.push("Biblical Hebrew (01 02)");

  for (const subject of edexcelSubjects) {
    const entry = papers.Edexcel[subject];
    const rows = (entry.papers ?? []).flatMap((series) => series.papers ?? []);
    const listeningRows = rows.filter((row) => /^Paper 1[FH]$/.test(rowCode(row)));
    const speakingRows = rows.filter((row) => /^Paper 2[FH]$/.test(rowCode(row)));

    if (subject === "Biblical Hebrew (01 02)") {
      for (const material of MATERIAL_ORDER) {
        push(
          "Edexcel",
          subject,
          material,
          `Classical language: Pearson's GCSE Biblical Hebrew specification has no listening or speaking assessment. Pearson publishes question papers, mark schemes and examiner reports only, so no ${MATERIAL_LABELS[material]} exists.`,
        );
      }
      continue;
    }

    const audioMissing = listeningRows.filter((row) => !row.audio);
    if (audioMissing.length > 0) {
      const published = uniqueSeriesLabels(
        listeningRows.filter((row) => row.audio),
        entry,
      );
      const missing = uniqueSeriesLabels(audioMissing, entry);
      const note =
        published.length > 0
          ? `Pearson publishes listening recordings (ZIP archives of MP3 files) for ${published.join(", ")}. No recording is listed in Pearson's public exam-materials index for ${missing.join(", ")}. Published recordings are linked as audio.`
          : `Pearson's public exam-materials index lists no listening recording for any series in this dataset (${missing.join(", ")}), so no audio link exists.`;
      push("Edexcel", subject, "audio", note, audioMissing.length);
    }

    const speakingMissing = speakingRows.filter((row) => !row.speaking);
    if (speakingMissing.length > 0) {
      const published = uniqueSeriesLabels(
        speakingRows.filter((row) => row.speaking),
        entry,
      );
      const missing = uniqueSeriesLabels(speakingMissing, entry);
      push(
        "Edexcel",
        subject,
        "speaking",
        `Pearson publishes speaking materials (teacher/candidate booklets or combined exam materials, ZIP) for ${published.join(", ") || "some series"}. No speaking materials are listed in Pearson's public index for ${missing.join(", ")}.`,
        speakingMissing.length,
      );
    }

    const transcriptMissing = listeningRows.filter((row) => !row.transcript);
    if (transcriptMissing.length > 0) {
      const published = uniqueSeriesLabels(
        listeningRows.filter((row) => row.transcript),
        entry,
      );
      const missing = uniqueSeriesLabels(transcriptMissing, entry);
      const note =
        published.length > 0
          ? `Pearson publishes listening transcripts for ${published.join(", ")} only; no transcript is listed in its public index for ${missing.join(", ")}. Published transcripts are linked as transcript.`
          : `Pearson does not publish listening transcripts for this subject in its public exam-materials index; no transcript exists for ${missing.join(", ")}.`;
      push("Edexcel", subject, "transcript", note, transcriptMissing.length);
    }

    const scriptRows = [...listeningRows, ...speakingRows];
    const scriptMissing = scriptRows.filter((row) => !row.script);
    if (scriptMissing.length > 0) {
      push(
        "Edexcel",
        subject,
        "script",
        `Pearson does not publish standalone teacher scripts for this subject in its public exam-materials index. Teacher-facing content is published inside the speaking materials packs where available; no script exists for ${scriptMissing.length} listening/speaking rows.`,
        scriptMissing.length,
      );
    }
  }

  // Edexcel 2024 specifications (first examined June 2026). These boundary
  // subjects have no public past-paper page on the site yet.
  for (const subject of ["French (1FR1)", "German (1GN1)", "Spanish (1SP1)"]) {
    for (const material of MATERIAL_ORDER) {
      push(
        "Edexcel",
        subject,
        material,
        `First examined June 2026. Pearson's index lists 2026 files only behind secure Edexcel Online login, and this site has no public past-paper series for this specification yet. No public ${MATERIAL_LABELS[material]} link is attached.`,
      );
    }
  }

  // AQA GCSE languages with a paper page. AQA's public assessment-resources
  // pages list QP/MS/ER PDFs only; listening audio, transcripts and speaking
  // materials are not published publicly.
  const aqaSubjects = Object.keys(papers.AQA ?? {}).filter((subject) =>
    /^(Bengali|Chinese \(Spoken Mandarin\)|Italian|Modern Hebrew|Panjabi|Polish|Urdu)$/.test(
      subject,
    ),
  );
  for (const subject of aqaSubjects) {
    const entry = papers.AQA[subject];
    const rows = (entry.papers ?? []).flatMap((series) => series.papers ?? []);
    const listeningRows = rows.filter((row) => /^L[FH]$/.test(rowCode(row)));
    const speakingRows = rows.filter((row) => /^S[FH]$/.test(rowCode(row)));
    const seriesLabels = uniqueSeriesLabels(rows, entry);
    const range =
      seriesLabels.length > 1
        ? `${seriesLabels[0]} to ${seriesLabels[seriesLabels.length - 1]}`
        : (seriesLabels[0] ?? "the indexed series");
    const seriesText = `${seriesLabels.length} indexed series (${range})`;

    const audioMissing = listeningRows.filter((row) => !row.audio);
    if (audioMissing.length > 0) {
      push(
        "AQA",
        subject,
        "audio",
        `AQA's public assessment-resources pages list listening sound files for ${listeningRows.length - audioMissing.length} of the ${listeningRows.length} listening rows; no sound file is published for ${describeRows(audioMissing, entry)}. Published MP3 sound files are linked as audio.`,
        audioMissing.length,
      );
    }
    const transcriptMissing = listeningRows.filter((row) => !row.transcript);
    if (transcriptMissing.length > 0) {
      push(
        "AQA",
        subject,
        "transcript",
        `AQA publishes listening transcripts on its public assessment-resources pages for ${listeningRows.length - transcriptMissing.length} of the ${listeningRows.length} listening rows; no transcript is published for ${describeRows(transcriptMissing, entry)}. Published transcripts are linked as transcript.`,
        transcriptMissing.length,
      );
    }
    push(
      "AQA",
      subject,
      "speaking",
      `AQA does not publish speaking materials or teacher booklets publicly; speaking tests use teacher-conducted materials on secure AQA centre services, so no speaking ZIP exists for the ${speakingRows.length} speaking rows across the ${seriesText}.`,
      speakingRows.length,
    );
    push(
      "AQA",
      subject,
      "script",
      `AQA does not publish separate teacher scripts for listening or speaking on its public assessment-resources pages (listening transcripts are linked separately), so no script exists for the ${listeningRows.length + speakingRows.length} listening and speaking rows across the ${seriesText}.`,
      listeningRows.length + speakingRows.length,
    );
  }

  // AQA modern-language specifications whose past papers are not on the public
  // site (new 2024 specs first examined June 2026; legacy specs removed).
  for (const subject of ["French (8652)", "German (8662)", "Spanish (8692)"]) {
    for (const material of ["speaking", "script"]) {
      push(
        "AQA",
        subject,
        material,
        `Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no ${material === "speaking" ? "speaking materials (ZIP)" : "teacher script"} link is attached.`,
      );
    }
  }
  for (const subject of ["French (8658)", "German (8668)", "Spanish (8698)"]) {
    for (const material of MATERIAL_ORDER) {
      push(
        "AQA",
        subject,
        material,
        `Legacy specification. AQA removed legacy past papers and materials from its public website on 1 December 2026; they remain only on secure Centre Services, so no public ${MATERIAL_LABELS[material]} link exists.`,
      );
    }
  }

  // OCR's only GCSE languages are classical: no listening or speaking papers.
  for (const subject of ["Classical Greek", "Latin"]) {
    if (!papers.OCR?.[subject]) continue;
    for (const material of MATERIAL_ORDER) {
      push(
        "OCR",
        subject,
        material,
        `Classical language: OCR's GCSE specification assesses translation, comprehension, literature and culture with no listening or speaking component. OCR publishes question papers, mark schemes and examiner reports only, so no ${MATERIAL_LABELS[material]} exists.`,
      );
    }
  }

  // Avoid duplicating the same subject/material entry.
  const seen = new Set();
  return exceptions.filter((item) => {
    const key = `${item.board}|${item.subject}|${item.material}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function main() {
  const root = process.cwd();
  const rawFile = path.join(cacheDir(root), "pearson-papers-raw.json");
  const papersFile = path.join(root, "src", "data", "papers.json");
  const exceptionsFile = path.join(root, "src", "data", "materials-exceptions-gcse.json");
  if (!fs.existsSync(rawFile)) {
    console.error("Missing", rawFile, "- run scripts/scrape-pearson-papers.mjs first.");
    process.exit(1);
  }
  if (!fs.existsSync(papersFile)) {
    console.error("Missing", papersFile);
    process.exit(1);
  }
  const raw = JSON.parse(fs.readFileSync(rawFile, "utf8"));
  const supplemental = loadSupplementalGcseRecords(root);
  const records = [...raw, ...supplemental];
  const buckets = collectGcseLanguageMaterials(records);
  const current = JSON.parse(fs.readFileSync(papersFile, "utf8"));
  const { papers, stats } = attachGcseLanguageMaterials(current, buckets);
  const aqaStats = attachAqaLanguageMaterials(papers);
  fs.writeFileSync(papersFile, JSON.stringify(papers));

  const exceptions = buildGcseMaterialExceptions(papers);
  fs.writeFileSync(exceptionsFile, JSON.stringify(exceptions, null, 2) + "\n");

  console.log(
    "GCSE language materials attached:",
    "rows",
    stats.rows,
    "movedFromQp",
    stats.movedFromQp,
    "speaking",
    stats.speaking,
    "audio",
    stats.audio,
    "transcript",
    stats.transcript,
    "script",
    stats.script,
  );
  console.log(
    "AQA GCSE language materials attached:",
    "audio",
    aqaStats.audio,
    "transcript",
    aqaStats.transcript,
  );
  for (const [subject, item] of Object.entries(aqaStats.bySubject)) {
    console.log(" ", subject.padEnd(40), `audio ${item.audio}`, `transcript ${item.transcript}`);
  }
  for (const [subject, item] of Object.entries(stats.bySubject)) {
    console.log(
      " ",
      subject.padEnd(40),
      `moved ${item.movedFromQp}`,
      `speaking ${item.speaking}`,
      `audio ${item.audio}`,
      `transcript ${item.transcript}`,
      `script ${item.script}`,
    );
  }
  console.log(
    "Candidate keys:",
    buckets.size,
    "exceptions:",
    exceptions.length,
    "->",
    exceptionsFile,
  );
  if (stats.unmatchedPreferredSpeaking.length > 0) {
    console.warn(
      "Kept evidenced speaking ZIPs not found in the supplementary cache:",
      stats.unmatchedPreferredSpeaking.join(", "),
    );
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
