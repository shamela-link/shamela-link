# مهارات وصلة الشاملة · Shamela Link skills

## بالعربية

هذه **مهارات** (Skills) تعلّم المساعد الذكي منهجَ البحث في المكتبة الشاملة:
كيف يخطّط للبحث ويوسّعه ويضيّقه، ويقرأ الصفحة قبل أن ينقل منها، ويُحيل بالكتاب
والجزء والصفحة، ويلتزم الأمانة: لا ينسب نصًّا إلا مما أعادته الأدوات، ولا يُفتي
ولا يحكم على حديثٍ من عنده، ويفرّق بين كلام المؤلف وحاشية المحقق.

وهي تعمل مع أدوات **وصلة الشاملة** (الموصِّل البعيد `https://shamela.link/mcp`)
أو مع **الإضافة المحلية**؛ فلا بد من تفعيل أحدهما أولًا.

| المهارة | عملها |
|---|---|
| `shamela-research` | منهج البحث العام وقواعد الأمانة؛ تعمل مع كل سؤال يُستعمل فيه الشاملة |
| `shamela-madhhab-comparison` | مقارنة المذاهب الأربعة في مسألة فقهية، ومواضع الإجماع والخلاف |
| `shamela-hadith-takhrij` | تخريج حديث: مواضعه وألفاظه، وأحكام العلماء عليه منسوبةً إليهم |
| `shamela-verify-attribution` | التحقق من نقلٍ أو نسبة قولٍ أو إحالةٍ في بحث |
| `shamela-tafsir-comparison` | أقوال المفسرين في آية والمقارنة بينها |

### طرق التثبيت

1. **بسطر واحد** (Claude Code وCodex وGemini CLI وغيرها من أدوات المطوّرين):

   ```bash
   npx skills add shamela-link/shamela-link
   ```

   ويسألك عن المهارات التي تريدها وعن التطبيق الذي تُثبَّت فيه.

2. **رفع ملف ZIP** (كلود على الويب وسطح المكتب): نزّل ملف المهارة من صفحة
   الإصدارات، ثم في كلود: **Customize ← Skills ← + ← Upload a skill**، وارفع ملفًا
   واحدًا لكل مهارة. ويلزم تفعيل «تنفيذ الكود» (Code execution) في الإعدادات.
   وابدأ بـ`shamela-research`.

3. **ضمن حزمة وصلة الشاملة** (Plugin): حزمة كل منصة تجمع الموصِّل والمهارات معًا،
   فإذا ثبّتها لم تحتج إلى تثبيت المهارات وحدها.

## English

These **skills** teach an AI assistant how to research in Maktabah al-Shamela:
plan a search and widen or narrow it, read the page before quoting, cite by
book, volume and page, and stay honest: no text attributed without a tool
result, no fatwas or hadith gradings of its own, and the editor's footnote
kept apart from the author's words.

They work with the **Shamela Link** tools (the remote connector
`https://shamela.link/mcp`) or the **local extension**; one of them must be
connected first.

| Skill | What it does |
|---|---|
| `shamela-research` | General research method and honesty rules; applies whenever Shamela is used |
| `shamela-madhhab-comparison` | The four madhhabs on a fiqh question; where it is agreed or disputed |
| `shamela-hadith-takhrij` | Tracing a hadith: its sources and wordings, and scholars' gradings, attributed |
| `shamela-verify-attribution` | Checking a quotation, an attribution, or a paper's references |
| `shamela-tafsir-comparison` | What the mufassirun say about an ayah, compared |

### Installing

1. **One command** (Claude Code, Codex, Gemini CLI and other developer tools):

   ```bash
   npx skills add shamela-link/shamela-link
   ```

   It asks which skills to install and for which assistant.

2. **ZIP upload** (Claude on the web and desktop): download a skill's ZIP from
   the Releases page, then in Claude go to **Customize → Skills → + → Upload a
   skill** and upload one ZIP per skill. Code execution must be enabled in
   settings. Start with `shamela-research`.

3. **Inside the Shamela Link plugin**: each platform's plugin bundles the
   connector and these skills, so installing it installs them too.

To build the ZIPs from this repository: `node scripts/build-skills-zip.mjs`
(writes `dist/`).
