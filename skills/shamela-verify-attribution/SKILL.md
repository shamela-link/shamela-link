---
name: shamela-verify-attribution
description: "Verify quotations and attributions against the books of Maktabah al-Shamela with the Shamela Link tools: check that a quoted passage is really in the book and page it is credited to, find who actually said a sentence, catch paraphrase, edition differences, footnote-versus-author mix-ups and printed-page errors, and check the reference list of a paper or post. Use it whenever the user doubts or wants to confirm a quotation, a scholar's words or a citation, in Arabic or any language: «هل قال ابن حزم…؟», «تحقق من هذا النقل», «وثّق هذا النص», «صحة نسبة هذا القول إلى…», «هل هذا الكلام موجود في الموافقات ج٢ ص٤٥؟», «من قائل هذه العبارة؟», «راجع الإحالات في بحثي», «did al-Junayd really say…», «verify this quote», «check these citations». For a hadith attributed to the Prophet ﷺ, use shamela-hadith-takhrij."
license: PolyForm-Strict-1.0.0
---

# Verifying a quotation or an attribution

Misattributed quotations circulate widely: a sentence from an editor's footnote
credited to the classical author, a paraphrase presented as a quotation, a
saying of one scholar credited to a more famous one, a page number copied from
a different edition. This workflow checks such claims against the text, and
reports exactly what was found and what was examined.

## What the result can and cannot say

- **Found** means the wording is on that page, and the tool tells you whether
  it sits in the **body** (the author's text) or the **foot** (the editor's
  footnote). A footnote match credited to the author is a misattribution, even
  letter for letter.
- **Not found** is a statement about what was examined: one page, one book, or
  the books searched. It is never proof that the scholar did not say it or that
  the quotation is fabricated. Do not write «مكذوب» or "fake" on that basis;
  write "not found in …" and say what was examined.
- A book that says «قال فلان: …» is a **report** of that scholar. It shows that
  the attribution exists, not that it is accurate. Where possible, confirm it
  in the scholar's own books.
- **The report is in the user's language**, all of it: headings, verdicts,
  table headers, notes. Only the quotations are Arabic, exactly as the page has
  them (with a labelled translation for non-Arabic readers). Never correct the
  user's quotation silently: show their wording and the page's wording. For
  users who do not write Arabic, the shamela-research skill's
  `references/english-gateway.md` has more on presenting Arabic evidence.

## Workflow

### 1. Gather the claims

For each claim, note: the quoted text as given, the claimed author, the claimed
book, and the claimed volume/page or page id. A paper's reference list may hold
many; process them in batches of up to 10.

Pass the quotation **as the user gave it**. The tool compares it as typed and
reports differences in diacritics, hamza and digits separately from differences
in wording.

### 2. Resolve the book (if one is claimed)

`shamela_find` `{"query": "الموافقات", "type": "book"}`, with the title alone:
a title and an author's name in one query may find nothing. Many books share a
title, so check the author in the result; to pin the title to one author, use
`{"query": "الموافقات", "type": "book", "scope": {"author_ids": [<id>]}}`. If
the user gives only an author, get the `author_id` with `shamela_find`
`{"query": "…", "type": "author"}`. Several editions of one work may be in the
library; prefer the one whose title names the edition the user cites, if any.

### 3. Check

```json
shamela_verify_quote {"quotes": [
  {"quote": "…", "book_id": 1234, "page_id": 45},
  {"quote": "…", "book_id": 1234},
  {"quote": "…"}
], "limit": 5}
```

- With `book_id` and `page_id`: checks that page. If the number given is a
  printed page number, the tool also tries it as such and reports the
  confusion.
- With `book_id` only: searches the whole book.
- With neither: searches the library and reports where the wording occurs.
  Narrow it with `scope` (for example `{"author_ids": [<id>]}` for "did X say
  this anywhere in his books?").
- For "vol. 2, p. 45" in a multi-volume book, checking the whole book is
  usually best: then compare the returned location's volume and page with the
  claim. To look at the claimed page itself, `shamela_read`
  `{"book_id": …, "printed_page": 45, "part": 2}`.

### 4. Read the verdict, then the page

| Verdict | Meaning | What to do |
|---|---|---|
| `verbatim` | the wording is there, letter for letter | check body vs foot; read the page for context; cite |
| `differs` | all there, but spelled differently (diacritics, hamza, digits named) | usually edition or copying differences; quote the page's form |
| `partial` | part found, the page words the rest differently | likely paraphrase or quoted from memory; quote the page, show the difference |
| `not_found` | not in what was examined | go to step 5 |
| `unverifiable` | (Local) the credited book is not downloaded, nothing was examined | say so; neither confirmed nor denied |

Then **open the page** where the wording was found (`shamela_read`, with
`around_phrase` to keep it short) before you report it as confirmed. The verdict
compares strings; only the page shows:

- **whose words they are**: the author's own view, an opponent's view he is
  about to answer («فإن قيل…»), or another scholar he quotes;
- **what comes just before the match.** A quotation that starts in the middle
  of a sentence can drop a word that changes its meaning (a subject, a
  negation, a condition). If the page's sentence begins earlier, say so and
  quote it from its start;
- **whether a mismatch is only typographical.** Printed footnote markers such
  as «(¬١)» inside the text, or honorific glyphs (ﷺ، رضي الله عنه) the user
  left out, can make a full quotation come back as `partial`, or not come back
  at all. If the verdict's own detail says all the words matched in order, or
  the page shows the full wording interrupted only by such marks, report it as
  found and say how you confirmed it. A phrase search (step 5) also finds text
  that a marker interrupts.

### 5. When it is not found

Work down this list and report what you tried:

1. Search the most distinctive 3–5 consecutive words with `shamela_search`
   `{"query": "…", "match": "phrase"}`, then `match: "near"` with a
   `distance` of 5–10. Paraphrased quotations usually keep one striking phrase.
2. Search inside the claimed author's books:
   `{"query": "…", "scope": {"author_ids": [<id>]}}`.
3. Find who attributes it to him: an all-words `shamela_search` with
   `"attributed_to": <author_id>` marks hits as primary (his own books) or
   report (others' books), which separates his text from what is said about
   him.
4. Try spelling variants and drop words that vary in transmission.
5. On Local, the credited book may not be downloaded: `shamela_get_book` shows
   it; `shamela_suggest_download`, where it exists, gives the download link.

### 6. Report

Write the whole report in the user's language. If the user wrote in English,
the headings, verdicts and notes are in English and only the quotations are in
Arabic, each with a labelled translation.

For one claim: a direct statement, then the evidence. The shape (placeholders,
not a real finding), in English:

> **Result:** the wording is verbatim in the editor's footnote, not in the
> author's text.
> **Location:** [book], vol. 2, p. 45 (footnote).
> **Page wording:** «…» — *translation:* "…"
> **Examined:** the whole book.

and in Arabic:

> **النتيجة:** النص موجود بلفظه في حاشية المحقق، لا في كلام المؤلف.
> **الموضع:** [الكتاب]، ٢/٤٥ (الحاشية).
> **لفظ الصفحة:** «…»
> **ما فُحص:** الكتاب كله.

For several claims, a table (illustrative rows; in an Arabic report the headers
and notes are Arabic):

| # | Quotation (as given) | Credited to | Verdict | Where actually found | Note |
|---|---|---|---|---|---|
| 1 | «…» | [book] 2/45 | verbatim, body | [book] 2/45 | confirmed; page opened |
| 2 | «…» | [scholar] | partial | [book] 7/… | paraphrase; page wording quoted below |
| 3 | «…» | [scholar] | report only | cited by X in Y | not found in [scholar]'s own books searched |
| 4 | «…» | – | not found | – | searched: … |

Use `shamela_get_citation` (up to 20 references in one call) for the "where
actually found" column, with volume and page. Say that a book's numbering is
Shamela's own only when the tool says so; otherwise the volume and page are the
digitised edition's. Do not invent edition details to reconcile a page number
from another edition; say that the user's edition may paginate differently and
give the location in the edition Shamela holds.

End with a one-line summary: how many confirmed, how many differ or are
paraphrases, how many are footnotes credited to authors, how many were not
found in what was examined.

## When the budget is tight

Checking a long reference list can take many calls. Keep `shamela_verify_quote`
batched (10 per call) and drop in this order, saying so in the report:

1. The not-found fallbacks in step 5 beyond the first phrase search. Mark those
   claims "not found; only a phrase search was tried".
2. Opening the page for claims that came back `verbatim` in the body at the
   claimed volume and page. Mark them "string match, page not opened".
3. `shamela_get_citation`, if every location already shows volume and page in
   the verdict or read results; say where the references come from.

Always open the page for `partial` and footnote verdicts, and for any claim the
user's argument depends on: those are where the misattributions are.
