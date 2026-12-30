"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { BRAND } from "./brand";
import { FAQ_CATEGORIES_EN, FAQ_CATEGORIES_JA, type FaqCategory } from "./faq-data";

/**
 * 駐車場の台数・状態（「完備予定」の文言）を一元管理する定数。
 * 開所後に「予定」を外す際は、ここだけを更新すればヒーロー補足バッジ
 * （hero.supp3）とAccessセクション（access.parkingValue）の両方に反映される。
 */
export const PARKING_STATUS = {
  ja: "駐車場32台 完備予定",
  ja_short: "32台（うち車いすの方などの優先駐車1台・発熱の方専用4台）完備予定",
  en: "32 parking spaces planned",
  en_short: "32 spaces planned (including 1 accessible space and 4 reserved for patients with a fever)",
} as const;

export type Lang = "ja" | "en";

type NavItem = { href: string; label: string };
type Titled = { title: string; body: string };

export interface SiteDict {
  common: {
    toTop: string;
    menuOpen: string;
    menuClose: string;
    langSwitch: string;
    backHome: string;
  };
  nav: NavItem[];
  headerCta: string;
  notice: { lead: string; strong: string; tail: string; close: string };
  hero: {
    eyebrow: string;
    titleLines: string[][];
    subLocation: string;
    subDept: string;
    subOpen: string;
    ctaLine: string;
    /** スマホの写真の上のボタン（アンケートは期間限定） */
    quickSurvey: string;
    quickSurveyNote: string;
    quickLine: string;
    quickLineNote: string;
    ctaGuide: string;
    guide: Titled[];
    guideLink: string;
    firstVisitLink: string;
    faqLink: string;
    supp1: string;
    supp2: string;
    supp3: string;
    careersBadge: string;
  };
  mission: {
    eyebrow: string;
    heading: string;
    cards: Titled[];
    visionQuote: string;
    visionCaption: string;
    /** パーパス（存在意義）と、その芯にある経営理念 */
    purposeLabel: string;
    purpose: string;
    philosophyLabel: string;
    philosophy: string;
    mottoLabel: string;
    motto: string;
    mottoNote: string;
  };
  /** 「当診療所の想い」ページ（/about）とホームのパーパス帯 */
  about: {
    navLabel: string;
    eyebrow: string;
    heading: string;
    intro: string;
    bandLabel: string;
    bandLink: string;
    whyHeading: string;
    whyBody: string[];
    layersHeading: string;
    linksHeading: string;
    directorLink: string;
    blogLink: string;
    careersLink: string;
  };
  features: {
    eyebrow: string;
    heading: string;
    items: Titled[];
    /** 01（発熱の方の動線）の下に出す、受診方法へのリンク */
    feverLink: string;
  };
  director: {
    eyebrow: string;
    greetingTitle: string;
    greetingLead: string[];
    greetingDepts: { label: string; text: string }[];
    greetingClosing: string[];
    signatureOrg: string;
    signatureRole: string;
    profileHeading: string;
    roleLabel: string;
    name: string;
    reading: string;
    qualifications: string[];
    storyIntro: string;
    storyMore: string;
    storyMoreHref: string;
    photoNote: string;
    portraitAria: string;
    /** 所長紹介ページ（/director） */
    page: {
      eyebrow: string;
      lead: string;
      careerHeading: string;
      career: { when: string; text: string }[];
      careerNote: string;
      readHeading: string;
      reads: { label: string; href: string }[];
      researchmap: string;
      greetingHeading: string;
    };
  };
  services: {
    eyebrow: string;
    heading: string;
    deptLabel: string;
    departments: string[];
    detailHeading: string;
    details: {
      title: string;
      items: { label: string; href?: string }[];
      /** 主な病気（病気の解説ページがあるものは href を付ける） */
      diseases?: { label: string; href?: string }[];
      note: string;
      wide: boolean;
    }[];
    /** 「主な病気」の見出し */
    diseasesHeading: string;
    diseasesLink: string;
    insuranceBadge: string;
    insuranceTitle: string;
    insuranceBody: string;
    insuranceTags: string[];
    selfpayBadge: string;
    selfpayTitle: string;
    selfpayItems: { label: string; slug: string }[];
    selfpayMore: string;
    pricingLink: string;
    equipmentLink: string;
    checkupsBadge: string;
    checkupsTitle: string;
    checkupsBody: string;
    checkupsTags: string[];
    checkupsLink: string;
    scheduleTitle: string;
    amLabel: string;
    pmLabel: string;
    legendOpen: string;
    legendClosed: string;
    scheduleNotes: string[];
    closedNote: string;
    days: string[];
    cta: string;
    /** トップページの「診療のご案内」：各科の1行説明（details の先頭3つと同じ順） */
    deptSummaries: string[];
    deptMore: string;
    /** トップページの「診療のご案内」：各ページへの入口（同じ大きさのカードで並べる） */
    hubs: { title: string; body: string; tags: string[]; href: string; link: string }[];
  };
  access: {
    eyebrow: string;
    heading: string;
    mapTitle: string;
    mapSub: string;
    mapUrl: string;
    mapEmbed: string;
    mapButton: string;
    routeMaps: { src: string; width: number; height: number; alt: string; caption: string }[];
    addressLabel: string;
    addressValue: string;
    addressNote: string;
    parkingLabel: string;
    parkingValue: string;
    /** 駐輪場・バス・薬局・バリアフリーなど、来所に関わる情報（駐車場の下に並べる）。value の \n は改行して表示する */
    details: { label: string; value: string }[];
    openLabel: string;
    openValue: string;
    note: string;
  };
  register: {
    badge: string;
    heading: string;
    body: string;
    button: string;
    qrCaption: string;
    note: string;
  };
  footer: {
    tagline: string;
    badge: string;
    menuHeading: string;
    deptHeading: string;
    deptItems: string[];
    snsHeading: string;
    copyrightDept: string;
    privacyLabel: string;
    /** プライバシーポリシーの「ホームページの安全性について」（/privacy#security）へのリンク */
    securityLabel: string;
    careersLabel: string;
    aboutLabel: string;
    firstVisitLabel: string;
    faqLabel: string;
    contactLabel: string;
    tokushohoLabel: string;
    blogLabel: string;
    newsLabel: string;
    lineAria: string;
    instaAria: string;
    facebookAria: string;
  };
  privacy: {
    eyebrow: string;
    heading: string;
    intro: string;
    /** id はページ内リンク用（例：/privacy#security） */
    sections: { id?: string; title: string; body: string[] }[];
    updated: string;
  };
  equipment: {
    eyebrow: string;
    heading: string;
    intro: string;
    imageNote: string;
  };
  blog: {
    eyebrow: string;
    heading: string;
    /** 見出しの下のひと言（何のブログかを伝える） */
    subtitle: string;
    intro: string;
    readMore: string;
    backToList: string;
    latestHeading: string;
    viewAll: string;
    prev: string;
    next: string;
    allCategories: string;
    postCountSuffix: string;
    contactCta: {
      heading: string;
      body: string;
      button: string;
    };
    /** ブログの題材のご要望をキバナビで受け付ける案内（キバナビが所長に届ける） */
    requestNote: { body: string; button: string; facebook: string };
    feedback: { question: string; yes: string; no: string; note: string; thanks: string; noFollow: string; noButton: string; pageQuestion: string; pageNote: string; pageThanks: string };
  };
  news: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { date: string; tag: string; title: string; body: string }[];
  };
  pricing: {
    eyebrow: string;
    heading: string;
    intro: string;
    /** 開所前のお知らせ（料金が変わる可能性）。料金ページの上に枠で出す */
    prelaunchNotice: { title: string; body: string };
    groups: {
      title: string;
      items: {
        name: string;
        price: string;
        /** 医療広告ガイドライン対応：①治療内容の概要（自費診療のみ） */
        overview?: string;
        /** ③主なリスク・副作用（自費診療のみ） */
        risks?: string;
        /** ④未承認医薬品等・適応外使用に関する明示（自費診療のみ） */
        approval?: string;
      }[];
    }[];
    disclaimer: string;
    servicesLinkLabel: string;
  };
  servicesPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    deptDescs: string[];
    selfpayHeading: string;
    selfpayIntro: string;
    selfpayItems: { name: string; desc: string; slug: string }[];
    scheduleHeading: string;
    linksHeading: string;
    equipmentLabel: string;
    pricingLabel: string;
  };
  survey: {
    badge: string;
    heading: string;
    body: string;
    /** 回答が届いていることの一言（人数は10人を超えたら出す：2026-11-17 所長） */
    responses: string;
    cta: string;
    dismiss: string;
  };
  firstVisit: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: { num: string; title: string; body: string }[];
    prepHeading: string;
    prepSubnote: string;
    prepItems: string[];
    insuranceHeading: string;
    insuranceBody: string;
    noteHeading: string;
    notes: string[];
  };
  /** 初診の方へページの「発熱・感染症の症状がある方へ」（/first-visit#fever） */
  feverVisit: {
    heading: string;
    /** 見出し横のバッジ（予約制であることを色で示す） */
    badge: string;
    /** 見出しの直下に色付きで出す、予約が必要なことのお知らせ（全体を太字で出すので ** は使わない） */
    reservationNotice: string;
    intro: string;
    steps: string[];
    notes: string[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    /** 予約・料金・アクセスなど、よくある質問から各ページへ案内するリンク */
    pagesHeading: string;
    /** tone: "fever" は発熱の受診方法（予約制）。初診の方へページの発熱の枠と同じ暖色で出す */
    pageLinks: { label: string; href: string; tone?: "fever" }[];
    categories: FaqCategory[];
  };
  tokushoho: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: { label: string; value: string }[];
    disclaimer: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    lineLabel: string;
    lineNote: string;
    emailLabel: string;
    emailNote: string;
    note: string;
  };
}

const ja: SiteDict = {
  common: {
    toTop: "木花のむら診療所 トップへ",
    menuOpen: "メニューを開く",
    menuClose: "メニューを閉じる",
    langSwitch: "言語を切り替え",
    backHome: "トップへ戻る",
  },
  nav: [
    { href: "/about", label: "診療所について" },
    { href: "/director", label: "所長紹介" },
    { href: "/blog", label: "所長ブログ" },
    { href: "/services", label: "診療案内" },
    { href: "/symptoms", label: "症状から調べる" },
    { href: "/diseases", label: "病気について調べる" },
    { href: "/faq", label: "よくある質問" },
    { href: "/first-visit", label: "初診の方へ" },
    { href: "/pricing", label: "料金について" },
    { href: "/#access", label: "アクセス" },
  ],
  headerCta: "開所情報を受け取る",
  notice: {
    lead: "現在は",
    strong: "建設準備中",
    tail: "です。ご予約の受付は開所前に開始予定です（2027年10月1日開所予定）。",
    close: "お知らせを閉じる",
  },
  hero: {
    eyebrow: `宮崎市熊野 ｜ ${BRAND.ja.withSub} ｜ よろず相談所のような診療所`,
    titleLines: [
      ["内科・外科・小児科から"],
      ["何科かわからない症状まで診る"],
      ["やさしい", "よろず診療所"],
    ],
    subLocation: "宮崎市熊野",
    subDept: "内科・外科・小児科",
    subOpen: "2027年10月1日 開所予定",
    ctaLine: "開所情報を受け取る（LINE登録）",
    quickSurvey: "開所準備アンケート",
    quickSurveyNote: "期間限定・2月28日まで",
    quickLine: "開所情報を受け取る",
    quickLineNote: "LINE登録",
    ctaGuide: "診療のご案内",
    guide: [
      {
        title: "保険診療",
        body: "内科・外科・小児科に対応予定。CT・胃カメラ・エコー・外科小手術に診療所内で対応できる体制を整備予定です。",
      },
      {
        title: "自費診療",
        body: "行う予定です（メニューと料金は、2027年8月ごろにご案内します）。",
      },
      {
        title: "診療時間",
        body: "月〜金（土日祝休み）。午前・午後とも診療します（午前 8:30〜12:30、午後 15:00〜18:30。水曜の午後は16:00〜19:30）。土曜・日曜は所長が対応できる日に限り、夕方に「けが外来」（けが・やけど・きずの処置）を開くことがあります。時間は17:00〜18:30、17:30〜19:00など日によってちがいます（開く日と時間はHPの一番上のカレンダーでお知らせする予定です）。けが外来では、処置に必要なお薬を、原則として診療所でお渡しする予定です。診療所にないお薬は、近隣の薬局への処方箋や、週明けのお渡しになることがあります。熱やせきなど内科の症状は、平日の診療でご相談ください。",
      },
    ],
    guideLink: "詳しい診療内容を見る →",
    firstVisitLink: "初診の方へ →",
    faqLink: "よくある質問 →",
    supp1: "平日は毎日、午前・午後診察",
    supp2: "CT・胃カメラ・外科処置に診療所内で対応予定",
    supp3: PARKING_STATUS.ja,
    careersBadge: "職員募集",
  },
  mission: {
    eyebrow: "私たちの約束",
    heading: "木花のむら診療所が目指すもの",
    cards: [
      {
        title: "ミッション（使命・存在意義）",
        body: "病気や痛みを忘れて暮らせる日常と、薬や通院に頼りすぎない健やかさを届ける。\n\n私たちが目指すのは、ただ薬を出し続けるだけの医療ではありません。\n急な発熱や風邪、お腹の不調、突然のケガなど、今すぐ何とかしたい「つらさ」には迅速に寄り添い、一日も早くいつもの日常を取り戻せる安心をつくること。\nそして、生活習慣病などの長く付き合う不調には暮らしの根本から寄り添い、患者さん自身が本来の回復力を取り戻して、薬や通院に頼りすぎず元気に暮らせる体づくりを支え続けます。",
      },
      {
        title: "ビジョン（目指す地域の未来像）",
        body: "「ふだんは病院の存在を忘れていられる」健やかな地域社会をつくる\n\n子どもから高齢者まで、この地域に暮らす家族みんなが体への不安から解き放たれ、今日という一日を思いきり楽しんでいる未来を目指します。\n急な体調不良や不安なときは真っ先に駆け込めて、元気を取り戻したら笑顔で医療の手を離れて歩んでいける——困ったときにまず頼っていただけて、患者さんの回復と自立をいちばん近くで応援する診療所であり続けます。",
      },
      {
        title: "バリュー（日々の行動指針）",
        body: "「病んでいること」を忘れられる毎日に寄り添う（安心と共感）\n持病や年齢による体の変化があっても、上手にコントロールして日常生活を邪魔させない。仕事、子育て、趣味に夢中になれる「心地よい当たり前」を支えます。\n\n根本から見つめ、自立した健康を育てる（内科・自立支援）\n検査数値を薬だけで抑え込むのではなく、食事・運動・日々の過ごし方に二人三脚で向き合います。必要に応じてお薬の見直しも一緒に考え、患者さん自身の力で元気を保てるよう伴走します。\n\n手術が必要かどうかも見極め、一人ひとりに合った回復の道筋を示す（外科）\nケガや長引く関節痛に対し、ていねいに診察し、手術が必要な状態（適応）かどうかを見極めます。連携病院への迅速な橋渡しから、手術をしない治療（保存療法）まで、一人ひとりに合った、日常生活へ戻るための方法を一緒に考えます。\n\n家族の未来を見据え、健やかな土台を育む（小児科・予防）\n子どもの頃からの丈夫な体づくりと適切なケアを通じて、将来にわたって健やかに育っていけるよう支えます。",
      },
    ],
    visionQuote: "病気や痛みを忘れて暮らせる日常と、薬や通院に頼りすぎない健やかさを届ける。",
    visionCaption: "── 木花のむら診療所　ミッション",
    purposeLabel: "パーパス（私たちの存在意義）",
    purpose: "「医療を忘れて暮らせる明日」を創る。",
    philosophyLabel: "すべての芯にある経営理念",
    philosophy: "地域の人々が安心して相談できる、心と医療のより所であり続ける。",
    mottoLabel: "合言葉",
    motto: "患者さんもスタッフもみんなを笑顔にする診療所",
    mottoNote: "患者さんの笑顔は、スタッフが安心して働ける環境があってはじめて生まれるものだと考えています。",
  },
  about: {
    navLabel: "当診療所の想い",
    eyebrow: "当診療所の想い",
    heading: "なぜ、この診療所をつくるのか",
    intro: "木花のむら診療所が、どんな思いで開所の準備をしているのか。いちばん大切にしている「なぜ」からお伝えします。",
    bandLabel: "私たちのパーパス（存在意義）",
    bandLink: "当診療所の想いを読む →",
    whyHeading: "「医療を忘れて暮らせる明日」とは",
    whyBody: [
      "医療の役目は、検査を重ね、お薬を出し続けることだけではないと考えています。病気や痛みのことを忘れて、仕事や子育て、趣味を思いきり楽しめる毎日。そのお手伝いをすることが、私たちの目指すことです。",
      "とはいえ、お薬や通院が欠かせない方もいらっしゃいます。「医療を忘れて暮らせる」とは、治療をやめることではありません。必要な治療は続けながら、病気に暮らしを邪魔させないこと。そのために、一人ひとりに合った方法を一緒に考えます。",
      "診療所を出たあとは、いつもの毎日を思いきり楽しんでいただく。そして何かあったときには、「あそこに木花のむら診療所があるから安心」と思っていただける。道や公園のように、地域の景色の一部として、いつもそこにある存在になりたいと考えています。すべての芯にある経営理念には、その思いを込めました。",
    ],
    layersHeading: "私たちが大切にしていること",
    linksHeading: "あわせて読む",
    directorLink: "所長あいさつを読む",
    blogLink: "所長ブログを読む",
    careersLink: "一緒に働きたい方へ（職員募集）",
  },
  features: {
    eyebrow: "当診療所の特徴",
    heading: "診療所の4つの特徴",
    items: [
      {
        title: "発熱の方は、予約制でほかの患者さんと分けて診察",
        body: "当日発熱が確認された場合は、車内で待機してから診察となる場合があります。",
      },
      {
        title: "CTから外科処置まで、診療所内で対応予定",
        body: "CT・デジタルX線・エコー・経鼻内視鏡・心電図、ぜんそくの検査（息を吐くだけで気道の炎症を調べる検査）を診療所内に整備予定。まずは何でもご相談いただき、できる限り診療所内で検査・対応できる体制を目指します（内容によっては適切な専門医療機関をご紹介します）。",
      },
      {
        title: "受付から診察までの流れ",
        body: "患者さんには先に診察室に入っていただき、医師が診察室を回ってうかがう形にする予定です。お名前を呼んで急いで入っていただくのではなく、座って落ち着いてから、伝えたいことを整理していただく時間をつくるためです。受付や会計、記録などの裏側はデジタルの仕組みで効率化し、職員が患者さんと向き合う時間を増やすことを目指します。患者さんに新しい操作をお願いするためのものではありません。これまでどおり、そのままご来所いただいても、直接ご予約いただいても大丈夫です。スマホをお使いの方は、問診を前もって入力したり、お車の中で呼び出し番号を確かめたりすることもできるようにする予定です。テクノロジーは、人に寄り添うための道具です。",
      },
      {
        title: "地元の医師が、長く診続ける",
        body: "所長もこの地域で暮らしています。開所して終わりではなく、お名前と顔を覚えて、ずっと診ていきます。",
      },
    ],
    feverLink: "熱があるときの受診方法を見る →",
  },
  director: {
    eyebrow: "所長あいさつ",
    greetingTitle: "目指すのは、病気や痛みを忘れて暮らせる毎日。\nそして、薬や通院に頼りすぎない健やかな体づくりです。",
    greetingLead: [
      "こんにちは。木花のむら診療所 所長の野村です。",
      "医師としての日々の中で、私がうれしく思う瞬間があります。",
      "それは、患者さんが痛みや不調のことを忘れて、旅行や趣味を思いきり楽しめるようになっていく姿に触れられるとき。そして、生活習慣を少しずつ見直された方と、検査の結果を一緒に確かめながら、お薬の量を見直す相談ができる瞬間です。",
      "医療の役目は、検査を重ね、漫然とお薬を処方し続けることではありません。本来の目的は、みなさんが病気の不安や体の不調を気にせず、木花の自然や日々の暮らしを思いきり楽しんでいただくことです。",
      "当診療所が内科・外科・小児科を掲げる診療所として、大切にしている姿勢があります。",
    ],
    greetingDepts: [
      { label: "小児科", text: "子どもの頃からの健やかな体づくりと習慣を支えること。" },
      { label: "内科", text: "生活習慣に根本から向き合い、お薬や通院に頼りすぎない体づくりを応援すること。" },
      { label: "外科", text: "急なケガの処置はもちろん、「手術が必要かどうか」をていねいに見極め、手術をしない治療（保存療法）から、必要に応じた専門の医療機関へのご紹介まで、元の日常に戻るまでの道筋を一緒に示すこと。" },
    ],
    greetingClosing: [
      "つらいとき、不安なときは、どうぞ遠慮なく頼ってください。誠心誠意、元の日常へ戻るお手伝いをします。",
      "そして元気を取り戻したら、病院のことなど忘れて、おいしいものを食べ、大切な人と笑い合ってください。",
      "「困ったときはまっ先に頼れて、普段は患者さんの自立した暮らしをそっと見守る診療所」として、木花のみなさまと共に歩んでまいります。",
    ],
    signatureOrg: "木花のむら診療所",
    signatureRole: "所長",
    profileHeading: "所長プロフィール",
    roleLabel: "所長",
    name: "野村 信介",
    reading: "のむら しんすけ",
    qualifications: ["医学博士", "外科専門医（日本外科学会）", "消化器外科専門医（日本消化器外科学会）", "日本医師会認定 健康スポーツ医"],
    storyIntro:
      "防衛医科大学校を卒業。同校は、医師である幹部自衛官（自衛隊医官）としての使命感を持ち、プライマリケアや総合臨床に対応できる人材の育成を理念に掲げており、その中で幅広い診療科に対応する力を培いました。卒業後は大学病院や地域の病院で消化器外科を中心に診療を重ね、手術室をはじめ、さまざまな現場で患者さんと向き合ってきました。",
    storyMore: "所長ブログでキャリアの話を読む",
    storyMoreHref: "/blog/kara-no-michi",
    photoNote: "※ 写真は開所準備中（イメージ）",
    portraitAria: "木花のむら診療所 所長 野村信介",
    page: {
      eyebrow: "所長紹介",
      lead: "宮崎市熊野（木花）に2027年10月1日開所予定の「木花のむら診療所」所長、野村信介（のむら しんすけ）です。外科・消化器外科の専門医として、救急・災害医療から大学病院、地域の病院まで、さまざまな現場で患者さんと向き合ってきました。",
      careerHeading: "これまでの歩み",
      career: [
        { when: "千葉県出身", text: "慶應義塾高校を卒業後、1年間の浪人を経て、防衛医科大学校に入校" },
        { when: "2008年", text: "防衛医科大学校を卒業" },
        { when: "卒業後", text: "防衛医科大学校病院・自衛隊中央病院・三宿病院・災害医療センター・虎の門病院などで研さんを積む" },
        { when: "", text: "陸上自衛隊衛生学校で、医官・看護官・救命士の教官を務める" },
        { when: "", text: "防衛医科大学校 医学研究科に入校" },
        { when: "2018〜2019年", text: "米国マサチューセッツ総合病院（MGH）研究員。ボストン日本人研究者交流会で講演し、Best Lecture Awardを受賞" },
        { when: "", text: "陸上幕僚監部で行政業務に携わる" },
        { when: "", text: "自衛隊熊本病院 外科部長 兼 健康管理センター長" },
        { when: "", text: "宮崎大学 助教（臨床・教育・研究）" },
        { when: "", text: "県立日南病院 外科医長" },
        { when: "", text: "都城のクリニックで、一般内科としてプライマリーケアに携わる" },
        { when: "2027年10月", text: "木花のむら診療所を開所予定" },
      ],
      careerNote: "くわしくは、所長ブログ「外科医から開業医へ」に書いています。",
      readHeading: "所長の思いを読む",
      reads: [
        { label: "外科医から開業医へ（前編）", href: "/blog/kara-no-michi" },
        { label: "外科医から開業医へ（後編）", href: "/blog/kara-no-michi-2" },
        { label: "元・胃外科医が、木花で「かかりつけ医」になった理由", href: "/blog/i-gekai-kara-kakaritsukei" },
        { label: "「光でがんを温める」研究に打ち込んでいた頃の話", href: "/blog/hikari-onnetsu-kenkyu" },
        { label: "名前に込めた、ふたつの想い", href: "/blog/kibana-no-namae" },
        { label: "当診療所の想い（パーパス・ミッション・ビジョン・バリュー）", href: "/about" },
      ],
      researchmap: "研究業績・論文一覧（researchmap）",
      greetingHeading: "所長あいさつ",
    },
  },
  services: {
    eyebrow: "診療のご案内",
    heading: "内科・外科・小児科、幅広い症状に診療所内で対応予定。",
    deptLabel: "標榜科",
    departments: ["内科", "外科", "小児科"],
    detailHeading: "診療内容",
    diseasesHeading: "主な病気",
    diseasesLink: "対応する疾患を一覧で見る →",
    details: [
      {
        title: "内科",
        items: [
          { label: "発熱・せき・のどの痛みが続く", href: "/symptoms/fever-cold" },
          { label: "せきが長引く", href: "/symptoms/persistent-cough" },
          { label: "お腹が痛い", href: "/symptoms/abdominal-pain" },
          { label: "胸やけ・胃もたれが気になる", href: "/symptoms/heartburn-stomach-discomfort" },
          { label: "下痢・便秘などお通じの変化が続く", href: "/symptoms/bowel-changes" },
          { label: "健診で生活習慣病を指摘された", href: "/symptoms/checkup-lifestyle-disease" },
          { label: "首の腫れ・だるさが続く", href: "/symptoms/neck-swelling-fatigue" },
          { label: "鼻水・くしゃみ・肌のかゆみが続く", href: "/symptoms/allergy-rhinitis-itching" },
          { label: "いびき・日中の眠気が気になる", href: "/symptoms/snoring-daytime-sleepiness" },
          { label: "動悸・息切れがある", href: "/symptoms/palpitations-shortness-of-breath" },
          { label: "めまいがする", href: "/symptoms/dizziness" },
          { label: "手足のしびれがある", href: "/symptoms/numbness" },
          { label: "頭痛が続く", href: "/symptoms/headache" },
          { label: "皮膚の赤み・腫れ・熱感がある", href: "/symptoms/skin-redness-swelling" },
          { label: "足のかゆみ・皮むけがある", href: "/symptoms/itchy-feet-skin-peeling" },
        ],
        diseases: [
          { label: "高血圧", href: "/diseases/hypertension" },
          { label: "糖尿病", href: "/diseases/diabetes" },
          { label: "脂質異常症", href: "/diseases/dyslipidemia" },
          { label: "高尿酸血症・痛風", href: "/diseases/hyperuricemia-gout" },
          { label: "逆流性食道炎", href: "/diseases/reflux-esophagitis" },
          { label: "胃・十二指腸潰瘍", href: "/diseases/peptic-ulcer" },
          { label: "胆石症", href: "/diseases/gallstones" },
          { label: "胆のう炎", href: "/diseases/cholecystitis" },
          { label: "肝臓の病気（脂肪肝など）", href: "/diseases/fatty-liver-disease" },
          { label: "過敏性腸症候群", href: "/diseases/ibs" },
          { label: "虚血性腸炎", href: "/diseases/ischemic-colitis" },
          { label: "大腸憩室症", href: "/diseases/diverticulosis" },
          { label: "回腸末端炎", href: "/diseases/terminal-ileitis" },
          { label: "便秘", href: "/diseases/constipation" },
          { label: "尿管結石", href: "/diseases/ureteral-stone" },
          { label: "膀胱炎などの尿路感染症", href: "/diseases/acute-cystitis" },
          { label: "喘息", href: "/diseases/asthma" },
          { label: "花粉症", href: "/diseases/hay-fever" },
          { label: "甲状腺の病気", href: "/diseases/thyroid" },
          { label: "貧血", href: "/diseases/iron-deficiency-anemia" },
          { label: "帯状疱疹", href: "/diseases/herpes-zoster" },
          { label: "がんの心配や検査の相談", href: "/diseases/cancer-consultation" },
        ],
        note: "漢方薬の処方にも対応します。手術や専門の治療が必要なときは、診断のうえ専門の病院へご紹介します。",
        wide: true,
      },
      {
        title: "外科",
        items: [
          { label: "きず・やけどの処置をしてほしい", href: "/symptoms/wounds-burns" },
          { label: "できもの・しこりが気になる", href: "/symptoms/lumps-and-bumps" },
          { label: "巻き爪・陥入爪など爪のトラブル", href: "/symptoms/nail-trouble" },
          { label: "おしり・痔の症状がある", href: "/symptoms/hemorrhoids" },
          { label: "お腹の張り・痛みが心配", href: "/symptoms/abdominal-distension-surgical" },
          { label: "打撲・捻挫などのケガをした", href: "/symptoms/bruises-sprains-injuries" },
        ],
        diseases: [
          { label: "虫垂炎の診断", href: "/diseases/appendicitis" },
          { label: "痔核（いぼ痔）", href: "/diseases/hemorrhoids" },
          { label: "痔ろう（あな痔）の診断", href: "/diseases/anal-fistula" },
          { label: "粉瘤", href: "/diseases/atheroma" },
          { label: "脂肪腫", href: "/diseases/lipoma" },
          { label: "巻き爪・陥入爪", href: "/diseases/ingrown-nail" },
          { label: "きず", href: "/diseases/wound-care" },
          { label: "やけど", href: "/diseases/burns" },
        ],
        note: "骨折の恐れがある場合は、整形外科をご紹介いたします。虫垂炎・痔ろうなどで手術が必要な場合は、診断のうえ専門の病院へご紹介します。手術をせずに治せる場合（保存療法）は、当診療所で治療します。",
        wide: false,
      },
      {
        title: "小児科",
        items: [
          { label: "お子さんの急な発熱・かぜ", href: "/symptoms/child-fever-cold" },
          { label: "お子さんの鼻水・鼻づまり", href: "/symptoms/child-runny-nose" },
          { label: "お子さんの嘔吐・下痢が心配", href: "/symptoms/child-vomiting-diarrhea" },
        ],
        note: "所長の専門は消化器外科ですが、近くに小児科が少ない地域だからこそ、お子さんの急なかぜ・発熱・胃腸炎や予防接種など、身近な病気の最初の窓口として、ていねいに診療します。より専門的な検査や治療が必要なときは、近隣の小児科専門医や病院へ速やかにご紹介します。",
        wide: false,
      },
      {
        title: "予防接種・各種ワクチン",
        items: [
          { label: "インフルエンザ" },
          { label: "新型コロナ（COVID-19）" },
          { label: "HPV（子宮頸がん予防）" },
          { label: "帯状疱疹" },
          { label: "肺炎球菌" },
          { label: "海外渡航のためのワクチン" },
          { label: "その他 各種ワクチン" },
        ],
        note: "接種をご希望の方は、お電話やLINEでお気軽にお問い合わせください。海外渡航に伴うワクチン接種証明書の発行（外国語対応）も行う予定です。",
        wide: true,
      },
    ],
    insuranceBadge: "保険診療",
    insuranceTitle: "診療所内の検査・設備",
    insuranceBody:
      "CT・胃カメラ・エコーから外科小手術まで、必要な検査や処置を診療所内で行えます。気になる症状をその日のうちに調べられる場合があります。",
    insuranceTags: [
      "CT",
      "経鼻内視鏡（胃カメラ）",
      "エコー",
      "デジタルX線",
      "ぜんそくの検査（息を吐くだけ）",
      "心電図",
      "外科小手術",
    ],
    selfpayBadge: "自費診療",
    selfpayTitle: "お悩みに合わせて",
    selfpayItems: [
      { label: "AGA（男性型脱毛症）", slug: "aga" },
      { label: "LOH症候群・TRT", slug: "loh-trt" },
      { label: "FAGA（女性の薄毛）", slug: "faga" },
      { label: "ED治療薬", slug: "ed" },
      { label: "花粉症ステロイド注射", slug: "pollen-steroid" },
      { label: "月経移動", slug: "period-shift" },
      { label: "緊急避妊薬（アフターピル）", slug: "emergency-contraception" },
    ],
    selfpayMore: "ほか",
    pricingLink: "料金の詳細を見る →",
    equipmentLink: "検査・設備の詳細を見る →",
    checkupsBadge: "健診・検診",
    checkupsTitle: "健康診断・各種検診も行えます",
    checkupsBody:
      "一般的な健康診断・人間ドックから、特定健診、胃がん・大腸がん・肺がんの各種がん検診、結核健診、ABC検診、肝炎ウイルス検診、企業健診（法定健診・特定業務健診）まで対応予定。診療所内のCTを用いた肺がん2次検診（精密検査）も行います。宮崎市の特定健診・がん検診の対象となる方や自己負担額は、宮崎市からの案内（受診券など）をご確認ください。",
    checkupsTags: [
      "健康診断",
      "人間ドック",
      "特定健診",
      "胃がん検診",
      "大腸がん検診",
      "肺がん検診",
      "結核健診",
      "ABC検診",
      "肝炎ウイルス検診",
      "企業健診",
      "特定業務健診",
      "肺がん2次検診（CT）",
    ],
    checkupsLink: "健診・検診の詳細を見る →",
    scheduleTitle: "診療時間",
    amLabel: "午前",
    pmLabel: "午後",
    legendOpen: "診療",
    legendClosed: "休診",
    scheduleNotes: [
      "※ 受付は診療終了の15分前まで（午前は12:15、午後は18:15）です",
      "★ 水曜日は午後16:00から19:30まで診療します（受付は19:15まで）。お仕事帰り・学校帰りにもご利用いただけるよう、水曜日だけ遅くまで診療します",
      "★ 土・日は所長が対応できる日に限り、夕方に「けが外来」（けが・やけど・きずの処置）を開くことがあります。時間は17:00〜18:30、17:30〜19:00など日によってちがいます（開く日と時間はHPの一番上のカレンダーでお知らせする予定です）。けが外来では、処置に必要なお薬を、原則として診療所でお渡しする予定です。診療所にないお薬は、近隣の薬局への処方箋や、週明けのお渡しになることがあります。熱やせきなど内科の症状は、平日の診療でご相談ください。",
    ],
    closedNote: "休診：土曜・日曜・祝日（土日に、けが外来を開く日があります）",
    days: ["月", "火", "水", "木", "金"],
    cta: "詳しい診療内容を見る",
    deptSummaries: [
      "かぜ・発熱から、胃腸・呼吸器・アレルギー、生活習慣病まで。「何科か分からない」ときの最初の窓口です。",
      "きず・やけど、できもの、巻き爪、痔など。日帰りの外科処置にも対応します。",
      "お子さんの急な発熱・かぜ・胃腸炎などに対応。必要なときは小児科専門医へご紹介します。",
    ],
    deptMore: "詳しく見る →",
    hubs: [
      {
        title: "症状・部位から探す",
        body: "気になる症状や体の部位から、考えられる原因と受診の目安を調べられます。",
        tags: ["発熱・かぜ", "腹痛", "せき", "頭痛"],
        href: "/symptoms",
        link: "症状から調べる →",
      },
      {
        title: "診療所内の検査・設備",
        body: "CT・胃カメラ・エコーなどを診療所内にそろえ、気になる症状をその日のうちに調べられる場合があります。",
        tags: ["CT", "胃カメラ", "エコー", "X線", "ぜんそくの検査（息を吐くだけ）", "心電図"],
        href: "/equipment",
        link: "検査・設備を見る →",
      },
      {
        title: "健診・予防接種",
        body: "健康診断・特定健診・各種がん検診と、インフルエンザ・帯状疱疹などの予防接種を行います。",
        tags: ["特定健診", "がん検診", "人間ドック", "予防接種"],
        href: "/checkups",
        link: "健診・検診を見る →",
      },
      {
        title: "自費診療",
        body: "保険がきかない診療も行う予定です。メニューと料金は、2027年8月ごろにご案内します。",
        tags: [],
        href: "/services#selfpay",
        link: "自費診療を見る →",
      },
    ],
  },
  access: {
    eyebrow: "アクセス",
    heading: "通いやすい場所で、お待ちしています。",
    mapTitle: "木花のむら診療所 開所予定地",
    mapSub: "〒889-2151 宮崎県宮崎市熊野5233-2",
    mapUrl: "https://maps.google.com/maps?q=%E5%AE%AE%E5%B4%8E%E7%9C%8C%E5%AE%AE%E5%B4%8E%E5%B8%82%E7%86%8A%E9%87%8E5233-2",
    mapEmbed:
      "https://maps.google.com/maps?q=%E5%AE%AE%E5%B4%8E%E7%9C%8C%E5%AE%AE%E5%B4%8E%E5%B8%82%E7%86%8A%E9%87%8E5233-2&z=14&output=embed",
    mapButton: "Googleマップで開く",
    routeMaps: [
      { src: "/access/route-kiyotake-v4.png", width: 3404, height: 2033, alt: "清武・田野方面からの道順の略図。清武IC・清武南ICから国道269号・県道338号などを通り、岡交差点・永田交差点・木原交差点を経て当診療所へ。JR清武駅、宮崎大学医学部附属病院、宮崎大学木花キャンパス、宮崎県立看護大学、宮崎第一中学高校、ガソリンスタンドの位置と方角も示しています。", caption: "清武・田野方面からの道順（略図）。タップすると大きく表示します。" },
      { src: "/access/route-aoshima-v4.png", width: 2056, height: 2158, alt: "青島・空港・木花駅方面からの道順の略図。国道220号・県道367号などから木崎橋南交差点を通って当診療所へ。JR木花駅、ひなた宮崎県運動公園、宮崎大学木花キャンパスの位置も示しています。", caption: "青島・空港・木花駅方面からの道順（略図）。タップすると大きく表示します。" },
    ],
    addressLabel: "所在地",
    addressValue: "〒889-2151 宮崎県宮崎市熊野5233-2",
    parkingLabel: "駐車場",
    parkingValue: PARKING_STATUS.ja_short,
    details: [
      { label: "駐輪場", value: "正面玄関の右横に設置予定（自転車・バイク）" },
      { label: "駅・空港から（お車で）", value: "JR木花駅から約5分\nJR清武駅から約11分\nJR青島駅から約13分\n宮崎空港から約14分\nJR南宮崎駅から約16分\nJR田野駅から約20分" },
      { label: "高速道路のICから（お車で）", value: "清武南ICから約10分\n清武ICから約11分\n日南東郷ICから約30分" },
      { label: "近くの主な施設から（お車で）", value: "宮崎大学（木花キャンパス）から約2分\n宮崎県総合運動公園から約5分\n宮崎大学医学部附属病院から約5分" },
      { label: "近くの学校から（お車で）", value: "約2〜5分：木花中学校・木花小学校・学園木花台小学校\n約7〜8分：清武小学校・清武中学校・国富小学校・鏡洲小学校\n約11〜13分：本郷小学校・本郷中学校・赤江中学校・青島小学校・青島中学校\n約14〜15分：宮崎南小学校・加納小学校・加納中学校・赤江東中学校\n約20〜21分：田野小学校・田野中学校\n（所要時間はいずれも目安です）" },
      { label: "バス", value: "最寄りの下原バス停から徒歩約3分" },
      { label: "薬局", value: "隣の敷地に調剤薬局が開設予定" },
      { label: "バリアフリー", value: "診療所内はバリアフリー設計で、車いすのままお入りいただけます。車いす用トイレと、車いすの方などの優先駐車スペース（1台）、正面玄関の前に屋根のある車寄せ（乗り降り用）もございます（予定）" },
    ],
    openLabel: "開所",
    openValue: "2027年10月1日 予定（現在 建設準備中）",
    addressNote: "※現在建設準備中です。",
    note: "山下橋（清武川）開通後は、まなび野・学園台方面からのアクセスがさらに便利になります。宮崎市南部（木花・清武・青島・本郷・赤江・田野）にお住まいの方を中心に、JR木花駅・運動公園駅や宮崎大学木花キャンパス周辺からもお車でお越しいただきやすい立地です。",
  },
  register: {
    badge: "2027年10月1日 開所予定",
    heading: "開所情報を、いち早くお届けします",
    body: "2027年10月1日の開所に向けて、準備状況・内覧会情報・予約開始のお知らせを、LINE公式アカウントでご連絡します。",
    button: "LINE で登録する",
    qrCaption: "パソコンの方はスマホのLINEで読み取り",
    note: "※ 現在は建設準備中のため、ご予約の受付は開所前に開始いたします。",
  },
  footer: {
    tagline:
      "宮崎市熊野の木花のむら診療所。内科・外科・小児科を中心に、よろず相談所のように気軽に立ち寄れる場所を目指しています。宮崎市南部（木花・清武・青島・本郷・赤江・田野）の皆さまのかかりつけ医として。",
    badge: "2027年10月1日 開所予定 ／ 建設準備中",
    menuHeading: "メニュー",
    deptHeading: "診療科・所在地",
    deptItems: [
      "内科・外科・小児科",
      "〒889-2151 宮崎県宮崎市熊野5233-2",
      "TEL：開所後に設定いたします",
    ],
    snsHeading: "SNS",
    copyrightDept: "宮崎市熊野 ｜ 内科・外科・小児科",
    privacyLabel: "プライバシーポリシー",
    securityLabel: "ホームページの安全性",
    careersLabel: "医療関係者向け",
    aboutLabel: "当診療所の想い",
    firstVisitLabel: "初診の方へ",
    faqLabel: "よくある質問",
    contactLabel: "お問い合わせ",
    tokushohoLabel: "特定商取引法に基づく表記",
    blogLabel: "ブログ",
    newsLabel: "お知らせ",
    lineAria: "LINE公式アカウント",
    instaAria: "Instagram",
    facebookAria: "Facebookページ",
  },
  privacy: {
    eyebrow: "プライバシーポリシー",
    heading: "プライバシーポリシー",
    intro:
      "木花のむら診療所（以下「当診療所」といいます）は、患者さんをはじめとする皆さまの個人情報を適切に保護することを重要な責務と考え、関係法令およびガイドラインを遵守し、以下の方針に基づいて個人情報を取り扱います。",
    sections: [
      {
        title: "1. 個人情報の取得について",
        body: [
          "当診療所は、適法かつ公正な手段によって個人情報を取得します。診療や各種お問い合わせに際して、お名前・連絡先・健康に関する情報などをお預かりすることがあります。",
        ],
      },
      {
        title: "2. 個人情報の利用目的",
        body: [
          "取得した個人情報は、次の目的の範囲内で利用します。",
          "・診療、検査、治療など医療サービスの提供",
          "・診療報酬の請求、ご予約や各種お問い合わせへの対応",
          "・他の医療機関や薬局等との連携、ご紹介",
          "・医療サービスの維持・向上のための検討",
          "・法令に基づく対応",
        ],
      },
      {
        title: "3. 第三者への提供",
        body: [
          "当診療所は、法令で認められる場合を除き、あらかじめご本人の同意を得ることなく個人情報を第三者に提供することはありません。",
        ],
      },
      {
        title: "4. 個人情報の安全管理",
        body: [
          "当診療所は、個人情報への不正アクセス、紛失、破壊、改ざん、漏えいなどを防止するため、適切な安全管理措置を講じ、継続的な改善に努めます。",
        ],
      },
      {
        id: "security",
        title: "5. ホームページの安全性について",
        body: [
          "近年、WordPressなどPHPで動くホームページの弱点を突いた改ざんや情報漏えいが多く報告されています。当診療所のホームページは、PHPやWordPressを使わず、Next.jsという仕組みで作り、Vercel社（米国）のサーバーから配信しています。PHPやWordPressの弱点を狙った攻撃の影響は受けない構成です。",
          "・ホームページとの通信は、すべて暗号化（HTTPS）しています。",
          "・このホームページには、会員登録やお問い合わせフォームなど、お名前・ご住所・電話番号・保険の情報などを登録していただく機能はありません。お問い合わせは、LINE公式アカウント・メールでお受けしています（電話番号は開所前に決まり次第お知らせします）。",
          "・電子カルテなど、診療の情報を扱うシステムは、このホームページとはつながっていません。",
          "・インターネット上の安全に「絶対」はないため、使っている仕組みを最新の状態に保ち、見直しを続けます。",
        ],
      },
      {
        id: "systems",
        title: "6. ご予約・問診のシステムと、医療のデジタル化について",
        body: [
          "開所後のご予約と問診（受診の前に、体調などを入力していただくもの）は、医療機関向けのシステムを提供する外部の事業者のサービスを使う予定です。お預かりする情報の管理は、当診療所の取り組みとあわせて、その事業者の安全対策にも支えられます。当診療所は、情報の取り扱いを任せる先として、その事業者が適切に管理しているかを確かめます。",
          "・近年、医療機関や企業を狙ったサイバー攻撃や不正アクセスの被害が報告されており、大切な情報をお預かりすることに、ご心配な方もいらっしゃると思います。当診療所も、使うシステムの安全対策や事業者からのお知らせに注意を払い、必要な見直しを続けます。",
          "・一方で、国は医療のデジタル化（マイナ保険証の利用など）を進めています。当診療所も、安全に配慮しながら、この取り組みに協力していきます。",
        ],
      },
      {
        title: "7. 案内チャットボット「キバナビ」について",
        body: [
          "当診療所のホームページと公式LINEでは、AI（人工知能）がホームページ内の情報をもとに自動でお答えする案内チャットボット「キバナビ」を提供しています。公式LINEでは、メニューの「キバナビに質問する」を選んだ場合にのみキバナビがお答えし、それ以外のメッセージには当診療所スタッフが対応します。",
          "・ご入力いただいたご質問は、回答を作成するため、AIサービス提供事業者（Anthropic社・米国）に送信されます。同社は、送信された内容をAIの学習には利用しません。",
          "・ご質問と回答の内容は、ホームページの改善やよくあるご質問の充実のため、当診療所および当診療所の開業準備を支援する担当者が記録・分析します。記録の際、電話番号・メールアドレスと思われる文字列は自動で伏せ字にし、IPアドレスやLINEのユーザーIDなど個人を特定する情報は記録しません。記録は1年を経過した時点で削除します。",
          "・所長ブログの題材のご要望をいただいた場合は、ご要望の内容を所長に伝えるため、別に記録します。",
          "・お名前・連絡先などの個人情報や、詳しい症状は入力しないでください。チャットボットは診断や治療の判断を行うものではありません。",
        ],
      },
      {
        title: "8. アクセス解析について",
        body: [
          "ホームページの改善のため、Google アナリティクス（Google社）と Vercel Web Analytics（Vercel社）を使い、閲覧されたページ・閲覧環境などの統計情報を集めています。Google アナリティクスは Cookie（クッキー）を使いますが、集める情報に、お名前など個人を特定する情報は含まれません。",
          "・Cookie は、ブラウザの設定で無効にできます。Google アナリティクスによる情報の収集は、Google社が提供する「Google アナリティクス オプトアウト アドオン」でも止められます。",
        ],
      },
      {
        title: "9. 開示・訂正・利用停止のご請求",
        body: [
          "ご本人からご自身の個人情報の開示・訂正・利用停止等のご請求をいただいた場合は、ご本人であることを確認のうえ、法令に従い適切に対応します。",
        ],
      },
      {
        title: "10. お問い合わせ",
        body: [
          "個人情報の取り扱いに関するお問い合わせは、開所後に当診療所窓口・お電話・LINE公式アカウントにて承ります。",
        ],
      },
      {
        title: "11. 本ポリシーの改定",
        body: [
          "当診療所は、必要に応じて本ポリシーを見直し、改定することがあります。改定後の内容は、本ページに掲載した時点から適用されます。",
        ],
      },
    ],
    updated: "制定日：2026年6月／改定日：2026年12月（ご予約・問診のシステムと医療のデジタル化の項目を追加。開所に合わせて改定予定）",
  },
  equipment: {
    eyebrow: "診療所内の検査・設備",
    heading: "診療所内でできる検査・設備",
    intro:
      "気になる症状をその日のうちに調べられるよう、診療所内に検査機器をそろえます。それぞれの検査について、ご案内します。",
    imageNote: "※ 写真はイメージです（実際の機器に差し替え予定）。",
  },
  blog: {
    eyebrow: "所長ブログ",
    heading: "開業前ブログ",
    subtitle: "聞きたかったけど、聞けなかった。そんな「からだの疑問」にお答えします",
    intro:
      "からだのことや暮らしのこと、開所までの準備の様子や診療への想いを、所長が少しずつお伝えします。",
    readMore: "続きを読む →",
    backToList: "ブログ一覧へ戻る",
    latestHeading: "所長ブログ",
    viewAll: "ブログ一覧を見る →",
    prev: "前の記事",
    next: "次の記事",
    allCategories: "すべて",
    postCountSuffix: "件",
    contactCta: {
      heading: "ご興味・ご質問がある方へ",
      body: "記事の内容について気になることや、開業準備についてのご質問があれば、どうぞお気軽にご連絡ください。",
      button: "contact@kibananomura.jp 宛にメールする",
    },
    requestNote: {
      body: "「〇〇をテーマにブログを書いてほしい」などのご要望があれば、キバナビにお気軽にお寄せください。所長にお伝えします。どなたからのご要望かが所長に伝わることはありませんので、安心してどうぞ。",
      button: "キバナビにリクエストする",
      facebook: "新しい記事は、Facebookページでもお知らせしています",
    },
    feedback: {
      question: "この記事は役に立ちましたか？",
      yes: "役に立った",
      no: "よく分からなかった",
      note: "押していただくと、今後の記事づくりの参考にします（お名前などは記録しません）。",
      thanks: "ありがとうございます。今後の記事づくりの参考にします。",
      noFollow: "どこが分かりにくかったか、キバナビで教えていただけるとうれしいです。どなたからのご意見かが所長に伝わることはありません。",
      noButton: "キバナビで伝える",
      pageQuestion: "このページで、知りたいことは分かりましたか？",
      pageNote: "押していただくと、ページを直すときの参考にします（お名前などは記録しません）。",
      pageThanks: "ありがとうございます。ページを直すときの参考にします。",
    },
  },
  news: {
    eyebrow: "お知らせ",
    heading: "診療所からのお知らせ",
    intro:
      "開所準備の進捗や診療に関する情報をお届けします。最新情報はLINE公式アカウントでもお知らせします。",
    items: [
      {
        date: "2026.06",
        tag: "お知らせ",
        title: "公式ホームページを公開しました",
        body: "木花のむら診療所の公式サイトを公開しました。開所（2027年10月1日予定）に向けて、診療内容やアクセスなどの情報を順次お届けしてまいります。",
      },
      {
        date: "2026.06",
        tag: "準備中",
        title: "LINE公式アカウントの友だち募集を準備しています",
        body: "開所情報や予約開始のご案内をいち早くお届けするため、LINE公式アカウントを準備中です。開設までもうしばらくお待ちください。",
      },
    ],
  },
  pricing: {
    eyebrow: "料金",
    heading: "料金のご案内",
    intro:
      "保険診療は各種健康保険が適用されます。自費診療の料金は、開所に向けた予定の金額です。金額が確定し次第、こちらを更新いたします。",
    prelaunchNotice: {
      title: "開所前のお知らせ：料金は変わることがあります",
      body: "このページの自費診療の料金とシステム利用料は、開所（2027年10月予定）に向けた予定の金額です。医療機器・お薬・検査の仕入れの費用がまだ決まっていないため、開所までに金額が変わることがあります。確定した料金は、開所前にこのページでお知らせします。",
    },
    groups: [
      {
        title: "保険診療",
        items: [
          { name: "内科・外科・小児科", price: "各種保険適用" },
          { name: "各種検査（CT・胃カメラ・エコー など）", price: "保険診療に準じます" },
          { name: "外科処置・日帰り手術（粉瘤・脂肪腫など）", price: "保険診療（大きさ・部位・必要な検査などで変わるため、診察のうえでご説明します）" },
          { name: "管理栄養士の栄養指導（2回目以降をオンラインで受ける場合のシステム利用料）", price: "1回1,000円（税込・予定）。保険診療の自己負担とは別にいただきます" },
          { name: "オンライン診療（通院中のかかりつけの方。システム利用料）", price: "1回1,000円（税込・予定）。保険診療の自己負担とは別にいただきます。オンライン診療を受けるには、クレジットカードの登録が必要です" },
        ],
      },
      {
        title: "自費診療",
        items: [
          {
            name: "AGA治療（デュタステリド）",
            price: "10,000（税込・30日分・初診料と再診料を含む・予定）",
            overview: "男性型脱毛症（AGA）に対する、国内承認薬の内服治療です。3か月ごとに受診して効果と副作用を確かめます。",
            risks: "性機能への影響（性欲の低下・勃起しにくくなる等）、まれに肝機能障害が報告されています。前立腺がんの検査（PSA）の値が低く出る、服用中と中止後一定期間は献血ができない、女性・子どもは薬に触れない、などの注意があります。やめると、時間とともに治療前の状態に戻っていくとされています。乳房の張りや痛みが出ることがあります。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "AGA治療（フィナステリド）",
            price: "6,200（税込・30日分・初診料と再診料を含む・予定）",
            overview: "男性型脱毛症（AGA）に対する、国内承認薬の内服治療です。3か月ごとに受診して効果と副作用を確かめます。",
            risks: "性機能への影響（性欲の低下・勃起しにくくなる等）、まれに肝機能障害が報告されています。前立腺がんの検査（PSA）の値が低く出る、服用中と中止後一定期間は献血ができない、女性・子どもは薬に触れない、などの注意があります。やめると、時間とともに治療前の状態に戻っていくとされています。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "AGA治療の血液検査",
            price: "3,000（税込・1回・予定）",
            overview: "AGAの薬を始める前と、その後は医師が必要と判断したときに、肝臓の働きなどを確かめます。",
            risks: "採血に伴う内出血・痛み等が起こることがあります。",
            approval: "保険適用外の自由診療として行います。",
          },
          {
            name: "FAGA（女性の薄毛）",
            price: "準備中",
            overview: "女性の薄毛（FAGA）の自費診療です。原因の確認、塗り薬の使い方の説明、経過の確認の費用で、お薬代は含みません（お薬はご自身でご用意いただきます）。",
            risks: "ミノキシジル1%の塗り薬では、頭皮のかゆみ・かぶれ・ふけ、使い始めの一時的な抜け毛の増加、顔などの毛が濃くなること、まれにどうき・めまい・むくみなどが報告されています。",
            approval: "国内で女性の壮年性脱毛症に承認されている一般用医薬品（ミノキシジル1%の塗り薬）だけを使います。これより濃い塗り薬や飲み薬（国内未承認・適応外）は使いません。",
          },
          {
            name: "LOH症候群・TRT",
            price: "準備中",
            overview: "加齢男性性腺機能低下症候群（LOH症候群）に対するテストステロン補充療法（TRT）です。初回に血液検査（テストステロン・PSA・血算・肝機能）を行い、適応がある場合に2〜4週間ごとの筋肉注射を行います。3か月ごとに症状と血液検査で効果と安全性を確認し、継続を相談します。料金は準備中です。",
            risks: "多血症（血液が濃くなる）、前立腺への影響（PSAの上昇・排尿症状の悪化）、睡眠時無呼吸症候群の悪化、にきび・むくみ、乳房のふくらみ、注射部位の痛み、精子をつくる働きの低下・精巣の縮小、血栓等が報告されています。前立腺がん・乳がんのある方、重い心不全の方などは治療を受けられません。",
            approval: "国内で承認されている注射薬（エナント酸テストステロン）を、保険適用外の自由診療として使用します（未承認医薬品ではありません）。症状・検査の結果によっては保険診療の対象となり、その場合は保険で治療します（同じ病気で保険と自費は組み合わせられません）。",
          },
          {
            name: "ED治療薬（シルデナフィル）",
            price: "準備中",
            overview: "勃起不全（ED）に対する、国内承認薬の内服治療です。",
            risks: "頭痛・ほてり・動悸・消化不良等が報告されています。硝酸剤を使用中の方は併用禁忌（一緒に使ってはいけない組み合わせ）です。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "ED治療薬（タダラフィル）",
            price: "準備中",
            overview: "勃起不全（ED）に対する、国内承認薬の内服治療です。",
            risks: "頭痛・ほてり・消化不良・背部痛等が報告されています。硝酸剤を使用中の方は併用禁忌です。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "花粉症ステロイド注射",
            price: "準備中",
            overview: "花粉症（アレルギー性鼻炎）の症状を一時的に抑えるステロイドの筋肉注射です。内服薬・点鼻薬での治療を基本とし、ご希望の方に選択肢としてご案内します。",
            risks: "月経異常、糖尿病の悪化、感染症への抵抗力低下、続発性副腎皮質機能不全（体の中でステロイドホルモンが作られにくくなる状態）、消化性潰瘍、精神症状等が報告されています。繰り返しの使用は特に注意が必要です。",
            approval: "使用する注射薬（トリアムシノロンアセトニド）は国内で承認された医薬品で、添付文書（お薬に付いている公式の説明書）の筋肉内注射の効能・効果に「アレルギー性鼻炎」「花粉症」が含まれています（未承認医薬品・適応外使用ではありません）。",
          },
          {
            name: "月経移動（生理日の調整）",
            price: "準備中",
            overview: "ホルモン剤を内服して、生理の時期を早めたり遅らせたりします。内診はありません。",
            risks: "吐き気・頭痛・乳房の張り・不正出血などが起こることがあります。まれに血栓症が起こることがあり、35歳以上でたばこを吸う方、前兆のある片頭痛がある方、血栓症になったことがある方などは使用できない場合があります。必ず生理をずらせるとは限りません。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "緊急避妊薬（レボノルゲストレル・性交後72時間以内）",
            price: "準備中",
            overview: "性交後72時間以内に、レボノルゲストレル（1.5mg）を1回内服します。早く飲むほど効果が高いとされています。内診はありません。",
            risks: "吐き気・頭痛・だるさ・不正出血などが起こることがあります。100%妊娠を防げるものではなく、内服後も次の生理までの性交では妊娠する可能性があります。一部のお薬で効果が弱まることがあります。",
            approval: "国内で承認されている医薬品を、保険適用外の自由診療として処方します（未承認医薬品ではありません）。",
          },
          {
            name: "緊急避妊薬（ウリプリスタル酢酸エステル・性交後120時間以内）",
            price: "準備中",
            overview: "性交後120時間（5日）以内に、ウリプリスタル酢酸エステル（日本では未承認）を1回内服します。早く飲むほど効果が高いとされています。内診はありません。",
            risks: "頭痛・吐き気・腹痛・不正出血などが起こることがあります。100%妊娠を防げるものではなく、内服後も次の生理までの性交では妊娠する可能性があります。胃酸を抑える薬など一部のお薬で効果が弱まることがあり、授乳中の方は内服後1週間は授乳を控える必要があります。ピルなどのホルモン剤は内服後5日間は始めないでください。",
            approval: "ウリプリスタル酢酸エステル（30mg）は、日本国内では承認されていない医薬品（未承認医薬品）です。国内で承認されている同じ成分の医薬品はありません。同じ目的で国内で承認されているお薬として、レボノルゲストレル製剤（性交後72時間以内に内服、薬局でも購入可）があります。入手経路：当診療所の医師が、医薬品医療機器等法に基づく輸入確認の手続きを行い、診療に用いる目的で海外から個人輸入したものです。個人輸入の医薬品については、厚生労働省の「個人輸入において注意すべき医薬品等について」もご確認ください。ウリプリスタル酢酸エステル（30mg）は、欧州連合（欧州医薬品庁、2009年）、米国（食品医薬品局、2010年）などで緊急避妊薬として承認されています。主な副作用は頭痛・吐き気・腹痛・生理の乱れなどで、まれに発疹・顔のむくみなどのアレルギー反応が報告されています。同じ成分で子宮筋腫の治療のために長期間使う製剤では重い肝障害が報告されましたが、欧州医薬品庁は、緊急避妊のための1回の使用ではこの懸念はないと評価しています。国内で承認されていないため、重い副作用が起きた場合に、国の医薬品副作用被害救済制度の対象外となります。",
          },
          {
            name: "ビタミンB1注射（いわゆる「にんにく注射」）",
            price: "準備中",
            overview: "ビタミンB1等を含む注射による、一時的な疲労感の緩和を目的とした自費診療です。",
            risks: "まれにアレルギー反応、注射部位の痛み・発赤等が起こることがあります。",
            approval: "使用する製剤は国内で承認されたビタミンB1製剤等ですが、疲労感の緩和は承認された効能・効果に含まれないため、適応外使用（医師の判断による承認外の使い方）となります。適応外使用で重い副作用が起きた場合、医薬品副作用被害救済制度の対象とならないことがあります。",
          },
          // インフルエンザの料金は、接種の時期の直前に掲載する（2026-12-16 所長指示。予定は1回3,000円・定期接種は市の定める額）
          {
            name: "インフルエンザ予防接種",
            price: "準備中（接種の時期の前にご案内します）",
            overview: "インフルエンザワクチンの接種です。料金は、接種の時期の前にこのページでご案内します。65歳以上の方など定期接種の対象の方は、宮崎市が定める自己負担額になります（当診療所が市の委託医療機関となった後）。",
            risks: "接種部位の腫れ・痛み、発熱等の一般的な副反応のほか、まれにアナフィラキシー（急に起こる、全身の強いアレルギー反応）等の重い副反応が報告されています。",
            approval: "国内で承認されているワクチンを使用します。",
          },
          {
            name: "診断書（当診療所書式）",
            price: "2,500（税込・予定）",
            overview: "当診療所の書式で作成する診断書です（保険適用外）。",
          },
          {
            name: "各種予防接種・ワクチン",
            price: "準備中",
            overview: "任意接種のワクチン（成人用ワクチン等）です。具体的な種類・料金は提供開始までにご案内します。",
            risks: "接種部位の腫れ・痛み、発熱等の一般的な副反応のほか、まれにアナフィラキシー等の重い副反応が報告されています。",
            approval: "国内で承認されているワクチンを使用します。",
          },
          // ピロリ3次除菌：料金ページでは price が「準備中」の間は出ない（PricingPageClient の isHiddenSelfPayRow）。中身は正本 miyazaki-clinic-plan/operation/h-pylori-third-line-selfpay-draft.md の2章に合わせた（2026-12-16）。
          // 公開するとき：price を「合計の目安24,000円（税込・予定）＝診療所15,000円＋薬局でのお薬代 目安9,000円（胃カメラが必要な方は別）」に／【2027年○月】を埋める／overview の最後に問い合わせ先（電話番号・受付時間）を足す／「米国・欧州で未承認」の一文は確かめてから approval に足す／胃カメラの保険の扱いは厚生局の確認後／B2・B3（diseases-data.ts の pricingLinkNote）／chat の再生成／marketing-advisor の確認。
          {
            name: "ピロリ菌3次除菌（1次・2次除菌とも不成功の場合）",
            price: "準備中（今後掲載予定）",
            overview: "開所後（2027年10月予定）にご提供予定の治療です。1次・2次除菌とも不成功だった18歳以上の方への、3次除菌治療（保険適用外・自費診療）です。【料金に含まれるもの】診察、院外処方箋、治療前の検査（血液検査・心電図、必要な方は尿の妊娠検査）、ワルファリンを飲んでいる方の服用中の血液検査（INR）、除菌できたかを確かめる判定検査、服用中から判定までの副作用のご相談。【受けられる方】1次・2次除菌とも除菌できなかった18歳以上の方で、1年以内に胃カメラ（内視鏡）を受けている方。治療の前に、これまでの除菌の結果を確かめます。1年以内に受けていない方は、先に胃カメラを行います（費用は下の【別にかかるもの】のとおり）。【この治療を行わない方】妊娠中・妊娠の可能性がある方、授乳中の方、ペニシリン系・キノロン系（ニューキノロン系を含む）の抗菌薬でアレルギーが出たことがある方、これまでの除菌治療で発疹が出た方。事前の検査で腎臓の働きが弱いとわかった方は、この治療を行わず、専門の医療機関をご紹介します。そのほか、持病や飲んでいるお薬によっては行えないことがあります。【別にかかるもの】お薬代は、院外処方箋にもとづいて薬局でお支払いいただきます（自費のため、目安9,000円）。お薬代は薬局が定める額で、薬局によって異なります。目安は【2027年○月】時点の額です。お受け取りの薬局は自由にお選びいただけます。費用の合計の目安は24,000円（税込）です（先に行う胃カメラと、副作用のための追加のお薬は含みません）。1年以内に胃カメラを受けていない方は、先に胃カメラ（自費20,000円・税込）が必要です。検査の中で組織を取って調べた場合は、別に1臓器につき13,000円（税込）かかります。事前にご説明します。副作用のために追加のお薬が必要になったときは、その実費をいただきます。重い副作用でほかの医療機関を受診された場合、その診療費は別にかかります。【お支払いの時期】診療所の15,000円は、事前の検査の日に5,000円、処方の日に10,000円をお支払いいただきます。事前の検査の結果、医師がこの治療を行えないと判断した場合や、検査のあとに治療を受けないことにした場合は、5,000円だけになります（処方の日の10,000円はかかりません）。処方のあとにお薬を飲むのをやめた場合（副作用のため医師がやめるよう判断した場合を含みます）も、診療所の10,000円はお返ししませんが、副作用のご相談と判定検査はそのまま受けられます。判定検査は、処方の日から6か月以内であればセットの中で受けられます。6か月を過ぎた場合、判定検査は別に4,000円（税込）かかります。診療所でのお支払いは、現金またはクレジットカードでお受けします（薬局のお薬代は、薬局の定める方法でお支払いください）。【飲み方と判定】胃酸を抑える薬（ボノプラザン20mg）と、抗菌薬2種類（アモキシシリン750mg・シタフロキサシン100mg）を、1日2回（朝・夕食後）、7日間飲みます。服用を終えてから4週間以上あけて、除菌できたかを確かめます（主に尿素呼気試験。空腹で来られない方などは便の検査）。判定の前には、胃酸を抑える薬を2週間以上お休みいただきます（飲んだままだと、除菌できていないのに「陰性」と出ることがあるため）。抗体検査は判定には使いません。【受け方】治療の前に、内容・副作用・費用をご説明し、同意書に署名をいただきます。保険診療とは日を分けて、自費診療の枠でお受けします。同じ日に保険診療を受けることはできません。3次除菌でも除菌できなかった方は、専門の医療機関をご紹介します。除菌できたあとも胃がんのリスクはゼロにはならないため、定期的な胃カメラをおすすめします。",
            risks: "3次除菌でも除菌できないことがあり、除菌率には個人差があります。主な副作用として、下痢・軟便、味覚の変化、発疹、肝機能の異常などがあります。まれに、腱の痛み・断裂、手足のしびれ、けいれん、低血糖・高血糖、不整脈、大動脈瘤・大動脈解離、アナフィラキシー（息苦しさ・じんましん）、重い皮膚障害、抗菌薬による重い腸炎、肝炎、腎障害、血球の減少、意識の乱れ、間質性肺炎（せき・息切れ・発熱）、横紋筋融解症（筋肉の痛みと赤茶色の尿）が報告されています。日光に当たった肌が赤くなる・かゆくなること（光線過敏症）もあります。急な胸・背中・おなかの激しい痛み、じっとしていても息苦しい、けいれんなどが出たときは、すぐに救急車（119番）を呼んでください。副作用のご相談は料金に含まれます。重い副作用が出たときは、救急車の要請を含め、すみやかに適切な医療機関で治療を受けていただけるよう手配します。",
            approval: "この3剤の組み合わせは、適応外使用（医師の判断による、承認とは異なる使い方）です。この組み合わせで3次除菌の承認を受けた医薬品は、国内にはありません。3剤はいずれも国内で承認された医薬品で、ボノプラザンとアモキシシリンは、別のお薬との決められた組み合わせでピロリ菌の除菌に使うことが承認されていますが、シタフロキサシンはピロリ菌の除菌の効能が承認されていません。お薬は、薬局が国内の卸から仕入れたものを、院外処方箋にもとづいて薬局でお受け取りいただきます。なお、米国食品医薬品局などは、ニューキノロン系の抗菌薬全体について、腱の障害・大動脈瘤・低血糖などへの注意を呼びかけています（シタフロキサシンだけを対象としたものではありません）。適応外使用で重い副作用が起きた場合、医薬品副作用被害救済制度の対象とならないことがあります。",
          },
        ],
      },
      {
        title: "健診（自費診療・保険診療とは異なります）",
        items: [
          {
            name: "法定健診（雇入時の健康診断 等）",
            price: "10,000（税込・予定）",
            overview: "事業所の皆さまを対象とした、労働安全衛生法に基づく雇入時の健康診断です。既往歴（これまでにかかった病気）・自覚症状の確認、身体計測、血圧測定、胸部X線、血液・尿検査、心電図等を含みます。保険診療ではなく、事業所・ご本人による自費のお支払いとなります。",
            risks: "採血に伴う内出血・痛み等が起こることがあります。胸部X線検査では、わずかな放射線を受けます。",
          },
          {
            name: "半日人間ドック",
            price: "準備中（今後掲載予定）",
            overview: "半日で主要な検査項目を一通り受けていただける、保険適用外の総合健診です。内容・料金は提供開始までにご案内します。",
          },
          {
            name: "胃カメラ（健診としてのご希望）",
            price: "準備中（今後掲載予定）",
            overview: "症状がない方が、健診として自費でご希望される場合の胃カメラ検査です。",
            risks: "鼻から挿入する経鼻内視鏡で、鎮静剤は原則使用しません。鼻腔の前処置・局所麻酔に伴う鼻出血や痛み、まれに出血・穿孔等の合併症が報告されています。",
          },
          {
            name: "胃がんリスク検診（ABC検診）",
            price: "準備中（今後掲載予定）",
            overview: "採血でピロリ菌抗体とペプシノゲンを測定し、胃がんになりやすさをA〜D群に分類する検査です。がんそのものを見つける検査ではないため、判定に応じて胃カメラをおすすめします。",
            risks: "採血に伴う内出血・痛み等が起こることがあります。除菌治療後の方、胃酸を抑える薬を服用中の方、胃の手術を受けた方などは正しく判定できないため対象外です。",
          },
          {
            name: "CT検査（健診としてのご希望）",
            price: "準備中（今後掲載予定）",
            overview: "症状がない方が、健診として自費でご希望される場合のCT検査です。",
            risks: "検査に伴うX線被ばくがあります。造影剤（血管や臓器を写りやすくする薬）を使用する場合はアレルギー反応等のリスクがあります。",
          },
          {
            name: "腹部エコー（健診としてのご希望）",
            price: "準備中（今後掲載予定）",
            overview: "症状がない方が、健診として自費でご希望される場合の腹部超音波検査です。",
          },
          {
            name: "頸動脈エコー（健診としてのご希望）",
            price: "準備中（今後掲載予定）",
            overview: "動脈硬化（血管が硬く、狭くなること）の評価を目的とした、頸動脈の超音波検査です。",
          },
          {
            name: "心電図（健診としてのご希望）",
            price: "準備中（今後掲載予定）",
            overview: "症状がない方が、健診として自費でご希望される場合の心電図検査です。",
          },
          {
            name: "血液型検査（ABO式・Rh式）",
            price: "2,200（税込・予定）",
            overview: "ご希望の方に、自費で行う血液型の検査です（保険診療の対象外です）。",
            risks: "採血に伴う内出血・痛み等が起こることがあります。",
          },
          {
            name: "PSA検査（前立腺がん）",
            price: "準備中（今後掲載予定）",
            overview: "前立腺がんのスクリーニングを目的とした、採血による腫瘍マーカー検査です。",
            risks: "採血に伴う内出血・痛み等が起こることがあります。数値が高い場合でも、がん以外の原因（前立腺肥大・炎症等）のこともあります。",
          },
        ],
      },
    ],
    disclaimer:
      "※ 自費診療の料金とシステム利用料は予定の金額で、仕入れの費用などにより開所までに変わることがあります。開所前に正式に決めて、このページでお知らせします。表示はすべて税込予定です。各治療の主なリスク・副作用は治療内容ごとに異なるため、診察時に医師より個別にご説明します。お問い合わせは、メール（contact@kibananomura.jp）で受け付けています。電話・LINEの窓口は、開所前に決まり次第ご案内します。",
    servicesLinkLabel: "各治療内容・主なリスクの詳細は診療案内ページをご覧ください →",
  },
  servicesPage: {
    eyebrow: "診療内容のご案内",
    heading: "各診療科の詳しい診療内容",
    intro:
      "木花のむら診療所は内科・外科・小児科を中心に、地域のかかりつけ診療所として幅広い診療を行います。「何科に行けばいいか分からない」という場合も、まずはお気軽にご相談ください。",
    deptDescs: [
      "生活習慣病の長期管理から急性症状・消化器の不調・アレルギー疾患まで総合的に対応します。CT・胃カメラ・エコー・FeNO測定などを診療所内で行い、その日のうちに結果をお伝えできる場合があります。",
      "外科専門医（消化器外科専門医）が担当します。傷・やけどの処置から粉瘤・脂肪腫などの日帰り小手術・巻き爪の処置まで対応。外科的な判断が必要な腹部症状にも CT・エコーを用いて対応します。",
      "お子さんの身近な最初の窓口として、発熱・かぜ・消化器症状を中心に診察します。「この症状、受診すべきかな？」とためらう場面でも気軽にご相談いただける環境を目指しています。一部の乳幼児健診や定期接種については、かかりつけの小児科をご案内する場合があります。",
      "定期的な予防接種に加え、成人向けワクチン（帯状疱疹・肺炎球菌・HPVなど）も対応します。ご希望の方はお電話・LINEでお問い合わせください。",
    ],
    selfpayHeading: "自費診療（予防・生活習慣の改善など）",
    selfpayIntro:
      "保険診療では対応が難しい治療・予防医療について、自費診療（公的医療保険の適用外・全額自己負担）として対応します。初回に医師が主なリスク・副作用・標準的な費用を十分にご説明したうえで治療方針を決定します。ご相談だけでもお気軽にどうぞ。料金は準備中のものが多く、確定次第こちらに掲載いたします。",
    selfpayItems: [
      {
        name: "AGA（男性型脱毛症）",
        desc: "フィナステリド・デュタステリドの飲み薬を処方します（どちらも国内承認薬）。性機能への影響・肝機能障害などが報告されています。3か月ごとに効果と副作用を確かめます。",
        slug: "aga",
      },
      {
        name: "FAGA（女性の薄毛）",
        desc: "ほかの原因がないかを確かめたうえで、国内で承認されている女性用のミノキシジル1%の塗り薬（一般用医薬品。お薬はご自身でご用意いただきます）について、使い方の説明と経過の確認を行います。頭皮のかゆみ・かぶれなどが出ることがあります。",
        slug: "faga",
      },
      {
        name: "LOH症候群・TRT（男性ホルモン補充療法）",
        desc: "倦怠感・気力低下・性欲低下などテストステロン低下に伴う症状に対して、ホルモン補充療法で対応します。多血症・前立腺への影響等、定期的な検査が必要です。",
        slug: "loh-trt",
      },
      {
        name: "ED治療薬",
        desc: "シルデナフィル・タダラフィルなど、医師の診察のうえで処方します。頭痛・顔面紅潮・血圧低下などの副作用が出る場合があります。",
        slug: "ed",
      },
      {
        name: "花粉症ステロイド注射",
        desc: "季節性アレルギー性鼻炎のシーズン前に行うステロイド（トリアムシノロンアセトニド）注射。注射部位反応・血糖値上昇のほか、繰り返しの使用では月経異常・免疫力低下・注射部位の皮膚萎縮などのリスクがあり、頻回の使用はおすすめできません。",
        slug: "pollen-steroid",
      },
      {
        name: "月経移動（生理日の調整）",
        desc: "旅行・受験・試合などの予定に合わせて、ホルモン剤で生理の時期を早めたり遅らせたりします。内診はありません。吐き気・不正出血などのほか、まれに血栓症が起こることがあり、喫煙・持病などによっては使用できません。",
        slug: "period-shift",
      },
      {
        name: "緊急避妊薬（アフターピル）",
        desc: "妊娠の可能性を下げるお薬です。性交後72時間以内のレボノルゲストレル（国内承認）と、120時間（5日）以内のウリプリスタル酢酸エステル（日本では未承認）の2種類をご用意しています。100%防げるものではありません。内診はありません。頭痛・吐き気・不正出血などが起こることがあります。",
        slug: "emergency-contraception",
      },
    ],
    scheduleHeading: "診療時間",
    linksHeading: "あわせてご覧ください",
    equipmentLabel: "診療所内の検査・設備を見る →",
    pricingLabel: "料金のご案内を見る →",
  },
  survey: {
    badge: "開所準備アンケート",
    heading: "どの時間帯に通いたいですか？",
    body: "2027年10月1日の開所に向けて、診療時間を決めるためのアンケートを実施しています。押すだけ・約1〜2分で答えられます。ぜひご協力ください。",
    responses: "すでに地域の方からご回答をいただいています。いただいた声は、診療時間を決めるときに生かします。",
    cta: "アンケートに答える",
    dismiss: "閉じる",
  },
  firstVisit: {
    eyebrow: "はじめての方へ",
    heading: "初診・受診の流れ",
    intro: "はじめて木花のむら診療所を受診される方へ、診察の流れや持ち物をご案内します。「これくらいで受診していいのかな？」と思ったときも、どうぞお気軽にお越しください。",
    steps: [
      { num: "01", title: "ご予約（開所後）", body: "電話・Web・LINEにてご予約いただけます（開所後に受付開始）。当日のご来所も受け付けます。**予約優先制**のため、事前予約をお勧めします。ご予約のキャンセル・変更は、**今後設定する当診療所の電話番号**におかけください（電話番号は決まり次第お知らせします）。" },
      { num: "02", title: "来所・受付", body: "受付にてマイナ保険証（または資格確認書）・お薬手帳をご提示ください。Web問診システム（スマートフォン対応）で事前に症状をご入力いただくこともできますし、ご来所時に直接ご入力いただいても構いません。__検査の有無や診察の準備状況により、お呼びする順番が受付順と前後することがあります__。あらかじめご了承ください。Web問診や予約システムなどの医療DXを活用し、待ち時間をできる限り短くできるよう努めます。" },
      { num: "03", title: "問診・診察", body: "医師が症状をていねいにお聞きします。CTやエコーなど必要な検査は、その日のうちに診療所内で行える場合があります。胃カメラ（鼻から入れる細いカメラ）は**予約制**で、**午前中**に行います。__※前日21時以降は絶食が必要です（水・お茶は可）。__ 枠に限りがありますので、事前のWeb・お電話でのご予約をおすすめします。" },
      { num: "04", title: "会計・お薬", body: "セミセルフレジで会計をスムーズに行います。お薬が処方される場合は処方箋をお渡ししますので、**院外の調剤薬局**にお持ちください。" },
    ],
    prepHeading: "持ち物チェックリスト",
    prepSubnote: "来所前にこちらでご確認ください。",
    prepItems: [
      "**マイナ保険証（マイナンバーカード）または資格確認書**",
      "お薬手帳（お持ちの方）",
      "各種医療証（お持ちの方：子ども医療費受給資格証など）",
      "紹介状（他院からの紹介がある方）",
      "お支払い：現金・クレジットカード（開所後）",
    ],
    insuranceHeading: "保険診療について",
    insuranceBody: "各種健康保険・国民健康保険・後期高齢者医療保険に対応予定です。保険の確認は、**マイナ保険証（マイナンバーカード）**または**資格確認書**で行います（従来の健康保険証は使えなくなりました）。労災・自賠責にも対応いたします。**子ども医療費の助成制度**もご利用いただけますので、受診の際は子ども医療費受給資格証などの医療証をお持ちください。自費診療のメニューと料金は、2027年8月ごろにご案内します。",
    noteHeading: "ご来所の際のお願い",
    notes: [
      "__発熱・感染症の症状がある方は、上の「発熱・感染症の症状がある方へ」の流れでご来所ください__",
      "お子さんの受診には保護者同伴をお願いします",
      "診察の前にトイレに行かれる場合は、**受付にひと声おかけください**。腹痛や背中・腰の痛みがある方（尿管結石などが疑われる場合）や、高血圧・高尿酸血症（尿酸値が高い状態）で通院中の方などは、尿検査を行うことがあります。我慢できないときは遠慮なくどうぞ",
      "お水などのお飲み物は、待合室の**ウォーターサーバー**をご利用いただけます（設置予定）。自動販売機の設置予定はありません",
      "**英語での診察**も歓迎です。診察は、米国ボストンに留学していた所長が担当します。受付などでは、必要に応じて翻訳アプリも使ってご案内します",
      "駐車場は**32台**（一般27台・車いすの方などの優先駐車1台・発熱の方専用4台）完備予定です",
      "受付からお会計までの時間は、症状や検査の内容によって変わります。医師として外来に立ってきた経験を活かし、**できるだけ短くなるよう努めます**。そのために、ご来所前の**Web問診のご入力**にご協力をお願いいたします",
    ],
  },
  feverVisit: {
    heading: "発熱・感染症の症状がある方へ",
    badge: "予約制",
    reservationNotice: "熱があるときの受診は予約制です。ご来所の前に、必ず発熱の方の枠でご予約ください。",
    intro: "発熱や、感染症が疑われる症状がある方は、ほかの患者さんと接することなく受診いただけるよう、**お車の中でお待ちいただく形**を予定しています。インフルエンザ・新型コロナなどの検査も行います（開所後）。",
    steps: [
      "開所後にご用意する**Web予約の発熱の方用の枠**からご予約ください。",
      "ご予約の時間に、**診療所の横のひさしの下（発熱の方専用の駐車区画・4台）**へ、**頭から入れる形で駐車**し、そのまま車内でお待ちください。",
      "カメラでご来所を確認し、スタッフの準備が整い次第、お車まで伺います。",
    ],
    notes: [
      "お車でお待ちの間にトイレに行きたくなったときは、診療所内に入らずにお使いいただける**発熱の方専用の屋外トイレ**をご利用ください（設置予定）。ほかの患者さんと顔を合わせずに済みます。",
      "お車でお待ちの間に具合が悪くなった場合は、__お連れの方が、発熱の方の駐車場側の壁にあるインターホンを鳴らして、職員にお伝えください__。",
      "お一人でお車でお越しの方には、__車内から受付に直接つながる電話番号__をご案内します。",
      "**歩いてお越しの方**も、同じようにご予約のうえ、ご来所の前に当診療所へ__お電話__ください（発熱の方専用の番号は開所までにご案内します）。ご到着後は正面玄関ではなく、__発熱の方専用の入口（勝手口）のインターホン__でお知らせください。ほかの患者さんと顔を合わせずに、発熱の方専用の診察室へご案内します。",
    ],
  },
  faq: {
    eyebrow: "よくあるご質問",
    heading: "FAQ",
    intro: "各ページに載せていない、そのほかのご質問をまとめました。その他ご不明な点はLINEまたはお電話でお気軽にお問い合わせください。",
    pagesHeading: "予約・料金・アクセスなどは、こちらのページでご案内しています",
    pageLinks: [
      { label: "初診の方へ（予約・持ち物・支払い・保険の確認）", href: "/first-visit" },
      { label: "熱があるときの受診方法（予約制）", href: "/first-visit#fever", tone: "fever" },
      { label: "料金について（予防接種・診断書など）", href: "/pricing" },
      { label: "保険診療の自己負担（1〜3割・子ども医療費）", href: "/insurance" },
      { label: "アクセス（駐車場・バス・薬局）", href: "/#access" },
      { label: "診療案内（小児科・健診・自費診療）", href: "/services" },
    ],
    categories: FAQ_CATEGORIES_JA,
  },
  tokushoho: {
    eyebrow: "法的表記",
    heading: "特定商取引法に基づく表記",
    intro: "自費診療サービスの提供に関する特定商取引法に基づく表記です。",
    items: [
      { label: "販売業者", value: "木花のむら診療所（開所準備中）" },
      { label: "運営責任者", value: "野村 信介（所長）" },
      { label: "所在地", value: "〒889-2151 宮崎県宮崎市熊野5233-2" },
      { label: "電話番号", value: "開所後に公開予定" },
      { label: "メールアドレス", value: "contact@kibananomura.jp" },
      { label: "診療時間", value: "月〜金：午前・午後  土・日・祝：休診" },
      { label: "提供サービス", value: "自費診療（メニューと料金は、2027年8月ごろに掲載します）" },
      { label: "料金", value: "開所後に確定次第掲載します。初回診察時に医師より詳細をご説明します。表示価格はすべて税込予定。" },
      { label: "支払方法", value: "現金・クレジットカード（開所後に対応予定）" },
      { label: "支払時期", value: "診察・処置終了後、当日お支払い" },
      { label: "キャンセルポリシー", value: "診察のご予約はご来所の2時間前までにご連絡ください。薬剤等を事前発注している場合はキャンセル料が発生することがあります。" },
      { label: "副作用・リスク", value: "各治療の主なリスク・副作用は、診察時に医師より説明します。詳細は診療内容ページもご参照ください。" },
    ],
    disclaimer: "※ 保険診療には本表記は適用されません。自費診療のみが対象です。内容は変更になる場合があります。",
  },
  contact: {
    eyebrow: "お問い合わせ",
    heading: "お気軽にご連絡ください",
    body: "現在は建設準備中のため、電話でのお問い合わせは受け付けておりません。ご質問・ご要望は LINE公式アカウントまたはメールよりお問い合わせください。開所情報の配信もLINEにて行います。",
    lineLabel: "LINEでお問い合わせ・開所情報を受け取る",
    lineNote: "LINEアプリが開きます。友だち追加後にメッセージをお送りください。",
    emailLabel: "contact@kibananomura.jp",
    emailNote: "メールでのお問い合わせはこちらのアドレスまでお願いいたします。",
    note: "※ 診断・処方・医療相談はお受けできません。開所後は電話・窓口でもご対応いたします。",
  },
};

const en: SiteDict = {
  common: {
    toTop: "Back to Kibana Nomura Clinic home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    langSwitch: "Switch language",
    backHome: "Back to home",
  },
  nav: [
    { href: "/about", label: "About us" },
    { href: "/director", label: "Director" },
    { href: "/blog", label: "Blog" },
    { href: "/services", label: "Services" },
    { href: "/symptoms", label: "Find by Symptom" },
    { href: "/faq", label: "FAQ" },
    { href: "/first-visit", label: "First Visit" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#access", label: "Access" },
  ],
  headerCta: "Get opening updates",
  notice: {
    lead: "We are ",
    strong: "currently under construction",
    tail: ". Online booking will open before we open (planned for October 2027).",
    close: "Dismiss notice",
  },
  hero: {
    eyebrow: "Kumano, Miyazaki ｜ Kibana Nomura Clinic ｜ An all-purpose consultation spot",
    titleLines: [
      ["From children to seniors,"],
      ["a family clinic that supports"],
      ["every generation's peace of mind"],
    ],
    subLocation: "Kumano, Miyazaki",
    subDept: "Internal Medicine, Surgery, Pediatrics",
    subOpen: "Opening October 1, 2027",
    ctaLine: "Get opening updates (LINE)",
    quickSurvey: "Pre-opening survey",
    quickSurveyNote: "Limited time · until Feb 28",
    quickLine: "Get opening updates",
    quickLineNote: "Add us on LINE",
    ctaGuide: "Our Services",
    guide: [
      {
        title: "Insured care",
        body: "Internal medicine, surgery and pediatrics. CT, gastroscopy, ultrasound and minor surgery completed in-house.",
      },
      {
        title: "Self-pay care",
        body: "Planned (the menu and prices will be posted around August 2027).",
      },
      {
        title: "Clinic hours",
        body: "Mon–Fri (closed Sat, Sun & holidays). Open mornings and afternoons every weekday (8:30 AM–12:30 PM and 3:00–6:30 PM; Wednesday afternoons 4:00–7:30 PM). Lunch breaks reserved for facility visits (care homes etc.). On select Saturdays and Sundays, depending on the director's availability, we may hold an injury clinic (cuts, burns and wound care) in the early evening. Times vary by day, e.g. 5:00–6:30 PM or 5:30–7:00 PM (dates and times will be shown on the calendar at the top of this site). At the injury clinic, we plan, as a rule, to hand you the medicines needed for your treatment right at the clinic. Medicines we do not stock may require a prescription filled at a nearby pharmacy, or may only be available after the weekend. For fever, cough or other internal-medicine symptoms, please visit us on a weekday.",
      },
    ],
    guideLink: "See full services →",
    firstVisitLink: "First visit guide →",
    faqLink: "FAQ →",
    supp1: "Open mornings & afternoons, every weekday",
    supp2: "CT, gastroscopy & surgery in one place",
    supp3: PARKING_STATUS.en,
    careersBadge: "We're hiring",
  },
  mission: {
    eyebrow: "Our Promise",
    heading: "What Kibana Nomura Clinic stands for",
    cards: [
      {
        title: "Mission",
        body: "To deliver everyday lives where you can forget about illness and pain, and a healthiness that doesn't rely too heavily on medication or clinic visits.\n\nWhat we aim for is not medicine that simply keeps prescribing.\nFor the distress you need help with right now — a sudden fever or cold, an upset stomach, an unexpected injury — we respond promptly, so you can feel secure and get back to your usual life as soon as possible.\nAnd for conditions you live with for a long time, such as lifestyle diseases, we work with you at the roots of daily life, continuing to support a body that regains its own natural resilience — so you can live well without relying too heavily on medication or clinic visits.",
      },
      {
        title: "Vision",
        body: "Building a healthy community where people can usually forget the clinic is even there.\n\nWe aim for a future where whole families in this community, from children to older adults, are freed from worries about their bodies and enjoy each day to the full.\nA place you can run to first when you suddenly feel unwell or worried, and then step away from with a smile once you're well again — we will keep being a clinic you can turn to first when you're in trouble, cheering on your recovery and independence from close by.",
      },
      {
        title: "Values",
        body: "Supporting days when you can forget you're unwell (reassurance and empathy)\nEven with a chronic condition or the changes that come with age, we help you keep it well controlled so it doesn't get in the way of daily life — supporting a “comfortable normal” where you can throw yourself into work, parenting and hobbies.\n\nLooking at the root causes and nurturing independent health (internal medicine and independence)\nRather than suppressing test numbers with medication alone, we work side by side with you on diet, exercise and daily habits — considering a review of your medication where appropriate, and supporting you to stay well through your own strength.\n\nJudging whether surgery is needed and showing a path to recovery that fits you (surgery and general medicine)\nFor injuries and lingering joint pain, we examine you carefully and judge whether surgery is truly needed. From a prompt referral to partner hospitals to non-surgical (conservative) treatment, we work out with you the way back to everyday life that suits you.\n\nLooking to the family's future and nurturing a healthy foundation (pediatrics and prevention)\nThrough building a strong body and appropriate care from childhood, we support children in growing up healthy for years to come.",
      },
    ],
    visionQuote: "To deliver everyday lives where you can forget about illness and pain, and a healthiness that doesn't rely too heavily on medication or clinic visits.",
    visionCaption: "── Kibana Nomura Clinic Mission",
    purposeLabel: "Our purpose",
    purpose: "To create a tomorrow where you can live your life without thinking about medical care.",
    philosophyLabel: "The philosophy at the heart of everything",
    philosophy: "To remain a place of support for both heart and health, where people in our community can feel safe to ask anything.",
    mottoLabel: "Our motto",
    motto: "A clinic where both patients and staff can smile",
    mottoNote: "We believe patients' smiles start with staff who feel safe and supported at work.",
  },
  about: {
    navLabel: "Our Purpose",
    eyebrow: "Our Purpose",
    heading: "Why we are building this clinic",
    intro: "What drives Kibana Nomura Clinic as we prepare to open? We'd like to start with the \"why\" that matters most to us.",
    bandLabel: "Our purpose",
    bandLink: "Read about our purpose →",
    whyHeading: "What we mean by \"a tomorrow where you can live without thinking about medical care\"",
    whyBody: [
      "We believe the role of medicine is not only to repeat tests and keep prescribing. Our aim is to help you enjoy days when you can forget about illness and pain and throw yourself into work, parenting and hobbies.",
      "Some people do need ongoing medication and visits. \"Forgetting about medical care\" does not mean stopping treatment. It means continuing the care you need while not letting illness get in the way of your life, and working out together the approach that suits you.",
      "Once you leave the clinic, we want you to enjoy your everyday life to the full. And when something happens, we want you to feel, \"It's all right — Kibana Nomura Clinic is right there.\" Like a road or a park, we hope to become part of the local landscape, always there when you need it. That is the thought behind the philosophy at the heart of everything we do.",
    ],
    layersHeading: "What we value",
    linksHeading: "Read more",
    directorLink: "Read the director's greeting",
    blogLink: "Read the director's blog",
    careersLink: "Work with us (careers)",
  },
  features: {
    eyebrow: "Why Us",
    heading: "4 features of our clinic",
    items: [
      {
        title: "Patients with a fever are seen separately, by appointment",
        body: "If a fever is found on the day of your visit, you may be asked to wait in your car before being seen.",
      },
      {
        title: "From CT to surgery, all in one place",
        body: "CT, digital X-ray, ultrasound, transnasal endoscopy, ECG and an asthma breath test (measuring airway inflammation just by breathing out) on-site. We aim to see you first for just about anything, testing and treating as much as possible in-house (and referring you to the right specialist when needed).",
      },
      {
        title: "From reception to your consultation",
        body: "We plan to have you settle into an exam room first, with the doctor coming to you. Rather than calling your name and hurrying you in, we want to give you time to sit down and gather your thoughts about what you want to tell us. Behind the scenes, we use digital systems to streamline reception, payment and record-keeping, so our staff can spend more time with patients. None of this is meant to ask you to learn something new. As always, you are welcome to simply walk in or book directly. If you use a smartphone, you will also be able to fill in your questionnaire ahead of time and check your call number from your car. Technology is simply a tool to stay close to people.",
      },
      {
        title: "A local doctor who keeps caring, long-term",
        body: "Our director lives in Kibana. Opening is just the beginning — we'll remember your name and face, and keep caring for you.",
      },
    ],
    feverLink: "How to visit when you have a fever →",
  },
  director: {
    eyebrow: "A word from the director",
    greetingTitle: "What we aim for is everyday life where you can forget about illness and pain —\nand a healthy body that doesn't rely too heavily on medication or clinic visits.",
    greetingLead: [
      "Hello. I'm Dr. Nomura, director of Kibana Nomura Clinic.",
      "In my days as a doctor, there are moments that make me glad.",
      "One is when I see patients forgetting about their pain and discomfort and coming to enjoy travel and hobbies to the full. Another is when someone who has gradually changed their habits and I check their test results together and can talk about reviewing their medication.",
      "The role of medicine isn't to keep ordering tests and prescribing medication out of habit. Its real purpose is to let you enjoy Kibana's nature and your daily life to the full, without worrying about illness or how your body feels.",
      "As a clinic offering internal medicine, surgery and pediatrics, there's an approach we hold dear.",
    ],
    greetingDepts: [
      { label: "Pediatrics", text: "Supporting a healthy body and healthy habits from childhood." },
      { label: "Internal medicine", text: "Addressing lifestyle habits at their roots, and supporting a body that doesn't rely too heavily on medication or clinic visits." },
      { label: "Surgery", text: "Treating sudden injuries, of course — and carefully judging whether surgery is needed, then showing you the path back to everyday life — from non-surgical (conservative) treatment to referral to specialist medical institutions when needed." },
    ],
    greetingClosing: [
      "When things are hard or you're worried, please don't hesitate to rely on us. We'll do everything we can to help you get back to your usual life.",
      "And once you're well again, forget all about the clinic — enjoy good food and share laughs with the people you love.",
      "As “a clinic you can turn to first when you're in trouble, and that quietly watches over your independent life the rest of the time,” we'll walk alongside everyone in Kibana.",
    ],
    signatureOrg: "Kibana Nomura Clinic",
    signatureRole: "Director",
    profileHeading: "Director's profile",
    roleLabel: "Director",
    name: "Dr. Shinsuke Nomura",
    reading: "Nomura Shinsuke",
    qualifications: [
      "PhD in Medicine",
      "Board-certified Surgeon (Japanese Surgical Society)",
      "Board-certified Gastroenterological Surgeon (Japanese Society of Gastroenterological Surgery)",
      "Certified Sports and Health Physician (Japan Medical Association)",
    ],
    storyIntro:
      "I graduated from the National Defense Medical College, whose mission is to train medical officers with a strong sense of duty who can also handle primary care and general clinical practice — an education that gave me a broad clinical foundation. From there, I trained mainly in gastroenterological surgery at university and regional hospitals, facing patients in the operating room and many other settings along the way.",
    storyMore: "Read more about my career on the blog",
    storyMoreHref: "/blog/kara-no-michi",
    photoNote: "* Photo coming soon (image)",
    portraitAria: "Dr. Shinsuke Nomura, Director of Kibana Nomura Clinic",
    page: {
      eyebrow: "About the director",
      lead: "I'm Dr. Shinsuke Nomura, director of Kibana Nomura Clinic, opening on October 1, 2027 in Kumano (Kibana), Miyazaki City. As a board-certified surgeon and gastroenterological surgeon, I have cared for patients in many settings — from emergency and disaster medicine to university hospitals and community hospitals.",
      careerHeading: "My career",
      career: [
        { when: "Chiba Prefecture", text: "After graduating from Keio Senior High School and a year of exam preparation, entered the National Defense Medical College" },
        { when: "2008", text: "Graduated from the National Defense Medical College" },
        { when: "After graduation", text: "Trained at the National Defense Medical College Hospital, JSDF Central Hospital, Mishuku Hospital, the National Disaster Medical Center, Toranomon Hospital and others" },
        { when: "", text: "Instructor for medical officers, nurses and paramedics at the JGSDF Medical School" },
        { when: "", text: "Entered the Graduate School of Medical Science, National Defense Medical College" },
        { when: "2018–2019", text: "Research fellow at Massachusetts General Hospital (MGH); received the Best Lecture Award from the Boston Japanese Researchers Forum" },
        { when: "", text: "Administrative work at the Ground Staff Office" },
        { when: "", text: "Chief of Surgery and Director of the Health Management Center, JSDF Kumamoto Hospital" },
        { when: "", text: "Assistant Professor, University of Miyazaki (clinical care, teaching and research)" },
        { when: "", text: "Chief Surgeon, Miyazaki Prefectural Nichinan Hospital" },
        { when: "", text: "Primary care in general internal medicine at a clinic in Miyakonojo" },
        { when: "October 2027", text: "Opening Kibana Nomura Clinic" },
      ],
      careerNote: "I write about this in more detail in the director's blog, “From surgeon to clinic director.”",
      readHeading: "Read more from the director",
      reads: [
        { label: "From surgeon to clinic director (Part 1)", href: "/blog/kara-no-michi" },
        { label: "From surgeon to clinic director (Part 2)", href: "/blog/kara-no-michi-2" },
        { label: "Why a former stomach surgeon became a family doctor in Kibana", href: "/blog/i-gekai-kara-kakaritsukei" },
        { label: "When I was immersed in research on warming cancer with light", href: "/blog/hikari-onnetsu-kenkyu" },
        { label: "Two hopes behind our name", href: "/blog/kibana-no-namae" },
        { label: "Our purpose, mission, vision and values", href: "/about" },
      ],
      researchmap: "Research and publications (researchmap)",
      greetingHeading: "A word from the director",
    },
  },
  services: {
    eyebrow: "Services",
    heading: "Internal medicine, surgery and pediatrics, a wide range of care in one place.",
    deptLabel: "Departments",
    departments: ["Internal Medicine", "Surgery", "Pediatrics"],
    detailHeading: "What we treat",
    diseasesHeading: "Common conditions",
    diseasesLink: "Browse conditions we cover →",
    details: [
      {
        title: "Internal Medicine",
        items: [
          { label: "Fever, cough or sore throat that won't go away", href: "/symptoms/fever-cold" },
          { label: "A cough that lingers", href: "/symptoms/persistent-cough" },
          { label: "Abdominal pain", href: "/symptoms/abdominal-pain" },
          { label: "Heartburn or stomach discomfort", href: "/symptoms/heartburn-stomach-discomfort" },
          { label: "Ongoing diarrhea or constipation", href: "/symptoms/bowel-changes" },
          { label: "A checkup flagged a lifestyle-disease risk", href: "/symptoms/checkup-lifestyle-disease" },
          { label: "Neck swelling or lingering fatigue", href: "/symptoms/neck-swelling-fatigue" },
          { label: "Ongoing sneezing, runny nose or itchy skin", href: "/symptoms/allergy-rhinitis-itching" },
          { label: "Snoring or daytime sleepiness", href: "/symptoms/snoring-daytime-sleepiness" },
          { label: "Palpitations or shortness of breath", href: "/symptoms/palpitations-shortness-of-breath" },
          { label: "Dizziness", href: "/symptoms/dizziness" },
          { label: "Numbness in the hands or feet", href: "/symptoms/numbness" },
          { label: "Headaches that won't go away", href: "/symptoms/headache" },
          { label: "Red, swollen or warm skin", href: "/symptoms/skin-redness-swelling" },
          { label: "Itchy or peeling skin on the feet", href: "/symptoms/itchy-feet-skin-peeling" },
        ],
        diseases: [
          { label: "High blood pressure", href: "/diseases/hypertension" },
          { label: "Diabetes", href: "/diseases/diabetes" },
          { label: "Dyslipidemia", href: "/diseases/dyslipidemia" },
          { label: "High uric acid / gout", href: "/diseases/hyperuricemia-gout" },
          { label: "Reflux esophagitis", href: "/diseases/reflux-esophagitis" },
          { label: "Gastric and duodenal ulcers", href: "/diseases/peptic-ulcer" },
          { label: "Gallstones", href: "/diseases/gallstones" },
          { label: "Cholecystitis", href: "/diseases/cholecystitis" },
          { label: "Liver conditions (such as fatty liver)", href: "/diseases/fatty-liver-disease" },
          { label: "Irritable bowel syndrome", href: "/diseases/ibs" },
          { label: "Ischemic colitis", href: "/diseases/ischemic-colitis" },
          { label: "Colonic diverticulosis", href: "/diseases/diverticulosis" },
          { label: "Terminal ileitis", href: "/diseases/terminal-ileitis" },
          { label: "Constipation", href: "/diseases/constipation" },
          { label: "Ureteral stones", href: "/diseases/ureteral-stone" },
          { label: "Urinary tract infections such as cystitis", href: "/diseases/acute-cystitis" },
          { label: "Asthma", href: "/diseases/asthma" },
          { label: "Hay fever", href: "/diseases/hay-fever" },
          { label: "Thyroid conditions", href: "/diseases/thyroid" },
          { label: "Anemia", href: "/diseases/iron-deficiency-anemia" },
          { label: "Shingles", href: "/diseases/herpes-zoster" },
          { label: "Concerns about cancer and testing", href: "/diseases/cancer-consultation" },
        ],
        note: "We also prescribe Kampo (traditional Japanese herbal) medicines. If surgery or specialist treatment is needed, we make the diagnosis and refer you to a specialist hospital.",
        wide: true,
      },
      {
        title: "Surgery",
        items: [
          { label: "Need a wound or burn treated", href: "/symptoms/wounds-burns" },
          { label: "A lump or growth you're concerned about", href: "/symptoms/lumps-and-bumps" },
          { label: "Ingrown nail trouble", href: "/symptoms/nail-trouble" },
          { label: "Hemorrhoid symptoms", href: "/symptoms/hemorrhoids" },
          { label: "Worried about abdominal bloating or pain", href: "/symptoms/abdominal-distension-surgical" },
          { label: "A bruise, sprain or other injury", href: "/symptoms/bruises-sprains-injuries" },
        ],
        diseases: [
          { label: "Diagnosis of appendicitis", href: "/diseases/appendicitis" },
          { label: "Hemorrhoids", href: "/diseases/hemorrhoids" },
          { label: "Diagnosis of anal fistula", href: "/diseases/anal-fistula" },
          { label: "Epidermoid cysts", href: "/diseases/atheroma" },
          { label: "Lipomas", href: "/diseases/lipoma" },
          { label: "Ingrown toenails", href: "/diseases/ingrown-nail" },
          { label: "Wounds", href: "/diseases/wound-care" },
          { label: "Burns", href: "/diseases/burns" },
        ],
        note: "If a fracture is suspected, we refer you to an orthopedic specialist. If conditions such as appendicitis or an anal fistula need surgery, we make the diagnosis and refer you to a specialist hospital. When they can be treated without surgery, we treat you here.",
        wide: false,
      },
      {
        title: "Pediatrics",
        items: [
          { label: "Your child has a sudden fever or cold", href: "/symptoms/child-fever-cold" },
          { label: "Your child has a runny or stuffy nose", href: "/symptoms/child-runny-nose" },
          { label: "Worried about your child's vomiting or diarrhea", href: "/symptoms/child-vomiting-diarrhea" },
        ],
        note: "General care for children — fever, colds, stomach upsets and more. For vaccinations and infant check-ups we may not always be able to help, and we may guide you to your family doctor or a specialized clinic depending on the case. If something is difficult for us to handle, we consult with local pediatric clinics and core hospitals and refer you when needed.",
        wide: false,
      },
      {
        title: "Vaccinations",
        items: [
          { label: "Influenza" },
          { label: "COVID-19" },
          { label: "HPV (cervical cancer prevention)" },
          { label: "Shingles" },
          { label: "Pneumococcal" },
          { label: "Travel vaccines" },
          { label: "Other vaccines" },
        ],
        note: "If you would like a vaccination, please feel free to contact us by phone or LINE. We also plan to issue vaccination certificates for international travel, with support in foreign languages.",
        wide: true,
      },
    ],
    insuranceBadge: "Insured",
    insuranceTitle: "In-house testing & equipment",
    insuranceBody:
      "From CT, gastroscopy and ultrasound to minor surgery, the tests and procedures you need are handled in-house — often on the same day.",
    insuranceTags: [
      "CT",
      "Transnasal endoscopy (gastroscopy)",
      "Ultrasound",
      "Digital X-ray",
      "Asthma test (just breathe out)",
      "ECG",
      "Minor surgery",
    ],
    selfpayBadge: "Self-pay",
    selfpayTitle: "Tailored to your needs",
    selfpayItems: [
      { label: "AGA (male pattern hair loss)", slug: "aga" },
      { label: "LOH syndrome / TRT", slug: "loh-trt" },
      { label: "FAGA (female hair loss)", slug: "faga" },
      { label: "ED medication", slug: "ed" },
      { label: "Steroid injection for hay fever", slug: "pollen-steroid" },
      { label: "Period shifting", slug: "period-shift" },
      { label: "Emergency contraception", slug: "emergency-contraception" },
    ],
    selfpayMore: "and more",
    pricingLink: "See pricing details →",
    equipmentLink: "See tests & equipment →",
    checkupsBadge: "Health checkups",
    checkupsTitle: "Health checkups & screening",
    checkupsBody:
      "From general health checkups and comprehensive health dock exams to statutory checkups, gastric, colorectal and lung cancer screening, tuberculosis screening, ABC screening, hepatitis virus screening, and employer checkups (statutory and special-duty). We also offer secondary lung cancer screening using our in-house CT. For eligibility and co-payments for Miyazaki City's specific health checkups and cancer screenings, please check the notice (such as a voucher) sent by the city.",
    checkupsTags: [
      "Health checkup",
      "Comprehensive health dock",
      "Specific health checkup",
      "Gastric cancer screening",
      "Colorectal cancer screening",
      "Lung cancer screening",
      "Tuberculosis screening",
      "ABC screening",
      "Hepatitis screening",
      "Employer checkups",
      "Special-duty checkups",
      "Lung cancer screening (CT)",
    ],
    checkupsLink: "See checkup details →",
    scheduleTitle: "Clinic hours",
    amLabel: "AM",
    pmLabel: "PM",
    legendOpen: "Open",
    legendClosed: "Closed",
    scheduleNotes: [
      "* Reception closes 15 minutes before closing (12:15 PM in the morning, 6:15 PM in the afternoon)",
      "★ On Wednesdays we are open from 4:00 PM to 7:30 PM (reception until 7:15 PM), so you can come after work or school",
      "★ On select Saturdays and Sundays, depending on the director's availability, we may hold an injury clinic (cuts, burns and wound care) in the early evening. Times vary by day, e.g. 5:00–6:30 PM or 5:30–7:00 PM (dates and times will be shown on the calendar at the top of this site). At the injury clinic, we plan, as a rule, to hand you the medicines needed for your treatment right at the clinic. Medicines we do not stock may require a prescription filled at a nearby pharmacy, or may only be available after the weekend. For fever, cough or other internal-medicine symptoms, please visit us on a weekday.",
    ],
    closedNote: "Closed: Saturdays, Sundays & holidays (except the weekend injury clinic)",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    cta: "See detailed services",
    deptSummaries: [
      "From colds and fevers to stomach, breathing and allergy problems and lifestyle diseases — your first point of contact when you're not sure which department to see.",
      "Cuts, burns, lumps, ingrown nails, hemorrhoids and more. Minor day surgery is also available.",
      "Sudden fevers, colds and stomach bugs in children. We refer you to a pediatric specialist when needed.",
    ],
    deptMore: "Learn more →",
    hubs: [
      {
        title: "Search by symptom or body part",
        body: "Look up possible causes and when to see a doctor, starting from your symptom or the part of the body that's bothering you.",
        tags: ["Fever & colds", "Stomach pain", "Cough", "Headache"],
        href: "/symptoms",
        link: "Search by symptom →",
      },
      {
        title: "Tests & equipment",
        body: "With CT, gastroscopy and ultrasound in-house, worrying symptoms can often be checked the same day.",
        tags: ["CT", "Gastroscopy", "Ultrasound", "X-ray", "Asthma test (just breathe out)", "ECG"],
        href: "/equipment",
        link: "See tests & equipment →",
      },
      {
        title: "Checkups & vaccinations",
        body: "Health checkups, specific health checkups, cancer screenings, and vaccinations such as influenza and shingles.",
        tags: ["Health checkups", "Cancer screening", "Comprehensive checkups", "Vaccinations"],
        href: "/checkups",
        link: "See checkups →",
      },
      {
        title: "Self-pay care",
        body: "We also plan to offer care not covered by insurance. The menu and prices will be posted around August 2027.",
        tags: [],
        href: "/services#selfpay",
        link: "See self-pay care →",
      },
    ],
  },
  access: {
    eyebrow: "Access",
    heading: "Easy to reach, here for you.",
    mapTitle: "Planned location of Kibana Nomura Clinic",
    mapSub: "5233-2 Kumano, Miyazaki City 889-2151, Japan",
    mapUrl: "https://maps.google.com/maps?q=%E5%AE%AE%E5%B4%8E%E7%9C%8C%E5%AE%AE%E5%B4%8E%E5%B8%82%E7%86%8A%E9%87%8E5233-2",
    mapEmbed:
      "https://maps.google.com/maps?q=%E5%AE%AE%E5%B4%8E%E7%9C%8C%E5%AE%AE%E5%B4%8E%E5%B8%82%E7%86%8A%E9%87%8E5233-2&z=14&output=embed",
    mapButton: "Open in Google Maps",
    routeMaps: [
      { src: "/access/route-kiyotake-en-v3.png", width: 2400, height: 1279, alt: "Simplified route map from the Kiyotake and Tano areas, showing the roads from Kiyotake IC and Kiyotake-Minami IC via the Oka, Nagata and Kihara intersections to the clinic, along with JR Kiyotake Station, University of Miyazaki Hospital, the University of Miyazaki Kibana Campus, Miyazaki Prefectural Nursing University, Miyazaki Daiichi Junior and Senior High School, gas stations and a compass.", caption: "Route from the Kiyotake and Tano areas (simplified map). Tap to enlarge." },
      { src: "/access/route-aoshima-en-v3.png", width: 1980, height: 2120, alt: "Simplified route map from the Aoshima, airport and JR Kibana Station areas, showing the roads via Route 220 and the Kizakibashi-minami intersection to the clinic, along with JR Kibana Station, Hinata Miyazaki Prefectural Sports Park and the University of Miyazaki Kibana Campus.", caption: "Route from the Aoshima, airport and Kibana Station areas (simplified map). Tap to enlarge." },
    ],
    addressLabel: "Address",
    addressValue: "5233-2 Kumano, Miyazaki City, Miyazaki 889-2151, Japan",
    addressNote: "※Currently under construction.",
    parkingLabel: "Parking",
    parkingValue: PARKING_STATUS.en_short,
    details: [
      { label: "Bicycle parking", value: "Planned to the right of the main entrance (bicycles and motorbikes)" },
      { label: "From stations & the airport (by car)", value: "About 5 min from JR Kibana Station\n11 min from JR Kiyotake Station\n13 min from JR Aoshima Station\n14 min from Miyazaki Airport\n16 min from JR Minami-Miyazaki Station\n20 min from JR Tano Station" },
      { label: "From expressway interchanges (by car)", value: "About 10 min from Kiyotake-minami IC\n11 min from Kiyotake IC\n30 min from Nichinan-Togo IC" },
      { label: "From nearby landmarks (by car)", value: "About 2 min from University of Miyazaki (Kibana Campus)\n5 min from Miyazaki Prefectural Sports Park\n5 min from University of Miyazaki Hospital" },
      { label: "From nearby schools (by car)", value: "About 2–5 min: 木花中学校, 木花小学校, 学園木花台小学校\n7–8 min: 清武小学校, 清武中学校, 国富小学校, 鏡洲小学校\n11–13 min: 本郷小学校, 本郷中学校, 赤江中学校, 青島小学校, 青島中学校\n14–15 min: 宮崎南小学校, 加納小学校, 加納中学校, 赤江東中学校\n20–21 min: 田野小学校, 田野中学校\n(All times are approximate.)" },
      { label: "Bus", value: "About a 3-minute walk from the nearest stop, “下原”" },
      { label: "Pharmacy", value: "A dispensing pharmacy is planned on the neighbouring lot" },
      { label: "Accessibility", value: "The clinic is barrier-free and wheelchair accessible, with a wheelchair-accessible restroom, 1 accessible parking space and a covered drop-off area in front of the main entrance (planned)" },
    ],
    openLabel: "Opening",
    openValue: "October 2027 (currently under construction)",
    note: "Once the Yamashita Bridge (Kiyotake River) opens, access from the Manabino and Gakuendai areas will become even more convenient. We're easy to reach by car from across southern Miyazaki City — including Kibana, Kiyotake, Aoshima, Hongo, Akae and Tano — as well as from near JR Kibana Station, Undokoen Station and the Kibana Campus of University of Miyazaki.",
  },
  register: {
    badge: "Opening October 2027",
    heading: "Be the first to hear our opening news",
    body: "Ahead of our October 2027 opening, we'll share construction updates, open-house information and booking start dates via our official LINE account.",
    button: "Register on LINE",
    qrCaption: "On a computer? Scan with LINE on your phone",
    note: "* As we are still under construction, booking will begin before we open.",
  },
  footer: {
    tagline:
      "Kibana Nomura Clinic in Kumano, Miyazaki. Centered on internal medicine, surgery and pediatrics. An all-purpose consultation spot you can drop by with ease. Serving southern Miyazaki City — Kibana, Kiyotake, Aoshima, Hongo, Akae and Tano.",
    badge: "Opening October 2027 / Under construction",
    menuHeading: "Menu",
    deptHeading: "Departments & Location",
    deptItems: [
      "Internal Medicine, Surgery & Pediatrics",
      "5233-2 Kumano, Miyazaki City, Miyazaki 889-2151",
      "Tel: to be announced after opening",
    ],
    snsHeading: "Social",
    copyrightDept: "Kumano, Miyazaki ｜ Internal Medicine, Surgery & Pediatrics",
    privacyLabel: "Privacy Policy",
    securityLabel: "Website security",
    careersLabel: "For medical professionals",
    aboutLabel: "Our Purpose",
    firstVisitLabel: "First visit",
    faqLabel: "FAQ",
    contactLabel: "Contact",
    tokushohoLabel: "Specified Commercial Transactions Act",
    blogLabel: "Blog",
    newsLabel: "News",
    lineAria: "Official LINE account",
    instaAria: "Instagram",
    facebookAria: "Facebook page",
  },
  privacy: {
    eyebrow: "Privacy Policy",
    heading: "Privacy Policy",
    intro:
      "Kibana Nomura Clinic (\"the Clinic\") regards the proper protection of the personal information of patients and others as an important responsibility, and handles personal information in accordance with applicable laws and guidelines under the following policy.",
    sections: [
      {
        title: "1. Collection of personal information",
        body: [
          "The Clinic collects personal information by lawful and fair means. In the course of medical care and inquiries, we may receive information such as your name, contact details and health-related information.",
        ],
      },
      {
        title: "2. Purposes of use",
        body: [
          "We use the personal information we collect within the scope of the following purposes:",
          "\u2022 Providing medical services such as examination, testing and treatment",
          "\u2022 Billing for medical fees and responding to reservations and inquiries",
          "\u2022 Coordinating with and referring to other medical institutions and pharmacies",
          "\u2022 Reviewing and improving our medical services",
          "\u2022 Responding to requirements under laws and regulations",
        ],
      },
      {
        title: "3. Provision to third parties",
        body: [
          "Except where permitted by law, the Clinic does not provide personal information to third parties without obtaining the prior consent of the individual.",
        ],
      },
      {
        title: "4. Security management",
        body: [
          "The Clinic takes appropriate security measures to prevent unauthorized access to, and the loss, destruction, alteration or leakage of, personal information, and strives for continuous improvement.",
        ],
      },
      {
        id: "security",
        title: "5. Website security",
        body: [
          "In recent years, many cases of website defacement and data leaks exploiting weaknesses in websites that run on PHP, such as WordPress, have been reported. Our website does not use PHP or WordPress: it is built with Next.js and served from the servers of Vercel (United States), so it is not affected by attacks that target weaknesses in PHP or WordPress.",
          "• All communication with this website is encrypted (HTTPS).",
          "• This website has no feature, such as member registration or an inquiry form, for registering your name, address, phone number or insurance details. We accept inquiries via our official LINE account and by email (our phone number will be announced as soon as it is set, before opening).",
          "• Systems that handle medical information, such as electronic medical records, are not connected to this website.",
          "• As nothing on the internet is ever absolutely safe, we keep the systems we use up to date and continue to review them.",
        ],
      },
      {
        id: "systems",
        title: "6. Booking and questionnaire systems, and the digitalization of healthcare",
        body: [
          "After opening, bookings and the pre-visit questionnaire (where you enter how you are feeling before your visit) will use a service provided by an outside company that builds systems for medical institutions. The protection of the information you entrust to us relies on that company's security measures as well as our own. As the party entrusting this information to the company, the Clinic will check that it is handled appropriately.",
          "- In recent years, damage from cyberattacks and unauthorized access targeting medical institutions and companies has been reported, and we understand that some of you may feel concerned about entrusting us with important information. The Clinic will keep a close eye on the security measures of the systems we use and on notices from the providers, and will keep reviewing our practices as needed.",
          "- At the same time, the national government is promoting the digitalization of healthcare (such as the use of My Number health insurance cards). The Clinic will cooperate with these efforts while giving due care to safety.",
        ],
      },
      {
        title: "7. Our guide chatbot, Kibanavi",
        body: [
          "On our website and our official LINE account, we offer a guide chatbot, Kibanavi, in which AI (artificial intelligence) automatically answers questions based on the information on this website. On LINE, Kibanavi answers only after you select \"キバナビに質問する\" (Ask Kibanavi) from the menu; other messages are handled by our staff.",
          "• Questions you enter are sent to an AI service provider (Anthropic, United States) to generate an answer. The provider does not use the content sent to train its AI.",
          "• Questions and answers are recorded and analysed by the Clinic and the staff supporting our opening preparations, to improve the website and our FAQ. When recorded, strings that appear to be phone numbers or email addresses are automatically masked, and information that identifies individuals, such as IP addresses or LINE user IDs, is not recorded. Records are deleted after one year.",
          "• If you suggest a topic for the director's blog, we keep a separate record of the suggestion so that we can pass it on to our director.",
          "• Please do not enter personal information such as your name or contact details, or detailed symptoms. The chatbot does not provide diagnosis or treatment decisions.",
        ],
      },
      {
        title: "8. Website analytics",
        body: [
          "To improve the website, we use Google Analytics (Google) and Vercel Web Analytics (Vercel) to collect statistical information such as the pages viewed and the browsing environment. Google Analytics uses cookies, but the information collected does not include anything that identifies you, such as your name.",
          "• You can disable cookies in your browser settings. You can also stop Google Analytics from collecting information with the Google Analytics Opt-out Browser Add-on provided by Google.",
        ],
      },
      {
        title: "9. Disclosure, correction and suspension of use",
        body: [
          "If an individual requests the disclosure, correction or suspension of use of their own personal information, we will verify their identity and respond appropriately in accordance with the law.",
        ],
      },
      {
        title: "10. Contact",
        body: [
          "Inquiries regarding the handling of personal information will be accepted after opening at our reception, by phone, or via our official LINE account.",
        ],
      },
      {
        title: "11. Revisions to this policy",
        body: [
          "The Clinic may review and revise this policy as necessary. Revised content applies from the time it is posted on this page.",
        ],
      },
    ],
    updated: "Established: June 2026 / Revised: December 2026 (section on booking and questionnaire systems and the digitalization of healthcare added; to be revised upon opening)",
  },
  equipment: {
    eyebrow: "In-house tests & equipment",
    heading: "Tests & equipment available in-house",
    intro:
      "We are equipping the clinic so that worrying symptoms can be checked the same day. Here is a guide to each test.",
    imageNote: "* Images are for illustration (to be replaced with actual equipment).",
  },
  blog: {
    eyebrow: "Director's Blog",
    heading: "Pre-opening blog",
    subtitle: "The health questions you wanted to ask but never quite could — answered here",
    intro:
      "Our director gradually shares notes on health and daily life, the preparations toward opening, and thoughts on care.",
    readMore: "Read more →",
    backToList: "Back to all posts",
    latestHeading: "Director's Blog",
    viewAll: "View all posts →",
    prev: "Previous",
    next: "Next",
    allCategories: "All",
    postCountSuffix: "",
    contactCta: {
      heading: "Have a question or interest?",
      body: "If anything in this article caught your interest, or you have questions about our opening, please feel free to reach out.",
      button: "Email contact@kibananomura.jp",
    },
    requestNote: {
      body: "If there's a topic you'd like our director to write about, just let Kibanavi know. We'll pass it on to our director. Your identity is never shared with our director, so please feel free.",
      button: "Send a request to Kibanavi",
      facebook: "We also announce new posts on our Facebook page",
    },
    feedback: {
      question: "Was this article helpful?",
      yes: "Helpful",
      no: "Not clear",
      note: "Your answer helps us write better articles (we don't record your name).",
      thanks: "Thank you. We'll use this to improve our articles.",
      noFollow: "We'd love to hear what was unclear — please tell Kibanavi. Your identity is never shared with our director.",
      noButton: "Tell Kibanavi",
      pageQuestion: "Did this page answer your question?",
      pageNote: "Your answer helps us improve this page (we don't record your name).",
      pageThanks: "Thank you. We'll use this to improve the page.",
    },
  },
  news: {
    eyebrow: "News",
    heading: "News from the clinic",
    intro:
      "Updates on our opening preparations and medical services. The latest news is also shared via our official LINE account.",
    items: [
      {
        date: "2026.06",
        tag: "News",
        title: "Our official website is now live",
        body: "We've launched the official website of Kibana Medical Office. Ahead of our opening (planned for October 2027), we'll keep sharing details about our services, access and more.",
      },
      {
        date: "2026.06",
        tag: "Coming soon",
        title: "Preparing our official LINE account",
        body: "We're setting up an official LINE account so we can share opening news and reservation details as early as possible. Please bear with us a little longer until it goes live.",
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    heading: "Pricing information",
    intro:
      "Insured care is covered by public health insurance. Self-pay prices shown here are planned amounts for our opening — we'll update this page as soon as they're confirmed.",
    prelaunchNotice: {
      title: "Before we open: prices may change",
      body: "The self-pay prices and system fees on this page are planned amounts for our opening (planned for October 2027). Because the costs of medical equipment, medicines and lab tests have not yet been settled, these amounts may change before we open. We will announce the confirmed prices on this page before opening.",
    },
    groups: [
      {
        title: "Insured care",
        items: [
          {
            name: "Internal medicine, surgery, pediatrics",
            price: "Covered by insurance",
          },
          {
            name: "Tests (CT, gastroscopy, ultrasound, etc.)",
            price: "Per insured rates",
          },
          {
            name: "Minor surgery (sebaceous cysts, lipomas, etc.)",
            price: "Covered by insurance (varies with size, location and tests needed; explained at your consultation)",
          },
          {
            name: "Nutrition counselling by a registered dietitian (system fee for follow-up sessions held online)",
            price: "¥1,000 per session (incl. tax, planned), charged separately from your insurance co-payment",
          },
          { name: "Online consultation (for patients who already see us regularly; system fee)", price: "¥1,000 per session (incl. tax, planned), charged separately from your insurance co-payment. You will need to register a credit card to use online consultations" },
        ],
      },
      {
        title: "Self-pay care",
        items: [
          {
            name: "AGA (male pattern hair loss)",
            price: "Dutasteride 10,000 / finasteride 6,200 (incl. tax, 30 days, consultation fees included, planned). Blood test 3,000 per test (incl. tax, planned)",
            overview: "Oral finasteride or dutasteride (both approved in Japan). We do not prescribe topical or oral minoxidil. Results and side effects are checked every 3 months.",
            risks: "Effects on sexual function and, rarely, liver problems; PSA readings come out lower; no blood donation during and for a period after treatment; women and children must not touch the medicine.",
            approval: "Uses medicines approved in Japan for AGA, prescribed as self-pay care (not unapproved or off-label use).",
          },
          {
            name: "FAGA (female hair loss)",
            price: "Coming soon",
            overview: "Self-pay care for female hair loss. The fee covers checking the cause, explaining how to use the topical medicine and follow-up; it does not include the medicine itself, which you obtain yourself.",
            risks: "Topical 1% minoxidil may cause scalp itching, rash or flaking, temporary extra shedding at the start, increased facial hair and, rarely, palpitations, dizziness or swelling.",
            approval: "We use only the over-the-counter 1% minoxidil solution approved in Japan for female pattern hair loss. We do not use stronger topical or oral minoxidil (unapproved or off-label in Japan).",
          },
          {
            name: "LOH syndrome / TRT",
            price: "Coming soon",
            overview: "Testosterone replacement therapy (TRT) for late-onset hypogonadism (LOH syndrome). Details will be announced before this service launches.",
            risks: "Reported risks include polycythemia, effects on the prostate, and worsening of sleep apnea.",
            approval: "Approval status of the medication used will be explained before this service launches.",
          },
          {
            name: "ED medication",
            price: "Coming soon",
            overview: "Oral treatment with medications approved in Japan for erectile dysfunction.",
            risks: "Headache, flushing, palpitations and indigestion have been reported. Contraindicated with nitrate medications.",
            approval: "Uses medications approved in Japan, prescribed as self-pay care outside insurance coverage (not unapproved drugs).",
          },
          {
            name: "Steroid injection for hay fever",
            price: "Coming soon",
            overview: "An intramuscular steroid injection to temporarily relieve hay fever symptoms, offered as an option alongside standard oral and nasal treatments.",
            risks: "Reported risks include menstrual irregularity, worsening of diabetes, reduced resistance to infection, adrenal insufficiency, peptic ulcers and psychiatric symptoms. Repeated use requires particular caution.",
            approval: "The injection used (triamcinolone acetonide) is approved in Japan, and its package insert lists allergic rhinitis and hay fever among the indications for intramuscular injection (it is not an unapproved drug or off-label use).",
          },
          {
            name: "Period shifting",
            price: "Coming soon",
            overview: "Hormone tablets to bring your period forward or delay it. No internal examination.",
            risks: "Nausea, headache, breast tenderness and spotting may occur. Rarely, blood clots can occur; it may not be suitable if you smoke and are 35 or older, have migraine with aura, or have had a blood clot. Shifting your period is not guaranteed.",
            approval: "We prescribe medication approved in Japan, as self-pay care outside insurance (not an unapproved drug).",
          },
          {
            name: "Emergency contraception (levonorgestrel, within 72 hours)",
            price: "Coming soon",
            overview: "A single dose of levonorgestrel (1.5 mg) taken within 72 hours of intercourse; the sooner it is taken, the more effective it is. No internal examination.",
            risks: "Nausea, headache, tiredness and spotting may occur. It is not 100% effective, and pregnancy is still possible from intercourse before your next period. Some medicines can make it less effective.",
            approval: "We prescribe medication approved in Japan, as self-pay care outside insurance (not an unapproved drug).",
          },
          {
            name: "Emergency contraception (ulipristal acetate, within 120 hours)",
            price: "Coming soon",
            overview: "A single dose of ulipristal acetate (not approved in Japan) taken within 120 hours (5 days) of intercourse; the sooner it is taken, the more effective it is. No internal examination.",
            risks: "Headache, nausea, abdominal pain and spotting may occur. It is not 100% effective, and pregnancy is still possible from intercourse before your next period. Some medicines, including stomach-acid reducers, can make it less effective, and breastfeeding should be paused for 1 week after taking it. Do not start hormonal contraception for 5 days after taking it.",
            approval: "Ulipristal acetate (30 mg) is not approved in Japan (an unapproved drug), and no drug with the same ingredient is approved in Japan. A drug approved in Japan for the same purpose is levonorgestrel (within 72 hours; also available at pharmacies). Source: imported for clinical use by our physician through the import confirmation procedure under Japan's Pharmaceutical and Medical Device Act. Ulipristal acetate (30 mg) is approved as emergency contraception in the European Union (EMA, 2009) and the United States (FDA, 2010), among others. Main side effects are headache, nausea, abdominal pain and menstrual irregularity; allergic reactions such as rash or facial swelling are rarely reported. Serious liver injury was reported with a long-term product of the same ingredient for uterine fibroids, but the EMA concluded this concern does not apply to single-dose use for emergency contraception. As it is unapproved in Japan, serious side effects are not covered by Japan's relief system for adverse drug reactions.",
          },
          {
            name: "Flu shot",
            price: "Coming soon (announced before the vaccination season)",
            overview: "Influenza vaccination. The fee will be posted on this page before the vaccination season. For people eligible for routine vaccination, such as those aged 65 and over, the co-payment is set by Miyazaki City (once we are a city-contracted provider).",
            risks: "Common reactions include injection-site swelling and pain, and fever; rare but serious reactions such as anaphylaxis have been reported.",
            approval: "Uses vaccines approved in Japan.",
          },
          {
            name: "Medical certificate (clinic format)",
            price: "2,500 (incl. tax, planned)",
            overview: "A medical certificate issued in our clinic's own format (not covered by insurance).",
          },
          {
            name: "Vaccinations",
            price: "Coming soon",
            overview: "Optional vaccinations (adult vaccines, etc.). Specific options and pricing will be announced before launch.",
            risks: "Common reactions include injection-site swelling and pain, and fever; rare but serious reactions such as anaphylaxis have been reported.",
            approval: "Uses vaccines approved in Japan.",
          },
          // Hidden while price is "Coming soon". Keep in sync with the Japanese row above.
          {
            name: "H. pylori third-line eradication (if both first- and second-line treatment have failed)",
            price: "Coming soon (to be announced)",
            overview: "A treatment we plan to offer after opening (planned for October 2027). Third-line eradication treatment (not covered by insurance; self-pay) for people aged 18 or over in whom both first- and second-line treatment have failed. [Included in the fee] Consultation, an outside-pharmacy prescription, tests before treatment (blood tests and ECG, plus a urine pregnancy test if needed), a blood clotting test (INR) during treatment for people taking warfarin, the test to check whether eradication succeeded, and advice on side effects from the start of treatment until that test. [Who can receive it] People aged 18 or over in whom both first- and second-line treatment have failed and who have had a gastroscopy (endoscopy) within the past year. We confirm the results of previous treatment before starting. If you have not had a gastroscopy within the past year, we will do one first (see [Additional costs] below). [Who cannot receive it] People who are pregnant or may be pregnant, who are breastfeeding, who have had an allergic reaction to penicillin or quinolone (including fluoroquinolone) antibiotics, or who had a rash during previous eradication treatment. If tests before treatment show reduced kidney function, we will not give this treatment and will refer you to a specialist facility. Depending on other conditions or medicines, we may not be able to offer it. [Additional costs] The medicine is paid for at the pharmacy, based on an outside-pharmacy prescription (self-pay; about ¥9,000). The pharmacy sets the price, so it varies between pharmacies. The estimate is as of [2027 month TBD]. You may choose any pharmacy. The estimated total is ¥24,000 including tax (not including a gastroscopy done beforehand or extra medicine for side effects). If you have not had a gastroscopy within the past year, one is needed first (self-pay, ¥20,000 including tax). If tissue is taken for examination during the gastroscopy, an extra ¥13,000 (including tax) per organ applies. We explain this in advance. Extra medicine needed for side effects is charged at cost. If you are treated at another facility for a serious side effect, that facility's fees are separate. [When you pay] The clinic fee of ¥15,000 is paid in two parts: ¥5,000 on the day of the tests before treatment, and ¥10,000 on the day of the prescription. If the doctor decides after the tests that the treatment cannot be given, or you decide not to go ahead, you pay only the ¥5,000. If you stop taking the medicine after the prescription (including when the doctor tells you to stop because of side effects), the ¥10,000 is not refunded, but advice on side effects and the follow-up test remain available. The follow-up test is included if done within 6 months of the prescription date; after that, it costs ¥4,000 (including tax). At the clinic you can pay in cash or by credit card (pay the pharmacy by the methods it accepts). [How to take it and the follow-up test] You take an acid-suppressing drug (vonoprazan 20 mg) and two antibiotics (amoxicillin 750 mg and sitafloxacin 100 mg) twice a day (after breakfast and dinner) for 7 days. At least 4 weeks after finishing, we check whether eradication succeeded (mainly with a urea breath test; a stool test for those who cannot come fasting). You will need to stop acid-suppressing medicine for at least 2 weeks before the test (otherwise the test can wrongly come back negative). Antibody tests are not used for this check. [How it is provided] Before treatment we explain the details, side effects and costs, and ask you to sign a consent form. It is provided in self-pay appointment slots on a different day from insurance-covered care; you cannot receive insurance-covered care on the same day. If third-line treatment fails, we will refer you to a specialist facility. Even after successful eradication, the risk of stomach cancer is not zero, so we recommend regular gastroscopies.",
            risks: "Eradication may still fail with third-line treatment, and success rates vary between individuals. Main side effects include diarrhea or soft stools, taste changes, rash and abnormal liver tests. Rarely, tendon pain or rupture, numbness in the hands or feet, seizures, low or high blood sugar, heart rhythm problems, aortic aneurysm or dissection, anaphylaxis (difficulty breathing, hives), severe skin reactions, severe antibiotic-associated colitis, hepatitis, kidney injury, low blood cell counts, confusion, interstitial pneumonia (cough, shortness of breath, fever) and rhabdomyolysis (muscle pain and reddish-brown urine) have been reported. Skin may also turn red or itchy after sun exposure (photosensitivity). If you develop sudden severe pain in the chest, back or abdomen, difficulty breathing even at rest, or seizures, call an ambulance (119) immediately. Advice on side effects is included in the fee. If a serious side effect occurs, we will arrange prompt treatment at an appropriate medical facility, including calling an ambulance.",
            approval: "This three-drug combination is off-label use (use that differs from the approved indications, at the physician's discretion). No medicine is approved in Japan for third-line eradication with this combination. All three drugs are approved in Japan: vonoprazan and amoxicillin are approved for H. pylori eradication in specified combinations with other drugs, but sitafloxacin is not approved for H. pylori eradication. The medicines are supplied by the pharmacy from domestic wholesalers and collected at the pharmacy with an outside-pharmacy prescription. Note that the US Food and Drug Administration and other regulators have issued warnings about fluoroquinolone antibiotics as a class, including tendon problems, aortic aneurysm and low blood sugar (these are not specific to sitafloxacin). If a serious side effect occurs with off-label use, it may not be covered by Japan's relief system for adverse drug reactions.",
          },
        ],
      },
      {
        title: "Health screening (self-pay — separate from insured care)",
        items: [
          {
            name: "Statutory health checkup (pre-employment checkup, etc.)",
            price: "10,000 (incl. tax, planned)",
            overview: "A pre-employment health checkup for local businesses, as required under Japan's Industrial Safety and Health Act. Includes a history review, physical measurements, blood pressure, chest X-ray, blood and urine tests, and an ECG. This is self-pay, billed to the employer or individual rather than through insurance.",
            risks: "Blood sampling may cause bruising or pain. The chest X-ray involves a very small dose of radiation.",
          },
          {
            name: "Half-day comprehensive health checkup",
            price: "Coming soon",
            overview: "A self-pay, half-day checkup covering the main screening items. Details and pricing will be announced before launch.",
          },
          {
            name: "Gastroscopy (elective screening)",
            price: "Coming soon",
            overview: "Gastroscopy requested as elective self-pay screening by patients without symptoms.",
            risks: "Performed with a transnasal endoscope, generally without sedation. Nasal preparation and local anesthesia can cause nosebleeds or discomfort; rare complications include bleeding and perforation.",
          },
          {
            name: "Stomach cancer risk screening (ABC screening)",
            price: "Coming soon",
            overview: "A blood test measuring H. pylori antibodies and pepsinogen to sort stomach cancer risk into groups A to D. It does not detect cancer itself, so a gastroscopy is recommended depending on the result.",
            risks: "Blood draws can cause bruising or pain. Results are unreliable for people who have had H. pylori eradication treatment, take acid-reducing medication or have had stomach surgery, so they are not eligible.",
          },
          {
            name: "CT scan (elective screening)",
            price: "Coming soon",
            overview: "CT scanning requested as elective self-pay screening by patients without symptoms.",
            risks: "Involves X-ray radiation exposure. Contrast agents, when used, carry a risk of allergic reaction.",
          },
          {
            name: "Abdominal ultrasound (elective screening)",
            price: "Coming soon",
            overview: "Abdominal ultrasound requested as elective self-pay screening by patients without symptoms.",
          },
          {
            name: "Carotid ultrasound (elective screening)",
            price: "Coming soon",
            overview: "Ultrasound of the carotid arteries to assess for arteriosclerosis.",
          },
          {
            name: "ECG (elective screening)",
            price: "Coming soon",
            overview: "An electrocardiogram requested as elective self-pay screening by patients without symptoms.",
          },
          {
            name: "Blood type test (ABO and Rh)",
            price: "2,200 (incl. tax, planned)",
            overview: "A self-pay blood type test for those who wish to know their blood type (not covered by health insurance).",
            risks: "Blood draws can cause bruising or pain.",
          },
          {
            name: "PSA test (prostate cancer)",
            price: "Coming soon",
            overview: "A blood tumor-marker test for prostate cancer screening.",
            risks: "Blood draws can cause bruising or pain. An elevated result can also have causes other than cancer, such as prostate enlargement or inflammation.",
          },
        ],
      },
    ],
    disclaimer:
      "* All prices are planned amounts, will be tax-included, and may change before we open (for example, as equipment and supply costs are settled). The main risks and side effects vary by treatment and will be explained individually by the physician at your consultation. For inquiries, please email contact@kibananomura.jp. Phone and LINE contact details will be announced before opening.",
    servicesLinkLabel: "See our Services page for treatment details and main risks →",
  },
  servicesPage: {
    eyebrow: "Our Services",
    heading: "Detailed services by department",
    intro:
      "Kibana Nomura Clinic is centered on internal medicine, surgery and pediatrics, so you can rely on us as your family clinic. If you're unsure which department you need, please don't hesitate to ask.",
    deptDescs: [
      "We cover everything from chronic disease management to acute symptoms, digestive issues and allergic conditions. Tests including CT, gastroscopy, ultrasound and FeNO are available in-house, and in many cases results can be shared the same day.",
      "Our board-certified surgeon (gastroenterological surgery) handles wound and burn care, day-surgery for cysts and lipomas, ingrown nail treatment and more. Abdominal symptoms requiring surgical assessment are also handled with CT and ultrasound on-site.",
      "We serve as a familiar first point of contact for children, focusing on fever, colds and digestive symptoms. We aim to be a place you feel comfortable consulting even when you're unsure whether a visit is warranted.",
      "We offer routine vaccinations as well as adult vaccines such as shingles, pneumococcal and HPV. Please contact us by phone or LINE if you'd like a vaccination.",
    ],
    selfpayHeading: "Self-pay care (preventive, lifestyle and more)",
    selfpayIntro:
      "For treatments and preventive medicine not covered by insurance, we offer self-pay options. All self-pay treatments are not covered by public health insurance and are paid fully out-of-pocket. On the first visit, the physician will explain the treatment plan, standard costs and main risks and side effects in full before starting treatment. You are welcome to come just for a consultation. Pricing is still being finalised and will be published here when confirmed.",
    selfpayItems: [
      {
        name: "AGA (male pattern hair loss)",
        desc: "Oral finasteride or dutasteride (both approved in Japan); we do not prescribe topical or oral minoxidil. Reported risks include effects on sexual function and liver. We check results and side effects every 3 months.",
        slug: "aga",
      },
      {
        name: "FAGA (female hair loss)",
        desc: "After ruling out other causes, we guide you on using the over-the-counter 1% minoxidil solution for women approved in Japan (which you obtain yourself) and check progress. Scalp itching or rash may occur.",
        slug: "faga",
      },
      {
        name: "LOH syndrome / TRT",
        desc: "Testosterone replacement therapy for fatigue, low motivation and reduced libido associated with declining testosterone levels. Regular blood tests are required to monitor for polycythaemia and prostate changes.",
        slug: "loh-trt",
      },
      {
        name: "ED medication",
        desc: "Sildenafil, tadalafil and related medications prescribed after a medical consultation. Side effects may include headache, flushing and blood pressure changes.",
        slug: "ed",
      },
      {
        name: "Steroid injection for hay fever",
        desc: "A triamcinolone acetonide injection given before the pollen season to reduce nasal symptoms throughout the season. Possible side effects include injection-site reactions and transient blood glucose elevation.",
        slug: "pollen-steroid",
      },
      {
        name: "Period shifting",
        desc: "Hormone tablets to bring your period forward or delay it around a trip, exam or competition. No internal examination. Possible side effects include nausea and spotting, and rarely blood clots; it may not be suitable depending on smoking and medical history.",
        slug: "period-shift",
      },
      {
        name: "Emergency contraception (morning-after pill)",
        desc: "Medication to lower the chance of pregnancy. We offer two options: levonorgestrel (approved in Japan, within 72 hours) and ulipristal acetate (not approved in Japan, within 120 hours / 5 days). It is not 100% effective. No internal examination. Possible side effects include headache, nausea and spotting.",
        slug: "emergency-contraception",
      },
    ],
    scheduleHeading: "Clinic hours",
    linksHeading: "You may also be interested in",
    equipmentLabel: "See in-house tests & equipment →",
    pricingLabel: "See pricing information →",
  },
  survey: {
    badge: "Pre-opening survey",
    heading: "What time of day works best for you?",
    body: "We're deciding our clinic hours and want to hear from you. It takes just 1–2 minutes — please help us get it right.",
    responses: "We've already received answers from people in the community. Your voices will help us decide our clinic hours.",
    cta: "Answer the survey",
    dismiss: "Dismiss",
  },
  firstVisit: {
    eyebrow: "First visit",
    heading: "Your first visit",
    intro: "A guide for first-time patients — what to expect and what to bring. If you're unsure whether your symptoms warrant a visit, please don't hesitate to come.",
    steps: [
      { num: "01", title: "Book an appointment (after opening)", body: "Bookings can be made by phone, online or LINE (to open after clinic launch). Walk-ins are also welcome, but **appointments are prioritised**. To cancel or change an appointment, please call **the clinic phone number, which will be announced once it is set up**." },
      { num: "02", title: "Arrive & check in", body: "Please present your My Number insurance card (or eligibility certificate) and medication record at reception. Our web pre-screening system (smartphone-friendly) lets you enter your symptoms in advance, or you're welcome to fill it out in person when you arrive. __Depending on tests and preparation, the order in which you are called may differ from check-in order__, so thank you for your understanding. We use digital tools such as online questionnaires and our booking system to keep waiting times as short as possible." },
      { num: "03", title: "Consultation & examination", body: "The physician will listen carefully to your symptoms. Tests such as CT and ultrasound can often be performed on the same day. Gastroscopy (a thin scope passed through the nose) is **by appointment only** and done **in the morning**. __*Please fast from 9pm the night before (water and tea are fine).__ Slots are limited, so please book in advance online or by phone." },
      { num: "04", title: "Payment & prescription", body: "Semi-self payment kiosks keep checkout quick and simple. If medication is prescribed, we'll hand you a prescription slip to take to an **outside dispensing pharmacy**." },
    ],
    prepHeading: "What to bring — checklist",
    prepSubnote: "Please check these before your visit.",
    prepItems: [
      "**My Number insurance card (My Number Card) or eligibility certificate**",
      "Medication record book (if you have one)",
      "Medical certificates (e.g. child medical fee card)",
      "Referral letter (if referred by another clinic)",
      "Payment: cash or credit card (after opening)",
    ],
    insuranceHeading: "Insurance",
    insuranceBody: "We plan to accept national health insurance, employees' health insurance and the late-stage elderly medical care system. Insurance is confirmed with a **My Number insurance card (My Number Card)** or an **eligibility certificate** (the old health insurance cards can no longer be used). Workers' compensation and CALI are also accepted. The **children's medical expense subsidy** can be used — please bring your child's medical certificate (such as the subsidy eligibility card). The self-pay menu and prices will be posted around August 2027.",
    noteHeading: "Please note",
    notes: [
      "__If you have a fever or possible infection, please follow the steps under \"If you have a fever\" above.__",
      "Children must be accompanied by a parent or guardian.",
      "If you need the restroom before your consultation, **please let reception know first**. Patients with abdominal, back or flank pain (such as when a kidney or ureteral stone is suspected), or those being treated for high blood pressure or high uric acid, may need a urine test. Please do not hesitate if you cannot wait.",
      "For drinking water, a **water dispenser** is planned for the waiting room. There are no plans for a vending machine.",
      "**Consultations in English** are welcome. Our director, who studied in Boston, USA, will see you. At the front desk and elsewhere, we may also use a translation app when needed.",
      "**32 parking spaces** are planned on-site (27 general, 1 accessible space, and 4 reserved for patients with a fever).",
      "The time from reception to payment depends on your symptoms and any tests. Drawing on the director's experience in outpatient care, **we will do our best to keep it as short as possible**. To help with this, please **fill in the web questionnaire** before your visit",
    ],
  },
  feverVisit: {
    heading: "If you have a fever",
    badge: "Appointment only",
    reservationNotice: "Visits with a fever are by appointment only. Please be sure to book a fever outpatient slot before coming to the clinic.",
    intro: "If you have a fever or symptoms that may be infectious, we plan to have you **wait in your car**, so you never come into contact with other patients. We also test for influenza, COVID-19 and similar infections (after opening).",
    steps: [
      "Book a **fever outpatient slot** through the online reservation system we will provide after opening.",
      "At your appointment time, **park nose-in under the canopy beside the clinic** (the 4 spaces reserved for patients with a fever) and stay in your car.",
      "We will see that you have arrived on camera, and a staff member will come out to your car as soon as we are ready.",
    ],
    notes: [
      "If you need the toilet while waiting in your car, please use the **outdoor toilet reserved for patients with a fever** (planned), so you don't have to come inside or meet other patients.",
      "If you start to feel worse while waiting in your car, __please have the person accompanying you ring the intercom on the wall by the fever-patient parking area and let our staff know__.",
      "If you come alone by car, we will give you __a phone number that connects you directly to the reception desk from your car__.",
      "**If you come on foot**, please also book a slot and __call the clinic__ before you arrive (we will announce the dedicated fever-outpatient number before opening). When you arrive, please use __the intercom at the separate entrance for patients with a fever__, not the main entrance. We will take you to a dedicated examination room without meeting other patients.",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Frequently asked questions",
    intro: "Other questions that are not covered on our other pages. For anything else, please feel free to contact us via LINE or phone.",
    pagesHeading: "Appointments, fees and access are covered on these pages",
    pageLinks: [
      { label: "Your first visit (booking, what to bring, payment, insurance)", href: "/first-visit" },
      { label: "If you have a fever (appointment only)", href: "/first-visit#fever", tone: "fever" },
      { label: "Fees (vaccinations, medical certificates, etc.)", href: "/pricing" },
      { label: "Out-of-pocket costs for insured care (10–30%, children's subsidies)", href: "/insurance" },
      { label: "Access (parking, bus, pharmacy)", href: "/#access" },
      { label: "Services (children, health checkups, self-pay care)", href: "/services" },
    ],
    categories: FAQ_CATEGORIES_EN,
  },
  tokushoho: {
    eyebrow: "Legal",
    heading: "Specified Commercial Transactions Act disclosure",
    intro: "Disclosure required by Japan's Specified Commercial Transactions Act for self-pay medical services.",
    items: [
      { label: "Business operator", value: "Kibana Nomura Clinic (under construction)" },
      { label: "Director", value: "Dr. Shinsuke Nomura" },
      { label: "Address", value: "5233-2 Kumano, Miyazaki City, Miyazaki 889-2151, Japan" },
      { label: "Phone", value: "To be published after opening" },
      { label: "Email", value: "contact@kibananomura.jp" },
      { label: "Clinic hours", value: "Mon–Fri: morning and afternoon  Sat, Sun & holidays: closed" },
      { label: "Services", value: "Self-pay treatments (the menu and prices will be posted around August 2027)" },
      { label: "Pricing", value: "Full pricing will be published after opening. The physician will provide detailed costs at your first consultation. All prices will be tax-inclusive." },
      { label: "Payment", value: "Cash and credit card (card payment planned after opening)" },
      { label: "Payment timing", value: "Payment is due on the day of consultation/treatment." },
      { label: "Cancellation policy", value: "Please cancel at least 2 hours before your appointment. A cancellation fee may apply if medication has been pre-ordered for your treatment." },
      { label: "Risks & side effects", value: "The physician will explain the main risks and side effects of each treatment at your consultation. Please also see our Services page for details." },
    ],
    disclaimer: "* This disclosure applies to self-pay treatments only, not to insured medical care. Details are subject to change.",
  },
  contact: {
    eyebrow: "Contact",
    heading: "Get in touch",
    body: "As we are currently under construction, phone enquiries are not yet available. Please contact us via our official LINE account or by email for questions or to receive opening updates.",
    lineLabel: "Contact us & get updates on LINE",
    lineNote: "This will open the LINE app. Please add us as a friend and send a message.",
    emailLabel: "contact@kibananomura.jp",
    emailNote: "Please use this address for enquiries by email.",
    note: "* We cannot provide medical advice, diagnoses or prescriptions via LINE. After opening, we will also accept enquiries by phone and in person.",
  },
};

const DICT: Record<Lang, SiteDict> = { ja, en };

type SiteContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: SiteDict;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ja");

  useEffect(() => {
    const savedLang = window.localStorage.getItem("kibana-lang");
    if (savedLang === "ja" || savedLang === "en") setLang(savedLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("kibana-lang", lang);
  }, [lang]);

  const value: SiteContextValue = {
    lang,
    setLang,
    toggleLang: () => setLang((l) => (l === "ja" ? "en" : "ja")),
    t: DICT[lang],
  };

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
