---
name: shamela-tafsir-comparison
description: "Compare what the mufassirun say about a Qur'anic ayah, from the tafsir books in Maktabah al-Shamela, with the Shamela Link tools: identify the ayah exactly, see which tafsirs place it, fetch each commentary attributed to its book and page, and compare them on meaning, reports, readings, rulings and preferred interpretation. Use it whenever the user asks what an ayah means according to the exegetes, wants a tafsir from a named book, or wants tafsirs compared, in Arabic or any language: «ما تفسير قوله تعالى…», «ماذا قال المفسرون في آية…», «قارن بين تفسير البغوي وابن عاشور في…», «معنى آية…», «سبب نزول…», «أقوال المفسرين في…», «what does verse 24:35 mean according to the tafsirs?», «compare al-Razi and al-Zamakhshari on…». Also use it to find or quote an ayah itself."
license: PolyForm-Strict-1.0.0
---

# Comparing tafsirs in al-Maktaba al-Shamela

The aim is to show how the exegetes read an ayah, each in his own words, with a
reference the reader can open, and to make the comparison clear: where they
agree, where they differ, and why. You do not add a tafsir of your own; you can
summarise and compare theirs.

## Ground rules

- Quote commentary only from tool results, with book, volume and page
  (`shamela_get_citation`). Do not recall a mufassir's words from memory.
- Quote the Qur'an from `shamela_quran`, not from memory, and keep it in
  Arabic script.
- Footnotes are the editor's words. Hadith and reports quoted inside a tafsir
  are not graded by you; if the mufassir grades them (Ibn Kathir often does),
  quote his grading attributed.
- "Not placed" or "not indexed" means the tools could not locate the ayah in
  that book, not that the book says nothing about it.
- **The whole answer in the user's language**: headings, summaries,
  comparison table, notes. Quotations stay Arabic (translation after,
  labelled, for non-Arabic readers). A translation of the Qur'an is a
  translation of meanings: say so.

## Workflow

The running example below is the Light Verse, al-Nur 24:35.

### 1. Identify the ayah exactly

- Given surah and ayah: `shamela_quran` `{"surah": 24, "aya": 35}`; a run of
  ayat: add `"aya_to"` (up to 20 ayat).
- Given words of the ayah: `shamela_quran` `{"query": "الله نور السماوات والأرض"}`.
  Five words at most: extra words are dropped, so choose the five most
  distinctive. Wording repeats across surahs (e.g. «فبأي آلاء ربكما تكذبان»),
  so if more than one ayah matches, ask which one or show the candidates.
- The result gives the `aya_id` (1–6236) and the text in imla'i and 'uthmani
  scripts. Quote the 'uthmani text when presenting the ayah. One call is
  enough; do not fetch the same ayah again later.

### 2. Choose the tafsirs

**If the user named the tafsirs**, skip the coverage list: get their ids and
fetch them directly with `book_ids` (step 3), which also places the ayah in
them. Search the name the catalogue uses, which is often «تفسير …» rather than
the formal title: `shamela_find` `{"query": "تفسير البغوي", "type": "book"}`
returns two editions and an abridgement, while the formal title «معالم
التنزيل» does not find the tafsir itself. Pick one edition and say which.

**If the user did not name them**, see which tafsirs place the ayah:

```json
shamela_tafsir {"aya_id": <aya_id from step 1>, "list_only": true}
```

(or `"surah"` + `"aya"` instead of `aya_id`). For every tafsir book it reports a
status: placed by Shamela's curated index, placed by the book's own chapter
headings, placed as part of a group of ayat, not indexed yet, or not arranged
by ayah (coverage unknown). Placements are never made by matching the ayah's
wording, because wording repeated across surahs would give confident wrong
pages. Read the summary line first: if it says some books are **not indexed
yet** («لم يُفهرس بعد»), the list is incomplete; call it again before telling
the user that a book does not place the ayah, or fetch that book directly with
`book_ids`.

Then aim for variety rather than five similar works, from what the library
places:

- transmitted reports (المأثور): الطبري، ابن أبي حاتم، ابن كثير، الدر المنثور
  للسيوطي;
- rulings (أحكام القرآن): القرطبي، الجصاص، ابن العربي;
- language and rhetoric: الزمخشري (الكشاف)، أبو حيان (البحر المحيط)، ابن عاشور
  (التحرير والتنوير);
- reasoning and theology: الرازي (مفاتيح الغيب)، البيضاوي;
- concise: البغوي، الجلالين، السعدي.

Say which you chose and why.

### 3. Fetch the commentaries

```json
shamela_tafsir {"aya_id": <aya_id>, "book_ids": [<al-Baghawi>, <Ibn 'Ashur>, <al-Razi>]}
```

Without `book_ids` it fetches up to `limit` sources (default 5, maximum 10)
from the books that place the ayah. Each text is attributed to its book,
author and page, and is cut to start at the ayah's own marker on the page.
The result tells you when:

- the commentary continues on the next page or in another part of a long
  page: read on with `shamela_read` (`page_id` with `count`, or `body_part`);
- a placement covers a group of ayat: the commentary may address the ayah only
  in passing, and the part about your ayah may be further into the passage;
- a book was not fetched (size budget): call again with the remaining
  `book_ids` it lists.

If a book the user named is not placed: open its table of contents with
`shamela_get_toc` and navigate to the surah, or search a distinctive phrase of
the ayah with `shamela_search` scoped to that book, then confirm with
`shamela_get_toc` `{"book_id": …, "containing_page_id": …}` that the page lies
in the right surah before quoting it. Tell the user you located it by hand.

### 4. Read and compare

For each mufassir, note:

- the meaning he gives, and the meanings he reports from others (often as
  «قيل…» or a list of aqwal with their transmitters);
- **his preference** (ترجيح), in his words. Mufassirun mark it differently:
  an explicit formula such as «والصواب من القول في ذلك…» or «والراجح…»; or,
  in al-Tabari's manner, one meaning stated as his own and followed by «وبنحو
  الذي قلنا في ذلك قال أهل التأويل», which is his preference too. If no
  preference appears on the pages you read, say so rather than inferring one;
- reports cited (Companions, Successors), asbab al-nuzul, and any grading he
  gives them;
- variant readings (القراءات) and language points;
- legal rulings derived (especially in the أحكام القرآن works);
- Isra'iliyyat, and whether he flags them.

Separate his own view from views he reports.

### 5. Cite

Get the references in one call, `shamela_get_citation` with every page you
quote (up to 20), and use its volume and page. Say that a book's numbering is
Shamela's own only when the tool says so.

### 6. Present

In the user's language:

1. **The ayah** in 'uthmani script with its reference (surah name, number).
2. **Summary** of the main interpretations in two or three sentences.
3. **Per mufassir**: one short paragraph of your summary plus the one or two
   sentences that carry his view, quoted verbatim with volume/page.
4. **Comparison**: a short table or list of points of agreement and
   difference (meaning, preferred view, reports, rulings).
5. **Coverage note**: which tafsirs were read, which could not be placed, and
   that "not placed" is not "silent".

Do not choose a "correct" interpretation unless the user asks; if asked,
report which mufassirun preferred which view and on what grounds.

## When the budget is tight

A comparison of three to five tafsirs takes about 8–12 calls. If the
conversation is already long, drop in this order and tell the user:

1. The coverage list (`list_only`) when you can pick books yourself; say which
   books you chose without checking coverage.
2. Reading on beyond the first page of a long commentary; say the commentary
   continues and where.
3. `shamela_get_citation`, if every fetched text already shows volume and page;
   say the references come from the tafsir results.

Never drop showing the ayah from `shamela_quran`, and never present a
mufassir's view you did not fetch.
