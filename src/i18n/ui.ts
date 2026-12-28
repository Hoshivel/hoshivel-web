/*
  Hoshivel official portal -- the UI copy dictionary (four languages).

  Conventions follow the family (sr-web): zh-Hant is the primary language and the
  authoritative source of keys; zh-CN / ja / en carry every key (the type
  enforces completeness, so a missing key fails to compile).
  The brand name Hoshivel is always used as one whole word: never split, never
  explained etymologically, never annotated. The Chinese brand name 「星帆」 is
  used alongside it and is likewise a complete word -- but it is the **Chinese**
  brand name, so Japanese and English pages use only Hoshivel and no separate
  Japanese brand name is coined.

  -- Copy rules (site-wide; read before editing any string) ------------------
  - **A period depends on the sentence count**: one sentence takes none, two or
    more take them. Headings, labels and buttons never take one. Two deliberate
    exceptions apply: the official English tagline keeps the period from the
    finalized brand copy, and in the numbered multi-paragraph essays
    (about.v1..v5) every paragraph and pull-quote block carries a terminal
    period.
    A hard line break (`\n`) does not affect the count: a sentence set over
    three lines is still one sentence, so it takes none.
    Semicolons, colons and dashes do not end a sentence. `astro check` cannot
    verify punctuation, so check it yourself when editing copy.
  - What a user holds is an 「帳號」 (account); the interface that manages it is
    the 「帳戶中心」 (account center).
  - The genre is always written 「回合制策略」, never 「回合策略」.
  - Hoshi ID is a **service**, not a work -- but there is no need to keep
    declaring that it "is not a product"; just say what it does. Technical
    details such as short-lived credentials, refresh token rotation and reuse
    detection belong to Hoshi ID's own technical and security pages, not to the
    parent brand site.
  ---------------------------------------------------------------------------
*/

/*
  The array order is the display order in the language switcher and the sitemap:
  the three Han-script locales sit together and Latin-script en closes the list.
  Reordering changes presentation only, never routing.
*/
export const LOCALES = ["zh-Hant", "zh-CN", "ja", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh-Hant";

/** URL path prefix (the default locale lives at the root, the rest under a subpath). */
export const LOCALE_PATH: Record<Locale, string> = {
  "zh-Hant": "",
  "zh-CN": "zh-cn",
  ja: "ja",
  en: "en",
};

/** The `<html lang>` attribute value. */
export const HTML_LANG: Record<Locale, string> = {
  "zh-Hant": "zh-Hant",
  "zh-CN": "zh-CN",
  ja: "ja",
  en: "en",
};

/** The `og:locale` value. */
export const OG_LOCALE: Record<Locale, string> = {
  "zh-Hant": "zh_Hant",
  "zh-CN": "zh_CN",
  ja: "ja_JP",
  en: "en_US",
};

/** BCP-47 tag used to format dates. */
export const DATE_LANG: Record<Locale, string> = {
  "zh-Hant": "zh-Hant-TW",
  "zh-CN": "zh-Hans-CN",
  ja: "ja-JP",
  en: "en-US",
};

/** Display name in the language switcher (each written in its own language). */
export const LOCALE_LABEL: Record<Locale, string> = {
  "zh-Hant": "正體中文",
  "zh-CN": "简体中文",
  ja: "日本語",
  en: "English",
};

/** Short label (for the header language switcher; the full name goes in title/aria-label). */
export const LOCALE_SHORT: Record<Locale, string> = {
  "zh-Hant": "繁",
  "zh-CN": "简",
  ja: "日",
  en: "EN",
};

/**
 * The Han subset file this locale preloads (see styles/fonts.css and
 * scripts/subset-fonts.py).
 * The same code point is drawn differently in the three regions (関/關, 発/發,
 * 直/直), so TC, SC and JP are three separate files and cannot be shared --
 * sharing one would render Japanese headings in Chinese glyph shapes.
 * Written as `Record<Locale, ...>` rather than a chain of ternaries: forgetting
 * an entry when adding a locale fails to compile instead of silently falling
 * back to the Traditional face.
 */
export const HAN_FONT: Record<Locale, string> = {
  "zh-Hant": "/fonts/noto-serif-tc-600.woff2",
  "zh-CN": "/fonts/noto-serif-sc-600.woff2",
  ja: "/fonts/noto-serif-jp-600.woff2",
  // English pages carry no Han, but characters Playfair may lack -- Bayer
  // letters (α β γ δ) among them -- still fall through to the Han face, so keep
  // the existing behavior and preload the Traditional file.
  en: "/fonts/noto-serif-tc-600.woff2",
};

// zh-Hant is the authoritative source of keys; the other languages are forced into alignment by Record<UIKey, string>.
const zhHant = {
  "site.name": "Hoshivel",
  /** The official tagline (used by the home page UI; metadata has its own ordering). */
  "site.tagline": "始於星帆，盛於繁星",
  /** The tagline in Latin script (Han-script pages set it on its own line below the tagline). */
  "site.taglineLatin": "From a Star-Sail to a Sea of Stars.",
  /** For SEO and share cards only: the Latin tagline first, then the local language. */
  "site.metaTagline": "From a Star-Sail to a Sea of Stars. — 始於星帆，盛於繁星",
  "site.summary":
    "From a Star-Sail to a Sea of Stars. — 始於星帆，盛於繁星；Hoshivel（星帆）是獨立遊戲與世界創作團隊，從回合制策略遊戲《碎界 Shattered Realms》開始。",

  "nav.works": "作品",
  "nav.news": "新聞",
  "nav.about": "關於",
  "nav.join": "合作",

  /** The home hero's primary action: it points at the flagship work, not at "works" in general. */
  "cta.sr": "探索《碎界》",
  "cta.about": "認識我們",
  "cta.visitWork": "前往《碎界》（Shattered Realms）官網",
  "cta.visitService": "前往帳戶中心",
  "cta.detail": "作品詳情",
  "cta.detailService": "服務詳情",
  "cta.allNews": "查看全部新聞",
  "cta.join": "了解合作方式",

  "a11y.skip": "跳到主要內容",
  "a11y.langMenu": "切換語言",
  "a11y.home": "返回首頁",
  "a11y.menu": "選單",
  "a11y.external": "（外部連結，另開分頁）",

  "footer.summary": "獨立遊戲與世界創作團隊",
  "footer.worksLabel": "作品",
  "footer.servicesLabel": "服務",
  "footer.orgLabel": "組織",
  "footer.socialLabel": "社群",
  "footer.langLabel": "語言",
  "cookie.settings": "Cookie 設定",
  "cookie.title": "記住你的顯示偏好",
  "cookie.body": "偏好 Cookie 在 Hoshivel 各站記住語言與外觀，不用於分析或追蹤；必要 Cookie 一律啟用。",
  "cookie.essential": "只使用必要 Cookie",
  "cookie.remember": "記住偏好",
  "langPrompt.label": "語言建議",
  "langPrompt.message": "要切換為正體中文嗎？",
  "langPrompt.switch": "切換",
  "langPrompt.dismiss": "保持目前語言",
  "footer.github": "GitHub",
  "footer.rights": "Hoshivel",
  "policy.nav": "服務政策",
  "policy.usage": "使用政策",
  "policy.privacy": "隱私政策",

  // Home hero
  "home.hero.eyebrow": "獨立遊戲與世界創作團隊",
  /** Concise homepage positioning; the full statement remains in the brand docs and About values. */
  "home.hero.creed": "只做真正值得玩的世界",

  // Home works (alpha)
  "home.works.eyebrow": "作品",
  "home.works.title": "從第一個世界開始，把每一寸做好",

  // Home services (no chapter letter: its own section, marked by a ring)
  "home.services.eyebrow": "服務",
  "home.services.title": "讓每部作品，專注於世界本身",

  // Home star chart (the hero plate)
  "home.chart.title": "HOSHIVEL 星圖",

  // Home development news (beta)
  "home.news.eyebrow": "新聞",
  "home.news.title": "最新消息",

  // Home collaboration (delta)
  "home.join.title": "與我們協作",
  // Do not enumerate disciplines: the open directions are adjusted in roles.config.ts, and the home page should not carry a second list that goes stale.
  "home.join.lead":
    "開放按件、短期與兼職協作，期待與願意把世界做完整的夥伴同行",

  // Works page
  "works.eyebrow": "作品",
  "works.title": "正在成形的世界",
  "works.lead": "從《碎界》到 Hoshi ID，每一項都為同一件事服務：讓值得玩的世界長久存在",
  "label.work": "作品",
  "label.service": "服務",

  // Work: Shattered Realms
  "p.sr.name": "碎界",
  "p.sr.latin": "Shattered Realms",
  "p.sr.kind": "架空世界觀 · 回合制策略遊戲",
  "p.sr.status": "開發中 · 瀏覽器可玩",
  "p.sr.short": "調度手牌與角色走位，改寫地形並探索隨篇章展開的架空世界",
  // The first sentence deliberately brings all three names together (碎界 /
  // Shattered Realms / Hoshivel): it sits directly above the link out to
  // sr.hoshivel.com and is this site's fullest statement about that work.
  "p.sr.desc":
    "《碎界》（Shattered Realms）是 Hoshivel 旗下的回合制策略遊戲。踏上漂浮於虛空的碎片大地，探索隨篇章展開的架空世界。",
  "p.sr.f1": "行動點、地形高低與戰爭迷霧，構成每一步選擇",
  "p.sr.f2": "角色成長與英雄技能，組合自己的戰術",

  // Service: Hoshi ID
  "p.id.name": "Hoshi ID",
  "p.id.latin": "Universal Account",
  "p.id.kind": "Hoshivel 通用帳號服務",
  "p.id.status": "已上線 · 可用於《碎界》",
  "p.id.short": "一個帳號，連接所有 Hoshivel 世界",
  "p.id.desc":
    "Hoshi ID 是 Hoshivel 的通用帳號服務。一個帳號即可免密碼往返《碎界》與後續作品，不必重複註冊。",
  "p.id.f1": "免密碼，支援 passkey、信箱與第三方帳號登入",
  "p.id.f2": "在帳戶中心管理個人檔案、登入紀錄與已連結的服務",

  // About page
  "about.eyebrow": "關於",
  "about.title": "關於 Hoshivel",
  "about.lead":
    "懷揣做遊戲的純粹理想，打造我們心中真正嚮往的作品；這裡沒有催你打卡的紅點與體力條——我們不搞套路，只做真正有意思的玩法與長久生長的世界",
  "about.who.title": "我們是誰",
  "about.who.body1":
    "Hoshivel（星帆）是一支專注原創玩法與世界構建的獨立遊戲團隊。我們從首部回合制策略遊戲《碎界 Shattered Realms》啟航，一步步點亮屬於自己的滿天繁星——希望這片星空裡的每一顆星，都是一部不靠套路、有血有肉、真正好玩的作品。",
  "about.who.body2":
    "我們唾棄靠來回重刷同一道關卡、反覆農素材來拖長時數的做法，只把時間花在真正有意思的玩法上。無論是講究策略變化的對局、有實感的角色成長，還是隨篇章持續展開的長線劇情與新玩法，你都能用一個 Hoshi ID 帳號，免密碼在我們打造的各個世界之間自在往返。",

  "about.now.title": "現在正在做的事",
  "about.now.body":
    "《碎界 Shattered Realms》目前已開放瀏覽器免下載直接遊玩。我們正持續推進主線新篇章、戰場地形機制、角色成長與更多新玩法模式，同時完善 Hoshi ID 跨站體驗。",
  "about.values.title": "我們怎麼做遊戲",
  "about.v1.name": "把套路拿掉，做一款真正的遊戲",
  "about.v1.p1":
    "滑開手機，你大概早就看膩了這條流水線：先用像情趣內衣一樣的擦邊立繪或貨不對版的假小遊戲把人騙進來，進場後再靠本質就是賭博的抽卡池刺激多巴胺、推「人權角」逼你買單。最後還得用滿屏紅點、彈窗逼課的限時倒數與「一天不登就血虧」的損失厭惡心理把你鎖在裡面，每天像坐牢一樣重刷同一關農素材。",
  "about.v1.p2":
    "這些算計人的套路，我們一樣都不做。身為玩家，我們自己也早就受夠了這些披著遊戲外皮的收割機器——所以我們決定按照自己期望的方式做遊戲，把心思全放回作品本身，做一款理想中的遊戲，做一款不欺騙、不綁架玩家的真正遊戲。",
  "about.v1.quote": "它未必會是一部成功的商業作品，但一定會是一款我們身為玩家也真心滿意、真正好玩的遊戲。",
  "about.v2.name": "遊戲不是第二份工作",
  "about.v2.p1":
    "白天已經夠忙了，打開遊戲不該像打卡上第二份班。我們直接拿掉每日任務、連續簽到、體力上限與過期作廢的懲罰，不拿「今天沒登入就虧了」綁架你的生活節奏。",
  "about.v2.p2":
    "在這裡，你想玩多久就玩多久，玩多久都有意思——有整晚空閒，能一口氣推進故事篇章、深入闖關、鑽研不同的策略搭配；忙起來幾天甚至幾個月不開，回來也不會發現自己掉隊。單人劇情與單人對局更能隨時暫停並為你長期保留進度，臨時有事直接關掉也無妨——它不會催你回來，只會安靜停在那裡等你，隨時回來都能從關掉的地方接著繼續。",
  "about.v2.quote": "過好你的生活；無論隔了多久回來，進度與世界都安靜停在離開那刻等你。",
  "about.v3.name": "PVP 不塞假 AI，不暗箱操控勝率",
  "about.v3.p1":
    "想輕鬆一點，我們有引人入勝的故事模式與不同難度的 AI 試煉。但很多競技遊戲嘴上說著公平競技，背地裡卻用 ELO 與演算法把 PVP 配對當成操弄情緒的劇本——看你連勝打得太順，就刻意安排硬仗壓勝率以拉長日活時長；怕你連敗退坑，又偷偷塞個披著假玩家名字的 AI 放水輸給你，演一場假勝利哄你留下。",
  "about.v3.p2":
    "這種把玩家當猴耍的操作，我們不做。我們也不會為了湊人數或墊勝率，主動往 PVP 配對裡偷塞假 AI 陪打；更不會在後臺搞暗箱操作、用 ELO 控勝率——你的遊戲，和你的人生，都不該被人操控在股掌間。",
  "about.v3.quote": "我們不塞假人陪演，系統不暗箱控局——PVP 的牌桌，本來就該乾乾淨淨。",
  "about.v4.name": "新角色帶來新解法，不賣「人權角」",
  "about.v4.p1":
    "玩家最心寒的瞬間，莫過於辛苦摸透、真心喜歡的角色一夕淪為時代眼淚——只因官方為了衝高盈利，刻意推出一張沒有就玩不下去的「人權角」或「神角」。等大家抽完買單一波，再動刀削弱或做球針對，轉頭換下一張新神角繼續賣。",
  "about.v4.quote": "我們認為，每個新角色都該帶來新的打法與地形解法，而不是為了把舊角色的數值踩進土裡。",
  "about.v4.p2":
    "我們不會為了短期盈利去毀掉策略樂趣。數值平衡會持續微調，但讓你帶一位角色上場的理由，永遠該是喜歡他的故事、用起他的控場機制很順手，或者是想試試新玩法、新機制與新的組合搭配——而不是因為沒這張卡就寸步難行。",
  "about.v5.name": "盈利是為了把世界做深，不能反過來綁架遊戲",
  "about.v5.p1":
    "我們坦白談盈利：團隊需要合理的盈利才能活下去，也才有底氣把作品長久做下去。但盈利是為了支撐我們把遊戲做深做好，不能反過來綁架玩法設計，更不會先在體驗裡故意設卡製造痛苦，再反手向你兜售解藥。",
  "about.v5.p2":
    "拿掉無意義的重複消耗後，我們把心力全放在真正讓你期待的內容上：更有變化的戰場機制、有實感的角色成長、一章接一章展開的長線劇情與闖關探索，以及在 Hoshi ID 串聯下持續擴展的更多新玩法與新世界。",
  "about.v5.quote": "我們希望，每次打開，都有沒試過的新解法在棋盤上等你；每次回來，都有下一段新故事與新玩法在往前生長。",
  "about.values.closing": "始於星帆，盛於繁星",
  "about.contact.title": "聯絡我們",
  "about.contact.body": "合作洽談、媒體聯繫，或想聊聊我們的作品，都歡迎寄信給我們",
  "about.contact.social": "或在這些地方看最新實機畫面與開發進展",

  // Join
  "join.eyebrow": "合作",
  "join.title": "與我們合作",
  "join.lead":
    "我們尋找能把想法化為作品，也願意一起把事情做完的人",
  "join.collab.title": "我們怎麼合作",
  "join.collab.body":
    "每次合作都從明確的工作開始。範圍、時程與報酬先談清楚；彼此合拍，再一起走得更遠。",
  "join.roles.title": "目前的協作方向",
  // The mode tag on the card: it follows the kind (a long-term partner card reading "flexible collaboration" would contradict itself)
  "join.mode.collab": "遠端 · 彈性協作",
  "join.mode.partner": "遠端 · 長期同行",
  "join.kind.collab": "協作",
  "join.kind.partner": "長期夥伴",
  "join.apply.collab": "洽談協作",
  "join.apply.partner": "談長期參與",
  /*
    B2B: the audience is companies, not individual collaborators. Deliberately
    kept in its own section away from the collaboration directions above, with
    the mail subject prefixed `[Business]` (collaboration uses `[Collab]` /
    `[Partner]`), so the recipient can tell them apart at a glance.
  */
  "join.biz.title": "發行與商務合作",
  "join.biz.body":
    "歡迎發行商、平臺與媒體洽談發行、宣傳、活動或其他合作；如果《碎界》適合你的玩家與市場，請直接與我們聯絡",
  "join.biz.cta": "洽談商務合作",

  "join.open.title": "不在上面的方向裡？",
  "join.open.body": "沒有完全對上的方向？仍歡迎自我推薦",
  "join.how.title": "聯絡方式",
  "join.how.body": "寄信附上作品集或 GitHub，告訴我們你想做什麼，以及你能讓哪一部分變得更好",

  // News
  "news.eyebrow": "新聞",
  "news.title": "公告與動態",
  "news.lead": "Hoshivel 與旗下作品的最新消息",
  "news.empty": "目前尚無消息",
  "news.back": "返回新聞列表",
  "news.readMore": "閱讀全文",

  // 404
  "notfound.title": "這片夜空還沒有這顆星",
  "notfound.body": "你要找的頁面不存在，或已移往別處",
  "notfound.back": "返回首頁",
} satisfies Record<string, string>;

export type UIKey = keyof typeof zhHant;

const zhCN: Record<UIKey, string> = {
  "site.name": "Hoshivel",
  "site.tagline": "始于星帆，盛于繁星",
  "site.taglineLatin": "From a Star-Sail to a Sea of Stars.",
  "site.metaTagline": "From a Star-Sail to a Sea of Stars. — 始于星帆，盛于繁星",
  "site.summary":
    "From a Star-Sail to a Sea of Stars. — 始于星帆，盛于繁星；Hoshivel（星帆）是独立游戏与世界创作团队，从回合制策略游戏《碎界 Shattered Realms》开始。",

  "nav.works": "作品",
  "nav.news": "新闻",
  "nav.about": "关于",
  "nav.join": "合作",

  "cta.sr": "探索《碎界》",
  "cta.about": "认识我们",
  "cta.visitWork": "前往《碎界》（Shattered Realms）官网",
  "cta.visitService": "前往账户中心",
  "cta.detail": "作品详情",
  "cta.detailService": "服务详情",
  "cta.allNews": "查看全部新闻",
  "cta.join": "了解合作方式",

  "a11y.skip": "跳到主要内容",
  "a11y.langMenu": "切换语言",
  "a11y.home": "返回首页",
  "a11y.menu": "菜单",
  "a11y.external": "（外部链接，在新标签页打开）",

  "footer.summary": "独立游戏与世界创作团队",
  "footer.worksLabel": "作品",
  "footer.servicesLabel": "服务",
  "footer.orgLabel": "组织",
  "footer.socialLabel": "社区",
  "footer.langLabel": "语言",
  "cookie.settings": "Cookie 设置",
  "cookie.title": "记住你的显示偏好",
  "cookie.body": "偏好 Cookie 在 Hoshivel 各站记住语言与外观，不用于分析或跟踪；必要 Cookie 始终启用。",
  "cookie.essential": "仅使用必要 Cookie",
  "cookie.remember": "记住偏好",
  "langPrompt.label": "语言建议",
  "langPrompt.message": "要切换为简体中文吗？",
  "langPrompt.switch": "切换",
  "langPrompt.dismiss": "保持当前语言",
  "footer.github": "GitHub",
  "footer.rights": "Hoshivel",
  "policy.nav": "服务政策",
  "policy.usage": "使用政策",
  "policy.privacy": "隐私政策",

  "home.hero.eyebrow": "独立游戏与世界创作团队",
  "home.hero.creed": "只做真正值得玩的世界",

  "home.works.eyebrow": "作品",
  "home.works.title": "从第一个世界开始，把每一寸做好",

  "home.services.eyebrow": "服务",
  "home.services.title": "让每部作品，专注于世界本身",

  "home.chart.title": "HOSHIVEL 星图",

  "home.news.eyebrow": "新闻",
  "home.news.title": "最新消息",

  "home.join.title": "与我们协作",
  "home.join.lead":
    "开放按件、短期与兼职协作，期待与愿意把世界做完整的伙伴同行",

  "works.eyebrow": "作品",
  "works.title": "正在成形的世界",
  "works.lead": "从《碎界》到 Hoshi ID，每个项目都为同一件事服务：让值得玩的世界长久存在",
  "label.work": "作品",
  "label.service": "服务",

  "p.sr.name": "碎界",
  "p.sr.latin": "Shattered Realms",
  "p.sr.kind": "架空世界观 · 回合制策略游戏",
  "p.sr.status": "开发中 · 浏览器可玩",
  "p.sr.short": "调度手牌与角色走位，改写地形并探索随篇章展开的架空世界",
  "p.sr.desc":
    "《碎界》（Shattered Realms）是 Hoshivel 旗下的回合制策略游戏。踏上漂浮于虚空的碎片大地，探索随篇章展开的架空世界。",
  "p.sr.f1": "行动点、地形高低与战争迷雾，构成每一步选择",
  "p.sr.f2": "角色成长与英雄技能，组合自己的战术",

  "p.id.name": "Hoshi ID",
  "p.id.latin": "Universal Account",
  "p.id.kind": "Hoshivel 通用账号服务",
  "p.id.status": "已上线 · 可用于《碎界》",
  "p.id.short": "一个账号，连接所有 Hoshivel 世界",
  "p.id.desc":
    "Hoshi ID 是 Hoshivel 的通用账号服务。一个账号即可免密码往返《碎界》与后续作品，不必重复注册。",
  "p.id.f1": "免密码，支持 passkey、邮箱与第三方账号登录",
  "p.id.f2": "在账户中心管理个人资料、登录记录与已连接服务",

  "about.eyebrow": "关于",
  "about.title": "关于 Hoshivel",
  "about.lead":
    "怀揣做游戏的纯粹理想，打造我们心中真正向往的作品；这里没有催你打卡的红点与体力条——我们不搞套路，只做真正有意思的玩法与长久生长的世界",
  "about.who.title": "我们是谁",
  "about.who.body1":
    "Hoshivel（星帆）是一支专注原创玩法与世界构建的独立游戏团队。我们从首部回合制策略游戏《碎界 Shattered Realms》启航，一步步点亮属于自己的满天繁星——希望这片星空里的每一颗星，都是一部不靠套路、有血有肉、真正好玩的作品。",
  "about.who.body2":
    "我们唾弃靠来回重刷同一道关卡、反复刷材料来拖长游戏时长的做法，只把时间花在真正有意思的玩法上。无论是讲究策略变化的对局、有实感的角色成长，还是随篇章持续展开的长线剧情与新玩法，你都能用一个 Hoshi ID 账号，免密码在我们打造的各个世界之间自在往返。",

  "about.now.title": "现在正在做的事",
  "about.now.body":
    "《碎界 Shattered Realms》目前已开放浏览器免下载直接游玩。我们正持续推进主线新篇章、战场地形机制、角色成长与更多新玩法模式，同时完善 Hoshi ID 跨站体验。",
  "about.values.title": "我们怎么做游戏",
  "about.v1.name": "把套路拿掉，做一款真正的游戏",
  "about.v1.p1":
    "划开手机，你大概早就看腻了这条流水线：先用像情趣内衣一样的擦边立绘或货不对版的假小游戏把人骗进来，进场后再靠本质就是赌博的抽卡池刺激多巴胺、推「人权卡」逼你买单。最后还得用满屏红点、弹窗逼氪的限时倒计时与「一天不登就血亏」的损失厌恶心理把你锁在里面，每天像坐牢一样重刷同一关攒材料。",
  "about.v1.p2":
    "这些算计人的套路，我们一样都不做。身为玩家，我们自己也早就受够了这些披着游戏外皮的收割机器——所以我们决定按照自己期望的方式做游戏，把心思全放回作品本身，做一款理想中的游戏，做一款不欺骗、不绑架玩家的真正游戏。",
  "about.v1.quote": "它未必会是一部成功的商业作品，但一定会是一款我们身为玩家也真心满意、真正好玩的游戏。",
  "about.v2.name": "游戏不是第二份工作",
  "about.v2.p1":
    "白天已经够忙了，打开游戏不该像打卡上第二份班。我们直接拿掉每日任务、连续签到、体力上限与过期作废的惩罚，不拿「今天没登录就亏了」绑架你的生活节奏。",
  "about.v2.p2":
    "在这里，你想玩多久就玩多久，玩多久都有意思——有整晚空闲，能一口气推进故事篇章、深入闯关、钻研不同的策略搭配；忙起来几天甚至几个月不开，回来也不会发现自己掉队。单人剧情与单人对局更能随时暂停并为你长期保留进度，临时有事直接关掉也无妨——它不会催你回来，只会安静停在那里等你，随时回来都能从关掉的地方接着继续。",
  "about.v2.quote": "过好你的生活；无论隔了多久回来，进度与世界都安静停在离开那刻等你。",
  "about.v3.name": "PVP 不塞假人机，不暗箱操控胜率",
  "about.v3.p1":
    "想轻松一点，我们有引人入胜的故事模式与不同难度的 AI 试炼。但很多竞技游戏嘴上说着公平竞技，背地里却用 ELO 与算法把 PVP 匹配当成操控情绪的剧本——看你连胜打得太顺，就刻意安排硬仗压胜率以拉长日活时长；怕你连败退坑，又偷偷塞个披着假玩家名字的人机放水输给你，演一场假胜利哄你留下。",
  "about.v3.p2":
    "这种把玩家当猴耍的操作，我们不做。我们也不会为了凑人数或垫胜率，主动往 PVP 匹配里偷塞假人机陪打；更不会在后台搞暗箱操作、用 ELO 控胜率——你的游戏，和你的人生，都不该被人操控在股掌间。",
  "about.v3.quote": "我们不塞假人陪演，系统不暗箱控局——PVP 的牌桌，本来就该干干净净。",
  "about.v4.name": "新角色带来新解法，不卖「人权卡」",
  "about.v4.p1":
    "玩家最心寒的瞬间，莫过于辛苦摸透、真心喜欢的角色一夜之间沦为时代眼泪——只因官方为了冲高盈利，刻意推出一张没有就玩不下去的「人权卡」或超模强卡。等大家抽完买单一波，再动刀削弱或专门做环境针对，转头换下一张新强卡继续卖。",
  "about.v4.quote": "我们认为，每个新角色都该带来新的打法与地形解法，而不是为了把旧角色的数值踩进土里。",
  "about.v4.p2":
    "我们不会为了短期盈利去毁掉策略乐趣。数值平衡会持续微调，但让你带一位角色上场的理由，永远该是喜欢他的故事、用起他的控场机制很顺手，或者是想试试新玩法、新机制与新的组合搭配——而不是因为没这张卡就寸步难行。",
  "about.v5.name": "盈利是为了把世界做深，不能反过来绑架游戏",
  "about.v5.p1":
    "我们坦白谈盈利：团队需要合理的盈利才能活下去，也才有底气把作品长久做下去。但盈利是为了支撑我们把游戏做深做好，不能反过来绑架玩法设计，更不会先在体验里故意设卡制造痛苦，再反手向你兜售解药。",
  "about.v5.p2":
    "拿掉无意义的重复消耗后，我们把心力全放在真正让你期待的内容上：更有变化的战场机制、有实感的角色成长、一章接一章展开的长线剧情与闯关探索，以及在 Hoshi ID 串联下持续扩展的更多新玩法与新世界。",
  "about.v5.quote": "我们希望，每次打开，都有没试过的新解法在棋盘上等你；每次回来，都有下一段新故事与新玩法在往前生长。",
  "about.values.closing": "始于星帆，盛于繁星",
  "about.contact.title": "联系我们",
  "about.contact.body": "合作洽谈、媒体联系，或想聊聊我们的作品，都欢迎发邮件给我们",
  "about.contact.social": "或在这些地方看最新实机画面与开发进展",

  "join.eyebrow": "合作",
  "join.title": "与我们合作",
  "join.lead":
    "我们寻找能把想法落成作品，也愿意一起把事情做完的人",
  "join.collab.title": "我们怎么合作",
  "join.collab.body":
    "每次合作都从明确的工作开始。范围、时间安排与报酬先谈清楚；彼此合拍，再一起走得更远。",
  "join.roles.title": "目前的协作方向",
  "join.mode.collab": "远程 · 弹性协作",
  "join.mode.partner": "远程 · 长期同行",
  "join.kind.collab": "协作",
  "join.kind.partner": "长期伙伴",
  "join.apply.collab": "洽谈协作",
  "join.apply.partner": "谈长期参与",
  "join.biz.title": "发行与商务合作",
  "join.biz.body":
    "欢迎发行商、平台与媒体洽谈发行、宣传、活动或其他合作；如果《碎界》适合你的玩家与市场，请直接与我们联系",
  "join.biz.cta": "洽谈商务合作",

  "join.open.title": "不在上面的方向里？",
  "join.open.body": "没有完全对上的方向？仍然欢迎自我推荐",
  "join.how.title": "如何联系",
  "join.how.body": "发送邮件并附上作品集或 GitHub，告诉我们你想做什么，以及你能让哪一部分变得更好",

  "news.eyebrow": "新闻",
  "news.title": "公告与动态",
  "news.lead": "Hoshivel 与旗下作品的最新消息",
  "news.empty": "目前暂无消息",
  "news.back": "返回新闻列表",
  "news.readMore": "阅读全文",

  "notfound.title": "这片夜空还没有这颗星",
  "notfound.body": "你要找的页面不存在，或已移往别处",
  "notfound.back": "返回首页",
};

/*
  Japanese -- a Han-script locale, but not a translation of the Traditional
  Chinese. The rules below apply to this locale only:

  - The brand name is 「Hoshivel」 and nothing else. The Chinese brand name
    「星帆」 is a **Chinese** name and is not carried into Japanese (no separate
    Japanese brand name is coined).
  - The work's title is 「砕界」 (decided 2026-08-07). Following the Chinese
    《碎界 Shattered Realms》, the formal title is 『砕界 Shattered Realms』 and
    everything else uses 『砕界』.
    This differs from the brand name: the work has a Japanese title, the brand
    name does not.
  - Terminology: what a user holds is an 「アカウント」, and the screen that
    manages it is the 「アカウントセンター」. The genre is always
    「ターン制ストラテジー」.
  - Periods follow the site-wide rule: none for one sentence, periods for two or
    more. The reading comma 「、」, the colon 「：」 and the dash 「——」 do not
    count as sentence breaks.
    Only the official English tagline keeps the period from the finalized copy.
*/
const ja: Record<UIKey, string> = {
  "site.name": "Hoshivel",
  "site.tagline": "星の帆から始まり、星々の海へ",
  "site.taglineLatin": "From a Star-Sail to a Sea of Stars.",
  "site.metaTagline": "From a Star-Sail to a Sea of Stars. — 星の帆から始まり、星々の海へ",
  "site.summary":
    "From a Star-Sail to a Sea of Stars. — 星の帆から始まり、星々の海へ。Hoshivel はゲームと世界観をつくるインディーチーム。ターン制ストラテジー『砕界 Shattered Realms』を開発しています。",

  "nav.works": "作品",
  "nav.news": "ニュース",
  "nav.about": "私たちについて",
  "nav.join": "一緒に作る",

  "cta.sr": "『砕界』を見る",
  "cta.about": "私たちについて",
  "cta.visitWork": "『砕界』（Shattered Realms）公式サイトへ",
  "cta.visitService": "アカウントページへ",
  "cta.detail": "作品の詳細",
  "cta.detailService": "サービスの詳細",
  "cta.allNews": "すべてのニュースを見る",
  "cta.join": "参加方法を見る",

  "a11y.skip": "本文へスキップ",
  "a11y.langMenu": "言語を切り替える",
  "a11y.home": "ホームに戻る",
  "a11y.menu": "メニュー",
  "a11y.external": "（外部リンク、新しいタブで開きます）",

  "footer.summary": "ゲームと世界観をつくるインディーチーム",
  "footer.worksLabel": "作品",
  "footer.servicesLabel": "サービス",
  "footer.orgLabel": "組織",
  "footer.socialLabel": "コミュニティ",
  "footer.langLabel": "言語",
  "cookie.settings": "Cookie 設定",
  "cookie.title": "表示設定を記憶する",
  "cookie.body": "設定 Cookie は Hoshivel の各サイトで言語と外観を記憶します。分析や追跡には使いません。必須 Cookie は常に有効です。",
  "cookie.essential": "必須 Cookie のみ",
  "cookie.remember": "設定を記憶",
  "langPrompt.label": "言語の切り替え",
  "langPrompt.message": "日本語に切り替えますか？",
  "langPrompt.switch": "切り替える",
  "langPrompt.dismiss": "このままにする",
  "footer.github": "GitHub",
  "footer.rights": "Hoshivel",
  "policy.nav": "サービスポリシー",
  "policy.usage": "利用ポリシー",
  "policy.privacy": "プライバシーポリシー",

  "home.hero.eyebrow": "ゲームと世界観をつくるインディーチーム",
  "home.hero.creed": "遊ぶ価値のある世界だけを",

  "home.works.eyebrow": "作品",
  "home.works.title": "最初の世界を、隅々まで丁寧に作る",

  "home.services.eyebrow": "サービス",
  "home.services.title": "世界づくりに専念できる基盤",

  "home.chart.title": "HOSHIVEL 星図",

  "home.news.eyebrow": "ニュース",
  "home.news.title": "最新情報",

  "home.join.title": "一緒に作る",
  "home.join.lead":
    "案件単位・短期・パートタイムで協業でき、世界を丁寧に仕上げていく仲間を待っています",

  "works.eyebrow": "作品",
  "works.title": "形になりつつある世界",
  "works.lead":
    "『砕界』から Hoshi ID まで、すべては遊ぶ価値のある世界を長く残すためにあります",
  "label.work": "作品",
  "label.service": "サービス",

  "p.sr.name": "砕界",
  "p.sr.latin": "Shattered Realms",
  "p.sr.kind": "架空世界 · ターン制ストラテジー",
  "p.sr.status": "開発中 · ブラウザでプレイ可能",
  "p.sr.short": "手札と立ち回りで地形を書き換え、章ごとに広がる架空世界を探索します",
  "p.sr.desc":
    "『砕界』（Shattered Realms）は Hoshivel が手がけるターン制ストラテジーです。虚空に浮かぶ砕けた大地を舞台に、章ごとに広がる世界を探索します。",
  "p.sr.f1": "行動ポイント、地形の高低、戦場の霧が一手ごとの判断を形づくります",
  "p.sr.f2": "キャラクターの成長とスキルを組み合わせ、自分の戦術をつくります",

  "p.id.name": "Hoshi ID",
  "p.id.latin": "Universal Account",
  "p.id.kind": "Hoshivel 共通アカウント",
  "p.id.status": "公開中 · 『砕界』で利用可能",
  "p.id.short": "ひとつのアカウントで、すべての Hoshivel の世界へ",
  "p.id.desc":
    "Hoshi ID は Hoshivel の共通アカウントサービスです。ひとつのアカウントで『砕界』をはじめとする各世界をパスワード不要で行き来できます。",
  "p.id.f1": "パスワード不要、パスキー・メール・外部アカウントでログイン",
  "p.id.f2": "プロフィール、ログイン履歴、連携済みサービスをアカウントセンターで管理できます",

  "about.eyebrow": "私たちについて",
  "about.title": "Hoshivel について",
  "about.lead":
    "ゲームづくりへの純粋な理想を胸に、自分たちが心から憧れる作品を形にする——日課を急かす赤バッジもスタミナバーも置かず、小手先の仕掛けに頼らない本当に面白い遊びと、長く育ち続ける世界だけを作ります",
  "about.who.title": "私たちは何者か",
  "about.who.body1":
    "Hoshivel は、独自の遊びと世界観の構築に挑むインディーゲームチームです。第一作となるターン制ストラテジー『砕界 Shattered Realms』から船出し、自分たちの星空をひとつずつ灯していきます——その夜空に浮かぶどの星も、小手先の仕掛けに頼らない、血の通った本当に面白い作品でありたいと願っています。",
  "about.who.body2":
    "同じステージを何度も周回させ、素材集めの反復でプレイ時間を水増しするような作りを、私たちは嫌います。時間をかけるのは、本当に面白い遊びそのものだけです。戦略の変化を味わう対戦も、手応えのあるキャラクター成長も、章を追って広がる長編物語や新しい遊び方も、ひとつの Hoshi ID アカウントでパスワードなしに、私たちが作る世界の間を自由に行き来できます。",

  "about.now.title": "いま取り組んでいること",
  "about.now.body":
    "『砕界 Shattered Realms』は現在、ダウンロード不要でブラウザから直接プレイできます。本編の新章や地形ギミック、キャラクター成長、新たな遊び方を広げるとともに、Hoshi ID の体験も磨き続けています。",
  "about.values.title": "私たちのゲームづくり",
  "about.v1.name": "仕掛けを捨てて、本物のゲームを作る",
  "about.v1.p1":
    "スマホを開けば、こんな量産ラインにはもううんざりしているはずです——過激な露出頼みの立ち絵や中身と別物の釣り広告で人を集め、入れば実質ギャンブルのガチャで脳を刺激し、「人権キャラ」で課金を迫る。さらに画面いっぱいの赤バッジや課金を煽る時限ポップアップ、「一日休めば損をする」という損失回避の心理で縛りつけ、毎日同じ周回作業に閉じ込めるやり方です。",
  "about.v1.p2":
    "人を計算ずくで縛るこうした仕掛けを、私たちは何ひとつやりません。いちプレイヤーとして私たち自身がゲームの皮をかぶった集金装置に飽き飽きしているからこそ、自分たちが本当に望むやり方で作品そのものに向き合い、理想のゲーム——プレイヤーを騙さず縛らない、本物のゲームを作ると決めました。",
  "about.v1.quote":
    "商業的に成功する作品になるとは限りません。けれど、私たちがいちプレイヤーとしても心から満足できる、本当に面白いゲームには必ずします。",
  "about.v2.name": "ゲームは第二の仕事ではない",
  "about.v2.p1":
    "日中の仕事や生活だけで十分忙しいのに、ゲームを開いてまでタイムカードを押すような思いはしたくないはずです。私たちはデイリー任務、連続ログインボーナス、スタミナ上限、期限切れのペナルティを丸ごとなくし、「今日入らないと損をする」という焦りであなたの生活を縛りません。",
  "about.v2.p2":
    "ここでは、遊びたいときに好きなだけ遊べ、どれだけ遊んでも新鮮な面白さが続きます——時間がある夜は物語を一気に進めたり、ステージ攻略や多彩な戦略の組み合わせを突き詰めたりでき、忙しくて数日や数か月離れても置いていかれません。ソロ物語やソロ対戦はいつでも一時停止でき、進行状況も長期にわたって保持されます。急用ができてそのまま閉じても大丈夫——戻るよう急かすこともなく、ただ静かにそこで待っているので、いつでも戻って閉じたところからそのまま再開できます。",
  "about.v2.quote":
    "あなたの暮らしを大切に。どれほど時が空いて戻っても、進行状況と世界は離れた瞬間のまま、静かにあなたを待っています。",
  "about.v3.name": "PVP に偽 BOT を混ぜず、勝率も裏で操作しない",
  "about.v3.p1":
    "肩の力を抜いて遊びたいときは、引き込まれる物語モードや難易度別の AI 試練を用意しています。けれど多くの対戦ゲームは、口では公平な競技を謳いながら、裏では ELO やアルゴリズムで PVP マッチングを感情操作の台本に変えてしまいます——連勝して順調すぎると見れば、わざと厳しい相手を当てて勝率を抑え、日々のプレイ時間を引き延ばす。連敗して離れそうになると、今度はプレイヤー名を装った AI をこっそり差し込んでわざと負けさせ、偽りの勝利で引き留めようとするのです。",
  "about.v3.p2":
    "プレイヤーを馬鹿にするそんな真似を、私たちはやりません。人数合わせや勝率調整のために PVP マッチングへ偽の BOT をこっそり紛れ込ませることもなければ、裏で密かに ELO を使って勝率をコントロールすることもありません——あなたのゲームも、あなたの人生も、誰かの掌の上で操られるべきではないからです。",
  "about.v3.quote":
    "私たちは偽の相手を仕込まず、システムも裏で勝敗を操らない——PVP の舞台は、最初から一点の曇りもなくフェアであるべきです。",
  "about.v4.name": "新キャラで解法を広げ、「人権キャラ」は売らない",
  "about.v4.p1":
    "せっかく使い込み、心から気に入っていたキャラクターが一夜にして過去の遺物になる——目先の収益を跳ね上げるために、持っていないと勝負にならない「人権キャラ」を意図的に出し、売り切ったあとで弱体化や対策ギミックを入れて次の壊れキャラを売るサイクルほど、プレイヤーを冷めさせるものはありません。",
  "about.v4.quote":
    "私たちは、新しいキャラは新たな戦術や地形の解法をもたらすべきであり、過去のキャラを数値で踏み潰すために出すのではないと考えています。",
  "about.v4.p2":
    "短期的な収益のために戦略の面白さを壊すことはしません。バランス調整は続けますが、あるキャラクターを連れていく理由は、その物語が好きだから、コントロールの手触りがしっくりくるから、あるいは新しい遊び方や新ギミック、新たな組み合わせを試したいからであるべきで、「この一枚がないと詰むから」であってはなりません。",
  "about.v5.name": "収益は世界を深める支えであり、ゲームを縛らない",
  "about.v5.p1":
    "収益についても率直に話します。チームが生き残り、作品を長く育て続けるには健全な収益が必要です。けれど収益はゲームをより深く面白くするための支えであって、遊びの設計を逆に乗っ取っていいものではなく、体験の中にわざと苦痛や足止めを作ってからその解消法を売りつけるような真似もしません。",
  "about.v5.p2":
    "無意味な反復作業を削ぎ落としたぶん、私たちは本当に楽しみにしてもらえる中身に全力を注ぎます。変化に富んだ戦場ギミック、手応えのあるキャラクター成長、章ごとに広がる長編物語と攻略、そして Hoshi ID でつながり広がっていく新しい遊び方と世界です。",
  "about.v5.quote":
    "開くたびにまだ試していない新しい解法が盤上で待っていて、戻るたびに次の物語と新しい遊びが前へと育っている——私たちはそう願っています。",
  "about.values.closing": "星の帆から始まり、星々の海へ",
  "about.contact.title": "お問い合わせ",
  "about.contact.body":
    "協業や取材のご相談、作品についてのメッセージなど、お気軽にメールでご連絡ください",
  "about.contact.social": "最新のプレイ映像や開発の進捗はこちらでも発信しています",

  "join.eyebrow": "参加方法",
  "join.title": "一緒に作る",
  "join.lead":
    "アイデアを作品に変え、最後まで一緒に仕上げられる人を探しています",
  "join.collab.title": "一緒に作るまで",
  "join.collab.body":
    "まずは内容が明確な仕事から始めます。範囲、スケジュール、報酬を先に決め、相性が合えばその先も一緒に進みます。",
  "join.roles.title": "いま募集している役割",
  "join.mode.collab": "リモート · 柔軟な参加",
  "join.mode.partner": "リモート · 長期参画",
  "join.kind.collab": "プロジェクト参加",
  "join.kind.partner": "長期パートナー",
  "join.apply.collab": "参加について相談する",
  "join.apply.partner": "長期参画について相談する",
  "join.biz.title": "パブリッシングとビジネス",
  "join.biz.body":
    "パブリッシャー、プラットフォーム、メディアの皆さまへ——『砕界』が皆さまのプレイヤーと市場に合うと感じたら、配信、宣伝、イベントなどについてご相談ください",
  "join.biz.cta": "ビジネス協業を相談する",

  "join.open.title": "上のどれにも当てはまりませんか？",
  "join.open.body": "ぴったりの役割がなくても、自己推薦は歓迎です",
  "join.how.title": "連絡のしかた",
  "join.how.body":
    "ポートフォリオか GitHub を添えて、何を作りたいか、どこをより良くできるかをメールで教えてください",

  "news.eyebrow": "ニュース",
  "news.title": "お知らせと更新",
  "news.lead": "Hoshivel と各作品の最新情報",
  "news.empty": "お知らせはまだありません",
  "news.back": "お知らせ一覧に戻る",
  "news.readMore": "続きを読む",

  "notfound.title": "この夜空に、その星はまだありません",
  "notfound.body": "お探しのページは存在しないか、別の場所へ移動しました",
  "notfound.back": "ホームに戻る",
};

const en: Record<UIKey, string> = {
  "site.name": "Hoshivel",
  "site.tagline": "From a Star-Sail to a Sea of Stars.",
  "site.taglineLatin": "From a Star-Sail to a Sea of Stars.",
  "site.metaTagline": "From a Star-Sail to a Sea of Stars.",
  "site.summary":
    "From a Star-Sail to a Sea of Stars. Hoshivel creates original games and worlds, beginning with the turn-based strategy game Shattered Realms.",

  "nav.works": "Works",
  "nav.news": "News",
  "nav.about": "About",
  "nav.join": "Work with us",

  "cta.sr": "Explore Shattered Realms",
  "cta.about": "About us",
  "cta.visitWork": "Visit Shattered Realms",
  "cta.visitService": "Go to account",
  "cta.detail": "Details",
  "cta.detailService": "Details",
  "cta.allNews": "All news",
  "cta.join": "How to work with us",

  "a11y.skip": "Skip to main content",
  "a11y.langMenu": "Switch language",
  "a11y.home": "Return to home",
  "a11y.menu": "Menu",
  "a11y.external": "(external link, opens in a new tab)",

  "footer.summary": "Independent games & original worlds",
  "footer.worksLabel": "Works",
  "footer.servicesLabel": "Service",
  "footer.orgLabel": "Organization",
  "footer.socialLabel": "Community",
  "footer.langLabel": "Language",
  "cookie.settings": "Cookie settings",
  "cookie.title": "Remember your display preferences",
  "cookie.body": "Preference cookies remember your language and appearance across Hoshivel sites. No analytics or tracking. Essential cookies are always on.",
  "cookie.essential": "Essential cookies only",
  "cookie.remember": "Remember preferences",
  "langPrompt.label": "Language suggestion",
  "langPrompt.message": "Switch to English?",
  "langPrompt.switch": "Switch",
  "langPrompt.dismiss": "Stay in current language",
  "footer.github": "GitHub",
  "footer.rights": "Hoshivel",
  "policy.nav": "Service policies",
  "policy.usage": "Usage Policy",
  "policy.privacy": "Privacy Policy",

  "home.hero.eyebrow": "Independent games & world-building",
  "home.hero.creed": "Only worlds worth playing",

  "home.works.eyebrow": "Works",
  "home.works.title": "Start with one world, and get every inch of it right",

  "home.services.eyebrow": "Service",
  "home.services.title": "Built so every game can focus on its world",

  "home.chart.title": "THE HOSHIVEL CHART",

  "home.news.eyebrow": "News",
  "home.news.title": "Latest news",

  "home.join.title": "Work with us",
  "home.join.lead":
    "Project-based, short-term or part-time—for collaborators who care about finishing worlds well",

  "works.eyebrow": "Works",
  "works.title": "A world taking shape",
  "works.lead":
    "From Shattered Realms to Hoshi ID, everything serves one goal: keeping worlds worth playing alive for the long term",
  "label.work": "WORK",
  "label.service": "SERVICE",

  "p.sr.name": "Shattered Realms",
  "p.sr.latin": "Shattered Realms",
  "p.sr.kind": "Turn-based strategy in an original world",
  "p.sr.status": "In development · playable in browser",
  "p.sr.short": "Play your hand, reshape the terrain and explore an original world unfolding chapter by chapter",
  "p.sr.desc":
    "Shattered Realms (碎界) is a turn-based strategy game by Hoshivel. Cross fragmented lands adrift in the void and explore an original world that unfolds chapter by chapter.",
  "p.sr.f1": "Action points, elevation and fog of war make every move a choice",
  "p.sr.f2": "Combine character growth and hero skills into your own tactics",

  "p.id.name": "Hoshi ID",
  "p.id.latin": "Universal Account",
  "p.id.kind": "The account for every Hoshivel world",
  "p.id.status": "Live · Available in Shattered Realms",
  "p.id.short": "One account for every Hoshivel world",
  "p.id.desc":
    "Hoshi ID is Hoshivel's universal account. Sign in once without passwords to move between Shattered Realms and future worlds.",
  "p.id.f1": "No passwords: sign in with a passkey, email or third-party account",
  "p.id.f2": "Manage your profile, sign-in history and connected services in the account center",

  "about.eyebrow": "About",
  "about.title": "About Hoshivel",
  "about.lead":
    "Driven by a pure ideal for making games, we build the works we truly dream of: no red dots nagging you to clock in, no stamina bars, and no dark patterns—just genuinely engaging gameplay and worlds built to grow",
  "about.who.title": "Who we are",
  "about.who.body1":
    "Hoshivel is an independent game studio dedicated to original gameplay and world-building. Embarking with our debut turn-based strategy game Shattered Realms, we aim to light up a sky of stars step by step—hoping every star in that sky is a game with real heart and substance, free of gimmicks and genuinely fun to play.",
  "about.who.body2":
    "We despise padding playtime by making you grind the same stage over and over for materials; we spend our time only on gameplay that stays genuinely engaging. Whether it's tactical matches full of strategic variety, character growth you can actually feel, or long-form stories and fresh modes unfolding chapter by chapter, a single Hoshi ID account lets you travel freely—and password-free—across every world we build.",

  "about.now.title": "What we're working on",
  "about.now.body":
    "Shattered Realms is playable right now in your browser with zero downloads. We are expanding new story chapters, terrain interactions, character progression and fresh game modes while continuing to refine Hoshi ID across our sites.",
  "about.values.title": "How we make games",
  "about.v1.name": "Strip out the schemes and build a real game",
  "about.v1.p1":
    "Open any app store and you already know the assembly line: lure clicks with lingerie-bait character art or fake mini-game ads that look nothing like the actual product, then hook players on gacha slot machines and must-pull meta units. Once you're in, walls of red notification dots, pop-up FOMO bundle timers and loss-aversion traps lock you into grinding the same stage every day like a prison sentence.",
  "about.v1.p2":
    "We refuse every single one of those manipulative tricks. As players ourselves, we got sick of monetization machines wearing the skin of a game—so we chose to build the way we wish games were made, putting all our focus back into the craft to make our ideal game: a genuine game that never deceives or traps its players.",
  "about.v1.quote":
    "It may not be a commercial success, but it will definitely be a game we are truly satisfied with as players—and one that is genuinely fun to play.",
  "about.v2.name": "A game is not a second job",
  "about.v2.p1":
    "Life is busy enough without clocking into a second shift when you launch a game. We stripped out daily quests, login streaks, stamina caps and expiring-reward penalties—no guilt-tripping you into logging in today just so you don't fall behind.",
  "about.v2.p2":
    "Here, you play for as long as you feel like, and it stays rewarding the whole time: with a free evening, you can push through story chapters, dive into challenges and experiment with new strategic builds; step away for days—even months—and you still won't come back behind. Solo stories and solo matches can also be paused anytime with your progress kept for the long haul, so if something comes up, just close the game—it won't nag you to come back, it simply waits quietly right there for you, ready to pick up right from where you closed it whenever you return.",
  "about.v2.quote":
    "Live your life well; no matter how long you're away, your progress and the world wait quietly at the exact moment you left.",
  "about.v3.name": "No fake AI bots in PVP, no rigged win rates",
  "about.v3.p1":
    "When you want something more relaxed, we have an absorbing Story mode and AI Trials across multiple difficulties. Yet plenty of competitive games preach fair competition while quietly using ELO and algorithms behind the scenes to turn PVP matchmaking into an emotional script—stacking brutal matchups to hold down your win rate and stretch daily playtime when you're on a hot streak, then secretly slipping in an AI under a fake player name to throw the game when you're losing, staging a phony win just to coax you into staying.",
  "about.v3.p2":
    "We refuse to play players for fools like that. We won't slip fake AI bots into PVP queues to pad player counts or prop up win rates, and we certainly won't run backroom tricks to rig win rates with ELO—your games, and your life, should never be manipulated in the palm of someone else's hand.",
  "about.v3.quote":
    "We don't plant fake players to put on an act, and the system doesn't rig matches behind closed doors—the PVP table should be clean from the start.",
  "about.v4.name": "New characters bring new tactics, not must-pull paywalls",
  "about.v4.p1":
    "Nothing kills a player's enthusiasm faster than watching a favorite character you spent weeks mastering get buried overnight—just because a studio chasing short-term profit released a wildly overtuned “must-pull” unit. Once everyone pays up, the nerfs and hard-counter stages roll in so the next broken unit can be sold all over again.",
  "about.v4.quote":
    "We believe every new character should bring new tactics and terrain solutions, rather than exist to trample older characters' stats into the dirt.",
  "about.v4.p2":
    "We won't wreck strategic depth for a quick profit spike. Balance will keep evolving, but the reason to bring a character into battle should always be loving their story, clicking with their control mechanics, or wanting to try out new playstyles, new mechanics and fresh combinations—never because you can't move an inch without that card.",
  "about.v5.name": "Profit exists to deepen the world—it cannot hijack the game",
  "about.v5.p1":
    "Let's be candid about profit: a team needs healthy profit to survive and keep building for the long haul. Profit is there to support making the game deeper and better—it cannot turn around and hijack game design, and we won't manufacture friction or pain points in your experience just to sell you the cure.",
  "about.v5.p2":
    "With mindless filler stripped away, every ounce of our energy goes into things worth looking forward to: richer battlefield interactions, meaningful character progression, chapter-by-chapter story campaigns and challenges, and new modes and worlds connected through Hoshi ID.",
  "about.v5.quote":
    "We hope that every time you open the game, untested new solutions are waiting on the board; and every time you return, the next story and new ways to play keep growing forward.",
  "about.values.closing": "From a Star-Sail to a Sea of Stars.",
  "about.contact.title": "Contact",
  "about.contact.body":
    "For partnerships, press inquiries, or simply to talk about our games, drop us an email",
  "about.contact.social": "Or follow the latest gameplay footage and development updates here",

  "join.eyebrow": "Work with us",
  "join.title": "Work with us",
  "join.lead":
    "We're looking for people who turn ideas into finished games and see the work through with us",
  "join.collab.title": "What working together looks like",
  "join.collab.body":
    "Every collaboration starts with a clear piece of work. We agree on scope, schedule and pay first; if we work well together, we keep going.",
  "join.roles.title": "Where we're looking for help",
  "join.mode.collab": "Remote · flexible",
  "join.mode.partner": "Remote · for the long road",
  "join.kind.collab": "Collaboration",
  "join.kind.partner": "Long-term partner",
  "join.apply.collab": "Talk about a collaboration",
  "join.apply.partner": "Talk about joining",
  "join.biz.title": "Publishing & business",
  "join.biz.body":
    "Publishers, platforms and media are welcome to discuss publishing, promotion, events or other partnerships if Shattered Realms fits your players and market",
  "join.biz.cta": "Discuss a partnership",

  "join.open.title": "Not on this list?",
  "join.open.body": "If none of these roles fits exactly, you're still welcome to introduce yourself",
  "join.how.title": "How to reach us",
  "join.how.body":
    "Email your portfolio or GitHub and tell us what you want to build and what you can make better",

  "news.eyebrow": "News",
  "news.title": "Announcements & updates",
  "news.lead": "The latest from Hoshivel and our games",
  "news.empty": "No news yet",
  "news.back": "Back to all news",
  "news.readMore": "Read more",

  "notfound.title": "No star at these coordinates",
  "notfound.body": "The page you're looking for doesn't exist, or has moved",
  "notfound.back": "Return to home",
};

export const ui: Record<Locale, Record<UIKey, string>> = {
  "zh-Hant": zhHant,
  "zh-CN": zhCN,
  ja,
  en,
};
