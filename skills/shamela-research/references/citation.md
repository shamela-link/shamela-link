# Citing from Shamela

How to turn tool results into references a reader can check. The rule behind
all of it: a reader must be able to open the same book at the same place and
find the same words.

## What a reference needs

| Part | Arabic | Source |
|---|---|---|
| Author (short name, death year) | ابن قدامة (ت ٦٢٠هـ) | `shamela_get_citation`, `shamela_get_book` |
| Title | المغني | same |
| Volume and printed page | ج ٤ ص ١٢٠ / ٤/١٢٠ | the read result, `shamela_get_citation` |
| Edition, editor, publisher | ط. …، تحقيق …، دار … | **only** if the tool returned it |
| Link | the shamela.ws link | `shamela_get_citation` |

Get the reference from `shamela_get_citation`, not by assembling it from
memory:

```json
{"citations": [{"book_id": 1234, "page_id": 5678}], "style": "full"}
```

- `style: "shamela"` (default) reproduces Shamela's own copy format and can
  carry the quoted passage (`text`).
- `style: "short"` gives author, title, volume/page; good for footnotes in an
  answer.
- `style: "full"` gives everything the catalogue has and lists, in notes, what
  it lacks (edition, publisher, city, editor, composition year). Leave those
  gaps empty. Do not fill them from what you remember about common editions:
  the page numbers you cite belong to the edition Shamela digitised, and
  mixing in another edition's details makes the reference wrong.
- Omit `page_id` to cite a whole book.

## Volume and page

- Cite the **printed** volume and page, never `page_id`. `page_id` is
  Shamela's internal running number; a reader holding the printed book cannot
  use it.
- Arabic form: «المغني، لابن قدامة، ٤/١٢٠» or «ابن قدامة، المغني (٤/١٢٠)».
  English form: "Ibn Qudāmah, al-Mughnī, 4:120" or "vol. 4, p. 120".
- One-volume books: page only (ص ٤٥).
- **Shamela's own numbering.** Some books are not tied to a printed edition;
  their page numbers are Shamela's own. The tools flag this. Say so in the
  reference («ترقيم الشاملة آليًّا») and include the link, so nobody hunts for
  that page in a printed copy.
- A passage spanning pages: ٤/١٢٠–١٢١.

## Whose words: body, footnote, report

How you attribute matters as much as where.

| Situation | Arabic wording | English wording |
|---|---|---|
| The author's own text (matn/body) | قال ابن قدامة في المغني (٤/١٢٠): «…» | Ibn Qudāmah writes in al-Mughnī (4:120): "…" |
| An editor's footnote | قال محقق المغني في الحاشية (٤/١٢٠): «…» | The editor of al-Mughnī notes (4:120, n.): "…" |
| A report of another scholar | نقل ابن قدامة عن الشافعي قوله: «…» (المغني ٤/١٢٠) | Ibn Qudāmah reports al-Shāfiʿī as saying: "…" (al-Mughnī 4:120) |
| A position the author reports and rejects | ذكر ابن قدامة قولًا بـ… ثم ردّه | Ibn Qudāmah mentions the view that … and then rejects it |
| Your paraphrase | ومعنى كلامه أن… | In substance, he says that… |

A footnote attributed to the author is a misattribution even if every word
matches. A report is not the reported scholar's text; when it matters (an
attribution question, a disputed view), look for the original in the
scholar's own books (`attributed_to` in `shamela_search`, or the
shamela-verify-attribution skill).

## Quotations

- Copy the Arabic exactly as the tool returned it, inside «…» or "…". Do not
  correct spelling, add diacritics or modernise orthography inside quotation
  marks.
- Mark omissions with «…».
- Keep quotations short: the sentence that carries the point. Summarise the
  rest outside the quotation marks.
- For non-Arabic readers, the translation follows the Arabic and is labelled
  as a translation.

## A sources list

When an answer cites several books, end with a list, one line per book, in the
user's language, for example:

> **المصادر**
> - ابن قدامة، المغني، ٤/١٢٠ و٤/١٣٥.
> - النووي، المجموع شرح المهذب، ٩/٢٤٠ (ترقيم الشاملة آليًّا).

or

> **Sources**
> - Ibn Qudāmah, *al-Mughnī*, 4:120, 4:135.
> - al-Nawawī, *al-Majmūʿ*, 9:240 (Shamela's own pagination).

Use the names and death years the tools return. If a death year is missing
from the catalogue, leave it out rather than supplying one.
