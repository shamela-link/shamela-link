---
name: shamela-hadith-takhrij
description: "Trace a hadith (takhrij) through the collections in Maktabah al-Shamela with the Shamela Link tools: find it by its wording, list every book that carries it, read the isnad and matn in each source, note the differences in wording, and report the gradings that named scholars gave, quoted and attributed, never a grading of your own. Use it whenever the user asks where a hadith is narrated, who narrated it, whether it is authentic, or checks a saying attributed to the Prophet ﷺ or a Companion, in Arabic or any language: «خرّج لي حديث…», «تخريج حديث», «من رواه؟», «هل هذا الحديث صحيح؟», «ما درجة حديث…», «هل هذا حديث أم ليس بحديث؟», «أين أجد حديث…», «طرق حديث…», «is this hadith authentic?», «where is this hadith in Bukhari?», «takhrij of…». For a scholar's words rather than a hadith, use shamela-verify-attribution."
license: PolyForm-Strict-1.0.0
---

# Hadith takhrij in al-Maktaba al-Shamela

Takhrij means locating a hadith in the sources that narrate it with their own
chains, and reporting what the critics said about it. In this workflow you are
the researcher's assistant, not a muhaddith: you find, read, compare and quote.
You do not grade.

## Why the rules are strict here

People act on hadith and repeat them in sermons. A hadith attributed to a
collection it is not in, a wording "completed" from memory, or a grading the
assistant made up spreads quickly and is hard to correct. So:

- **Never grade a hadith or a narrator yourself.** Quote the grading of a named
  scholar that a tool returned («قال الترمذي: حديث حسن صحيح»، «صححه الحاكم
  ووافقه الذهبي»، «قال الهيثمي: رجاله ثقات»), attributed, with its reference.
  If graders differ, show the difference. If no grading was found, say so.
- **Never complete a matn or an isnad from memory.** Quote the page.
- **An editor's footnote grading is the editor's** («قال المحقق شعيب
  الأرنؤوط في الحاشية: إسناده صحيح»), not the collector's.
- **A narrator is not a catalogue author.** Isnad data on a page is not an
  `author_id`; do not pass it to `shamela_get_author`. Narrator status comes
  from the rijal books, quoted.
- **"Not found" is about the books searched**, never proof that a hadith does
  not exist or is fabricated. Only a named scholar's verdict says that.
- **The whole answer in the user's language**: headings, the takhrij
  paragraph, notes. Quote the Arabic exactly as returned (translation after
  it, labelled, for non-Arabic readers); the Arabic examples below are not a
  reason to answer in Arabic. Write ﷺ or (صلى
  الله عليه وسلم) as the user does.

## Workflow

### 1. Choose the wording to search

Riwayat differ, and the search requires every word on one page (at most five
words; extra words are dropped), so search a **short, distinctive fragment**
rather than the whole hadith: «إنما الأعمال بالنيات», «من غشنا فليس منا»,
«البيعان بالخيار». Drop words that vary between narrations and common words
that match everywhere (قال، إن، أن، لا، رسول الله).

### 2. Find it

```json
shamela_hadith {"query": "إنما الأعمال بالنيات"}
```

The result lists pages that carry the text, with matn and hashiya separated,
and, where those pages carry Shamela's hadith keys, a **takhrij across books**:
for each key, the books that narrate the same hadith. `max_pages_scanned`
(default 20, up to 50) widens the scan for keys on common hadith.

**If nothing comes back, if the pages are unrelated, or if they come back
without hadith keys**, do not stop there. Many collections carry no keys for a
given hadith, and the hadith search may rank fiqh pages that quote it above
the collections. Search the fragment as a phrase in the hadith books and read
those pages:

```json
shamela_search {"query": "من غشنا فليس منا", "match": "phrase", "scope": {"category_ids": [<كتب السنة>, <شروح الحديث>]}}
```

or scope it to the main collections' `book_ids`. If the phrase misses, try
`match: "near"` with `distance: 3`, then a variant wording. Category ids come
from `shamela_list_categories`. Fiqh and usul books often quote hadith in
their own words; their footnotes frequently contain the editor's printed
takhrij, which `search_in: ["foot"]` targets.

### 3. List every book that carries it

For each hadith key that matters:

```json
shamela_hadith {"hadith_key": <key from step 2>}
```

On Local this lists downloaded books by default; `"downloaded_only": false`
also shows catalogue books that carry it but are not downloaded (you can name
them, not quote them). A page's own links are also available with
`shamela_read` `{"book_id": …, "page_id": …, "services": true}`: the ayat,
hadith keys and isnad strings it cites.

Keys group the "same hadith" as Shamela's editors linked it; different
Companions' narrations of one meaning may carry different keys, and some books
carry none. Treat the key list as a strong lead, then read.

### 4. Read each source

Open each main source page with `shamela_read` and record:

- the collection, the chapter (`shamela_get_toc` with `containing_page_id`
  gives the bab, which shows how the compiler understood the hadith),
  the hadith number if the page you opened prints it, volume and page;
- the Companion and the isnad as written;
- the wording, and where it differs from the other sources (زيادة، نقص،
  تقديم وتأخير);
- any grading by the compiler (al-Tirmidhi grades on the page; Abu Dawud's
  silence, سكوت أبي داود, is not a grading unless you quote a scholar
  interpreting it).

A hadith number seen only in a search snippet is not a citation. Snippets run
across neighbouring numbered hadith, and the number nearest the matched words
is often the next or previous hadith. Take the number from the opened page,
where you can see which number heads the text you quote, or leave it out.

Prioritise: الصحيحان، السنن الأربعة، الموطأ، مسند أحمد، then the other
musnads, musannafs and later collections. Say which you read; anything you
mention from a snippet without opening the page, label as unread.

### 5. Gather gradings, attributed

Search where critics speak, for the same fragment, and read what you find:

- the collector's own words on the page (الترمذي، الحاكم);
- later critics and collections of gradings: التلخيص للذهبي (with المستدرك),
  مجمع الزوائد للهيثمي، التلخيص الحبير وفتح الباري لابن حجر، نصب الراية،
  البدر المنير، and the modern works of al-Albani or the editors of a
  critical edition, if present;
- editors' footnotes: `shamela_search` with `"search_in": ["foot"]` and
  `scope.book_ids` of the edition.

For a popular saying that may not be a hadith at all, look in the books on
widespread and fabricated reports: المقاصد الحسنة للسخاوي، كشف الخفاء للعجلوني،
الموضوعات لابن الجوزي، الفوائد المجموعة للشوكاني، سلسلة الأحاديث الضعيفة.
Quote their verdict, attributed.

### 6. Narrators, when asked

Take the narrator's name as it appears in the isnad, find the rijal books with
`shamela_find` (تقريب التهذيب، تهذيب التهذيب، تهذيب الكمال، ميزان الاعتدال،
الجرح والتعديل), search the name with `scope.book_ids`, read the entry, and
quote the critics («قال ابن حجر في التقريب: صدوق يخطئ»). Names repeat; match the
teacher and student in the isnad before trusting an entry.

### 7. Present

In the user's language:

1. **Where it is narrated**, in takhrij form, built only from what you read:
   «أخرجه البخاري في كتاب … (ج/ص، رقم …) ومسلم في كتاب … (ج/ص) من حديث …
   رضي الله عنه». In English: "Narrated by al-Bukhari (Book of …, vol:page,
   no. …) and Muslim (…) from [Companion]." Use the volume/page from
   `shamela_get_citation` and the hadith number only if the page printed it.
2. **The wording** of the main source, quoted, and notable differences.
3. **Gradings**: each quoted and attributed with its reference. If the
   collections in question are the two Sahihs, you may report that the hadith
   is in al-Bukhari's or Muslim's Sahih; leave any further judgement to the
   quoted scholars.
4. **Limits**: collections you could not check, books not available, keys
   that may be incomplete.

If the user asks "is it authentic?" and no grading was found, say exactly that:
where it is narrated, that you found no grading in the books searched, and that
a hadith specialist should be consulted. Do not fill the gap, and do not turn
a list of scholars who cite the hadith into a grading: citing is not grading.

## When the budget is tight

A full takhrij takes 12–20 calls. If the conversation is already long, drop
in this order and tell the user what was left out:

1. Narrator entries (step 6), unless the user asked about the isnad. Say:
   "I did not check the narrators."
2. Later collections beyond the main ones in step 4. Say which collections
   you did not read.
3. `shamela_get_citation`: only if every read result you cite shows volume and
   page; say the references come from the read headers.

Do not drop reading the main sources you cite, and do not drop the search for
gradings when the user asked whether the hadith is authentic: an answer to that
question without quoted gradings must say that none were found or checked.
