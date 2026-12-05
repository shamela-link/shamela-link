# Citing from Shamela

How to turn tool results into references a reader can check. The rule behind
all of it: a reader must be able to open the same book at the same place and
find the same words.

## What a reference needs

| Part | Arabic | Source |
|---|---|---|
| Author (short name, death year) | الشاطبي (ت ٧٩٠هـ) | `shamela_get_citation`, `shamela_get_book` |
| Title | الموافقات | same |
| Volume and printed page | ج ٢ ص ٤٥ / ٢/٤٥ | the read result, `shamela_get_citation` |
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
- Arabic form: «الموافقات، للشاطبي، ٢/٤٥» or «الشاطبي، الموافقات (٢/٤٥)».
  English form: "al-Shāṭibī, al-Muwāfaqāt, 2:45" or "vol. 2, p. 45".
  (The numbers in this file show the form only; they are not real references.)
- One-volume books: page only (ص ٤٥).
- **Shamela's own numbering.** Some books are not tied to a printed edition;
  their page numbers are Shamela's own. Say so in the reference («ترقيم
  الشاملة آليًّا») and include the link, so nobody hunts for that page in a
  printed copy, but **only when a tool result says so**. Without that note,
  the volume and page belong to the edition Shamela digitised (often named in
  the book title, e.g. «ط المنيرية», «ت التركي»); calling them Shamela's own
  numbering would be a false claim about the source.
- A passage spanning pages: ٢/٤٥–٤٦.

## Whose words: body, footnote, report

How you attribute matters as much as where.

| Situation | Arabic wording | English wording |
|---|---|---|
| The author's own text (matn/body) | قال الشاطبي في الموافقات (٢/٤٥): «…» | al-Shāṭibī writes in al-Muwāfaqāt (2:45): "…" |
| An editor's footnote | قال محقق الموافقات في الحاشية (٢/٤٥): «…» | The editor of al-Muwāfaqāt notes (2:45, n.): "…" |
| A report of another scholar | نقل الشاطبي عن القرافي قوله: «…» (الموافقات ٢/٤٥) | al-Shāṭibī reports al-Qarāfī as saying: "…" (al-Muwāfaqāt 2:45) |
| A position the author reports and rejects | ذكر الشاطبي قولًا بـ… ثم ردّه | al-Shāṭibī mentions the view that … and then rejects it |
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
> - الشاطبي، الموافقات، ٢/٤٥ و٢/٥٠.
> - ابن عبد البر، التمهيد، ٥/٣٢ (ترقيم الشاملة آليًّا).

or

> **Sources**
> - al-Shāṭibī, *al-Muwāfaqāt*, 2:45, 2:50.
> - Ibn ʿAbd al-Barr, *al-Tamhīd*, 5:32 (Shamela's own pagination).

The note in brackets is there only because, in this illustration, the tool
said so for that book.

Use the names and death years the tools return. If a death year is missing
from the catalogue, leave it out rather than supplying one.
