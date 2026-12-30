/* ============================================================
   FREE GUIDES — edit this list to add / remove guides
   ------------------------------------------------------------
   slug    : opens guide.html?g=<slug> (content lives in guides/<slug>.json)
   link    : use INSTEAD of slug for guides that live elsewhere (Notion, Drive…)
   title   : ชื่อไกด์
   desc    : 1 short line
   topic   : one of TOPICS below
   tool    : one of TOOLS below
   keyword : the word people comment under your reel
   count   : optional, e.g. "100 คำสั่ง"
   isNew   : true = shows a NEW sticker
   titleEn / descEn / countEn : English text shown when the EN button is on
   Newest guides go at the TOP. Filters only show topics/tools that have guides.
   ============================================================ */

const TOPICS = ["Image & photo", "Office & productivity", "Presentation", "AI video", "Content creation", "Prompting", "Vibe coding"];
const TOOLS  = ["ChatGPT", "Gamma", "HeyGen", "Higgsfield", "Claude", "CapCut", "Multi-tool"];

const GUIDES = [
  { // keyword ดราม่า
    slug: "higgsfield-short-drama", title: "Higgsfield × ChatGPT: สร้างละครสั้นจากเรื่องของเรา",
    desc: "พรอมต์ character sheet + ภาพสถานที่ แล้วสั่ง /short-drama ใน ChatGPT",
    topic: "AI video", tool: "Higgsfield", keyword: "ดราม่า", count: "5 ขั้น", isNew: true,
    titleEn: "Higgsfield × ChatGPT: turn your story into a short drama",
    descEn: "Character sheet + location prompts, then /short-drama in ChatGPT", countEn: "5 steps"
  },
  { // keyword CapCut
    slug: "chatgpt-capcut", title: "ChatGPT × CapCut: สร้างโมชั่น AI แล้วแก้ต่อบนไทม์ไลน์ได้เลย",
    desc: "ติดตั้งปลั๊กอิน ให้ ChatGPT คิดไอเดีย เขียนพรอมต์ สร้างโมชั่น + 8 สไตล์ให้ก๊อป",
    topic: "AI video", tool: "Multi-tool", keyword: "CapCut", count: "7 ขั้น", isNew: true,
    titleEn: "ChatGPT × CapCut: make AI motion, then edit it on the timeline",
    descEn: "Install the plugin, get ideas and a prompt from ChatGPT, create the motion + 8 styles to copy", countEn: "7 steps"
  },
  { // keyword SEEDAUDIO
    slug: "capcut-seed-audio", title: "Seed Audio 1.5: โคลนเสียงตัวเอง ทำเสียงจากพรอมต์ แปลได้ 30 ภาษา",
    desc: "อัปโหลดเสียงเราครั้งเดียว พิมพ์ประโยคไหนก็ได้ AI พูดเป็นเสียงเรา + เจนบทสนทนา + พรอมต์",
    topic: "AI video", tool: "CapCut", keyword: "SEEDAUDIO", count: "4 ฟีเจอร์", isNew: true,
    titleEn: "Seed Audio 1.5: clone your voice, audio from prompts, 30 languages",
    descEn: "Upload your voice once, type any line, the AI says it in your voice + AI dialogue + prompts", countEn: "4 features"
  },
  {
    slug: "capcut-web", title: "CapCut Web: เจนแล้วแก้เฉพาะจุด ไม่ต้องเจนใหม่ทั้งคลิป",
    desc: "3 ฟีเจอร์: เลือกช่วงบนไทม์ไลน์, สตูดิโอโปรดักชัน, บิลบอร์ดยักษ์ + พรอมต์",
    topic: "AI video", tool: "CapCut", keyword: "CAPCUTWEB", count: "3 ฟีเจอร์", isNew: true,
    titleEn: "CapCut Web: generate, then fix only what you need",
    descEn: "3 features: select a timeline range, the production studio, a giant billboard + prompts", countEn: "3 features"
  },
  {
    slug: "studio", title: "Studio — สตูดิโอตัดคลิปของฉันเอง",
    desc: "พรอมต์เดียวสร้างเว็บตัดคลิปในเครื่อง ให้ Claude ตัดก่อน แล้วปรับทีละช็อตเอง",
    topic: "AI video", tool: "Claude", keyword: "STUDIO", count: "4 หน้า", isNew: true,
    titleEn: "Studio — my own clip-editing studio",
    descEn: "One prompt builds a local clip-editing site: Claude makes the first cut, you fine-tune shot by shot", countEn: "4 pages"
  },
  {
    slug: "style-kit", title: "มหากาพย์ตัดคลิปด้วย AI — EP 1 คลังวัตถุดิบ",
    desc: "ทำ Style Kit ครั้งเดียว ให้ Claude ตัดคลิปออกมาเป็นสไตล์เรา ไม่เหมือนใคร",
    topic: "AI video", tool: "Claude", keyword: "kits", count: "5 พรอมต์", isNew: true,
    titleEn: "The Epic of Editing with AI — EP 1: The Style Kit",
    descEn: "Build a Style Kit once so Claude edits clips in your own style, not everyone else's", countEn: "5 prompts"
  },
  {
    slug: "christmas-photobooth", title: "Christmas Photobooth — คลิปโฟโต้บูธแฟลชสตูดิโอ",
    desc: "Prompt เดียวใส่ไฟแดง แฟลชตรงบีต และปริ้นขาวดำเด้งทับหน้าทุกท่า",
    topic: "AI video", tool: "Claude", keyword: "BOOTH", count: "6 ขั้น", isNew: true,
    titleEn: "Christmas Photobooth — a studio-flash photobooth edit",
    descEn: "One prompt adds a red focus light, on-beat flashes and a black-and-white print over your face in every pose", countEn: "6 steps"
  },
  {
    slug: "file-sort", title: "จัดไฟล์ทั้งเครื่องด้วย Claude ใน 1 นาที",
    desc: "Prompt เดียวจัด Downloads รก ๆ เข้าโฟลเดอร์ ไม่ต้องเขียนโค้ด ไม่มีไฟล์หาย",
    topic: "Office & productivity", tool: "Claude", keyword: "FILE", count: "8 ขั้น", isNew: true,
    titleEn: "Sort every file on your computer with Claude in 1 minute",
    descEn: "One prompt turns a messy Downloads folder into neat folders: no code, nothing deleted", countEn: "8 steps"
  },
  {
    slug: "cafe-mood", title: "CAFE MOOD — เว็บสั่งกาแฟแบบมีลูกเล่น",
    desc: "Prompt เดียวสร้างเว็บร้านกาแฟ: แก้วดูดเข้าตะกร้า ท็อปปิ้งตกทีละเม็ด",
    topic: "Vibe coding", tool: "Claude", keyword: "CAFE", count: "21 ลูกเล่น", isNew: true,
    titleEn: "CAFE MOOD — a coffee order site with motion",
    descEn: "One prompt builds a café ordering site: cups fly into the cart, toppings drop piece by piece", countEn: "21 effects"
  },
  {
    slug: "japan-mood", title: "Japan mood prompts / Cinema",
    desc: "ทำ AI short film สไตล์ญี่ปุ่น 6 ฉาก ตัวละครเดียวกันทุกฉาก",
    topic: "AI video", tool: "Higgsfield", keyword: "JAPAN", count: "6 ฉาก", isNew: true,
    descEn: "Make a Japanese-style AI short film: 6 scenes, same character in every shot", countEn: "6 scenes"
  },
  {
    slug: "heygen-commands", title: "HeyGen Command Cheat Sheet",
    desc: "28 คำสั่งตามขั้นตอนผลิตวิดีโอ + ChatGPT prompt pack",
    topic: "AI video", tool: "HeyGen", keyword: "HEYGEN", count: "28 คำสั่ง", isNew: true,
    descEn: "28 commands in video-production order + a ChatGPT prompt pack", countEn: "28 commands"
  },
  {
    link: "https://app.notion.com/p/HollyLand-3f99be65bcad801ca49fe7443eff8f15",
    title: "UGC Guide",
    desc: "ไกด์ทำคอนเทนต์ UGC (เปิดใน Notion)",
    topic: "Content creation", tool: "Multi-tool", keyword: "UGC",
    descEn: "A guide to making UGC content (opens in Notion)"
  },
  {
    slug: "gamma-presentation", title: "สร้างรายงานเป็นสไลด์ด้วย Gamma AI",
    desc: "จากไฟล์ CSV → executive presentation ใน 7 ขั้น + prompt",
    topic: "Presentation", tool: "Gamma", keyword: "GAMMA", count: "7 ขั้น",
    descEn: "From a CSV file to an executive presentation in 7 steps + prompts", countEn: "7 steps", titleEn: "Turn a report into slides with Gamma AI"
  },
  {
    slug: "photo-commands", title: "Photo Cheat Code",
    desc: "65 คำสั่งแต่งรูป: camera look, มุมกล้อง, แสง, ลบคน",
    topic: "Image & photo", tool: "ChatGPT", keyword: "PHOTO", count: "65 คำสั่ง",
    descEn: "65 photo-editing commands: camera looks, angles, lighting, removing people", countEn: "65 commands"
  },
  {
    slug: "office-100", title: "100 Office & Productivity Prompts",
    desc: "คำสั่งลัด ChatGPT สำหรับอีเมล ประชุม Excel และสไลด์",
    topic: "Office & productivity", tool: "ChatGPT", keyword: "OFFICE", count: "100 คำสั่ง",
    descEn: "ChatGPT shortcuts for email, meetings, Excel and slides", countEn: "100 commands"
  },
  {
    slug: "visual-100", title: "100 Visual Prompt Shortcuts",
    desc: "คีย์เวิร์ดสร้างภาพ: ไดอะแกรม อินโฟกราฟิก สินค้า UI",
    topic: "Image & photo", tool: "ChatGPT", keyword: "CHEATCODE", count: "100 คำสั่ง",
    descEn: "Image keywords for diagrams, infographics, products and UI", countEn: "100 commands"
  }
];
