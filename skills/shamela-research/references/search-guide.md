# Search guide

Detail for `shamela_search`, `shamela_search_titles` and `shamela_find`. Read
it when the quick table in SKILL.md is not enough: an unusual query, a search
that keeps failing, or a survey that must be complete.

## Contents

1. `shamela_search`: how the parameters combine
2. Scope filters
3. Arabic spelling pitfalls
4. Zero hits: the full ladder
5. Too many hits
6. Titles, books and authors
7. Worked sequences

## 1. `shamela_search`: how the parameters combine

`shamela_search` searches page text (matn, footnotes, and the comment field).
Exactly one search style applies per call, chosen by what you pass:

| Style | How to ask for it | What it does | Can add |
|---|---|---|---|
| All words | `query` only (`match: "all"` is the default) | every word anywhere on the same page | `morphology` or `wildcards`, `attributed_to`, `search_in`, `scope` |
| Phrase | `match: "phrase"` | the words consecutive, in order. The right choice for a term of art (بيع العينة), a quoted wording, a saying or a fixed formula | `search_in`, `scope` |
| Near | `match: "near"` and/or `distance` (1–50, default 5) | all words within `distance` words, any order | `search_in`, `scope` |
| Exact form | `preserve: ["diacritics" \| "hamza" \| "digits"]` | the query as one exact consecutive string, keeping those marks as typed | `scope` only |
| Boolean | `any_of` and/or `none_of` | `query` words all present, plus at least one `any_of` term, minus pages with any `none_of` term | `search_in`, `scope` |
| Root profile | `coverage_only: true` with `morphology: true` | for ONE root word: counts by category, century, book and author; no snippets. To size a topic (several words, per school) use `shamela_research_scope` instead | `scope` |

Combinations the tool rejects (it will say so; fix and retry rather than
switching tools):

- `morphology` or `wildcards` with `match: "phrase"`/`"near"`, `preserve`, or
  boolean terms. Morphology and wildcards only work in the plain all-words
  search, and not together.
- `coverage_only` without `morphology: true`.
- `attributed_to` outside the plain all-words search.
- `distance` with `match: "phrase"`.
- `search_in` with `preserve` (the exact search always checks body and
  footnotes).

Some versions of the server also refuse `any_of`/`none_of` together with
`match: "phrase"` or `"near"`. If that call is refused, run the phrase search
alone and check the other terms while reading the hits, or run the boolean
search without `match`.

In `shamela_read`, `around_phrase`, `body_part` and `services` work on one page
at a time; leave out `count` when you use them.

Parameters worth knowing:

- `query`: up to five words. With `any_of`, `query` may be omitted.
- `match: "phrase"`: use it whenever the user quotes something or names a
  term of art; an all-words search for «بيع العينة» also returns every page
  that mentions بيع somewhere and عينة somewhere else.
- `morphology: true`: matches other forms of each word's root (صبر → صابر،
  يصبر، اصطبار). The analyzer is good but not perfect on classical Arabic; read
  the hits, do not trust the count alone.
- `wildcards: true`: `*` = any letters, `?` = one letter, inside a word
  (`استصن*`).
- `attributed_to: <author_id>`: each hit is marked **primary** (in that
  author's own book) or **report** (another book mentioning him). This is the
  quickest way to separate a scholar's own words from what others attribute to
  him.
- `search_in`: `["body", "foot"]` by default. `["body"]` skips editors'
  footnotes. `["foot"]` targets them, which is useful for printed takhrij of
  hadith and editors' cross-references.
- `limit` (1–100, default 20) and `offset` (pass the previous `next_offset`)
  for paging.

## 2. Scope filters

`scope` is shared by `shamela_search`, `shamela_search_titles`,
`shamela_verify_quote`, `shamela_research_scope` and `shamela_scan_consensus`.
Given filters intersect (AND).

| Key | Meaning |
|---|---|
| `book_ids` | only these books |
| `author_ids` | books by these authors, co-authored included |
| `category_ids` | catalogue categories, from `shamela_list_categories` |
| `madhhab` | `hanafi`, `maliki`, `shafii`, `hanbali`: each school's own fiqh category. General fiqh, usul and fatwa collections are **not** included |
| `period_from`, `period_to` | Hijri years, inclusive |
| `period_basis` | `either` (default), `died` (author's death), `composed` (Shamela's dating year, which is usually the death year too, **not** when the book was written) |
| `downloaded_only` | Local only: restrict to downloaded books |

Categories are flat (41 of them). Tafsir alone spans three; fiqh is split by
school plus general categories. Call `shamela_list_categories` once and reuse
the ids.

An empty scope (filters that match no book) returns an error that explains
which filter emptied it; relax that filter.

## 3. Arabic spelling pitfalls

The index stores words largely as written. Most "nothing found" results for a
text that does exist come from spelling:

- **Attached letters.** و، ف، ب، ل، ك and ال attach to the word: «فالصلاة»,
  «وبالله». A phrase search for «الصلاة» may miss «فالصلاة». Try the plain
  all-words search, or the attached form.
- **Hamza and alif.** أ إ آ ا, ؤ, ئ/يء are written inconsistently across
  editions. The index folds some hamza forms, so the snippet may differ from
  your query; to insist on one form use `preserve: ["hamza"]`.
- **ة / ه and ى / ي** at word end vary between editions; try both.
- **Old orthography.** الصلوة، الزكوة، الحيوة in older prints; إسمعيل،
  الرحمن with dagger alif. Try the old spelling when the modern one fails in an
  old book.
- **Numbers.** Arabic-Indic ٠١٢٣ and Western 0123 digits are different
  characters; `preserve: ["digits"]` respects the one you typed.
- **Trailing punctuation.** Do not include «،» or «.» in queries.
- **Diacritics.** Most texts are unvowelled; do not add harakat to a query
  unless you use `preserve: ["diacritics"]` deliberately.

## 4. Zero hits: the full ladder

Go step by step and note each attempt. Stop as soon as something relevant
appears.

1. **Fewer words.** Keep one or two distinctive words. Every word must be on the
   same page.
2. **Spelling variants** from section 3.
3. **Looser match.** `phrase` → `near` (`distance` 5, then 10–20) → all words.
4. **Morphology.** `morphology: true` in the all-words search.
5. **Terminology.** The classical term instead of a modern description; the
   other schools' names for the same question; the plural/singular; the verbal
   noun instead of the verb.
6. **Scope.** Drop `book_ids`, widen the period, add neighbouring categories.
7. **Coverage (Local).** The books that would answer may not be downloaded.
   `shamela_find` `{"query": "…", "type": "book"}` shows whether a book exists in
   the catalogue; `shamela_list_books` `{"category_id": …}` flags which books of
   a field are downloaded. Where `shamela_suggest_download` exists (Local
   only), it adds whether the book is offered for download, with its
   shamela.ws link, or lists a category's books not yet downloaded.

Then say: "I did not find this in the books searched (tried: …)." Name what you
tried. Do not conclude that the text, the opinion or the hadith does not exist.

## 5. Too many hits

- Add a distinctive second word, or switch to `match: "phrase"`.
- `none_of` only for exclusions the user asked for. It drops every page that
  holds the excluded word, including pages that also discuss your topic; for an
  unwanted sense of a word, a phrase or a narrower scope is safer.
- `search_in: ["body"]` to drop footnote noise.
- Scope to the discipline (`category_ids`, `madhhab`), era (`period_*`), or
  the standard references of the field (`book_ids`).
- For a survey, page with `offset` and say how far you read ("the first 60 of
  412 hits").

## 6. Titles, books and authors

- **`shamela_search_titles`** searches chapter and section headings, not page
  text. Each hit gives `title_id` and `page_id`; read the whole chapter with
  `shamela_read` `{"book_id": …, "title_id": …}`. Many classical books have
  untitled chapters (repeated «فصل»), so a title search can miss them; fall
  back to `shamela_search` with `scope.book_ids`.
- **`shamela_find`** looks up books and authors in the full catalogue,
  downloaded or not.
  - Name lookup (default): `{"query": "الأم", "type": "book"}` returns
    candidates ranked by confidence, up to 20 (`limit`, default 5).
  - Text mode: `{"query": "القواعد الفقهية", "type": "book", "match": "text"}`
    searches book names, authors and bibliographic descriptions;
    `{"query": "…", "type": "author", "match": "text"}` searches author
    biographies. Adding `scope`, `morphology`, `wildcards` or `offset` also
    switches to text mode, which needs `type` `book` or `author`.
  - Latin spellings work (al-Shatibi); confirm the Arabic name returned.
  - Search a title or a name alone. A title and an author's name in one query
    may return nothing; to pick the right book among several with one title,
    use text mode with `scope.author_ids`:
    `{"query": "الموافقات", "type": "book", "scope": {"author_ids": [<id>]}}`.
- **`shamela_get_book`** gives authors, category, type and the catalogue date
  (a dating year, not a composition year); `parts: true` adds the volumes with
  their first and last `page_id`, which is how you go from "vol. 3, p. 45" to a
  place in the book.
- **`shamela_get_author`** gives the death year and the author's books with ids.
- **`shamela_list_books`** lists catalogue books by `category_id` and/or by the
  main author's death range (`died_from`/`died_to`, Hijri), each flagged
  downloaded or not (`downloaded_only: true` keeps only downloaded ones). With
  no filter it lists the books downloaded on this machine, which is only
  meaningful on Local. `shamela_find` with `match: "text"` matches words in
  book names and bibliographies, not subjects; to list a field, use
  `shamela_list_books` with its category.
- **`shamela_read` by printed page**: `{"book_id": …, "printed_page": 45, "part": 3}`
  starts reading at the printed page of that volume (omit `part` for a
  one-volume book). `shamela_get_book` with `parts: true` lists the volumes.

## 7. Worked sequences

**"Where does al-Shatibi discuss الحيل?"**

1. `shamela_find` `{"query": "الشاطبي", "type": "author"}` → two candidates;
   take the usuli (d. 790), not the reciter (d. 590).
2. `shamela_search` `{"query": "الحيل", "scope": {"author_ids": [<id>]}}`.
3. Many hits in الموافقات: `shamela_search_titles`
   `{"query": "الحيل", "scope": {"book_ids": [<book>]}}` to find the section.
4. `shamela_read` the chapter by `title_id`, quote, cite.

**"Find the phrase «الأمور بمقاصدها» in books of qawa'id"**

1. `shamela_list_categories` → the qawa'id category id.
2. `shamela_search` `{"query": "الأمور بمقاصدها", "match": "phrase", "scope": {"category_ids": [<id>]}}`.
3. Read two or three of the earliest authors' pages; cite.

**"Pages on waqf that mention a mosque or a graveyard, but not sale"**

`shamela_search` `{"query": "الوقف", "any_of": ["المسجد", "المقبرة"], "none_of": ["البيع"]}`.

**"Is this sentence really in vol. 2 of al-Muwafaqat?"** → use
`shamela_verify_quote` (see the shamela-verify-attribution skill if loaded).
