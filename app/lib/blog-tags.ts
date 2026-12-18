/**
 * 所長ブログ（健康・予防の話）の「病気・症状のタグ」。/blog/topics の一覧と検索に使う。
 * 記事を書いたら、ここにも slug とタグ（日本語・英語の順を合わせる）を足す（kibana-blog スキル）。
 * 予約中の記事（content/blog-stock）も先に入れておけば、公開された日から一覧に出る。
 * タグは、患者さんが探すときの言葉（病名・症状・検査名）にする。常用漢字で。
 */
export type BlogTags = { ja: string[]; en: string[] };

export const BLOG_TAGS: Record<string, BlogTags> = {
  // 足・腰・けが
  "ashi-kutsu-erabi": { ja: ["外反母趾", "扁平足", "足の痛み", "靴選び"], en: ["Bunions", "Flat feet", "Foot pain", "Choosing shoes"] },
  "ashi-nanika": { ja: ["足の痛み", "足のむくみ", "何科に行く"], en: ["Foot pain", "Leg swelling", "Which clinic to visit"] },
  "ashi-tako-sign": { ja: ["足のタコ", "足の傷", "フットケア", "糖尿病"], en: ["Calluses", "Foot wounds", "Foot care", "Diabetes"] },
  "kizu-shoudoku": { ja: ["すり傷", "けがの手当て", "湿潤療法"], en: ["Scrapes", "Wound care", "Moist wound healing"] },
  "shibire-shinkei-saisei": { ja: ["足のしびれ", "神経"], en: ["Numbness in the legs", "Nerves"] },
  "shukketsu-shashin-onegai": { ja: ["出血", "血便", "けが"], en: ["Bleeding", "Blood in stool", "Injuries"] },
  "obaachan-chie-hie": { ja: ["冷え", "しもやけ", "民間療法"], en: ["Feeling cold", "Chilblains", "Home remedies"] },
  "obaachan-chie-hifu": { ja: ["肌荒れ", "けが", "やけど", "民間療法"], en: ["Skin trouble", "Injuries", "Burns", "Home remedies"] },
  "obaachan-chie-itami": { ja: ["体の痛み", "肩こり", "しゃっくり", "民間療法"], en: ["Body aches", "Stiff shoulders", "Hiccups", "Home remedies"] },

  // 胃腸・消化器
  "bensenketsu-yousei": { ja: ["便潜血", "要精密検査", "大腸がん", "じ"], en: ["Fecal occult blood", "Follow-up testing", "Colorectal cancer", "Hemorrhoids"] },
  "daichou-camera-junbi": { ja: ["大腸カメラ", "検査の準備"], en: ["Colonoscopy", "Test preparation"] },
  "daichou-polyp": { ja: ["大腸ポリープ", "大腸カメラ"], en: ["Colon polyps", "Colonoscopy"] },
  "hashiru-wakibara-itami": { ja: ["わき腹の痛み", "腹痛", "運動"], en: ["Side stitch", "Abdominal pain", "Exercise"] },
  "ikamera-junbi": { ja: ["胃カメラ", "検査の準備"], en: ["Gastroscopy", "Test preparation"] },
  "ikamera-nansai-kara": { ja: ["胃カメラ", "胃がん検診", "ピロリ菌"], en: ["Gastroscopy", "Stomach cancer screening", "H. pylori"] },
  "kaicho-mattan-en": { ja: ["回腸末端炎", "盲腸（虫垂炎）", "右下腹部の痛み", "腹痛"], en: ["Terminal ileitis", "Appendicitis", "Lower right abdominal pain", "Abdominal pain"] },
  "ppi-chouki-fukuyou": { ja: ["胃酸を抑える薬", "逆流性食道炎", "胃の薬"], en: ["Acid-reducing medicine", "Reflux", "Stomach medicine"] },
  "senna-choukirenyou": { ja: ["便秘", "便秘薬", "センナ"], en: ["Constipation", "Laxatives", "Senna"] },
  "shukuben": { ja: ["宿便", "便秘", "腸活"], en: ["Stool buildup", "Constipation", "Gut health"] },
  "benpi-nannichi-kiken": { ja: ["便秘", "腸閉塞", "腹痛"], en: ["Constipation", "Bowel obstruction", "Abdominal pain"] },
  "obaachan-chie-ichou": { ja: ["胃もたれ", "下痢", "腹痛", "民間療法"], en: ["Indigestion", "Diarrhea", "Abdominal pain", "Home remedies"] },
  "shippu-i-arenai": { ja: ["湿布", "胃の荒れ", "痛み止め"], en: ["Pain patches", "Stomach irritation", "Painkillers"] },
  "tannouen-gimon": { ja: ["胆のう炎", "胆石", "腹痛"], en: ["Cholecystitis", "Gallstones", "Abdominal pain"] },

  // 感染症・ワクチン
  "flu-vaccine-timing": { ja: ["インフルエンザ", "予防接種"], en: ["Influenza", "Vaccination"] },
  "furumisuto-hana-no-jotai": { ja: ["インフルエンザ", "予防接種", "経鼻インフルエンザワクチン"], en: ["Influenza", "Vaccination", "Nasal flu vaccine"] },
  "fuyu-shokuchudoku": { ja: ["食中毒", "ノロウイルス", "おう吐", "下痢"], en: ["Food poisoning", "Norovirus", "Vomiting", "Diarrhea"] },
  "hotai-card": { ja: ["とげ", "腫れ", "免疫"], en: ["Splinters", "Swelling", "Immunity"] },
  "influenza-vaccine-mayoi": { ja: ["インフルエンザ", "予防接種"], en: ["Influenza", "Vaccination"] },
  "kansen-2026-07": { ja: ["感染症週報", "感染症の流行", "夏の感染症"], en: ["Weekly infection report", "Infection trends", "Summer infections"] },
  "kansen-2026-11-2": { ja: ["感染症週報", "感染症の流行", "手足口病", "胃腸炎", "長引くせき", "インフルエンザ"], en: ["Weekly infection report", "Infection trends", "Hand, foot and mouth disease", "Gastroenteritis", "Lingering cough", "Influenza"] },
  "kansen-2026-11-3": { ja: ["感染症週報", "感染症の流行", "インフルエンザ", "みずぼうそう"], en: ["Weekly infection report", "Infection trends", "Influenza", "Chickenpox"] },
  "kansen-2026-12-3": { ja: ["感染症週報", "感染症の流行", "インフルエンザ", "感染性胃腸炎", "おう吐・下痢"], en: ["Weekly infection report", "Infection trends", "Influenza", "Infectious gastroenteritis", "Vomiting and diarrhea"] },
  "kansen-2026-12-2": { ja: ["感染症週報", "感染症の流行", "インフルエンザ", "プール熱", "溶連菌"], en: ["Weekly infection report", "Infection trends", "Influenza", "Pharyngoconjunctival fever", "Strep throat"] },
  "kansen-2026-12": { ja: ["感染症週報", "感染症の流行", "インフルエンザ", "プール熱", "溶連菌"], en: ["Weekly infection report", "Infection trends", "Influenza", "Pharyngoconjunctival fever", "Strep throat"] },
  "kansen-2026-11": { ja: ["感染症週報", "感染症の流行", "インフルエンザ", "RSウイルス", "マダニ"], en: ["Weekly infection report", "Infection trends", "Influenza", "RSV", "Ticks"] },
  "kaze-taisho-ryoho": { ja: ["風邪", "抗生剤"], en: ["Common cold", "Antibiotics"] },
  "legionella": { ja: ["レジオネラ菌", "肺炎"], en: ["Legionella", "Pneumonia"] },
  "sougou-kanyaku-nemuke": { ja: ["風邪", "風邪薬", "眠気"], en: ["Common cold", "Cold medicine", "Drowsiness"] },
  "hanamizu-tankiri": { ja: ["鼻水", "風邪薬", "副鼻くう炎", "子どもの薬"], en: ["Runny nose", "Cold medicine", "Sinusitis", "Medicine for children"] },
  "obaachan-chie-kaze": { ja: ["風邪", "のどの痛み", "民間療法"], en: ["Common cold", "Sore throat", "Home remedies"] },

  // 子どもの健康
  "kodomo-netsu-jushin": { ja: ["子どもの熱", "発熱", "受診の目安"], en: ["Fever in children", "Fever", "When to see a doctor"] },
  "kodomo-outo-geri-suibun": { ja: ["子どものおう吐", "下痢", "水分補給"], en: ["Vomiting in children", "Diarrhea", "Rehydration"] },
  "touen-toukou-itsukara": { ja: ["出席停止", "登園・登校", "インフルエンザ"], en: ["School exclusion", "Returning to school", "Influenza"] },

  // 子どものアレルギー（2027年1月のシリーズ）
  "rinyushoku-allergy-yobou": { ja: ["食物アレルギー", "離乳食", "卵アレルギー"], en: ["Food allergy", "Baby food", "Egg allergy"] },
  "hada-are-shokumotsu-allergy": { ja: ["食物アレルギー", "乳児湿しん", "スキンケア"], en: ["Food allergy", "Baby eczema", "Skin care"] },
  "ige-yousei-taberu": { ja: ["食物アレルギー", "アレルギー検査"], en: ["Food allergy", "Allergy testing"] },
  "steroid-nurikata": { ja: ["アトピー性皮膚炎", "ステロイドの塗り薬", "湿しん"], en: ["Atopic dermatitis", "Steroid cream", "Eczema"] },
  "nyuji-shisshin-souki": { ja: ["乳児湿しん", "アトピー性皮膚炎", "アレルギーマーチ"], en: ["Baby eczema", "Atopic dermatitis", "Allergic march"] },
  "jokyo-goal": { ja: ["食物アレルギー", "食物経口負荷試験", "除去食"], en: ["Food allergy", "Oral food challenge", "Elimination diet"] },
  "kafun-kuchi-igaiga": { ja: ["花粉症", "口のかゆみ", "食物アレルギー"], en: ["Hay fever", "Itchy mouth", "Food allergy"] },
  "kodomo-zensoku-hai": { ja: ["ぜんそく", "子どものせき", "吸入薬"], en: ["Asthma", "Cough in children", "Inhalers"] },
  "tamago-kanetsu": { ja: ["卵アレルギー", "食物アレルギー", "アレルギー検査"], en: ["Egg allergy", "Food allergy", "Allergy testing"] },
  "allergy-chiryo-shinka": { ja: ["ぜんそく", "アトピー性皮膚炎", "舌下免疫療法"], en: ["Asthma", "Atopic dermatitis", "Sublingual immunotherapy"] },
  // 肺・呼吸器・アレルギー
  "hai-kousankin": { ja: ["抗酸菌", "肺NTM症"], en: ["Mycobacteria", "NTM lung disease"] },
  "hai-ntm-sho": { ja: ["肺NTM症", "長引くせき", "健診の影"], en: ["NTM lung disease", "Lingering cough", "Shadow on a chest X-ray"] },
  "kyonen-no-allergy-kusuri": { ja: ["花粉症", "アレルギーの薬"], en: ["Hay fever", "Allergy medicine"] },
  "samui-hanamizu": { ja: ["鼻水", "寒さ"], en: ["Runny nose", "Cold weather"] },
  "zensoku-chiryo": { ja: ["ぜんそく", "吸入薬"], en: ["Asthma", "Inhalers"] },

  // 血圧
  "kouatsu-genryou-fuan": { ja: ["高血圧", "血圧の薬", "薬を減らす"], en: ["High blood pressure", "Blood pressure medicine", "Reducing medicine"] },
  "kouatsu-kusuri-tsuzukeru": { ja: ["高血圧", "血圧の薬"], en: ["High blood pressure", "Blood pressure medicine"] },
  "shita-no-ketsuatsu": { ja: ["高血圧", "下の血圧"], en: ["High blood pressure", "Diastolic pressure"] },
  "asa-ketsuatsu-takai": { ja: ["高血圧", "朝の血圧", "早朝高血圧", "家庭血圧"], en: ["High blood pressure", "Morning blood pressure", "Morning hypertension", "Home blood pressure"] },
  "ai-shirabete-jushin": { ja: ["高血圧", "血圧の薬", "AIで調べる"], en: ["High blood pressure", "Blood pressure medicine", "Looking things up with AI"] },
  "katei-ketsuatsu-issho-ni": { ja: ["高血圧", "家庭血圧"], en: ["High blood pressure", "Home blood pressure"] },
  "ketsuatsu-130-asa": { ja: ["高血圧", "家庭血圧", "朝の血圧"], en: ["High blood pressure", "Home blood pressure", "Morning blood pressure"] },
  "ketsuatsu-kosodate-sedai": { ja: ["高血圧", "若い世代の血圧"], en: ["High blood pressure", "Blood pressure in younger adults"] },
  "ketsuatsu-tashizan-kintore": { ja: ["高血圧", "減塩", "筋トレ"], en: ["High blood pressure", "Cutting salt", "Strength training"] },
  "kouatsu-kusuri-fueru": { ja: ["高血圧", "血圧の薬"], en: ["High blood pressure", "Blood pressure medicine"] },
  "koureisha-ketsuatsu-mokuhyou": { ja: ["高血圧", "高齢者の血圧", "ふらつき"], en: ["High blood pressure", "Blood pressure in older adults", "Dizziness"] },

  // コレステロール・尿酸
  "hdl-sagerukata": { ja: ["善玉コレステロール", "HDL", "脂質異常症"], en: ["Good cholesterol", "HDL", "Dyslipidemia"] },
  "hdl-takasugi": { ja: ["善玉コレステロール", "HDL", "健診"], en: ["Good cholesterol", "HDL", "Health checkup"] },
  "ldl-mokuhyou-nichibei": { ja: ["悪玉コレステロール", "LDL", "健診"], en: ["Bad cholesterol", "LDL", "Health checkup"] },
  "purin-tai-yurai": { ja: ["プリン体", "尿酸", "痛風"], en: ["Purines", "Uric acid", "Gout"] },
  "statin-kinniku-houkai": { ja: ["コレステロールの薬", "スタチン", "筋肉痛"], en: ["Cholesterol medicine", "Statins", "Muscle pain"] },
  "tomato-juice-ryouba": { ja: ["コレステロール", "トマトジュース", "食事"], en: ["Cholesterol", "Tomato juice", "Diet"] },
  "tsuufuu-hossa-timing": { ja: ["痛風", "尿酸"], en: ["Gout", "Uric acid"] },
  "yasete-iru-noni-ldl": { ja: ["悪玉コレステロール", "LDL", "コレステロールの薬"], en: ["Bad cholesterol", "LDL", "Cholesterol medicine"] },

  // 糖尿病・生活習慣病
  "hontou-no-chiryou": { ja: ["生活習慣病"], en: ["Lifestyle-related diseases"] },
  "kusuri-yamerarenai": { ja: ["生活習慣病", "薬をやめる"], en: ["Lifestyle-related diseases", "Stopping medicine"] },
  "seikatsu-shukanbyo-gokai": { ja: ["生活習慣病"], en: ["Lifestyle-related diseases"] },
  "tounyoubyou-kankai": { ja: ["糖尿病", "寛解"], en: ["Diabetes", "Remission"] },
  "tounyoubyou-shokuji": { ja: ["糖尿病", "食事"], en: ["Diabetes", "Diet"] },

  // 食事・運動
  "gyunyu-maiasa": { ja: ["牛乳", "食事"], en: ["Milk", "Diet"] },
  "herashitemo-yasenai": { ja: ["ダイエット", "肥満"], en: ["Weight loss", "Obesity"] },
  "hosuu-5000": { ja: ["歩数", "運動"], en: ["Daily steps", "Exercise"] },
  "ichinichi-isshoku-yasenai": { ja: ["ダイエット", "1日1食"], en: ["Weight loss", "One meal a day"] },
  "mainichi-chigau-mono": { ja: ["食事指導", "生活習慣病"], en: ["Dietary advice", "Lifestyle-related diseases"] },
  "chokatsu-asa-tanpaku": { ja: ["朝食", "腸活", "たんぱく質"], en: ["Breakfast", "Gut health", "Protein"] },
  "fuyu-bate-suibun-tanpaku": { ja: ["冬のだるさ", "水分補給", "たんぱく質"], en: ["Winter fatigue", "Hydration", "Protein"] },
  "obaachan-chie-hirou": { ja: ["疲れ", "二日酔い", "民間療法"], en: ["Fatigue", "Hangovers", "Home remedies"] },
  "supplement-mae-kihon": { ja: ["サプリメント", "睡眠", "食事"], en: ["Supplements", "Sleep", "Diet"] },
  "taiju-yori-condition": { ja: ["体重", "筋力", "姿勢"], en: ["Body weight", "Muscle strength", "Posture"] },

  // 健診・検査
  "seijou-no-jouge-fuan": { ja: ["健診", "基準値"], en: ["Health checkup", "Reference ranges"] },
  "tetsu-vitamin-c-ekiden": { ja: ["貧血", "鉄分", "スポーツ"], en: ["Anemia", "Iron", "Sports"] },
  "tumor-marker-checkup": { ja: ["腫瘍マーカー", "健診"], en: ["Tumor markers", "Health checkup"] },
  "usuge-koujousen-tetsu": { ja: ["抜け毛", "甲状腺", "貧血"], en: ["Hair loss", "Thyroid", "Anemia"] },

  // 髪・皮膚
  "alopecia-areata-stress-myth": { ja: ["円形脱毛症", "抜け毛", "ストレス"], en: ["Alopecia areata", "Hair loss", "Stress"] },
  "hair-loss-2-3-months-ago": { ja: ["抜け毛", "休止期脱毛症", "産後の抜け毛"], en: ["Hair loss", "Telogen effluvium", "Hair loss after childbirth"] },
  "circular-hair-loss-differential": { ja: ["円形脱毛症", "抜毛症", "梅毒", "頭皮の病気"], en: ["Alopecia areata", "Trichotillomania", "Syphilis", "Scalp conditions"] },
  "female-hair-loss-collection-tips": { ja: ["女性の薄毛", "抜け毛", "受診のコツ"], en: ["Female hair thinning", "Hair loss", "Tips for your visit"] },
  "female-hair-loss-systemic-signs": { ja: ["女性の薄毛", "多のう胞性卵巣症候群", "鉄不足", "甲状腺"], en: ["Female hair thinning", "PCOS", "Iron deficiency", "Thyroid"] },
  "hair-transplant-medical-rules": { ja: ["薄毛", "AGA", "植毛"], en: ["Hair thinning", "AGA", "Hair transplant"] },
  "severe-alopecia-jak-inhibitors-timing": { ja: ["円形脱毛症", "JAK阻害薬", "新しい治療"], en: ["Alopecia areata", "JAK inhibitors", "New treatments"] },
  "pediatric-alopecia-parents-guide": { ja: ["子どもの円形脱毛症", "円形脱毛症", "学校"], en: ["Alopecia areata in children", "Alopecia areata", "School"] },
  "drug-induced-hair-loss": { ja: ["抜け毛", "薬の副作用", "休止期脱毛症"], en: ["Hair loss", "Medicine side effects", "Telogen effluvium"] },
  "hair-loss-mental-health-support": { ja: ["抜け毛", "薄毛の悩み", "ウィッグ", "心のケア"], en: ["Hair loss", "Worries about thinning hair", "Wigs", "Emotional care"] },

  // 睡眠・休養
  "me-kata-kubi-reset": { ja: ["目の疲れ", "肩こり", "首のこり"], en: ["Eye strain", "Stiff shoulders", "Neck stiffness"] },
  "suimin-kaifukukan": { ja: ["睡眠", "疲れ"], en: ["Sleep", "Fatigue"] },
  "ganbaranai-yojo": { ja: ["養生", "疲れ"], en: ["Self-care", "Fatigue"] },
  "suimin-checklist-7": { ja: ["睡眠", "不眠"], en: ["Sleep", "Insomnia"] },
  "obaachan-chie-yojo": { ja: ["養生", "鼻血", "冷え", "民間療法"], en: ["Self-care", "Nosebleeds", "Feeling cold", "Home remedies"] },

  // 男性の健康（日付未定）
  "loh-chiryo": { ja: ["男性更年期", "LOH症候群"], en: ["Male menopause", "LOH syndrome"] },
  "loh-kizuki": { ja: ["男性更年期", "LOH症候群", "疲れ"], en: ["Male menopause", "LOH syndrome", "Fatigue"] },
};

export const getBlogTags = (slug: string): BlogTags | undefined => BLOG_TAGS[slug];
