export type Equipment = {
  image: string;
  ja: { name: string; body: string };
  en: { name: string; body: string };
};

export const equipment: Equipment[] = [
  {
    image: "/equipment/ct.jpg",
    ja: {
      name: "16列CT",
      body: "体の断面を撮影し、頭部からおなかまで詳しく調べられる検査です。放射線を遮断する専用の検査室で撮影する予定です。撮影自体は__短い時間で終わることが多い検査__です。導入する装置の詳しい仕様は、決まり次第ご案内します。",
    },
    en: {
      name: "16-row CT",
      body: "A scan that images cross-sections of the body, allowing detailed examination from the head to the abdomen. Scans are planned in a dedicated, radiation-shielded room. __The scan itself usually takes only a short time.__ Details of the scanner will be announced once it is chosen.",
    },
  },
  {
    image: "/equipment/endoscope.jpg",
    ja: {
      name: "経鼻内視鏡（胃カメラ）",
      body: "鼻から挿入できる細いカメラで、のどや胃の中を観察します。鼻から入れるため**「オエッ」となりにくい**とされ、検査中に会話ができる方法です（感じ方には個人差があります）。経鼻のため__全身麻酔は不要__で、局所麻酔を使って行う予定です。",
    },
    en: {
      name: "Transnasal endoscopy (gastroscopy)",
      body: "A thin camera inserted through the nose to observe the throat and stomach. Because it goes through the nose, **it is said to trigger less gagging**, and you can talk during the exam (experiences vary from person to person). Since it's transnasal, __general anesthesia isn't needed__; local anesthesia is planned.",
    },
  },
  {
    image: "/equipment/ultrasound.jpg",
    ja: {
      name: "腹部エコー（超音波）",
      body: "おなかにあてるだけで、肝臓・胆のう・腎臓などの様子を観察できる検査です。__痛みや被ばくのない検査__で、お子さんからご高齢の方まで受けていただけます。",
    },
    en: {
      name: "Abdominal ultrasound (echo)",
      body: "Simply placed on the abdomen to observe organs such as the liver, gallbladder and kidneys. __It involves no pain and no radiation__, and is suitable for everyone from children to the elderly.",
    },
  },
  {
    image: "/equipment/xray.jpg",
    ja: {
      name: "デジタルX線（レントゲン）",
      body: "胸やおなか、骨などを撮影します。デジタル化により、**フィルムを使う装置に比べて少ない被ばく量**で、その場ですぐに画像を確認できます。",
    },
    en: {
      name: "Digital X-ray",
      body: "Images the chest, abdomen, bones and more. Being digital, it uses a **low radiation dose** and lets us check the images on the spot.",
    },
  },
  {
    image: "/equipment/feno.jpg",
    ja: {
      name: "FENO（呼気NO検査・喘息診断）",
      body: "**息を吐くだけ**で、気道の炎症の程度を数値で調べられる検査です。せきが長引く方や、喘息が疑われる方の診断・経過の確認に役立ちます。痛みはなく、__数分で終わります__。",
    },
    en: {
      name: "FeNO (exhaled NO test, asthma diagnosis)",
      body: "**By simply breathing out**, this test measures the degree of airway inflammation as a number. It helps diagnose and monitor those with a lingering cough or suspected asthma. It is painless and __takes just a few minutes__.",
    },
  },
  {
    image: "/equipment/surgery.jpg",
    ja: {
      name: "処置室（外科小手術）",
      body: "粉瘤（皮膚の下にできる袋状のできもの）や脂肪腫（皮膚の下の脂肪のかたまり）の切除、巻き爪の処置、きずの縫合など、**日帰りでの小手術・処置**を行う予定です。処置室で、__外科専門医__が担当します。",
    },
    en: {
      name: "Treatment room (minor surgery)",
      body: "We plan to offer **day-surgery procedures** such as removing cysts and lipomas, treating ingrown nails, and suturing wounds, performed by a __board-certified surgeon__ in our treatment room.",
    },
  },
];
