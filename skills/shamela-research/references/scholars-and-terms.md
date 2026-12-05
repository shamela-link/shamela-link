# Scholars and terms

Two recurring tasks that are not covered by the dedicated skills: a scholar's
biography (ترجمة عالم / سيرة عالم) and the history of a term or idea across
the centuries (تتبع مصطلح).

## A scholar's biography

What the catalogue gives is thin: a name, a death year and a list of books. The
biography itself lives in the books of tarajim (biographical dictionaries), so
the method is: identify the person, then read what the biographers wrote.

1. **Identify the person.** `shamela_find` `{"query": "ابن رجب", "type": "author"}`.
   Several scholars often share a short name (ابن حجر: العسقلاني and الهيتمي;
   الرازي: several). Use the death year and books to pick the right one, and
   tell the user which one you mean if there is any doubt.
2. **Catalogue facts.** `shamela_get_author` `{"author_id": …}` gives the
   catalogue name, death year and the books in Shamela with their ids. Say these
   are catalogue data. If the catalogue has no death year, do not supply one
   from memory as if it came from the library.
3. **Biographical entries.** Search the tarajim books for the person's full name
   or best-known form with `match: "phrase"`. Useful works, if present
   (find their ids with `shamela_find`): سير أعلام النبلاء للذهبي، تاريخ
   الإسلام للذهبي، الوافي بالوفيات، شذرات الذهب، الأعلام للزركلي، and the
   school-specific tabaqat (طبقات الشافعية الكبرى، الذيل على طبقات الحنابلة،
   الجواهر المضية للحنفية، الديباج المذهب للمالكية). For narrators of hadith:
   تهذيب الكمال، تهذيب التهذيب، تقريب التهذيب، ميزان الاعتدال.
   `shamela_search_titles` with the name and `scope.book_ids` of a tarajim book
   often lands directly on the entry, because entries are headed by the name.
4. **Read the entry** with `shamela_read`, and use `count` when it runs over
   several pages.
5. **Write the biography** from what the entries say: name and lineage, birth
   and death, teachers and students, works, travels, and what the biographers
   said of him, each attributed («قال الذهبي: …»). Where biographers differ (a
   death year, a teacher), say so with both references.

The catalogue's author is not a hadith narrator record, and a narrator id from
page services is not an `author_id`. For a narrator, go to the rijal books in
step 3.

## Tracing a term or idea through the centuries

Use this when the user asks how a concept was defined, when a term appears
first, or how its meaning shifted (مثل: «تطور مصطلح السنة عند المحدثين والفقهاء»،
"how did 'maqasid' develop?").

1. **Fix the wording.** The term as the books write it, its variants and
   neighbouring terms (المقاصد، مقاصد الشريعة، المصالح). Decide the field
   (usul, fiqh, tasawwuf, kalam) and its categories via
   `shamela_list_categories`.
2. **Get the shape of the field.**
   - For one root word: `shamela_search`
     `{"query": "قصد", "morphology": true, "coverage_only": true}` gives counts by
     category, century, book and author. It is a profile of a root, not of a
     term; read it as "where the root is busy", not as the term's history.
   - For a fiqh term across the schools: `shamela_research_scope`
     `{"term": "…", "synonyms": [ … ]}`.
3. **Walk the centuries.** Run the phrase search one period at a time, by the
   author's death year:

   ```json
   {"query": "مقاصد الشريعة", "match": "phrase", "scope": {"period_from": 1, "period_to": 500, "period_basis": "died"}}
   ```

   then 501–700, 701–900, and so on. Note the earliest authors in which the
   term appears in the sense you are tracing, and read them.
   `shamela_list_books` `{"died_from": 401, "died_to": 500, "category_id": …}`
   shows which books of a field the library holds for a century.
4. **Definitions.** Search the definition dictionaries and usul works for the
   term with «هو» or «عبارة عن» nearby, or read their entries: التعريفات
   للجرجاني، كشاف اصطلاحات الفنون، الكليات للكفوي، and the opening chapters
   of usul works.
5. **Write it up** as a short chronology: century, author (death year), book,
   the quotation that shows the use or definition, and your summary of the
   shift. State that "earliest found" means earliest in the books searched;
   older uses may exist in works not in the library or worded otherwise.

Do not date a use by a book's catalogue date: it is a dating year, usually the
author's death, not the year the book was written. Use the author's death year
and say that is what you used.
