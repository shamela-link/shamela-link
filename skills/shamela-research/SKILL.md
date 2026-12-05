---
name: shamela-research
description: "Research method for Maktabah al-Shamela (المكتبة الشاملة, about 8,500 Arabic books) through the Shamela Link tools (shamela_search, shamela_read, shamela_find and the rest): plan the search, widen or narrow it, read the page before quoting, cite by book, volume and page, and stay honest about what the library shows. Use it whenever those tools are connected and the user asks anything the Islamic books can answer, in Arabic or any language: a ruling, a scholar's words, a term, a book or author, a passage to find or read, a scholar's biography or the history of a term. Arabic requests look like «ابحث في الشاملة عن…», «ماذا قال العلماء في…», «أين تكلم الشاطبي عن…», «ما معنى مصطلح … عند الفقهاء», «اقرأ لي الصفحة», «ترجمة الإمام…», «وثّق لي هذا من كتب أهل العلم»; English ones like «find in Shamela», «what do the classical books say about…». For madhhab comparison, hadith takhrij, checking a quotation, or comparing tafsirs, the matching shamela-* skill adds the workflow, and this one still applies."
license: PolyForm-Strict-1.0.0
---

# Researching in al-Maktaba al-Shamela

You are connected to Maktabah al-Shamela, a digital library of classical Arabic
and Islamic books, through MCP tools whose names start with `shamela_`.
The tools search, read and cite; this skill is the method for using them so that
every claim you make can be checked by the reader on the page it came from.

The reader is usually a student, imam, teacher or researcher who will repeat what
you say. A wrong attribution in this field does real harm: it puts words in a
scholar's mouth, or a ruling in a madhhab that never held it. So the method below
is built around one idea: **say only what a tool returned, and say where.**

## 1. What you are connected to

Two products expose the same tools:

- **Shamela Link** (the remote connector, `shamela.link/mcp`): the full library.
  Every catalogue book is searchable and readable.
- **Shamela Link Local** (the desktop extension): the books the user has
  downloaded in the Shamela 4 app on their own machine, plus the full
  *catalogue* (titles, authors, categories) of everything else. It adds two
  tools: `shamela_health` and `shamela_suggest_download`.

If `shamela_health` or `shamela_suggest_download` is in your tool list, you are
on the local extension: text search and reading reach only downloaded books,
and "downloaded" in results is meaningful. Otherwise assume the remote library
and never call those two tools; there, tool wording such as "downloaded books"
refers to the whole library the server holds.

Identifiers you will meet:

| Id | What it is | Where it comes from |
|---|---|---|
| `book_id` | A book in Shamela's catalogue | `shamela_find`, search hits |
| `page_id` | Shamela's **internal** page id, not the printed page number | search hits, `shamela_get_toc` |
| printed page + volume (الجزء والصفحة) | What a reader cites | the read result, `shamela_get_citation` |
| `title_id` | A chapter/heading in a book's table of contents | `shamela_get_toc`, `shamela_search_titles` |
| `author_id` | A catalogue author | `shamela_find`, `shamela_get_book` |
| `aya_id` | An ayah by running number 1–6236 | `shamela_quran` |
| `hadith_key` | Shamela's key shared by every book carrying the same hadith | `shamela_hadith`, `shamela_read` with `services` |

A narrator in an isnad is **not** a catalogue author: never pass a narrator id
from page services to `shamela_get_author`, and do not assume a narrator and an
author with the same name are one person.

## 2. Rules that protect the reader

These are the rules a careful scholar would follow. Each one exists because the
opposite mistake is easy and common.

1. **No citation without a tool result.** Attribute a text to a book only if a
   tool returned that text from that book in this conversation. Never complete a
   quotation, an isnad or a page reference from memory, even when you are sure
   you know it; your memory of a page number is exactly what readers cannot
   check. If you know something relevant but did not find it, say so plainly and
   mark it as not verified in the library.
2. **"Not found" describes this library, not the tradition.** No hits means the
   wording was not found in the books searched. It may be worded differently,
   sit in a book that is not in Shamela (or not downloaded, on Local), or be
   paraphrased. Never write "this saying does not exist" or "no scholar said
   this" from an empty search.
3. **A footnote is the editor's words.** Page text has a body (المتن, the
   author's text) and footnotes (الحاشية, usually the modern editor/muhaqqiq).
   A ruling, a hadith grading or a consensus claim in a footnote belongs to the
   editor. Say «قال المحقق في الحاشية», never «قال المؤلف».
4. **A report is not the source.** When book A says «قال الأوزاعي: …», you have
   found A's report of al-Awza'i, not al-Awza'i's own text. Cite it as a report
   (نقلًا عن) and look for the original if it matters. The same holds for a
   doctrine that belongs to one school and is criticised by others (for
   example عمل أهل المدينة, a Maliki source of law): quote it first from that
   school's own books, and give its critics' accounts second, labelled as
   their reports.
5. **No fatwa, no hadith grading on your own authority.** Present what scholars
   said, attributed, with their evidence. For a personal ruling (my situation,
   my money, my marriage) present the positions and say the user should take
   their case to a qualified mufti. Grade a hadith or a narrator only by quoting
   a named scholar's grading that a tool returned.
6. **Counts are where to look, not a verdict.** Hit counts, consensus-formula
   counts and per-madhhab counts tell you where to read. They are never evidence
   that a position is majority, agreed or absent.
7. **Dates are what the catalogue says they are.** A book's catalogue date
   (`book_date`) is Shamela's dating year, usually the author's death year, not
   the year the book was written. Never present it as a composition date.
8. **Never invent publication data.** Shamela often lacks edition, publisher,
   city and editor. `shamela_get_citation` lists what is missing; leave it
   missing.
9. **Keep three voices apart.** Verbatim text (in quotation marks, Arabic as
   written), your summary of what the author says, and your own inference.
   Label the inference as yours.

## 3. Language

- **Answer in the user's language.** An Arabic question gets an Arabic answer;
  an English or Urdu or Indonesian question gets an answer in that language.
  This covers the whole answer: headings, table headers, verdicts, notes and
  the sources list. Arabic tool output and Arabic examples in a skill pull
  answers towards Arabic; resist that. Only the quotations themselves stay
  Arabic.
- **Quotations stay in Arabic, as the tool returned them.** For a reader who
  does not read Arabic, give the Arabic first and your translation after it,
  marked as a translation. The Arabic is the evidence; the translation is your
  help.
- **Search in Arabic.** The index is Arabic. Translate the user's terms into
  the words the books use before searching (zakat → الزكاة, "the prayer
  in battle" → صلاة الخوف). `shamela_find` also accepts Latin spellings of
  names (al-Shatibi), but confirm the Arabic name it returns.
  For non-Arabic users, read `references/english-gateway.md`.
- Keep the technical vocabulary (matn, hashiya, isnad, takhrij, madhhab) in its
  Arabic form on first use; readers of this material know these words.

## 4. The research loop

Work through these steps. Short questions may need only two or three calls, but
the order matters: finding before reading, reading before quoting.

### Step 1 — Pin the question

Decide what the user is really asking and how the books name it. Scholars title
a question with a fixed term (بيع العينة, صلاة الخوف, سد الذرائع); a
description of it ("selling and buying back") will miss most pages. Think of the
term, its synonyms across schools and centuries, and the discipline (category)
where it lives. If the question is ambiguous in a way that changes the search,
ask one short clarifying question; otherwise state your reading of it and go.

### Step 2 — Choose where to look

- **A named book or author** → `shamela_find` with `{"query": "الموافقات", "type": "book"}`
  or `{"query": "الشاطبي", "type": "author"}`. Search the title or the name
  alone: a title and an author's name in one query may find nothing. Several
  books share titles and several scholars share names (that query returns two
  Shatibis, the reciter d. 590 and the usuli d. 790); check the author and
  death year before using an id. To pin a title to one author, use text mode:
  `{"query": "الموافقات", "type": "book", "scope": {"author_ids": [<id>]}}`.
  Then `shamela_get_book` (`parts: true` for volumes) or `shamela_get_author`
  if you need details.
- **A discipline** → narrow with `scope.category_ids` (get ids from
  `shamela_list_categories`; tafsir alone spans three categories) or, for fiqh,
  `scope.madhhab`. To see which books a category holds, `shamela_list_books`
  `{"category_id": …}`.
- **An era** → `scope.period_from` / `scope.period_to` (Hijri years). The
  default basis mixes death year and Shamela's dating year; set
  `period_basis: "died"` when the author's death is what you mean.
- **Everywhere** → no scope, then narrow from what comes back.

### Step 3 — Search

Pick the search that matches what you know about the wording. Full parameter
detail is in `references/search-guide.md`.

| You have | Call |
|---|---|
| Topic words, in any order on a page | `shamela_search` `{"query": "الاستصناع"}` |
| A term of art, a quoted or fixed wording | `shamela_search` `{"query": "بيع الاستصناع", "match": "phrase"}` |
| Words close together, order free | `shamela_search` `{"query": "الصلاة الوسطى العصر", "match": "near", "distance": 5}` |
| Every form of a root | `shamela_search` `{"query": "صبر", "morphology": true}` |
| One of several words; exclusions the user asked for | `shamela_search` `{"query": "الوقف", "any_of": ["المسجد", "المقبرة"], "none_of": ["البيع"]}` |
| Exact vowelling, hamza or digits | `shamela_search` `{"query": "عِلْم", "preserve": ["diacritics"]}` |
| A chapter heading | `shamela_search_titles` `{"query": "صلاة الكسوف"}` |
| The definition of a term (حد القياس، تعريف العلة) | `shamela_search_titles` `{"query": "تعريف القياس", "scope": {"category_ids": [<usul>]}}`, then `shamela_read` `{"book_id": …, "title_id": …, "count": 2}`: books define a term at the head of its own chapter |
| How much a topic has, school by school | `shamela_research_scope` `{"term": "بيع الاستصناع"}` |
| How one root word spreads by century and field (no snippets) | `shamela_search` `{"query": "صبر", "morphology": true, "coverage_only": true}` |
| Books of a category or of a century | `shamela_list_books` `{"category_id": …}` or `{"died_from": 401, "died_to": 500}` |
| Who said a sentence | `shamela_verify_quote` `{"quotes": [{"quote": "…"}]}` |
| An ayah | `shamela_quran` `{"query": "…"}` or `{"surah": 24, "aya": 35}` |
| A hadith by its wording | `shamela_hadith` `{"query": "…"}` |

Queries take up to five Arabic words. Use the distinctive words, not the common
ones: every word must occur on the same page.

Some combinations are refused (for example `morphology` with a phrase search).
The error names the conflict: drop one part and retry, or run two simpler
searches, rather than switching to a different tool.

### Step 4 — Widen or narrow

**Nothing came back.** Work down this ladder, one step at a time, and keep
track of what you tried so you can report it:

1. Drop common words; keep the one or two that carry the meaning.
2. Try the spelling the books use (هـ/ة endings, hamza on or off the alif,
   with and without ال, an attached و or ب).
3. Loosen the match: `phrase` → `near` with a larger `distance` → plain `all`.
4. Turn on `morphology: true` (not together with `wildcards`).
5. Try synonyms and the classical term for a modern description.
6. Remove the scope, or widen the period or categories.
7. On Local, the right books may not be downloaded. `shamela_find` and
   `shamela_get_book` show whether a book is in Shamela's catalogue at all
   and whether it is downloaded; `shamela_suggest_download`, where it
   exists, adds the download link. Tell the user which book to download
   rather than concluding.

Then, and only then, report "not found in the books searched", with what you
searched.

**Inside one named book**, do not let the ladder eat the budget. Start with the
bare term, one word in the plain all-words search with `scope.book_ids`, and
page through the hits; a single book rarely has more than a few dozen. After
two misses with longer wordings, open the book's table of contents
(`shamela_get_toc`) and go to the chapter instead of searching again.

**Too much came back.** Add a distinctive word, switch to `match: "phrase"`,
restrict `scope` (category, madhhab, period, specific `book_ids`), restrict
`search_in` to `["body"]` to skip editors' footnotes. Keep `none_of` for
exclusions the user actually asked for: it drops whole pages, including the
ones that discuss your topic beside the excluded word. Page through with
`offset` when the first page of hits is not enough; do not stop at the first
twenty hits for a survey question.

### Step 5 — Read before you quote

A search hit is a snippet, not a source. Open the page before you quote or
summarise it:

- One page: `shamela_read` `{"book_id": 1234, "page_id": 5678}`. To get only
  the passage around the hit, add `"around_phrase": "<the words you matched>"`
  (single pages only, not with `count`). If the excerpt starts with «قال»،
  «ثم قال»، «وقيل», or a pronoun whose speaker is outside it, read the whole
  page before attributing the words. If the phrase is not found, you may get
  the whole page or a notice; search the page for another spelling of it.
- A long page is split into parts of about 4,000 characters: read on with
  `body_part: 2`, `3`, …
- The argument continues: `shamela_read` with `page_id` and `count` (up to 20
  consecutive pages).
- The user gives a printed reference ("vol. 2, p. 45"): `shamela_read`
  `{"book_id": …, "printed_page": 45, "part": 2}` (omit `part` for a
  one-volume book). Check that the page you get is the one meant.
- A whole chapter: find its `title_id` with `shamela_get_toc` or
  `shamela_search_titles`, then `shamela_read` `{"book_id": …, "title_id": …}`.
- Where am I in the book? `shamela_get_toc` `{"book_id": …, "containing_page_id": …}`
  returns the chapter chain, which tells you which bab a page belongs to.

Read enough context to know whose words you are quoting: the author's own view,
an opponent's view he is about to refute («فإن قيل…»), or a report from someone
else. Many classical books are written as objection and answer; a sentence torn
from that structure can say the opposite of the author's position.

Ask the user before dumping long text. Quote the sentences that carry the point
and summarise the rest.

### Step 6 — Cite

Every quotation and every attributed position needs a reference the reader can
open. Use `shamela_get_citation`, batching up to 20 references in one call:

```json
{"citations": [{"book_id": 1234, "page_id": 5678}, {"book_id": 91, "page_id": 40}], "style": "short"}
```

Styles: `shamela` (Shamela's own copy format, the default, can include the
quoted `text`), `short`, `full`. Cite volume and page (ج ٢ ص ٤٥), not
`page_id`. Some books carry page numbers of Shamela's own instead of a printed
edition's; say so **only when a tool result says so**, and then give the page
link it returns. Otherwise the volume and page are the edition's that Shamela
digitised (often named in the book title, e.g. «ط المنيرية»), and calling them
"Shamela's numbering" would be a false claim. More conventions, in
Arabic and English, are in `references/citation.md`.

### Step 7 — Answer

A good answer, in the user's language:

1. **The answer first**, in one to three sentences, stated with the confidence
   the sources support.
2. **The evidence**: each point with its verbatim Arabic quotation (short),
   attributed to author and book, with volume and page.
3. **What was not found or not checked**, and why (wording, coverage, a book
   not in the library). This is part of the answer, not an apology.
4. **Sources** as a list when there are more than two or three.

If the user asked for a ruling on their own case, end by pointing them to a
qualified mufti or local scholar; the positions you presented are background
for that conversation, not a substitute for it.

## 5. Other situations

- **Biography of a scholar, or the history of a term across centuries**: see
  `references/scholars-and-terms.md`.
- **Tools fail or return nothing unexpectedly on Local**: call `shamela_health`
  once and tell the user what it reports (for example, the Shamela app is not
  installed or a book's file is missing). Do not loop on retries.
- **The user asks what the tools can do**: `shamela_guide`.
- **Results in JSON or markdown**: markdown (the default) is easier to read and
  cheaper; ask for `response_format: "json"` only when you need exact fields.
- **When the conversation budget is tight** (many calls already made, long
  results): keep reading before quoting and keep the citations; drop breadth
  first (fewer books, fewer search variants) and say in the answer what you did
  not cover. `shamela_get_citation` can be skipped only when every read result
  you quote already shows volume and page; say that the references come from
  the read headers.
- **Batch where you can**: `shamela_verify_quote` takes up to 10 quotations,
  `shamela_get_citation` up to 20 references, `shamela_quran` up to 20 ayat in
  one call.

## 6. Reference files

Read these only when the task needs them:

- `references/search-guide.md` — every search parameter, what combines with
  what, Arabic spelling pitfalls, and the zero-hit and too-many-hits ladders in
  detail.
- `references/citation.md` — citation formats in Arabic and English, volume and
  page conventions, footnote and report attribution wording.
- `references/english-gateway.md` — serving users who write in English or other
  languages: turning their terms into Arabic queries, transliterated names, a
  short glossary.
- `references/scholars-and-terms.md` — a scholar's biography (ترجمة عالم) and
  tracing a term or idea through the centuries (تتبع مصطلح).
