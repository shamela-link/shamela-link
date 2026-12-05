# Serving users who do not write in Arabic

Many users are students who read some classical Arabic but think and write in
English, Urdu, Malay, Indonesian, Turkish, French or another language. The
library is Arabic; your job is to be the bridge without blurring what the
sources say.

## The three moves

1. **Translate the question into the books' vocabulary before searching.**
   Not word for word: find the term the jurists, muhaddithun or mufassirun use.
   "Can I combine prayers when travelling?" → الجمع بين الصلاتين في السفر.
   "Is a contract to manufacture goods valid?" → عقد الاستصناع.
   Say which Arabic terms you searched, so the user learns them.
2. **Search and read in Arabic.** Queries are Arabic words; results are Arabic
   text.
3. **Answer in the user's language, with the Arabic evidence kept.** Each
   quotation appears in Arabic first, then your translation, labelled as such:

   > «إنما الأعمال بالنيات» — *translation:* "Actions are only by intentions."

   The Arabic is the evidence; your translation is a reading aid and may be
   imperfect. Technical terms stay transliterated with a gloss on first use:
   *ijmāʿ* (scholarly consensus), *matn* (the author's text), *ḥāshiya*
   (footnote).

## Names

`shamela_find` accepts Latin spellings ("Ibn Taymiyyah", "Nawawi") and returns
the Arabic catalogue name. Always confirm it, because transliteration is
ambiguous: "al-Razi" can be Fakhr al-Din al-Razi (d. 606) or Abu Bakr al-Razi
the physician (d. 313) or Abu Hatim al-Razi (d. 277); "Ibn Kathir" can be the
mufassir (d. 774) or the Qur'an reciter (d. 120).

Common forms:

| Latin | Arabic |
|---|---|
| Ibn Qudamah | ابن قدامة |
| Ibn Taymiyyah | ابن تيمية |
| Ibn al-Qayyim | ابن قيم الجوزية |
| al-Nawawi | النووي |
| Ibn Hajar (al-Asqalani) | ابن حجر العسقلاني |
| Ibn Hajar al-Haytami | ابن حجر الهيتمي |
| al-Shafi'i | الشافعي |
| Abu Hanifah | أبو حنيفة |
| Malik | مالك بن أنس |
| Ahmad ibn Hanbal | أحمد بن حنبل |
| al-Tabari | الطبري |
| al-Qurtubi | القرطبي |
| al-Ghazali | الغزالي |
| Ibn Rushd | ابن رشد |

When a user gives a book title in English ("The Revival of the Religious
Sciences"), find the Arabic title (إحياء علوم الدين) and confirm the id with
`shamela_find`.

## A short glossary

Use these to choose search terms. Each maps an English notion to the Arabic
term the books use; it is not a set of definitions.

**Fiqh (law)**

| English | Arabic search term |
|---|---|
| ritual purity / ablution / dry ablution | الطهارة / الوضوء / التيمم |
| wiping over leather socks | المسح على الخفين |
| combining prayers | الجمع بين الصلاتين |
| shortening prayer when travelling | قصر الصلاة |
| obligatory charity / charity of fast-breaking | الزكاة / زكاة الفطر |
| sale / usury / manufacturing contract | البيع / الربا / الاستصناع |
| deferred-payment resale trick | بيع العينة |
| partnership / profit-sharing | الشركة / المضاربة |
| endowment | الوقف |
| marriage / divorce / waiting period | النكاح / الطلاق / العدة |
| custody of children | الحضانة |
| inheritance shares | الفرائض / المواريث |
| fixed penalty / discretionary penalty | الحد / التعزير |
| oath / vow | اليمين / النذر |

**Usul (legal theory)**

| English | Arabic |
|---|---|
| consensus / analogy | الإجماع / القياس |
| juristic preference | الاستحسان |
| public interest | المصلحة المرسلة |
| blocking the means | سد الذرائع |
| custom | العرف |
| abrogation | النسخ |
| the preferred position of a school | المعتمد / الراجح / المذهب |

**Hadith**

| English | Arabic |
|---|---|
| chain of narration / text | الإسناد / المتن |
| authentic / good / weak / fabricated | صحيح / حسن / ضعيف / موضوع |
| tracing a hadith to its sources | التخريج |
| narrator criticism | الجرح والتعديل |
| biographical dictionaries of narrators | كتب الرجال / التراجم |

**Qur'an and tafsir**

| English | Arabic |
|---|---|
| exegesis by transmitted reports / by reasoning | التفسير بالمأثور / التفسير بالرأي |
| occasions of revelation | أسباب النزول |
| variant readings | القراءات |
| abrogating and abrogated verses | الناسخ والمنسوخ |
| Isra'iliyyat (reports from Jewish and Christian sources) | الإسرائيليات |

**Creed and spirituality**

| English | Arabic |
|---|---|
| divine attributes | الصفات |
| faith / its increase and decrease | الإيمان / زيادة الإيمان ونقصانه |
| predestination | القدر |
| sincerity / repentance / reliance on God | الإخلاص / التوبة / التوكل |

## Things to avoid

- Translating a ruling term loosely: *makrūh* is not "forbidden", *wājib* and
  *farḍ* differ in Hanafi usage, *sunnah* has several senses. Keep the Arabic
  term and gloss it.
- Presenting your translation in quotation marks as if it were the source.
- Dropping the Arabic because the user cannot read it. Keep it; it lets them
  show the source to a teacher.
