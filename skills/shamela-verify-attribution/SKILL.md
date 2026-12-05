---
name: shamela-verify-attribution
description: "Verify quotations and attributions against the books of Maktabah al-Shamela with the Shamela Link tools: check that a quoted passage is really in the book and page it is credited to, find who actually said a sentence, catch paraphrase, edition differences, footnote-versus-author mix-ups and printed-page errors, and check the reference list of a paper or post. Use it whenever the user doubts or wants to confirm a quotation, a scholar's words or a citation, in Arabic or any language: «هل قال ابن تيمية…؟», «تحقق من هذا النقل», «وثّق هذا النص», «صحة نسبة هذا القول إلى…», «هل هذا الكلام موجود في المغني ج٤ ص١٢٠؟», «من قائل هذه العبارة؟», «راجع الإحالات في بحثي», "did al-Ghazali really say…", "verify this quote", "check these citations". For a hadith attributed to the Prophet ﷺ, use shamela-hadith-takhrij."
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
- Answer in the user's language; quote the Arabic exactly as the page has it
  (translation after it, labelled, for non-Arabic readers). Never correct the
  user's quotation silently: show their wording and the page's wording.

## Workflow

### 1. Gather the claims

For each claim, note: the quoted text as given, the claimed author, the claimed
book, and the claimed volume/page or page id. A paper's reference list may hold
many; process them in batches of up to 10.

Pass the quotation **as the user gave it**. The tool compares it as typed and
reports differences in diacritics, hamza and digits separately from differences
in wording.

### 2. Resolve the book (if one is claimed)

`shamela_find` `{"query": "المغني", "type": "book"}`. Check the author: many
books share a title. If the user gives only an author, get the `author_id` with
`shamela_find` `{"query": "…", "type": "author"}`.

### 3. Check

```json
shamela_verify_quote {"quotes": [
  {"quote": "…", "book_id": 1234, "page_id": 120},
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
- For "vol. 4, p. 120" in a multi-volume book, checking the whole book is
  usually best: then compare the returned location's volume and page with the
  claim. To look at the claimed page itself, `shamela_read`
  `{"book_id": …, "printed_page": 120, "part": 4}`.

### 4. Read the verdict

| Verdict | Meaning | What to do |
|---|---|---|
| `verbatim` | the wording is there, letter for letter | check body vs foot; read the page for context; cite |
| `differs` | all there, but spelled differently (diacritics, hamza, digits named) | usually edition or copying differences; quote the page's form |
| `partial` | part found, the page words the rest differently | likely paraphrase or quoted from memory; quote the page, show the difference |
| `not_found` | not in what was examined | go to step 5 |
| `unverifiable` | (Local) the credited book is not downloaded, nothing was examined | say so; neither confirmed nor denied |

Then **read the page** with `shamela_read` (`around_phrase` keeps it short).
A verbatim match can still mislead: the author may be quoting an opponent
(«فإن قيل…»), reporting a view he rejects, or quoting another scholar. Say
whose words they are in context.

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

For one claim: a direct statement, then the evidence. The shape (the values
here are placeholders, not a real finding):

> **النتيجة:** النص موجود بلفظه في حاشية المحقق، لا في كلام ابن قدامة.
> **الموضع:** المغني، ٤/١٢٠ (الحاشية).
> **لفظ الصفحة:** «…»
> **ما فُحص:** الكتاب كله.

For several claims, a table in the user's language (illustrative rows):

| # | Quotation (as given) | Credited to | Verdict | Where actually found | Note |
|---|---|---|---|---|---|
| 1 | «…» | al-Mughni 4/120 | verbatim, body | al-Mughni 4/120 | confirmed |
| 2 | «…» | Ibn Taymiyya | partial | Majmu' al-Fatawa 10/… | paraphrase; page wording quoted below |
| 3 | «…» | al-Shafi'i | report only | cited by X in Y | not found in al-Shafi'i's own books searched |
| 4 | «…» | – | not found | – | searched: … |

Use `shamela_get_citation` (up to 20 references in one call) for the "where
actually found" column, with volume and printed page; when it notes that a
book's numbering is Shamela's own, say so. Do not invent edition details to
reconcile a page number from another edition; say that the user's edition may
paginate differently and give the location in the edition Shamela holds.

End with a one-line summary: how many confirmed, how many differ or are
paraphrases, how many are footnotes credited to authors, how many were not
found in what was examined.
