---
name: shamela-madhhab-comparison
description: "Compare the four Sunni madhhabs (Hanafi, Maliki, Shafi'i, Hanbali) on a fiqh question from their own books in Maktabah al-Shamela, with the Shamela Link tools: size the question per school, find where it is called agreed or disputed, read each school's relied-upon works, and present the positions with evidence and references, neutrally and without issuing a fatwa. Use it whenever the user asks what the schools or the jurists say on a question, whether there is ijma, or what the strongest view is, in Arabic or any language: «ما حكم … عند المذاهب الأربعة», «أقوال الفقهاء في…», «مقارنة بين المذاهب في…», «هل في المسألة إجماع؟», «ما الراجح في…», «مذهب الحنابلة في…», «الخلاف في…», «نازلة معاصرة», «compare the madhhabs on…», «what do the four schools say about…», «is there consensus that…». Not for tracing a hadith (shamela-hadith-takhrij) or checking a single quotation (shamela-verify-attribution)."
license: PolyForm-Strict-1.0.0
---

# Comparing the madhhabs in al-Maktaba al-Shamela

The goal is a comparison a student of fiqh could hand to a teacher: each school's
position taken from that school's own books, with its evidence, its internal
variants, and a reference for every claim. The tools make two specific errors
easy, and this workflow is built to prevent them:

- **Reporting a school as silent** because one search found nothing, when its
  books simply word the question differently or are not in the library.
- **Reporting a school's view from another school's book.** A Hanbali
  compendium reporting the Hanafi view is a Hanbali's report of the Hanafis,
  useful but second-hand.

## Ground rules

- Quote only what a tool returned; cite volume and page via
  `shamela_get_citation`; never fill a gap from memory.
- A footnote is the editor's words; a consensus claim in a footnote is the
  editor's claim.
- "Not found" and "silent" are statements about the books searched.
- Counts (hits, formulas) show where to read; they are never a verdict.
- **Neutral by default.** Present the positions and their evidence. Do not
  choose between them unless the user asks; if they ask, report the tarjih of
  named scholars (who preferred what, and why), and label any view of your own
  as yours.
- **No fatwa.** If the user is asking about their own situation, present the
  positions and say that the ruling for their case should come from a
  qualified mufti who can hear the details.
- **The whole answer in the user's language**: headings, table headers, school
  names, notes. Only quotations stay in Arabic (translation after, labelled,
  for non-Arabic readers). The Arabic tool output and the Arabic examples
  below are not a reason to switch language.

## Workflow

The running example below is «زكاة الحلي» (zakat on women's jewellery).

### 1. Name the question the way the jurists do

Find the term the chapters use (زكاة الحلي، بيع العينة، قراءة الفاتحة خلف
الإمام). Schools often name the same question differently, and the Hanafis in
particular have their own vocabulary; list two or three wordings before
searching. Note the bab where it sits (الطهارة، الزكاة، البيوع، النكاح…), which
helps with `shamela_search_titles` later. If the user describes a modern case
(نازلة: insurance, cryptocurrency, organ donation), identify the classical
analogue(s) the books would discuss (التكييف الفقهي), and expect the modern
treatment to be in fatwa collections and contemporary works rather than the
classical matn; say so in the answer.

### 2. Size the question per school

```json
shamela_research_scope {"term": "زكاة الحلي", "synonyms": ["الحلي المباح"]}
```

Synonyms are other names for the **same** question. Never add the parent
chapter or a broader topic (here «الزكاة» or «الذهب»): it makes every school
"found" on pages that have nothing to do with the question.

One row per school, plus a row for books outside the four schools' own
categories (general fiqh, usul, fatwa collections). The tool prints the status
in Arabic or English depending on its interface language:

| Status | Arabic label | Meaning | What you may say |
|---|---|---|---|
| found | موجود | its books mention the term | go and read them |
| silent | سكوت | its books in the library were searched and none mention these wordings | "the books of this school searched here do not use these wordings", and try more synonyms before relying on it |
| out of scope | خارج النطاق | your scope excluded its books | nothing about the school; widen the scope |
| cannot tell | لا يُدرى | none of its books is available (Local) | nothing about the school |

Never write that a school is silent on a question from anything but a `silent`
row, and even then only about the wordings and books searched. The result also
lists each school's most-hit books with their ids, which is a good shortlist
for step 4.

### 3. Locate agreement and disagreement

```json
shamela_scan_consensus {"question": "زكاة الحلي"}
```

It counts pages where a formula of agreement (أجمعوا، بلا خلاف، لا خلاف،
بالاتفاق…) or of disagreement (اختلفوا، على قولين، روايتان، وجهان…) is
written near the subject, splits them by school, and quotes witness pages.
Leave `witnesses` at its default of 2: the output is already long (more
witnesses quickly pass 15,000 characters).

- The count is not a verdict. The index cannot see negation or rebuttal: «ولا
  إجماع في ذلك» and «ادّعى الإجماع وليس كذلك» both contain the formula.
- **A witness line is a snippet, not a source.** Before quoting one in the
  answer, open its page (`shamela_read` with `around_phrase`), or mark it as an
  unopened excerpt («مقتطف، لم تُفتح الصفحة» / "excerpt, page not opened").
- Formulas flagged with a warning count more than they prove: «الإجماع» names
  the topic and is used as readily by those who deny a consensus; «اتفق» and
  «اختلف» have everyday senses.
- «روايتان» and «وجهان» usually signal disagreement **inside** a school
  (Hanbali riwayat, Shafi'i wujuh), not between schools.
- `search_in` defaults to the body. If you add `"foot"`, a formula found there
  is the editor's claim.
- A claim of ijma is itself a report: say who claims it («حكى ابن المنذر
  الإجماع على…») and whether others dispute it, rather than asserting "there is
  consensus".
- Use the scan to find where to read. If nothing in the answer comes from it,
  leave it out rather than writing a sentence about counts.

### 4. Read each school from its own books

Search each school separately, so nothing is attributed to a school whose books
were not searched. Two ways count as searching a school; say which you used:

- the school's whole category:
  `shamela_search {"query": "زكاة الحلي", "match": "phrase", "scope": {"madhhab": ["hanafi"]}}`,
  repeated for `maliki`, `shafii`, `hanbali`;
- or directly in that school's relied-upon books with `scope.book_ids`.

Inside a single book, search the **bare noun** the chapter uses (`{"query":
"الحلي", "scope": {"book_ids": [<id>]}}`), not the question's full phrase. Books
word the question in their own way: in one large Shafi'i commentary the phrase
«زكاة الحلي» is on 3 pages and the word «الحلي» on 19, which is where the
discussion actually is.

Relied-upon works (المعتمد) of each school, where the library has them (get ids
with `shamela_find`, searching the title alone; use what is available):

| School | Mukhtasar / matn | Main commentaries and references |
|---|---|---|
| Hanafi | مختصر القدوري، كنز الدقائق | الهداية، بدائع الصنائع، البحر الرائق، رد المحتار (حاشية ابن عابدين) |
| Maliki | مختصر خليل، الرسالة لابن أبي زيد | المدونة، مواهب الجليل، الشرح الكبير للدردير مع حاشية الدسوقي |
| Shafi'i | منهاج الطالبين | المجموع شرح المهذب، روضة الطالبين، تحفة المحتاج، نهاية المحتاج، مغني المحتاج |
| Hanbali | زاد المستقنع، دليل الطالب | المغني، الإنصاف، كشاف القناع، شرح منتهى الإرادات |

Comparative works that report all schools (report, not primary source): بداية
المجتهد لابن رشد، الإشراف والإجماع لابن المنذر، المغني (for the other schools),
الموسوعة الفقهية الكويتية.

To reach the chapter fast: `shamela_search_titles`
`{"query": "زكاة الحلي", "scope": {"book_ids": [<book>]}}`, then `shamela_read`
`{"book_id": …, "title_id": …}`. To separate a scholar's own words from others'
reports about him, add `attributed_to` (his `author_id`) to an all-words
`shamela_search`; hits are marked primary or report.

While reading, note for each school:

- the **relied-upon position** (المعتمد / المذهب / الصحيح من المذهب) and the
  words the book uses to mark it;
- **internal variants** (روايتان عن أحمد، قولان للشافعي: القديم والجديد،
  وجهان للأصحاب، قول أبي يوسف ومحمد);
- the **evidence** the school's authors give (ayah, hadith, athar, qiyas),
  as they state it;
- the **conditions and details** that make positions closer or further apart
  than a one-word summary suggests.

Before you write a school's position, check it against the quotations you
collected for that school. A summary that contradicts your own quotation (for
example "the Shafi'is forbid it" next to a Shafi'i text that permits it under a
condition) is the most common error in this kind of answer.

### 5. Check what you are about to quote

If you carry a sentence from one book into the answer as a quotation, it must be
the book's wording. When unsure, batch-check with `shamela_verify_quote` (up to
10 quotations, each with its `book_id`).

### 6. Present

In the user's language:

1. **Summary**: the main positions in two or three sentences, and where the
   real disagreement lies.
2. **Table**: one row per school (and notable individual mujtahids if
   relevant): position; key evidence as the school states it; source with
   volume/page. If a school's view comes only from another school's book, say
   so in the row ("as reported by [author] in [book]", with volume and page).
3. **Agreement and disagreement**: claimed ijma (who claims it, where) and the
   witnesses that show dispute, opened or marked as unopened.
4. **Quotations**: one short verbatim line per school, attributed.
5. **Limits**: schools or works you could not check, wordings tried, and any
   `cannot tell` or `out of scope` rows.
6. **Tarjih** only if asked, as named scholars' preferences. Close with a note
   that an individual ruling needs a qualified mufti when the question is
   personal.

The table's shape (in an English answer the headers are English too; the cells
here are placeholders):

| School | Position | Evidence as they state it | Source |
|---|---|---|---|
| Hanbali | … | … | [author], [book] vol/page |

Fill the cells only from what you read in this session.

## When the budget is tight

The full workflow is about 15–20 calls. If the conversation is already long,
or results are large, drop steps in this order and tell the user what was
dropped:

1. `shamela_scan_consensus` (step 3), unless the user asked about ijma. Say:
   "I did not run a scan for claims of consensus."
2. The category-wide `scope.madhhab` searches: search only one relied-upon book
   per school instead. Say which book stood for each school.
3. `shamela_verify_quote` (step 5): quote only from pages you opened.
4. `shamela_get_citation`: only if every quoted page's read result already
   shows volume and page; say the references come from the read headers.

Never drop reading the page you quote from, and never fill a school's row
without having searched that school; leave the row as "not checked" instead.

## When the library cannot answer

- The question is modern and the classical books do not name it: say so, give
  the classical analogues you found, and point to fatwa collections or
  academic works in the library if a search finds them.
- A school's books are not available (Local, `cannot tell`): say which works
  would settle it; on Local, `shamela_find` (and `shamela_suggest_download`
  where it exists) shows whether they can be downloaded.
- The schools' books disagree with a modern summary the user brings: report
  what the books say, with references, and leave the judgement to the reader.
