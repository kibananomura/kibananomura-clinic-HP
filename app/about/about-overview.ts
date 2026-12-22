/**
 * /about の「診療所の概要」「開所までの歩み」「主な病気と症状」（2026-12-07 所長指示）。
 * AI検索は会社概要ページをよく引用するため、患者さんが読んで分かる事実を1ページにまとめる。
 * 金額・業者名・地番・薬局の名前は書かない。「○○専門外来」は使わない（「発熱外来」は可。2026-12-13 所長判断）。
 */

/** 病気の解説ページ（diseases-data.ts の slug）を、からだの部分ごとに並べる。ここに無い新しいページは「その他」に入る。 */
export const DISEASE_GROUPS: { ja: string; en: string; slugs: string[] }[] = [
  {
    ja: "かぜ・感染症",
    en: "Colds and infections",
    slugs: [
      "common-cold", "influenza", "covid-19", "rsv-infection", "human-metapneumovirus-infection",
      "streptococcal-pharyngitis", "mycoplasma-pneumonia", "croup", "viral-gastroenteritis", "gastroenteritis",
      "bacterial-food-poisoning", "sinusitis", "ear-infection", "stomatitis", "herpes-labialis", "herpes-zoster",
      "impetigo", "cellulitis", "legionellosis", "tick-bite-sfts", "cat-scratch-disease",
    ],
  },
  {
    ja: "呼吸器（せき・ぜんそく・肺炎）",
    en: "Lungs and breathing",
    slugs: ["asthma", "asthma-child", "bronchitis", "community-acquired-pneumonia", "aspiration-pneumonia", "pulmonary-ntm", "sas"],
  },
  {
    ja: "生活習慣病・血液・心臓",
    en: "Lifestyle diseases, blood and heart",
    slugs: [
      "hypertension", "dyslipidemia", "diabetes", "hyperuricemia-gout", "fatty-liver-disease", "chronic-kidney-disease",
      "thyroid", "osteoporosis", "iron-deficiency-anemia", "megaloblastic-anemia", "renal-anemia",
      "heart-failure", "atrial-fibrillation", "angina-ischemic-heart-disease",
    ],
  },
  {
    ja: "消化器（胃・腸・胆のう・おしり）",
    en: "Stomach, bowel and gallbladder",
    slugs: [
      "reflux-esophagitis", "gastritis", "functional-dyspepsia", "peptic-ulcer", "h-pylori", "ibs", "constipation",
      "diverticulosis", "ischemic-colitis", "terminal-ileitis", "appendicitis", "bowel-obstruction", "gallstones",
      "cholecystitis", "hemorrhoids", "anal-fistula", "cancer-consultation",
    ],
  },
  {
    ja: "腎臓・尿の病気",
    en: "Kidneys and urinary tract",
    slugs: ["ureteral-stone", "acute-cystitis", "chronic-cystitis", "overactive-bladder", "bph"],
  },
  {
    ja: "皮ふ・アレルギー・虫刺され",
    en: "Skin, allergies and insect bites",
    slugs: ["hay-fever", "allergic-rhinitis", "urticaria", "atopic-dermatitis", "tinea-pedis", "insect-bites"],
  },
  {
    ja: "けが・できもの（外科の処置）",
    en: "Injuries and lumps (minor surgery)",
    slugs: ["wound-care", "burns", "atheroma", "lipoma", "ingrown-nail"],
  },
  {
    ja: "頭痛・めまい・ねむり・腰やひざ",
    en: "Headache, dizziness, sleep, back and knees",
    slugs: [
      "headache", "bppv", "meniere-disease", "dysautonomia", "orthostatic-hypotension", "vasovagal-syncope",
      "insomnia", "heat-stroke", "acute-low-back-pain", "lumbar-spinal-stenosis", "knee-osteoarthritis",
    ],
  },
];

export const ABOUT_OVERVIEW = {
  ja: {
    eyebrow: "診療所について",
    heading: "木花のむら診療所の概要",
    intro:
      "宮崎市熊野（木花地区）に、2027年10月1日の開所を予定している診療所です。内科・外科・小児科を一か所で診て、困ったときにまず相談できる場所を目指しています。",
    factsHeading: "基本情報（開所後の予定）",
    facts: [
      { label: "名前", value: "木花のむら診療所（きばなのむらしんりょうじょ）" },
      { label: "場所", value: "〒889-2151 宮崎県宮崎市熊野5233-2（木花地区）" },
      { label: "開所予定", value: "2027年10月1日" },
      { label: "診療科", value: "内科・外科・小児科" },
      { label: "診療日", value: "月曜〜金曜（祝日は休診）。診療は午前8:30〜12:30、午後15:00〜18:30（水曜の午後は16:00〜19:30）。受付は終了の15分前までです。土曜・日曜は、所長が対応できる日に限り、夕方に「けが外来」を開くことがあります（17:00〜18:30、17:30〜19:00など、時間は日によってちがいます。開く日と時間はカレンダーでお知らせします）。けが外来では、処置に必要なお薬を、原則として診療所でお渡しする予定です。診療所にないお薬は、近隣の薬局への処方箋や、週明けのお渡しになることがあります。熱やせきなど内科の症状は、平日の診療でご相談ください。" },
      { label: "検査", value: "CT、胃カメラ（午前のみ）、血液検査などを行う予定です。健診も行う予定です" },
      { label: "発熱のある方", value: "ほかの患者さんと動線を分け、車の中でお待ちいただく形を予定しています" },
      { label: "駐車場", value: "32台（うち車いすの方などの優先駐車1台・発熱のある方用4台）" },
      { label: "お薬", value: "院外処方です。処方せんは、お好きな保険薬局でお使いいただけます" },
      { label: "所長", value: "野村信介（医師）" },
    ],
    note: "開所前のため、いまは予約や診察の受付はしていません。気になる症状がある方は、かかりつけ医にご相談ください。",
    historyHeading: "開所までの歩み",
    history: [
      "所長は長く外科医として働いてきました。宮崎で一般内科の外来に立つなかで、もっと多くの方の毎日に近いところで関わりたいと思うようになり、かかりつけ医の道を選びました。",
      "開業を考えるきっかけの一つは、地域の方の「子どもが熱を出したとき、近くに病院があったらいいのに」という声でした。",
      "土地探しは簡単ではありませんでした。最初に紹介された木花の土地は農地で建てられないと分かり、次の木花の土地も同じ理由で見送りました。生目でよい場所が見つかったものの、ほかの方が使うことに決まりました。そして最後に、また木花に戻ってきました。木花 → 生目 → 木花。遠回りをしましたが、2026年11月に土地の売買契約を結び、いまは開所に向けて準備を進めています。",
      "「木花のむら」は、この土地の名「木花」に所長の姓「野村」を重ね、「木花の村」とも読めるようにした名前です。名前に科の名前を入れていないのは、何科にかかればいいか迷う前に、まず相談できる場所だと伝わってほしいからです。",
    ],
    historyLinks: [
      { href: "/blog/kara-no-michi", label: "外科医から開業医へ（前編）" },
      { href: "/blog/kara-no-michi-2", label: "外科医から開業医へ（後編）" },
      { href: "/blog/kibana-no-namae", label: "名前に込めた、ふたつの想い" },
    ],
    diseasesHeading: "主な病気と症状",
    diseasesIntro:
      "開所後は、内科・外科・小児科で、次のような病気や症状のご相談・診察をします。名前を押すと、病気の解説ページが開きます。がんや虫垂炎・腸閉塞など、手術や入院、専門の治療が必要なときは、診察のうえ近くの病院へご紹介します。",
    otherGroup: "その他",
    symptomsLink: "症状から探す",
    diseasesLink: "病気の解説の一覧",
  },
  en: {
    eyebrow: "About the clinic",
    heading: "Kibana Nomura Clinic at a glance",
    intro:
      "A clinic planned to open on October 1, 2027 in Kumano (Kibana area), Miyazaki City. We see internal medicine, surgery and pediatrics in one place, and aim to be the first place you can turn to when something is wrong.",
    factsHeading: "Basic information (after opening, planned)",
    facts: [
      { label: "Name", value: "Kibana Nomura Clinic" },
      { label: "Location", value: "5233-2 Kumano (Kibana area), Miyazaki City, Miyazaki 889-2151" },
      { label: "Opening", value: "October 1, 2027 (planned)" },
      { label: "Departments", value: "Internal medicine, surgery, pediatrics" },
      { label: "Days", value: "Monday to Friday (closed on public holidays). Consultations 8:30–12:30 and 15:00–18:30 (Wednesday afternoons 16:00–19:30); reception closes 15 minutes earlier. On some weekends, depending on the director's availability, an injury clinic is held in the early evening (e.g. 17:00–18:30 or 17:30–19:00; the dates and times vary and are shown on our calendar)" },
      { label: "Tests", value: "We plan to offer CT, gastroscopy (mornings only), blood tests and health checkups" },
      { label: "If you have a fever", value: "We plan to separate your route from other patients, with waiting in your car" },
      { label: "Parking", value: "32 spaces (including 1 accessible space and 4 for patients with a fever)" },
      { label: "Medicines", value: "Prescriptions can be filled at any pharmacy of your choice" },
      { label: "Director", value: "Shinsuke Nomura, MD" },
    ],
    note: "We have not opened yet, so we are not taking appointments. If you are worried about symptoms, please see your regular doctor.",
    historyHeading: "The road to opening",
    history: [
      "The director worked for many years as a surgeon. Seeing general outpatients in Miyazaki, he came to want to be closer to people's everyday lives, and chose to become a family doctor.",
      "One reason to open a clinic was a wish we heard from people in the area: \"It would be great to have a clinic nearby when my child has a fever.\"",
      "Finding land was not easy. The first plot in Kibana turned out to be farmland that could not be built on, and the next one in Kibana fell through for the same reason. A good site was found in Ikime, but it went to someone else. In the end, we came back to Kibana. Kibana, Ikime, then Kibana again. After a long way round, the land contract was signed in November 2026, and preparations for opening are under way.",
      "\"Kibana-no-Mura\" combines the local place name Kibana with the director's family name Nomura, and can also be read as \"Kibana village.\" The name includes no department, because we want it to be a place you can ask first, before worrying about which department to choose.",
    ],
    historyLinks: [
      { href: "/blog/kara-no-michi", label: "From surgeon to clinic founder (part 1)" },
      { href: "/blog/kara-no-michi-2", label: "From surgeon to clinic founder (part 2)" },
      { href: "/blog/kibana-no-namae", label: "Two hopes behind our name" },
    ],
    diseasesHeading: "Main conditions and symptoms",
    diseasesIntro:
      "After opening, we will see and advise on conditions such as those below in internal medicine, surgery and pediatrics. Tap a name to open its explanation page. When surgery, a hospital stay or specialist treatment is needed (for example cancer, appendicitis or bowel obstruction), we will examine you and refer you to a nearby hospital.",
    otherGroup: "Other",
    symptomsLink: "Search by symptom",
    diseasesLink: "All condition pages",
  },
} as const;

/**
 * 地区ごとの車での所要時間（/about。2026-12-22 依頼）。
 * 「清武 内科」などで調べた方に地区の名前が届くように、6地区を公平に並べる（清武だけを特別扱いしない）。
 * 分数はここ1か所だけで持つ。トップのアクセス欄（site.tsx の「駅・空港から」）と同じ数字にする。地図の時間が既存表記より長いときは長いほうにそろえる（2026-12-22 所長「安全をとって」）。
 * minutes が null（TODO）の行が1つでも残っている間は、表そのものを出さない（AREA_ACCESS_READY）。
 * 数字は地図アプリで確かめてから入れる。既存表記にない地区の分数は作らない。
 */
export const AREA_ACCESS: { ja: string; en: string; pointJa: string; pointEn: string; minutes: number | null }[] = [
  // 既存表記：site.tsx「JR木花駅から約5分」。Googleマップ 5分・2.2km（2026-12-22 確認）
  { ja: "木花", en: "Kibana", pointJa: "JR木花駅", pointEn: "JR Kibana Station", minutes: 5 },
  // 既存表記：site.tsx「JR清武駅から約10分」。Googleマップ 11分・5.1km（2026-12-22 昼の交通量で確認）
  { ja: "清武", en: "Kiyotake", pointJa: "JR清武駅", pointEn: "JR Kiyotake Station", minutes: 11 },
  // 既存表記：site.tsx「JR青島駅から約12分」。Googleマップ 13分・7.5km（2026-12-22 昼の交通量で確認）
  { ja: "青島", en: "Aoshima", pointJa: "JR青島駅", pointEn: "JR Aoshima Station", minutes: 13 },
  // 本郷小学校から Googleマップ 11分・5.7km（2026-12-22 確認）。学校の欄「約11〜13分」とも合う
  { ja: "本郷", en: "Hongo", pointJa: "本郷小学校", pointEn: "Hongo Elementary School", minutes: 11 },
  // 既存表記：site.tsx「宮崎空港から約13分」。Googleマップ 14分・8.1km（2026-12-22 昼の交通量で確認）
  { ja: "赤江", en: "Akae", pointJa: "宮崎空港", pointEn: "Miyazaki Airport", minutes: 14 },
  // 既存表記：site.tsx「JR田野駅から約20分」。Googleマップ 20分・13.0km（2026-12-22 確認）
  { ja: "田野", en: "Tano", pointJa: "JR田野駅", pointEn: "JR Tano Station", minutes: 20 },
];

/** すべての地区に分数が入ったときだけ表を出す */
export const AREA_ACCESS_READY = AREA_ACCESS.every((r) => typeof r.minutes === "number");

export const AREA_ACCESS_TEXT = {
  ja: {
    heading: "各地区からの車での所要時間（目安）",
    intro: "木花・清武・青島・本郷・赤江・田野の各地区から、当診療所の開所予定地（宮崎市熊野5233-2）までの、お車での目安です（2027年10月1日 開所予定）。",
    colArea: "地区",
    colPoint: "目安の地点",
    colTime: "お車で",
    minutes: (n: number) => `約${n}分`,
    note: "昼間の交通量での目安です。交通状況により前後します。",
    accessLink: "駐車場・バスなど、くわしいアクセス",
  },
  en: {
    heading: "Approximate driving times from each area",
    intro: "Approximate driving times from the Kibana, Kiyotake, Aoshima, Hongo, Akae and Tano areas to our clinic's planned site (5233-2 Kumano, Miyazaki City; opening planned for October 1, 2027).",
    colArea: "Area",
    colPoint: "From",
    colTime: "By car",
    minutes: (n: number) => `About ${n} min`,
    note: "Estimates based on daytime traffic. Times may vary with traffic.",
    accessLink: "Full access details (parking, buses)",
  },
} as const;
