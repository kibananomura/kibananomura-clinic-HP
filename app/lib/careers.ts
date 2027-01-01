export type CareerPosition = {
  id: string;
  hidden?: boolean;
  ja: {
    title: string;
    badge: string;
    summary: string;
    duties: string[];
    requirements: string[];
    /** 歓迎するスキル・ご経験（看護師など、職種ごとに載せる） */
    welcomeSkills?: { label: string; intro: string; items: string[]; note: string };
    conditions?: { label: string; value: string }[];
    note?: string;
  };
  en: {
    title: string;
    badge: string;
    summary: string;
    duties: string[];
    requirements: string[];
    /** 歓迎するスキル・ご経験（看護師など、職種ごとに載せる） */
    welcomeSkills?: { label: string; intro: string; items: string[]; note: string };
    conditions?: { label: string; value: string }[];
    note?: string;
  };
};

export const CAREERS_PAGE = {
  ja: {
    eyebrow: "医療関係者向け",
    heading: "採用・求人募集",
    intro:
      "木花のむら診療所では、2027年10月1日の開所に向けて、ゼロから一緒に診療所をつくっていただける医療・事務スタッフを募集しています。目指すのは、「なんとなく」ではなく本気で地域の医療に向き合い、頑張る人がきちんと報われる診療所です。1日50〜100名程度の外来を支える体制づくりのため、看護師・事務の各職種でご相談を承ります。",
    /** 募集の出し方（2026-12-29 所長決定。冒頭近くに小さく）。
     * 2027年6月に人数が足りなければ求人媒体も考えるため、「のみ」と言い切らず「中心に」とした（同日 所長指示） */
    recruitNote:
      "看護師・事務のオープニングスタッフは、このホームページとハローワークを中心に募集します。求人広告にお金をかけるより、その分を診療所づくりに回したいと考えています。",
    /** 冒頭（必ず読まれる位置）で案内する所長ブログ */
    blogPick: {
      label: "応募を考えている方に、まず読んでいただきたい記事",
      title: "「金利のある世界」で、覚悟を持って診療所をつくります",
      body: "融資が決まったいま、所長がこの診療所にかける覚悟と、一緒に働くスタッフへの約束を綴りました。どんな職場をつくろうとしているのかが、いちばんよく伝わる記事です。",
      cta: "所長ブログを読む",
      href: "/blog/kinri-no-aru-sekai",
    },
    overviewHeading: "診療所概要",
    overviewItems: [
      { label: "開所", value: "2027年10月1日 予定（現在 建設準備中）" },
      { label: "所在地", value: "〒889-2151 宮崎県宮崎市熊野5233-2" },
      { label: "診療科", value: "内科・外科・小児科" },
      { label: "外来規模", value: "1日 50〜100名程度 を想定" },
      { label: "勤務時間", value: "月〜金 8:00〜18:30（休憩12:30〜15:00・実働8時間）（案）。土日祝休み（開所1年目は年5回ほど、休日当番医の日に交代で出勤）。パートは午前のみ・夕方のみの勤務も可" },
    ],
    directorMessageLabel: "所長からのメッセージ",
    directorMessageName: "所長　野村信介",
    directorMessageBody: [
      "木花のむら診療所は「医療を忘れて暮らせる明日」をパーパス（存在意義）に掲げ、「患者さんもスタッフもみんなを笑顔にする診療所」を合言葉にしています。患者さんの笑顔は、スタッフが安心して働ける環境があってはじめて生まれるものだと考えています。",
      "私の役割は、完璧な経営者としてスタッフを管理することではありません。むしろ、皆さんが患者さんと向き合う時間を大切にできるように現場の環境を整え、判断に迷うときや困難なときには自分が矢面に立つこと——それが所長としての私の務めだと思っています。",
      "内科・外科・小児科と幅広い症状に対応する分、一人ひとりの専門性やこれまでの経験を活かしていただける場面がたくさんあります。新しい診療所を、これから一緒につくっていける方をお待ちしています。",
    ],
    directorMessageMore: "この診療所にかける覚悟は、所長ブログにも書きました →",
    valuesHeading: "大切にしている価値観",
    values: [
      {
        title: "全人的なケア",
        body: "病気だけでなく、患者さんとご家族の暮らし全体に目を向け、寄り添う姿勢を大切にします。",
      },
      {
        title: "職種の垣根を越えて助け合う（半学半教）",
        body: "小さな診療所だからこそ、自分の職種の範囲だけに閉じこもるのではなく、手が空いたときは他の職種の業務にも柔軟にフォローに回れる職場を目指しています。看護師と事務が互いに教え合い、支え合いながらチーム全体で医療の質を高めていきます。",
      },
      {
        title: "自己成長を楽しむ姿勢",
        body: "新しい仕組みづくりに前向きに取り組み、自分自身の成長を楽しめる方と働きたいと考えています。",
      },
    ],
    idealHeading: "求める人物像",
    idealIntro:
      "スキルや経験の有無よりも、当診療所の理念への共感とマインドを大切にしています。採用の目的は人員を補充することではなく、「その方が加わることで、チーム全体がより良くなるか」だと考えています。面接では「当診療所で何を成し遂げたいか」「周囲と協力しながら物事に取り組めるか」といった点を丁寧にお聞きしています。",
    idealItems: [
      "素直に学び、意見を受け入れられる方",
      "何事にも前向きに取り組める方",
      "自分の成果だけでなく、チーム全体を大切にできる方",
      "うまくいかなかったときも人のせいにせず、自分で振り返り改善できる方",
    ],
    snsNoticeLabel: "SNS等での情報発信について",
    snsNoticeBody:
      "当診療所では開所に向けてSNS・ホームページ等での情報発信を予定しており、スタッフの写真や日々の様子を紹介させていただくことがあります。写真の使用範囲（顔出しの可否、匿名化の可否等）については、入職前の面談で個別にご希望を伺い、可能な限り配慮いたします。ただし、顔出しでの発信が一切できない場合、業務内容によってはご希望に沿えないことがありますので、あらかじめご了承ください。",
    /** 理念に共感した方への、早めの応募の呼びかけ（2026-11-09 所長指示） */
    earlyCall: {
      label: "理念に共感してくださった方へ",
      title: "就職をご希望の方は、早めにご連絡ください",
      body: "すでに当診療所の理念に共感し、ここで働きたいと考えてくださっている方は、開所前でも、どしどしご連絡ください。",
      wantedLabel: "特に、こんな方からのご連絡をお待ちしています",
      wanted: [
        "当診療所の診療で生かせる技術をお持ちの看護師さん（上の看護師の募集要項にある「歓迎するスキル・ご経験」をご覧ください）",
        "Instagram や YouTube の撮影・編集の技術を発揮したい方",
      ],
      emailLabel: "メールでのご連絡",
      email: "recruit@kibananomura.jp",
      emailNote: "件名に「採用について」、本文にお名前・ご連絡先・ご経験（得意なこと）をお書き添えください。",
    },
    positionsHeading: "募集職種",
    dutiesLabel: "主な業務",
    requirementsLabel: "応募条件・歓迎",
    conditionsLabel: "募集要項（案）",
    applyHeading: "お問い合わせ・ご応募",
    applyBody:
      "ご興味のある方は、メール（recruit@kibananomura.jp）または下記の LINE から、お気軽にお問い合わせください。最初の面談は Zoom（オンライン）で行います。ご自宅から参加でき、お越しいただく必要はありません。対面での面接は、2027年4月以降に行う予定です。正式なご応募は、2027年4月にハローワークへ掲載する予定の求人からお願いします（採用の決定は6月1日の予定です）。それまでの最初の面談は、診療所の説明とご質問のための場で、選考には含みません。ご質問や面談のご希望は、メールまたは LINE でお気軽にどうぞ。ご応募いただいた方には、どなたにも同じ流れでご案内しています。面談の日程や詳細条件は個別にご案内いたします。面接は複数回を予定しています（お互いに合うかどうかを、時間をかけて確かめるためです）。",
    applyLineButton: "LINE で問い合わせる",
    applyLineNote:
      "※ メッセージに「採用について」とお書き添えいただけるとスムーズです。",
    applyDisclaimer:
      "※ 掲載内容は予告なく変更・終了する場合があります。給与・待遇等の詳細は面談時にご説明いたします。",
  },
  en: {
    eyebrow: "For medical professionals",
    heading: "Recruitment",
    intro:
      "Kibana Nomura Clinic is recruiting medical and administrative staff to build the clinic with us from scratch, ahead of our opening in October 2027. Our aim is a clinic that takes local healthcare seriously, not one that just gets by, and where hard work is properly rewarded. We are building a team to support approximately 50 to 100 outpatients per day and welcome inquiries from nurses and office staff.",
    recruitNote:
      "We are recruiting nurses and administrative staff for our opening team mainly through this website and Hello Work (the public employment service). Rather than spending on job advertising, we would like to put that money into building the clinic.",
    blogPick: {
      label: "If you're thinking of applying, please read this first",
      title: "In a world where interest rates are back, we are building this clinic with full commitment",
      body: "Now that our loan has been approved, our director wrote about the commitment behind this clinic and a promise to the staff who will work with us. It is the post that best shows the kind of workplace we are building.",
      cta: "Read the director's blog",
      href: "/blog/kinri-no-aru-sekai",
    },
    overviewHeading: "About the clinic",
    overviewItems: [
      { label: "Opening", value: "Planned October 2027 (currently under construction)" },
      { label: "Location", value: "5233-2 Kumano, Miyazaki City, Miyazaki 889-2151, Japan" },
      { label: "Departments", value: "Internal medicine, surgery, pediatrics" },
      { label: "Outpatient volume", value: "Approx. 50–100 patients per day" },
      { label: "Working hours", value: "Mon–Fri 8:00–18:30 (break 12:30–15:00; 8 hours of work) (tentative). Closed Sat, Sun & holidays (in our first year, staff take turns working on about five holiday duty days). Part-time morning-only or evening-only shifts are possible" },
    ],
    directorMessageLabel: "A message from our director",
    directorMessageName: "Director Shinsuke Nomura",
    directorMessageBody: [
      "Our purpose is \"a tomorrow where you can forget about medical care,\" and our motto is \"a clinic where both patients and staff can smile.\" We believe patients' smiles start with staff who feel safe and supported at work.",
      "My role isn't to manage staff as a flawless executive. It's to protect an environment where you can focus on your patients, and to stand at the front line myself when things get difficult or decisions are hard.",
      "With a broad range of departments — internal medicine, gastroenterology, allergy, respiratory medicine, surgery and pediatrics — there is plenty of room to bring your own expertise and experience to the table. We're looking for people who want to build a new clinic together, from the ground up.",
    ],
    directorMessageMore: "More on the commitment behind this clinic in the director's blog →",
    valuesHeading: "What we value",
    values: [
      {
        title: "Whole-person care",
        body: "We look beyond the illness to the patient's and family's whole life, and stay close to them.",
      },
      {
        title: "Helping across roles, not confined to one (Hangaku Hankyo)",
        body: "As a small clinic, we want everyone — nurses and admin staff alike — to look beyond the boundaries of their own role and step in to support other staff whenever they have a moment to spare. We teach and support each other across roles, raising the quality of care as one team.",
      },
      {
        title: "Enjoying your own growth",
        body: "We want colleagues who take on new challenges positively and enjoy growing along the way.",
      },
    ],
    idealHeading: "Who we're looking for",
    idealIntro:
      "We value your mindset and fit with our philosophy more than skills or experience alone. Hiring isn't just about filling a seat — it's about whether the team as a whole gets better with you on it. In interviews, we ask what you'd like to achieve here and how you work with others.",
    idealItems: [
      "Open-minded and willing to learn",
      "Positive about taking on new things",
      "Values the team's success, not just your own",
      "Owns mistakes and improves, rather than blaming others",
    ],
    snsNoticeLabel: "A note on social media",
    snsNoticeBody:
      "Ahead of opening, we plan to share updates on social media and our website, and may feature photos of staff and their day-to-day work. We'll ask about your preferences regarding photo use (whether you're comfortable appearing on camera, or would prefer to remain unidentified) individually before you join, and will accommodate this where we can. That said, if you are unable to appear on camera at all, this may limit which roles are a good fit, so please keep this in mind.",
    earlyCall: {
      label: "If our philosophy resonates with you",
      title: "If you'd like to work with us, please get in touch early",
      body: "If you already share our philosophy and would like to work here, please don't hesitate to contact us — even before we open.",
      wantedLabel: "We'd especially love to hear from",
      wanted: [
        "Nurses with skills that fit our care (see “Welcome skills and experience” in the nurse posting above)",
        "People who want to put their Instagram or YouTube filming and editing skills to work",
      ],
      emailLabel: "Contact by email",
      email: "recruit@kibananomura.jp",
      emailNote: "Please write “Recruitment” in the subject line, and include your name, contact details and experience (what you're good at).",
    },
    positionsHeading: "Open positions",
    dutiesLabel: "Main duties",
    requirementsLabel: "Requirements & welcome",
    conditionsLabel: "Employment conditions (draft)",
    applyHeading: "Inquiries & applications",
    applyBody:
      "If you are interested, please contact us by email (recruit@kibananomura.jp) or via LINE below. The first interview is held online via Zoom, so you can join from home without visiting us. In-person interviews are planned from April 2027 onward. Formal applications will be accepted through Hello Work (the public employment service), where we plan to post the job openings in April 2027; hiring decisions are expected on June 1. The first interview before then is an informal information session and is not part of the selection process. Feel free to contact us by email or LINE with questions or to request one. Every applicant goes through the same steps. We will arrange interviews and share details individually. We plan to hold more than one interview, so that we both have time to make sure it is a good fit.",
    applyLineButton: "Contact via LINE",
    applyLineNote:
      '* Please include "Recruitment inquiry" in your message.',
    applyDisclaimer:
      "* Details may change without notice. Compensation and benefits will be explained at interview.",
  },
} as const;

/** 求職者（特に宮崎市南部在住の子育て世代・大規模病院の夜勤経験者）に向けた、働く魅力5カ条。 */
export const WORK_HIGHLIGHTS = {
  ja: {
    heading: "木花のむら診療所で働く5つの魅力",
    items: [
      {
        icon: "🏠",
        title: "年間休日126日・平日勤務が基本（土日祝休み）で家庭と両立",
        body: "原則平日の日勤で、週末や祝日は休める働きやすい環境です。ただし開所1年目は、医師会の割り当てで日曜・祝日などに診療所を開ける「休日当番医」の日が年5回ほどあり、その日はスタッフで交代して出勤します（休日出勤の手当あり。1人あたりの回数には上限を設けます）。当番に出ても年間休日の日数は減りません（※土日に所長が行うことがある短時間の「けが外来」は所長1人で行い、スタッフの出勤はありません）。",
      },
      {
        icon: "🌱",
        title: "全員が同期のオープニングスタッフ",
        body: "2027年10月開所。既存の派閥や上下関係がなく、綺麗な新築の診療所でゼロから一緒にチームを作れます（開所前の2027年9月頃からの事前研修期間中も給与を支給します）。",
      },
      {
        icon: "💻",
        title: "IT化による残業削減",
        body: "Web予約・Web問診・セミセルフレジ（キャッシュレス決済にも対応）・電子カルテを導入予定で、受付・会計・カルテ入力の業務負担と残業を最小限に抑えます。",
      },
      {
        icon: "🚗",
        title: "マイカー通勤無料・広々駐車場",
        body: "駐車場32台完備予定。宮崎市南部（木花・清武・青島・本郷・赤江・田野）や日南方面から渋滞ストレス少なく車通勤が可能です（通勤手当あり）。",
      },
      {
        icon: "🩺",
        title: "幅広い総合診療スキルが身につく",
        body: "内科・外科・小児科・内視鏡・CTと地域のプライマリ・ケアを支えるため、やりがいと専門性を無理なく維持できます。",
      },
    ],
  },
  en: {
    heading: "5 reasons to work at Kibana Nomura Clinic",
    items: [
      {
        icon: "🏠",
        title: "126 days off a year, mainly weekdays (closed Sat, Sun & holidays) — balance work and family",
        body: "You'll generally work daytime shifts on weekdays, with weekends and holidays off. In our first year, however, the local medical association assigns us about five \"holiday duty\" days (Sundays or public holidays when the clinic opens), and staff take turns working on those days (with holiday-work pay, and a cap on how many each person works). Working a duty day does not reduce your annual days off (the director's occasional short weekend injury clinic is run by the director alone — staff do not work).",
      },
      {
        icon: "🌱",
        title: "Everyone starts together as opening staff",
        body: "Opening October 2027. There are no existing cliques or seniority hierarchies — you'll help build a brand-new clinic and team from scratch (pre-opening training from around September 2027 is paid).",
      },
      {
        icon: "💻",
        title: "Less overtime through IT",
        body: "We plan to introduce web booking, web pre-screening, semi-self checkout registers (with cashless payment) and electronic medical records, keeping reception, billing and charting workloads — and overtime — to a minimum.",
      },
      {
        icon: "🚗",
        title: "Free parking, no commuting hassle",
        body: "32 parking spaces planned. Easy car commuting with little traffic stress from across southern Miyazaki City (Kibana, Kiyotake, Aoshima, Hongo, Akae and Tano) and from the Nichinan direction — commuting allowance paid per policy (capped at JPY 10,000/month (tentative)).",
      },
      {
        icon: "🩺",
        title: "Build broad, well-rounded clinical skills",
        body: "Supporting primary care across internal medicine, surgery, pediatrics, endoscopy and CT lets you grow your expertise and find fulfillment without being confined to one narrow area.",
      },
    ],
  },
} as const;

export const CAREER_POSITIONS: CareerPosition[] = [
  {
    id: "nurse",
    ja: {
      title: "看護師",
      badge: "正看護師・准看護師",
      summary:
        "処置のスピードや経験年数だけでなく、『患者さんとご家族への寄り添い』を大切にできる方を歓迎します。あなたがこれまで培ってきた医療知識を活かし、内科から小児科まで幅広い診療を支える一員として活躍してください。",
      duties: [
        "外来診療の看護（問診・バイタル・処置補助など）",
        "看護記録（電子カルテへの記録）",
        "検査（採血・心電図・内視鏡・エコー等）の補助",
        "患者さん・ご家族への説明、医師・事務との連携",
        "院内感染対策の担当（地域の病院や医師会が開く感染対策の会議・訓練への参加。年に数回、オンラインも可・勤務時間として扱います）",
      ],
      requirements: [
        "看護師免許（正看護師・准看護師）をお持ちの方",
        "クリニック・病院での外来または検査室経験がある方歓迎",
        "未経験の方も、意欲があればご相談ください",
        "【リーダー候補も募集】常勤のうち1名は、開所時から看護の段取りと後輩への声かけを担う「看護リーダー」をお願いする予定です。クリニックや病院での外来経験があり、まとめ役に挑戦したい方を歓迎します（将来は主任として役職手当を予定）",
        "内視鏡の介助・外科処置の補助・小児科や救急外来での経験がある方は給与面で優遇します（下の「歓迎するスキル・ご経験」もご覧ください。未経験・ブランクのある方も丁寧に指導します）",
      ],
      welcomeSkills: {
        label: "歓迎するスキル・ご経験",
        intro:
          "当診療所では、内科・外科の診療や、さまざまな処置・検査で、これまでのご経験を存分に発揮していただける環境を整えています。次のような手技や業務のご経験がある方は、応募や面接のときに、ぜひ積極的にアピールしてください（すべてに当てはまる必要はありません。1つでも強みをお持ちの方を歓迎します）。",
        items: [
          "内視鏡の介助（上部消化管内視鏡〈下部は将来的に〉の前処置、検査の介助、スコープの洗浄・管理）",
          "フットケア（糖尿病の足の病気の予防ケア、胼胝〈たこ〉・鶏眼〈うおのめ〉の処置、爪切り・巻き爪のケアなど）",
          "小外科手術・処置の直接／間接介助（粉瘤の摘出、皮膚・皮下腫瘍の切除、傷の縫合、外回り）",
          "創傷ケア・ドレッシング材の管理（やけど・けが・褥瘡の洗浄、被覆材の選定・貼付）",
          "エコー（超音波検査）の補助・一次描出（腹部・頸動脈・甲状腺・下肢静脈などのプローブ操作の補助）",
          "呼気NO検査（FeNO）の誘導・測定",
          "糖尿病の療養指導・自己注射の指導（インスリン・GLP-1、SMBG／CGMの機器の説明とフォロー）",
          "心電図・ホルター心電図（解析は外注）の検査（正確な電極の装着、回収、異常波形の初期トリアージ）",
          "血管が出にくい方の末梢静脈路確保（ルートキープ）",
          "一次救命処置（BLS）・アナフィラキシーの初期対応",
          "SNS・動画での情報発信（写真や短い動画の撮影・編集、Instagram・YouTubeなどへの投稿）。開所までの準備の様子や健康の情報を、地域の方に一緒に届けていただける方を歓迎します",
        ],
        note:
          "※ こうした手技・経験を生かして「外来処置の中心として活躍したい」「特定の専門分野を伸ばしたい」という方からのご応募を、心よりお待ちしています。しばらく離れている手技も、サポートしますので、お気軽にご相談ください。",
      },
      conditions: [
        { label: "雇用形態", value: "常勤（正社員）・パート" },
        {
          label: "給与（常勤）",
          value: "月給220,000〜270,000円（案）（基本給＋資格手当等を含む／経験・能力・内視鏡や外科処置等のスキルを考慮の上決定）",
        },
        { label: "給与（パート）", value: "時給1,180〜1,500円（案）（経験・能力により決定。宮崎県の最低賃金（2026年10月24日から時給1,085円）が改定された場合は、それを下回らない額とします）" },
      ],
    },
    en: {
      title: "Nurse",
      badge: "RN & LPN welcome",
      summary:
        "We value how you stand beside patients and their families as much as procedural speed or years of experience. Bring the medical knowledge you've built so far and join a team covering a wide range of departments from internal medicine to pediatrics.",
      duties: [
        "Outpatient nursing (vitals, procedures, assistance)",
        "Nursing documentation (in the electronic medical record)",
        "Assisting with blood tests, ECG, endoscopy, ultrasound, etc.",
        "Patient communication; coordination with physicians and admin staff",
        "Infection control duties (attending infection-control conferences and drills held by local hospitals or the medical association, a few times a year; online participation possible; counted as working hours)",
      ],
      requirements: [
        "Valid nursing license (RN or LPN)",
        "Outpatient or exam room experience preferred",
        "Motivated learners without experience may apply",
        "[Leader candidate] One full-time nurse will serve as the \"nursing leader\" from opening, organizing the day's work and supporting newer colleagues. We welcome applicants with outpatient experience who want to take on this role (a supervisor post with a role allowance is planned in future)",
        "Experience assisting with endoscopy or surgical procedures, or in pediatrics/emergency care, is rewarded with higher pay (see “Welcome skills and experience” below; we also train those without experience or returning after a break)",
      ],
      welcomeSkills: {
        label: "Welcome skills and experience",
        intro:
          "We are building an environment where you can make full use of your experience in internal medicine and surgery, and in a wide range of procedures and tests. If you have experience with any of the following, please highlight it when you apply or at interview (you don't need all of them — we welcome anyone with even one strength).",
        items: [
          "Endoscopy assistance (upper GI endoscopy — lower GI in the future: preparation, procedure assistance, scope cleaning and care)",
          "Foot care (preventive care for diabetic foot problems, callus and corn care, nail trimming and ingrown nail care)",
          "Direct/indirect assistance in minor surgery and procedures (epidermoid cyst removal, skin and subcutaneous tumor excision, wound suturing, circulating)",
          "Wound care and dressing management (cleaning burns, injuries and pressure ulcers; choosing and applying dressings)",
          "Ultrasound assistance and initial imaging (assisting probe scanning of the abdomen, carotid arteries, thyroid, leg veins, etc.)",
          "Guiding and measuring exhaled nitric oxide tests (FeNO)",
          "Diabetes self-management education and self-injection instruction (insulin, GLP-1; explaining and following up SMBG/CGM devices)",
          "ECG and Holter ECG tests (analysis outsourced): accurate electrode placement, collection, initial triage of abnormal waveforms",
          "Peripheral IV access in patients with difficult veins",
          "Basic life support (BLS) and initial response to anaphylaxis",
          "Sharing information on social media and video (taking and editing photos and short videos, posting to Instagram, YouTube and similar). We welcome people who would like to help share our preparations and health information with the local community",
        ],
        note:
          "* We warmly welcome applications from people who want to use these skills to be at the center of outpatient procedures, or to grow in a particular specialty. If it has been a while since you last performed a procedure, we'll support you — please feel free to ask.",
      },
      conditions: [
        { label: "Employment type", value: "Full-time or part-time" },
        {
          label: "Salary (full-time)",
          value: "JPY 220,000–270,000/month (tentative) (including base salary, qualification allowance, etc.; decided based on experience, ability and skills such as endoscopy/surgical assistance)",
        },
        { label: "Salary (part-time)", value: "JPY 1,180–1,500/hr (tentative), based on experience and ability (never below the Miyazaki Prefecture minimum wage (JPY 1,085/hr from 24 October 2026) if it is revised)" },
      ],
    },
  },
  {
    id: "admin",
    ja: {
      title: "事務",
      badge: "受付・会計・レセプト",
      summary:
        "受付やパソコン入力だけでなく、患者さんの不安を取り除く『おもてなし』の一員として活躍いただきます。開業初期の仕組みづくりから携わっていただけるため、将来は診療所の運営を支えるステップアップの道も見込めます。電子カルテは、レセプトのシステム（レセコン）と一体になったものを導入する予定です。診察の記録がそのまま会計やレセプトにつながるため、別のシステムに打ち直す手間が少なくてすみます。操作は開所前の研修で一からお伝えします。",
      duties: [
        "受付・会計・待合の案内",
        "レセプト（保険請求）の確認・提出などの事務（レセコン一体型の電子カルテを使います）",
        "電話・LINE対応、予約管理（開所後）",
        "医師・看護師との連携",
      ],
      requirements: [
        "患者さんに丁寧に、やさしく対応できる方（医療の知識よりも人柄を大切にしています）",
        "医療事務が未経験の方も歓迎します（資格は問いません。電子カルテやレセプトの操作は、開所前の研修でお伝えします）",
        "医療事務の経験がある方も歓迎します（レセプト経験がある方優遇）",
        "【リーダー候補を1名募集】医療事務（受付・会計・レセプト）の実務経験がある方を、開所時から事務のまとめ役と後輩への教え役を担う「事務リーダー」として1名募集します（常勤）。将来は主任として役職手当を予定しています",
        "【歓迎スキル】クリニックでの受付・レセプト業務経験者、電子カルテ・Web問診等のITツール操作に抵抗がない方を歓迎します",
      ],
      conditions: [
        { label: "雇用形態", value: "常勤（正社員）・パート" },
        {
          label: "給与（常勤）",
          value: "月給185,000〜215,000円（案）（経験・レセプト算定スキル・電子カルテ操作経験を考慮の上決定）",
        },
        { label: "給与（パート）", value: "時給1,100〜1,300円（案）（宮崎県の最低賃金（2026年10月24日から時給1,085円）が改定された場合は、それを下回らない額とします）" },
      ],
    },
    en: {
      title: "Administrative staff",
      badge: "Reception, billing & claims",
      summary:
        "Beyond reception and data entry, our admin staff are hospitality professionals who put patients at ease. As a new clinic, you can help shape our workflows from the start, with room to grow into practice management over time. We plan to use an electronic medical record system with built-in billing and claims (receipt computer). What is recorded during the consultation flows straight into billing and claims, so there is little re-entering into another system. We will teach you how to use it from scratch in training before opening.",
      duties: [
        "Reception, billing and waiting-area guidance",
        "Checking and submitting insurance claims (using the EMR with built-in claims processing)",
        "Phone and LINE support; appointment management (after opening)",
        "Coordination with clinical staff",
      ],
      requirements: [
        "Kind, careful communication with patients (we value personality over medical knowledge)",
        "No medical admin experience or qualification needed (we will teach EMR and claims work in training before opening)",
        "Medical admin experience also welcome (claims experience a plus)",
        "[One leader candidate] We are looking for one full-time applicant with hands-on medical admin experience (reception, billing, claims) to serve as the \"admin leader\" from opening, coordinating the team and teaching newer colleagues. A supervisor post with a role allowance is planned in future",
        "[Valued skills] We welcome applicants with clinic reception/claims experience, and those comfortable using electronic medical records, web pre-screening and other IT tools",
      ],
      conditions: [
        { label: "Employment type", value: "Full-time or part-time" },
        {
          label: "Salary (full-time)",
          value: "JPY 185,000–215,000/month (tentative) (decided based on experience, claims processing skill and EMR experience)",
        },
        { label: "Salary (part-time)", value: "JPY 1,100–1,300/hr (tentative) (never below the Miyazaki Prefecture minimum wage (JPY 1,085/hr from 24 October 2026) if it is revised)" },
      ],
    },
  },
  {
    id: "radiologicTechnologist",
    // 開所時は看護・事務だけを募集する（2026-12-29 所長決定）。データは残して表示しない
    hidden: true,
    ja: {
      title: "診療放射線技師",
      badge: "CT・デジタルX線",
      summary:
        "当診療所のCT・デジタルX線撮影装置を用いた検査を担当いただきます。撮影のご依頼は1日4〜5件程度と、専門業務はスポット的な頻度になる見込みです。それ以外の時間は受付・ご案内・事務業務を中心に担っていただき、専門性を活かしつつ患者さんの窓口対応にも幅広く関わっていただくポジションです。",
      duties: [
        "CT・デジタルX線の撮影、画像管理（1日4〜5件程度を想定）",
        "検査説明・体位誘導など患者さんへの対応",
        "医師への画像所見の受け渡し、記録管理",
        "受付・ご案内・事務業務（撮影業務以外の時間の中心業務）",
      ],
      requirements: [
        "診療放射線技師免許をお持ちの方",
        "クリニック・病院での撮影業務経験がある方歓迎",
      ],
      conditions: [
        { label: "雇用形態", value: "常勤（正社員）を基本としつつ、診療体制・患者数に応じて非常勤・業務委託等も相談可" },
        {
          label: "給与（常勤・目安）",
          value: "月額200,000〜230,000円程度（案）（資格手当込み・経験を考慮のうえ決定）",
        },
        { label: "給与（パート・目安）", value: "時給1,100〜1,300円程度（案）（経験・能力に応じて決定。宮崎県の最低賃金（2026年10月24日から時給1,085円）が改定された場合は、それを下回らない額とします）" },
      ],
      note:
        "常勤採用を約束するものではなく、開所当初の診療体制・患者数の状況を踏まえ、非常勤・業務委託等の柔軟な形態も含めて個別にご相談させていただきます。撮影業務が1日4〜5件程度と限られる分、資格・技能を活かしつつ受付・ご案内等の患者対応にも幅広く携わっていただく前向きなポジションです。",
    },
    en: {
      title: "Radiologic Technologist",
      badge: "CT & digital X-ray",
      summary:
        "You will handle imaging with our in-house CT and digital X-ray equipment. Imaging requests are expected at roughly 4–5 per day, so specialized imaging work will be intermittent; the rest of your time will center on reception, patient guidance, and office duties. This role lets you put your technical expertise to use while also engaging broadly with patients at the front desk.",
      duties: [
        "CT and digital X-ray imaging and image management (approx. 4–5 cases/day expected)",
        "Explaining procedures and positioning patients for scans",
        "Sharing imaging findings with physicians and maintaining records",
        "Reception, patient guidance, and office work (the main focus outside of imaging duties)",
      ],
      requirements: [
        "Valid radiologic technologist license",
        "Clinic or hospital imaging experience preferred",
      ],
      conditions: [
        { label: "Employment type", value: "Primarily full-time, with part-time or contract arrangements considered depending on clinic volume" },
        {
          label: "Salary (full-time, guide)",
          value: "Approx. JPY 200,000–230,000/month (tentative) (including qualification allowance, based on experience)",
        },
        { label: "Salary (part-time, guide)", value: "Approx. JPY 1,100–1,300/hr (tentative), based on experience (never below the Miyazaki Prefecture minimum wage (JPY 1,085/hr from 24 October 2026) if it is revised)" },
      ],
      note:
        "This is not a guarantee of full-time employment; the exact arrangement (full-time, part-time, or contract) will be discussed individually based on our clinical volume at opening. Since imaging work is expected to be around 4–5 cases per day, this is a positive opportunity to apply your technical expertise while also broadly supporting patients at reception.",
    },
  },
  {
    id: "medicalTechnologist",
    hidden: true,
    ja: {
      title: "臨床検査技師",
      badge: "血液・尿検査／生理検査",
      summary:
        "血液・尿検査や心電図などの生理検査を担当いただきます。検査のご依頼は1日4〜5件程度と、専門業務はスポット的な頻度になる見込みです。それ以外の時間は受付・ご案内・事務業務を中心に担っていただき、検査データを正確に扱う専門性を活かしつつ、患者さんの窓口対応にも幅広く関わっていただくポジションです。",
      duties: [
        "血液・尿検査の採取・検体処理（1日4〜5件程度を想定）",
        "心電図等の生理検査",
        "検査データの管理、医師への報告",
        "受付・ご案内・事務業務（検査業務以外の時間の中心業務）",
      ],
      requirements: [
        "臨床検査技師免許をお持ちの方",
        "クリニック・病院での検査業務経験がある方歓迎",
      ],
      conditions: [
        { label: "雇用形態", value: "常勤（正社員）・パートを想定。診療体制・患者数に応じて非常勤中心での採用も相談可" },
        {
          label: "給与（常勤・目安）",
          value: "月額200,000〜230,000円程度（案）（経験・能力を考慮のうえ決定）",
        },
        { label: "給与（パート・目安）", value: "時給1,100〜1,300円程度（案）（経験・能力に応じて決定。宮崎県の最低賃金（2026年10月24日から時給1,085円）が改定された場合は、それを下回らない額とします）" },
      ],
      note:
        "常勤採用を約束するものではなく、開所当初の診療体制・患者数の状況を踏まえ、非常勤等の柔軟な形態も含めて個別にご相談させていただきます。検査業務が1日4〜5件程度と限られる分、資格・技能を活かしつつ受付・ご案内等の患者対応にも幅広く携わっていただく前向きなポジションです。",
    },
    en: {
      title: "Medical Technologist",
      badge: "Blood/urine & physiological tests",
      summary:
        "You will perform blood and urine tests as well as physiological tests such as ECG. Test requests are expected at roughly 4–5 per day, so specialized testing work will be intermittent; the rest of your time will center on reception, patient guidance, and office duties. This role lets you put your technical expertise to use while also engaging broadly with patients at the front desk.",
      duties: [
        "Blood and urine sample collection and processing (approx. 4–5 cases/day expected)",
        "Physiological tests such as ECG",
        "Managing test data and reporting to physicians",
        "Reception, patient guidance, and office work (the main focus outside of testing duties)",
      ],
      requirements: [
        "Valid medical technologist license",
        "Clinic or hospital laboratory experience preferred",
      ],
      conditions: [
        { label: "Employment type", value: "Full-time or part-time; primarily part-time arrangements considered depending on clinic volume" },
        {
          label: "Salary (full-time, guide)",
          value: "Approx. JPY 200,000–230,000/month (tentative) (based on experience)",
        },
        { label: "Salary (part-time, guide)", value: "Approx. JPY 1,100–1,300/hr (tentative), based on experience (never below the Miyazaki Prefecture minimum wage (JPY 1,085/hr from 24 October 2026) if it is revised)" },
      ],
      note:
        "This is not a guarantee of full-time employment; the exact arrangement will be discussed individually based on our clinical volume at opening. Since testing work is expected to be around 4–5 cases per day, this is a positive opportunity to apply your technical expertise while also broadly supporting patients at reception.",
    },
  },
  {
    id: "communityLiaison",
    hidden: true,
    ja: {
      title: "地域連携相談員",
      badge: "医療ソーシャルワーカー・ケースワーカー相当（非常勤中心）",
      summary:
        "紹介・逆紹介の調整や介護保険に関する相談、患者さん・ご家族の生活面のご相談への対応を担っていただきます。専門知識に加え、患者さん・ご家族に寄り添う真摯な姿勢を大切にします。",
      duties: [
        "他院・介護施設等への紹介・逆紹介の調整",
        "介護保険に関する相談対応",
        "患者さん・ご家族の生活面のご相談への対応",
      ],
      requirements: [
        "医療ソーシャルワーカー（MSW）・社会福祉士等の資格・実務経験がある方",
        "介護保険制度・地域連携に関する知識がある方歓迎",
      ],
      conditions: [
        { label: "雇用形態", value: "非常勤中心（診療体制・患者数に応じて日数・時間を相談）" },
        {
          label: "給与（目安）",
          value: "月給換算230,000〜280,000円程度（案）（非常勤の場合は勤務日数・時間に応じて応相談）",
        },
        { label: "賞与（予定）", value: "勤務形態によって異なる（面談時にご相談）" },
        { label: "社会保険", value: "労災保険は全員加入。雇用保険・社会保険は勤務形態・法令基準に基づき加入判定" },
        { label: "休日", value: "勤務形態によって異なる（面談時にご相談）" },
      ],
      note:
        "外来の診療所単独での常勤採用は想定しておらず、非常勤を中心に、診療体制・患者数の状況に応じて柔軟な勤務形態をご相談させていただきます。",
    },
    en: {
      title: "Community Liaison Coordinator",
      badge: "Medical social worker / caseworker role (mainly part-time)",
      summary:
        "You will coordinate referrals between institutions, advise on long-term care insurance, and support patients and families with life and welfare concerns. We value both professional knowledge and a sincere, patient-centered attitude.",
      duties: [
        "Coordinating referrals and cross-referrals with other clinics and care facilities",
        "Advising on long-term care insurance",
        "Supporting patients and families with life and welfare concerns",
      ],
      requirements: [
        "Experience or qualification as a medical social worker or certified social worker",
        "Knowledge of long-term care insurance and community liaison work preferred",
      ],
      conditions: [
        { label: "Employment type", value: "Mainly part-time (days/hours negotiable based on clinic volume)" },
        {
          label: "Salary (guide)",
          value: "Equivalent to approx. JPY 230,000–280,000/month (tentative); part-time terms negotiable based on days/hours",
        },
        { label: "Bonus (planned)", value: "Varies by employment arrangement (to be discussed at interview)" },
        { label: "Social insurance", value: "Workers' comp for all staff; employment/health insurance per employment type and statutory thresholds" },
        { label: "Holidays", value: "Varies by employment arrangement (to be discussed at interview)" },
      ],
      note:
        "We do not anticipate full-time hiring for this role at a single outpatient clinic; we will discuss a flexible, mainly part-time arrangement based on our clinical volume.",
    },
  },
  {
    id: "dietitian",
    // 開所当初は栄養指導を外注するため非表示（診療所が軌道に乗ってから採用を検討・2026-11-01所長）
    hidden: true,
    ja: {
      title: "管理栄養士",
      badge: "生活習慣病の栄養指導（非常勤）",
      summary:
        "糖尿病・脂質異常症等の生活習慣病の患者さんへの栄養指導を担当いただきます。専門的な栄養学の知識に加え、患者さんの生活に寄り添った実践的なアドバイスができる方を歓迎します。",
      duties: [
        "生活習慣病（糖尿病・脂質異常症等）の栄養指導",
        "患者さんの食生活に関するヒアリング・アドバイス",
        "医師との連携、指導記録の管理",
      ],
      requirements: [
        "管理栄養士免許をお持ちの方",
        "栄養指導の実務経験がある方歓迎",
      ],
      conditions: [
        { label: "雇用形態", value: "非常勤（栄養指導委託を想定）" },
        {
          label: "給与（目安）",
          value: "非常勤の栄養指導委託が一般的なため、指導実績・勤務日数に応じて応相談",
        },
        { label: "賞与（予定）", value: "勤務形態によって異なる（面談時にご相談）" },
        { label: "社会保険", value: "業務委託の場合は対象外。雇用契約の場合は法令基準に基づき加入判定" },
        { label: "休日", value: "勤務形態によって異なる（面談時にご相談）" },
      ],
      note:
        "常勤採用は想定しておらず、非常勤（委託契約を含む）を基本に、指導実績・勤務日数等に応じて条件をご相談させていただきます。",
    },
    en: {
      title: "Registered Dietitian",
      badge: "Lifestyle-disease nutrition guidance (part-time)",
      summary:
        "You will provide nutrition guidance for patients with lifestyle-related diseases such as diabetes and dyslipidemia. We welcome dietitians who combine professional nutrition knowledge with practical, everyday advice tailored to each patient's life.",
      duties: [
        "Nutrition guidance for lifestyle-related diseases (diabetes, dyslipidemia, etc.)",
        "Interviewing patients about diet and providing advice",
        "Coordinating with physicians and maintaining guidance records",
      ],
      requirements: [
        "Valid registered dietitian license",
        "Practical nutrition guidance experience preferred",
      ],
      conditions: [
        { label: "Employment type", value: "Part-time (typically as contracted nutrition guidance)" },
        {
          label: "Salary (guide)",
          value: "Negotiable based on guidance record and working days, as part-time contracted arrangements are standard for this role",
        },
        { label: "Bonus (planned)", value: "Varies by employment arrangement (to be discussed at interview)" },
        { label: "Social insurance", value: "Not applicable for contracted work; per statutory thresholds if employed directly" },
        { label: "Holidays", value: "Varies by employment arrangement (to be discussed at interview)" },
      ],
      note:
        "We do not anticipate full-time hiring for this role; terms will be discussed individually based mainly on a part-time or contracted arrangement.",
    },
  },
];

/**
 * 勤務パターンの例（2026-12-27 所長指示：金額は出さず、働く姿を想像できるように）。
 * 時間は今の勤務時間・診療時間（予定）にそろえる。給与は SALARY_MODELS と求人票・面談で。
 * segments は 8:00〜19:30 の帯の上の [開始, 終了, 種類]（時は小数。8.5=8:30）。
 */
export const WORK_PATTERNS = {
  ja: {
    heading: "勤務パターンの例",
    intro: "「どんな1日になるのか」を思い浮かべていただけるように、代表的な3つの働き方を図にしました。",
    legend: { work: "勤務", rest: "昼休み（休憩）", off: "勤務なし" },
    items: [
      {
        title: "常勤",
        days: "月〜金",
        segments: [[8, 12.5, "work"], [12.5, 15, "rest"], [15, 18.5, "work"]],
        points: [
          "8:00〜18:30（休憩 12:30〜15:00）",
          "週に1日、午後を休みにする形もご相談いただけます（その場合の勤務時間・給与の扱いは面談でご説明します）",
          "水曜日は午後の診療が 16:00〜19:30 の予定のため、休憩を 12:30〜16:00 にずらして 19:30 まで受け持つ形を考えています（実働8時間は同じ）",
        ],
      },
      {
        title: "午前だけ（パート）",
        days: "週2〜5日など",
        segments: [[8.5, 12.5, "work"]],
        points: [
          "午前の4時間ほど（例：8:30〜12:30）。お昼で仕事を終えられます",
          "お子さんの送り迎えや、扶養の範囲で働きたい方に",
        ],
      },
      {
        title: "夕方だけ（パート）",
        days: "週2〜5日など",
        segments: [[15, 18.5, "work"]],
        points: [
          "15:00〜18:30ごろ（水曜日は 16:00〜19:30 の予定）",
          "午前は別のご予定がある方、午後から働きたい方に",
        ],
      },
    ],
    notes: [
      "昼休みは休憩の時間です。ご自宅に帰って過ごしていただくこともできます。",
      "どれも勤務の例です。曜日・時間は、ご希望に合わせてご相談に応じます。",
      "水曜日の夕方の診療時間は予定の段階です。決まりしだい、このページでお知らせします。",
      "給与などの条件は、下の「働き方・収入モデル例」と、求人票（2027年4月ごろ）・面談でお伝えします。",
    ],
  },
  en: {
    heading: "Example work patterns",
    intro: "To help you picture a typical day, here are three representative ways of working.",
    legend: { work: "Working", rest: "Lunch break", off: "Off" },
    items: [
      {
        title: "Full-time",
        days: "Mon–Fri",
        segments: [[8, 12.5, "work"], [12.5, 15, "rest"], [15, 18.5, "work"]],
        points: [
          "8:00–18:30 (break 12:30–15:00)",
          "Taking one afternoon off each week can be discussed (working hours and pay in that case will be explained at interview)",
          "As Wednesday afternoon clinic is planned for 16:00–19:30, we are considering shifting the break to 12:30–16:00 and working until 19:30 that day (still 8 hours of work)",
        ],
      },
      {
        title: "Mornings only (part-time)",
        days: "e.g. 2–5 days a week",
        segments: [[8.5, 12.5, "work"]],
        points: [
          "About 4 hours in the morning (e.g. 8:30–12:30) — finish by lunchtime",
          "Suits those doing school runs or working within dependent limits",
        ],
      },
      {
        title: "Evenings only (part-time)",
        days: "e.g. 2–5 days a week",
        segments: [[15, 18.5, "work"]],
        points: [
          "About 15:00–18:30 (Wednesdays planned 16:00–19:30)",
          "Suits those with other plans in the morning, or who prefer to start in the afternoon",
        ],
      },
    ],
    notes: [
      "The lunch break is your own time. You are welcome to go home during it.",
      "These are examples only. Days and hours can be discussed to suit you.",
      "Wednesday evening clinic hours are still at the planning stage. We will update this page once they are decided.",
      "Pay and other terms are shown in the pay models below, and in the job listing (around April 2027) and interviews.",
    ],
  },
} as const;

/** 求職者が働き方・収入を具体的にイメージできるようにするモデル例。実在の個人を示すものではない。 */
export const SALARY_MODELS = {
  ja: {
    heading: "働き方・収入モデル例",
    items: [
      {
        title: "モデル例①　常勤看護師",
        subtitle: "臨床経験5年・内視鏡介助経験あり",
        amount: "月給 250,000円（案） ＋ 賞与年2回",
        note: "平日勤務が基本・土日祝休み（年数回の休日当番を除く）",
      },
      {
        title: "モデル例②　パート看護師",
        subtitle: "子育て中・扶養内または短時間勤務",
        amount: "時給 1,250円（案） × 1日4時間（午前のみ）× 週4日 ＝ 月収目安 約87,000円（案）（年収 約104万円）",
        note: "通勤手当を含めても、社会保険の扶養の目安（年収130万円未満）に収まる働き方です。土日祝休み（年数回の休日当番を除く）・お子さんの学校行事等も柔軟に相談可",
      },
      {
        title: "モデル例③　常勤医療事務",
        subtitle: "クリニック算定経験3年",
        amount: "月給 200,000円（案） ＋ 賞与年2回",
        note: "平日勤務が基本・土日祝休み（年数回の休日当番を除く）",
      },
    ],
    disclaimer: "※ 上記はモデル例であり、実際の給与は経験・能力・勤務形態等を踏まえ個別に決定します。特定の個人を示すものではありません。※ 扶養内で働きたい方へ：2025年の税制改正で、ご本人に所得税がかからない年収は160万円まで、配偶者控除を受けられる年収は123万円まで引き上げられました。社会保険の扶養の目安は年収130万円未満（通勤手当を含む）のままです。勤務日数・時間は、ご希望の働き方に合わせてご相談ください。",
  },
  en: {
    heading: "Example pay & work-style models",
    items: [
      {
        title: "Model ① Full-time nurse",
        subtitle: "5 years' clinical experience, gastroscopy assistance experience",
        amount: "JPY 250,000/month (tentative) + bonus twice a year",
        note: "Mainly weekdays, closed Sat/Sun/holidays (except a few holiday duty days a year)",
      },
      {
        title: "Model ② Part-time nurse",
        subtitle: "Raising children, within dependent limits or short hours",
        amount: "JPY 1,250/hr (tentative) × 4 hrs/day (mornings only) × 4 days/week ≈ JPY 87,000/month (tentative) (≈ JPY 1.04 million/year)",
        note: "Even including the commuting allowance, this stays under the social insurance dependent threshold (annual income under JPY 1.3 million). Closed Sat/Sun/holidays (except a few holiday duty days a year); flexible around school events, etc.",
      },
      {
        title: "Model ③ Full-time admin staff",
        subtitle: "3 years' clinic billing/claims experience",
        amount: "JPY 200,000/month (tentative) + bonus twice a year",
        note: "Mainly weekdays, closed Sat/Sun/holidays (except a few holiday duty days a year)",
      },
    ],
    disclaimer: "* These are illustrative models only. Actual pay is determined individually based on experience, ability and work arrangement, and does not represent any specific person. * If you want to stay within dependent limits: under Japan's 2025 tax reform, the income at which you pay no income tax rose to JPY 1.6 million, and the limit for the spouse deduction rose to JPY 1.23 million. The social insurance dependent threshold remains annual income under JPY 1.3 million (including commuting allowance). We will discuss work days and hours to suit how you want to work.",
  },
} as const;

/** 職業安定法（労働条件明示）に準拠した、全職種共通の労働条件詳細。 */
export const COMMON_EMPLOYMENT_TERMS = {
  ja: {
    heading: "共通の労働条件について",
    note: "※ 各職種の募集要項に別の記載がある場合は、そちらが優先されます。",
    items: [
      { label: "勤務日数・時間帯", value: "常勤は月〜金 8:00〜18:30（休憩12:30〜15:00・実働8時間、週40時間）（案）。パートは午前のみ・夕方のみの勤務も可能です。勤務日数などは、ご希望やライフスタイルに合わせてご相談に応じます" },
      { label: "休日", value: "年間休日126日（2028年度の見込み。土曜・日曜・祝日、夏季〈8/13〜15〉、年末年始〈12/29〜1/3〉、ゴールデンウィークに特別休暇1日。日数は年度ごとの年間カレンダーで決まります）。開所1年目は、医師会の割り当てで日曜・祝日などに診療所を開ける「休日当番医」の日が年5回ほどあり、スタッフで交代して出勤します。当番の日は休日出勤として手当を付け、年間休日の日数は減りません（1人あたりの回数には上限を設けます）。土日に所長が行うことがある「けが外来」は所長1人で行い、スタッフの出勤はありません" },
      { label: "昇給", value: "年1回（診療所の業績および個人の評価による ※開所初年度は規定による）" },
      { label: "賞与（予定）", value: "常勤：年2回、基本給の年間計3.0か月分（案）（開所初年度は計2.0か月分（案）から始め、2年目以降に引き上げます。一度決めた水準は下げない方針です。診療所の業績および個人の評価により決定）／パート：寸志あり（勤務状況による）" },
      { label: "退職金", value: "あり（勤続3年以上の方。支給額は退職金規程による）" },
      {
        label: "残業代について",
        value: "固定残業代制は採用しておりません。時間外労働が発生した場合は、実働時間に応じて法定割増賃金を別途全額支給いたします。",
      },
      { label: "業務の内容", value: "雇い入れ直後：各職種の「主な業務」のとおり／変更の範囲：当診療所の業務全般（資格が必要な業務は、その資格をお持ちの方だけが行います）" },
      { label: "就業場所", value: "雇い入れ直後：木花のむら診療所（宮崎県宮崎市熊野5233-2）／変更の範囲：変更なし" },
      { label: "試用期間", value: "3ヶ月（期間中の労働条件・給与の変動なし ※開所前研修期間を含む）" },
      { label: "社会保険", value: "社会保険完備（健康保険・厚生年金・雇用保険・労災保険 ※パートは勤務時間に応じて法定通り加入）" },
      { label: "通勤手当", value: "規定支給（燃費×通勤距離〈Googleマップ上の経路距離〉×勤務日数で算出、月額上限10,000円（案））" },
      { label: "福利厚生", value: "制服貸与、スタッフルーム完備予定" },
      { label: "受動喫煙の防止", value: "敷地内禁煙（建物の中・駐車場を含め、敷地の中ではたばこを吸えません）" },
    ],
  },
  en: {
    heading: "Common employment terms",
    note: "* Where a role's listing states different terms, those take precedence.",
    items: [
      { label: "Work days & hours", value: "Full-time: Mon–Fri 8:00–18:30 (break 12:30–15:00; 8 hours of work, 40 hours a week) (tentative). Part-time morning-only or evening-only shifts are possible. We will discuss working days to suit your wishes and lifestyle" },
      { label: "Holidays", value: "126 days off per year (estimate for fiscal 2028: Saturdays, Sundays, public holidays, summer break 13–15 Aug, New Year break 29 Dec – 3 Jan, and one special day off during Golden Week; the exact number is set each year by the annual calendar). In our first year, the local medical association assigns us about five \"holiday duty\" days (Sundays or public holidays when the clinic opens), and staff take turns working on them. Duty days are paid as holiday work and do not reduce your annual days off (with a cap on how many each person works). The director's occasional weekend injury clinic is run by the director alone, and staff do not work" },
      { label: "Pay raises", value: "Once a year (based on clinic performance and individual evaluation; per internal rules in our first year)" },
      { label: "Bonus (planned)", value: "Full-time: twice a year, totaling 3.0 months of base salary per year (tentative) (starting at 2.0 months in our first year and raised from the second year; once set, we do not intend to lower the level. Decided based on clinic performance and individual evaluation) / Part-time: a small bonus, depending on work record" },
      { label: "Retirement allowance", value: "Provided for staff with 3 or more years of service (amount per our retirement allowance rules)" },
      {
        label: "Overtime pay",
        value: "We do not use a fixed/deemed overtime system. If overtime work occurs, we pay the full statutory premium wage separately, based on actual hours worked.",
      },
      { label: "Job duties", value: "On hiring: as listed under each role's \"Main duties\" / Scope of change: any work at the clinic (work that requires a license is done only by staff who hold it)" },
      { label: "Place of work", value: "On hiring: Kibana Nomura Clinic (5233-2 Kumano, Miyazaki City, Miyazaki) / Scope of change: no change" },
      { label: "Probation period", value: "3 months (no change to working conditions or pay during this period; includes pre-opening training)" },
      { label: "Social insurance", value: "Full social insurance (health, pension, employment, workers' comp; part-time staff enrolled per statutory thresholds based on hours worked)" },
      { label: "Commuting allowance", value: "Paid per policy (calculated as vehicle fuel efficiency × commuting distance via Google Maps × working days, capped at JPY 10,000/month (tentative))" },
      { label: "Benefits", value: "Uniforms provided, staff room planned" },
      { label: "Secondhand smoke", value: "Smoke-free premises (no smoking anywhere on site, including inside the building and the parking lot)" },
    ],
  },
} as const;

export const OBSERVER_PROGRAM = {
  ja: {
    eyebrow: "学生さん・社会人の方へ",
    heading: "オブザーバー募集（見学・交流プログラム）",
    intro:
      "本枠は雇用契約を伴わない、完全無償の見学・交流プログラムです。給与・パート代のお支払いはございません。宮崎大学をはじめ、看護職を目指す宮崎県立看護大学の学生さん、医療事務・受付の仕事に関心のある宮崎学園短期大学・南九州短期大学の学生さんなど、医療系の学生さんはもちろん、マーケティング・起業に関心のある学生さん、システムエンジニアリング（IT・プログラミング）に関心のある学生さんなど、様々な分野に関心のある学生さんを歓迎します。学生さんに限らず、開業や地域医療、医療×ITに関心のある社会人の方も歓迎します。",
    whatYouSeeHeading: "見ていただける内容",
    whatYouSee: [
      "開業までのリアルな意思決定プロセス（融資交渉・土地契約・建築業者選定など、経営判断が実際にどう進んでいくかを垣間見られます）",
      "所長のキャリアの転換点（防衛医科大学校卒業から災害医療センター、自衛隊病院外科部長を経て開業に至るまでのストーリー）",
      "医療×テクノロジーの舞台裏（AIを活用した事業計画づくり・広報・システム構築支援など、テクノロジーを積極的に活用する当診療所の姿勢）",
      "建設現場の見学（更地から建物が立ち上がっていく過程）",
      "多職種連携の舞台裏（税理士・建築士・医療機器ベンダーなど、開業プロジェクトを支える専門家チームとの関わり）",
    ],
    formatHeading: "参加のかたち",
    formatBody:
      "開業までの様子は、所長ブログと、オブザーバーの方限定のFacebookでの連載「木花のむら開業記」でお伝えしていきます。参加された方には、少人数での見学会・座談会（対面）にもお声がけします。参加をご希望の方は、①公式LINEで「オブザーバーに参加したい」と送る（キバナビが受け付け、個別にご案内します）、②所長のFacebookにメッセージを送る、③Facebookグループ「木花のむら開業記｜オブザーバーの会」（https://www.facebook.com/groups/4037759076531378）に参加申請する、のいずれかでお知らせください。日々の準備の様子は、どなたでも見られるFacebookページ「木花のむら診療所」（https://www.facebook.com/profile.php?id=61595134787241）でも毎週お伝えしています。",
    disclaimer:
      "※ 本枠は雇用・労働ではなく、無償の見学・交流プログラムです。給与・パート代のお支払いは発生しません。参加者の安全・情報管理に配慮した範囲でご案内します。",
  },
  en: {
    eyebrow: "For students and working professionals",
    heading: "Observer Program (visit & exchange, no employment)",
    intro:
      "This is a completely unpaid observation and exchange program with no employment contract and no compensation. We welcome students from the University of Miyazaki and beyond — including nursing students at Miyazaki Prefectural Nursing University, students interested in medical office and reception work at Miyazaki Gakuen Junior College and Minami Kyushu Junior College — who are interested in a variety of fields — medical students, of course, but also students interested in marketing and entrepreneurship, or in systems engineering (IT and programming). Working professionals interested in opening a clinic, community medicine, or healthcare × IT are also welcome.",
    whatYouSeeHeading: "What you can see",
    whatYouSee: [
      "A behind-the-scenes look at real decision-making before opening (financing negotiations, land contracts, choosing a builder — how business decisions actually unfold)",
      "The director's career turning points (from the National Defense Medical College, through the Disaster Medical Center and serving as chief of surgery at a Self-Defense Forces hospital, to opening this clinic)",
      "The intersection of healthcare and technology (how we use AI to support business planning, communications and system building)",
      "The construction site as it transforms from vacant land into a building",
      "Behind the scenes of multi-disciplinary collaboration (tax accountants, architects, medical equipment vendors and other experts supporting the project)",
    ],
    formatHeading: "How to join",
    formatBody:
      "We share our progress toward opening through the director's blog and a members-only Facebook series for observers. Participants may also be invited to small, in-person visits or discussion sessions. To join, (1) send \"I'd like to join as an observer\" on our official LINE account (Kibanavi will take your request and we will contact you individually), (2) send a message to the director on Facebook, or (3) request to join our Facebook group \"Kibana-no-Mura Opening Journal | Observers\" (https://www.facebook.com/groups/4037759076531378). We also share weekly updates on our public Facebook page (https://www.facebook.com/profile.php?id=61595134787241).",
    disclaimer:
      "* This is not employment or paid work — it is a free observation and exchange program with no compensation. Participation will be arranged with appropriate care for safety and confidentiality.",
  },
} as const;
