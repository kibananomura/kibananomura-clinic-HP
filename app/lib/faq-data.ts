/**
 * FAQのQ&Aデータ本体。
 * サーバーコンポーネント（FaqJsonLd用のgenerateMetadata等）からも
 * 直接参照できるよう、"use client" を含む site.tsx とは切り離している。
 *
 * 「a」内の **強調したい文字** / __下線を引きたい文字__ は、
 * InlineRichTextコンポーネントが太字・下線として描画する（簡易Markdown記法）。
 *
 * よくある質問には、メニューのページ（初診の方へ・料金・アクセス・診療案内など）に載せられない
 * ニッチな質問だけを置く。予約・支払い・駐車場・発熱時の受診方法などは各ページに書き、
 * キバナビ（chat-knowledge.ts）もそちらを参照する。
 * id は /faq#id のリンク（キバナビの案内など）に使うため、一度決めたら変えない。
 */
export type FaqEntry = { q: string; a: string };
export type FaqItem = FaqEntry & { id: string };
export type FaqCategory = { id: string; title: string; items: FaqItem[] };

export const FAQ_CATEGORIES_JA: FaqCategory[] = [
  {
    id: "visit",
    title: "受診のしかた",
    items: [
      { id: "wednesday-evening", q: "仕事や学校のあとでも受診できますか？", a: "**水曜日は午後16:00から19:15まで**受け付けています（ほかの平日の午後は15:00から18:15まで）。お仕事帰りや学校帰りにもご利用いただけるよう、水曜日だけ遅くまで診療します。発熱のある方も、水曜日の夕方に診察します。__予防接種・乳幼児健診は水曜日の夕方には行いません__。くわしい時間は「受付時間」の表をご覧ください。" },
      { id: "prescription-only", q: "お薬だけ出してもらえますか？", a: "お薬の処方には、医師の**診察が必要**です（法律で、診察をせずにお薬を出すことは認められていません）。症状が落ち着いている方は、**短い診察で継続して処方**いたします。通院が難しいときは、開所後に**オンライン診療**もご利用いただけます。オンライン診療でのお薬の受け取り方は、①薬局でオンラインの服薬指導を受けたうえで**ご自宅に配送**してもらう方法と、②ご希望の薬局に処方箋を送り、**薬局で受け取る**方法があります。②の場合、処方箋の有効期限は**発行日を含めて4日以内**のため、その間に薬局へお越しください。なお、初めての方のオンライン診療では、処方できるお薬の種類や日数に制限があります。" },
      { id: "online-consultation", q: "オンライン診療はありますか？", a: "開所後、**当診療所に通院しているかかりつけの方**を対象に、オンライン診療を行う予定です。出張や旅行などで来所が難しいときにも、いつもの治療を続けやすくするためのものです。__初めて受診される方や、新しい症状がある方は、対面での診察__をお願いしています。オンライン診療を受けるには、次の2つが必要です。①**一度来所して医師の診察を受け、医師が「オンラインでも大丈夫」と判断した方にお渡しする診療計画（同意書）にご記入いただくこと** ②**クレジットカードの登録**。同意書のあとも、オンラインでよいかは毎回医師が判断します。オンライン診療では、保険診療の自己負担とは別に、**システム利用料1回1,000円（税込・予定）**をいただきます（金額は開所までに変わることがあります）。くわしい受け方は、開所が近づきましたらホームページと診療所の公式LINEでお知らせします。" },
      { id: "home-visit", q: "往診・訪問診療はしてもらえますか？", a: "当診療所に**定期的に通院されている方**が、通院が難しくなり往診での診察が必要になった場合は、**個別に検討**いたします。医師は所長1人のため対応できる範囲に限りはありますが、できる限り前向きに考えます。まずは診察のときや公式LINEでご相談ください。なお、__24時間対応の在宅医療（定期的な訪問診療）は、開所当初は行う予定はありません__。体制が整い次第、ホームページや診療所の公式LINEでお知らせします。" },
    ],
  },
  {
    id: "hospital",
    title: "大きな病院との連携",
    items: [
      { id: "referral", q: "他の病院へ紹介してもらえますか？", a: "はい。診療所内での対応が難しい場合は、宮崎大学医学部附属病院などの基幹病院をはじめ、専門医療機関に**紹介状を作成**してご案内します。" },
      { id: "miyazaki-university-hospital", q: "宮崎大学医学部附属病院とのつながりはありますか？", a: "所長は以前、**宮崎大学で臨床・教育・研究**に携わっていました。宮崎大学医学部附属病院は当診療所からお車で約5分の距離にあります。詳しい検査や入院、専門的な治療が必要な方には、**病状とご希望に合わせて**、宮崎大学医学部附属病院をはじめ適切な医療機関への紹介状を作成します。なお、当診療所は宮崎大学の関連施設ではありません。開所前には、宮崎大学医学部附属病院などへごあいさつにうかがう予定です。紹介先で治療が落ち着いた方は、紹介先の病院からのお返事をもとに、__当診療所で引き続き診ていきます__。" },
    ],
  },
  {
    id: "treatment",
    title: "行う予定の診療・開所当初は行わない診療",
    items: [
      { id: "pollen-slit", q: "スギ花粉症の舌下免疫療法はできますか？", a: "開所後、**スギ花粉症の舌下免疫療法（保険診療）**を行う予定です。毎日1回、舌の下にお薬を置いて体を花粉に少しずつ慣らしていく治療で、__3〜5年ほど続ける__ことがすすめられています。治療の効果には個人差があります。主な副作用は口の中のかゆみや腫れで、まれに強いアレルギー反応（アナフィラキシー）が起こることがあります。そのため初回は診療所内でお薬を飲み、しばらく様子を見ます。受けられるかどうかは、診察と血液検査でスギ花粉症と確かめてから判断します。スギ花粉が飛んでいる時期には始められないため、始められる時期が近づきましたら**ホームページと診療所の公式LINE**でお知らせします。花粉症のふだんの治療については、メニューの「病気について調べる」にある花粉症のページもご覧ください。" },
      { id: "colonoscopy", q: "大腸カメラはできますか？", a: "開所当初は行う予定はありませんが、体制が整い次第、ホームページや診療所の公式LINEでお知らせします。なお、胃カメラ（経鼻内視鏡）は開所当初から行う予定です。" },
      { id: "infant-checkup", q: "乳児健診はやっていますか？", a: "開所当初は行う予定はありませんが、体制が整い次第、ホームページや診療所の公式LINEでお知らせします。" },
      { id: "smoking-cessation", q: "禁煙外来はありますか？", a: "開所当初は行う予定はありませんが、体制が整い次第、ホームページや診療所の公式LINEでお知らせします。" },
      { id: "garlic-injection", q: "にんにく注射はありますか？", a: "いわゆる「にんにく注射」（ビタミンB1などを含む注射です。にんにくの成分は入っていません）は、開所後に**自費診療**（公的医療保険の適用外・全額自己負担）で行う予定です。内容・主なリスク・料金は、ほかの自費診療のメニューとあわせて**2027年8月ごろ**にホームページでご案内します。" },
      { id: "emergency-contraception", q: "アフターピル（緊急避妊薬）は出してもらえますか？", a: "開所後に**自費診療**（公的医療保険の適用外・全額自己負担）で処方する予定です。内容・主なリスク・料金は、ほかの自費診療のメニューとあわせて**2027年8月ごろ**にホームページでご案内します。__緊急避妊薬は、性交のあとできるだけ早く飲むことが大切__です（一般的なお薬は72時間以内に飲みます。72時間を過ぎていても、産婦人科などで相談できる場合があります）。100%妊娠を防げるものではありません。当診療所はまだ診療を行っていないため、いま必要な方は、産婦人科などの医療機関か、緊急避妊薬を扱う薬局に、すぐご相談ください。扱っていない薬局もあるため、事前に電話でご確認ください（取り扱っている医療機関・薬局は、厚生労働省のホームページで探せます）。望まない性交や性暴力の被害にあわれた方は、**性犯罪・性暴力被害者のためのワンストップ支援センター（#8891）**にもご相談ください。" },
    ],
  },
  {
    id: "other",
    title: "診療所内の設備・その他",
    items: [
      { id: "car-dropoff", q: "玄関の前で車の乗り降りはできますか？", a: "はい。**正面玄関の前に屋根のある車寄せ**を設け、雨の日でも玄関の前で車の乗り降りができるようにする予定です（設計中のため、形は変わることがあります）。車いすの方などの**優先駐車スペース（1台）**も設ける予定です（診療所の横のひさしの下、発熱の方の区画の入口側です）。お体の不自由な方の付き添いで気になることがあれば、ご来所の際に受付へお声がけください。" },
      { id: "nursing-room", q: "授乳室やおむつ替えの場所はありますか？", a: "専用の授乳室はありませんが、**空いている診察室**または**車いす用トイレ**をご案内いたします。お気軽にスタッフにお声がけください。" },
      { id: "phone-number", q: "電話番号を教えてください", a: "電話番号は**開所前に決まり次第**、ホームページと診療所の公式LINEでお知らせします。それまでのお問い合わせは、**公式LINE**またはメール（contact@kibananomura.jp）でお受けしています。" },
      { id: "open-house", q: "内覧会はありますか？", a: "開所前に内覧会を予定しています。時期が近づきましたら、**ホームページと診療所の公式LINE**でお知らせいたします。" },
    ],
  },
];

export const FAQ_CATEGORIES_EN: FaqCategory[] = [
  {
    id: "visit",
    title: "How to see us",
    items: [
      { id: "wednesday-evening", q: "Can I come after work or school?", a: "**On Wednesdays the afternoon session runs from 4:00 PM with reception until 7:15 PM** (other weekdays: 3:00–6:15 PM), so you can come after work or school. Patients with a fever are also seen on Wednesday evenings. __Vaccinations and infant checkups are not offered on Wednesday evenings__. Please see the reception hours table for details." },
      { id: "prescription-only", q: "Can I just get a prescription without seeing the doctor?", a: "A **consultation with the doctor is required** for any prescription (Japanese law does not allow medication to be prescribed without an examination). If your condition is stable, we will **continue your prescription after a short consultation**. If it is hard for you to come in, **online consultations** will also be available after opening. With an online consultation, you can either (1) receive medication guidance from a pharmacy online and have your medication **delivered to your home**, or (2) have the prescription sent to a pharmacy of your choice and **pick it up there**. For option (2), a prescription is **valid for 4 days, including the day it is issued**, so please visit the pharmacy within that period. For first-time patients, online consultations have limits on the types of medication and the number of days that can be prescribed." },
      { id: "online-consultation", q: "Do you offer online consultations?", a: "After opening, we plan to offer online consultations for **patients who already see us regularly**, to make it easier to continue your usual treatment when business trips or travel make it hard to visit. __If it is your first visit, or you have a new symptom, please come in for an in-person consultation__. To use online consultations, you need two things: (1) **to visit us in person, see the doctor, and fill in a care plan (consent form), which the doctor gives to patients whose condition is suitable for online care**; and (2) **a registered credit card**. Even after you sign the care plan (consent form), the doctor decides each time whether an online consultation is suitable. A **system fee of ¥1,000 per session (incl. tax, planned)** is charged in addition to your insurance co-payment (the amount may change before we open). We will share how to book on our website and official LINE account as opening approaches." },
      { id: "home-visit", q: "Do you offer home visits?", a: "If a patient who **sees us regularly** becomes unable to come to the clinic and needs to be seen at home, we will **consider it case by case**. As our clinic has a single doctor, what we can do is limited, but we will do our best to help. Please talk to us during a visit or via our official LINE account. __Round-the-clock home medical care (regular scheduled home visits) is not planned at opening__; we will announce it on this website and our official LINE account once we are ready." },
    ],
  },
  {
    id: "hospital",
    title: "Working with hospitals",
    items: [
      { id: "referral", q: "Can you refer me to a specialist?", a: "Yes. When a condition requires specialist care, we will **write a referral** to hospitals such as the University of Miyazaki Hospital or other appropriate facilities." },
      { id: "miyazaki-university-hospital", q: "Do you have ties with the University of Miyazaki Hospital?", a: "The director previously worked at the **University of Miyazaki in clinical care, teaching and research**. The University of Miyazaki Hospital is about a 5-minute drive away. When you need detailed tests, admission or specialist treatment, we will write a referral to **an appropriate hospital, such as the University of Miyazaki Hospital, based on your condition and wishes**. Our clinic is not affiliated with the University of Miyazaki. Before opening, we plan to visit the University of Miyazaki Hospital and other hospitals to introduce ourselves. Once your condition is stable, __we can continue your care here, based on the report from the hospital__." },
    ],
  },
  {
    id: "treatment",
    title: "Services planned / not offered at opening",
    items: [
      { id: "pollen-slit", q: "Do you offer sublingual immunotherapy for cedar pollen allergy?", a: "After opening, we plan to offer **sublingual immunotherapy for Japanese cedar pollen allergy (covered by Japanese public health insurance)**. You place a tablet under your tongue once a day so your body gradually gets used to the pollen, and it is recommended to __continue for about 3 to 5 years__. Results vary from person to person. The main side effects are itching or swelling in the mouth; rarely, a severe allergic reaction (anaphylaxis) can occur, so the first dose is taken at the clinic under observation. Suitability is decided after a consultation and a blood test confirming cedar pollen allergy. It cannot be started while cedar pollen is in the air, so we will announce on **our website and official LINE account** when the starting season approaches. For everyday hay fever treatment, see the hay fever page in the conditions section of our website." },
      { id: "colonoscopy", q: "Can I have a colonoscopy?", a: "This is not planned at opening, but we will announce it on this website and our official LINE account once we are ready. Upper gastroscopy (transnasal endoscopy) will be available from opening." },
      { id: "infant-checkup", q: "Do you offer infant health check-ups?", a: "This is not planned at opening, but we will announce it on this website and our official LINE account once we are ready." },
      { id: "smoking-cessation", q: "Do you have a smoking cessation clinic?", a: "This is not planned at opening, but we will announce it on this website and our official LINE account once we are ready." },
      { id: "garlic-injection", q: "Do you offer vitamin B1 (\"garlic\") injections?", a: "We plan to offer so-called \"garlic injections\" (injections containing vitamin B1 and other vitamins; they contain no garlic) after opening as **self-pay** treatment (not covered by public health insurance; paid in full by the patient). Details, main risks and prices will be posted on this website with the rest of our self-pay menu **around August 2027**." },
      { id: "emergency-contraception", q: "Can I get the morning-after pill (emergency contraception)?", a: "We plan to prescribe it after opening as **self-pay** treatment (not covered by public health insurance; paid in full by the patient). Details, main risks and the price will be posted with the rest of our self-pay menu **around August 2027**. __Emergency contraception should be taken as soon as possible after intercourse__ (the commonly used pill is taken within 72 hours; even after 72 hours, a gynecologist may still be able to help). It does not prevent pregnancy 100%. As we are not seeing patients yet, if you need it now, please contact a gynecology clinic or another medical facility, or a pharmacy that handles emergency contraception, right away. Not all pharmacies carry it, so please call ahead (lists of facilities and pharmacies are available on the Ministry of Health, Labour and Welfare website, in Japanese). If you have experienced unwanted intercourse or sexual violence, you can also contact the **One-Stop Support Center for Victims of Sexual Crimes and Sexual Violence (#8891)**." },
    ],
  },
  {
    id: "other",
    title: "Facilities & other",
    items: [
      { id: "car-dropoff", q: "Can I drop off or pick up a passenger at the entrance?", a: "Yes. We plan to have a **covered drop-off area in front of the main entrance**, so passengers can get in and out of the car right at the door, even on rainy days (the design is still being finalised and may change). There will also be **one priority parking space** for wheelchair users and others who need it (under the eaves at the side of the building, at the entrance end of the fever-patient bays). If you are accompanying someone with limited mobility and have any concerns, please let reception know when you arrive." },
      { id: "nursing-room", q: "Is there a nursing room or a place to change diapers?", a: "We do not have a dedicated nursing room, but we can show you to **an available consultation room** or our **wheelchair-accessible restroom**. Please just ask our staff." },
      { id: "phone-number", q: "What is your phone number?", a: "Our phone number will be announced on this website and our official LINE account **as soon as it is set, before opening**. Until then, please contact us via our **official LINE account** or by email (contact@kibananomura.jp)." },
      { id: "open-house", q: "Will there be an open house?", a: "We plan to hold an open house before opening. We will announce the date on **this website and our official LINE account** as it approaches." },
    ],
  },
];

/** 構造化データ（FaqJsonLd）・キバナビ用の、カテゴリをまたいだ一覧 */
export const FAQ_ITEMS_JA: FaqItem[] = FAQ_CATEGORIES_JA.flatMap((c) => c.items);
