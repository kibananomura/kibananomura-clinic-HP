/**
 * 病気の解説ページの挿絵（2026-12-11 所長指示：Museが作った挿絵を Claude が差し込む）。
 * 画像は public/diseases/<slug>-<番号>.jpg。section の見出しのすぐ下に出す。
 * alt は「何の図か」が分かる日本語（画像検索・AIの要約に拾われやすくするため）。
 */
export type DiseaseFigure = {
  section: "pathology" | "tests" | "treatment" | "tip";
  src: string;
  alt: string;
  caption?: string;
  altEn?: string;
  captionEn?: string;
};

export const DISEASE_FIGURES: Record<string, DiseaseFigure[]> = {
  "acute-cystitis": [
    { section: "pathology", src: "/diseases/acute-cystitis-1.jpg", alt: "尿道から細菌が入り、内側が赤く炎症を起こした膀胱の模式図", caption: "細菌が尿道から膀胱に入り込むことで、膀胱に炎症が起こります。", altEn: "Schematic diagram of a bladder inflamed by bacteria entering through the urethra", captionEn: "Cystitis occurs when bacteria enter the bladder through the urethra and cause inflammation." },
  ],
  "acute-low-back-pain": [
    { section: "tip", src: "/diseases/acute-low-back-pain-1.jpg", alt: "ぎっくり腰のあとは安静にし過ぎずできる範囲で普段の生活に戻ること、物を持つときはひざを曲げて体に近づけて持つことの図", caption: "安静にし過ぎるとかえって回復が遅れることがあります。痛みに応じて早期から普段の生活に戻り、物を持ち上げるときはひざを曲げて体に近づけて持ちましょう。", altEn: "Diagram showing not to rest too much after acute low back pain and to bend the knees and hold objects close when lifting", captionEn: "Too much rest can slow recovery. Return to daily life early as pain allows, and when lifting, bend your knees and keep the object close to your body." },
  ],
  "allergic-rhinitis": [
    { section: "pathology", src: "/diseases/allergic-rhinitis-1.jpg", alt: "寝具やカーペットから舞うハウスダストやダニが、鼻の粘膜に触れて症状が出る図", caption: "ハウスダストやダニのフン・死骸等が一年中鼻の粘膜に触れることで起こる、通年性のアレルギー性鼻炎です。", altEn: "Diagram of house dust and mites from bedding and carpets reaching the lining of the nose", captionEn: "Year-round allergic rhinitis is caused by house dust and mite droppings or remains touching the lining of the nose all year." },
  ],
  "appendicitis": [
    { section: "pathology", src: "/diseases/appendicitis-1.jpg", alt: "盲腸から伸びる虫垂に炎症が起こった図", caption: "虫垂は盲腸から伸びる細い袋状の臓器で、ここに炎症が起こった状態が虫垂炎です。", altEn: "Diagram of an inflamed appendix extending from the cecum", captionEn: "The appendix is a thin pouch extending from the cecum; appendicitis is inflammation of this pouch." },
  ],
  "aspiration-pneumonia": [
    { section: "pathology", src: "/diseases/aspiration-pneumonia-1.jpg", alt: "食べ物や飲み物が食道ではなく気管・肺へ誤って入る様子を示す模式図のイラスト", caption: "食べ物・飲み物・唾液等が、本来通るべき食道ではなく誤って気管・肺に入り込む（誤嚥）ことで起こります。", altEn: "Schematic diagram of food and drink going into the trachea and lungs instead of the esophagus", captionEn: "Aspiration pneumonia occurs when food, drink or saliva mistakenly enters the trachea and lungs instead of the esophagus." },
  ],
  "asthma-child": [
    { section: "pathology", src: "/diseases/asthma-child-1.jpg", alt: "小児喘息の症状のきっかけになるダニ・運動・風邪の図", caption: "ダニなどのアレルゲンや、運動、風邪が症状のきっかけになることがあります。", altEn: "Diagram of common triggers of childhood asthma: mites, exercise and colds", captionEn: "Allergens such as mites, exercise and colds can trigger symptoms." },
  ],
  "atheroma": [
    { section: "pathology", src: "/diseases/atheroma-1.jpg", alt: "皮膚の下に袋ができ表面に小さな開口部がある粉瘤の断面図", caption: "皮膚の下に袋状になり、角質や皮脂が少しずつ蓄積していきます。表面中央に小さな黒い点（開口部）があるのが特徴です。", altEn: "Cross-section diagram of an epidermoid cyst: a sac under the skin with a small opening at the surface", captionEn: "A sac forms under the skin and slowly fills with keratin and sebum. A small black dot (opening) in the center is typical." },
  ],
  "atopic-dermatitis": [
    { section: "pathology", src: "/diseases/atopic-dermatitis-1.jpg", alt: "皮膚のバリアをレンガの壁にたとえ、すき間から小さな粒が入り込む様子の図", caption: "皮膚のバリア機能の低下とアレルギー体質を背景に、かゆみを伴う湿疹を繰り返します。", altEn: "Diagram comparing the skin barrier to a brick wall, with small particles getting in through gaps", captionEn: "Against a background of a weakened skin barrier and an allergic tendency, itchy eczema keeps coming back." },
  ],
  "atrial-fibrillation": [
    { section: "pathology", src: "/diseases/atrial-fibrillation-1.jpg", alt: "心臓の上側の部屋（心房）が小刻みに震え、脈が不規則に乱れる図", caption: "心房細動では、心房が小刻みに不規則に震えるように動き、脈が乱れます。心房内で血液がよどむと血栓ができやすくなります。", altEn: "Diagram of the upper chambers of the heart (atria) quivering and the pulse becoming irregular", captionEn: "In atrial fibrillation the atria quiver rapidly and irregularly, making the pulse irregular. Blood pooling in the atria makes clots more likely." },
  ],
  "bacterial-food-poisoning": [
    { section: "tip", src: "/diseases/bacterial-food-poisoning-1.jpg", alt: "フライパンでお肉の中心までしっかり加熱する予防のイメージの図", caption: "予防の基本は、お肉の中心までしっかり加熱すること（中心温度75℃で1分以上）です。", altEn: "Illustration of cooking meat in a frying pan until the center is fully cooked", captionEn: "The basic prevention is to cook meat through to the center (at least 1 minute at a core temperature of 75°C)." },
  ],
  "bowel-obstruction": [
    { section: "pathology", src: "/diseases/bowel-obstruction-1.jpg", alt: "腸の一部が塞がって内容物が通らなくなる腸閉塞の図", caption: "腸閉塞は腸の一部が塞がり、内容物が先へ進めなくなった状態です。", altEn: "Diagram of bowel obstruction: part of the intestine blocked so contents cannot pass", captionEn: "Bowel obstruction is when part of the intestine is blocked and its contents cannot move forward." },
  ],
  "bph": [
    { section: "pathology", src: "/diseases/bph-1.jpg", alt: "膀胱の出口で大きくなった前立腺が尿道を細くしているイラスト", caption: "前立腺が大きくなると、尿の通り道が細くなります。", altEn: "Illustration of an enlarged prostate at the bladder outlet narrowing the urethra", captionEn: "When the prostate enlarges, the passage for urine becomes narrower." },
  ],
  "bronchitis": [
    { section: "pathology", src: "/diseases/bronchitis-1.jpg", alt: "気管支の粘膜に炎症が起きてせきが出るしくみの図", caption: "気管支炎では気管支の粘膜に炎症が起き、せきやたんが出ます。", altEn: "Diagram of bronchitis: inflamed lining of the bronchi causing cough", captionEn: "In bronchitis the lining of the bronchi becomes inflamed, causing cough and phlegm." },
  ],
  "burns": [
    { section: "pathology", src: "/diseases/burns-1.jpg", alt: "やけどの深さがI度・II度・III度に分かれる皮膚の断面図", caption: "やけどは損傷の深さによってI度・II度・III度に分類されます。", altEn: "Cross-section diagram of the skin showing burns classified by depth as first, second and third degree", captionEn: "Burns are classified as first, second or third degree according to the depth of the damage." },
  ],
  "cancer-consultation": [
    { section: "tests", src: "/diseases/cancer-consultation-1.jpg", alt: "がんの心配を相談し、検査をして、必要なら専門の病院へ紹介する流れの図", caption: "気になる症状や検診の結果は、まず相談し、必要な検査を経て、専門の病院への紹介につなげます。", altEn: "Diagram of the flow from talking about cancer concerns, to tests, to referral to a specialist hospital if needed", captionEn: "Concerning symptoms or screening results start with a consultation, go through the necessary tests, and lead to referral to a specialist hospital." },
  ],
  "cat-scratch-disease": [
    { section: "pathology", src: "/diseases/cat-scratch-disease-1.jpg", alt: "猫にひっかかれたあと、首や脇の下のリンパ節が腫れる経過の図", caption: "猫にひっかかれたり咬まれたりした数週間後に、近くのリンパ節が腫れてくることがあります。", altEn: "Diagram of lymph nodes in the neck and armpit swelling after a cat scratch", captionEn: "A few weeks after a cat scratch or bite, nearby lymph nodes can become swollen." },
  ],
  "cellulitis": [
    { section: "pathology", src: "/diseases/cellulitis-1.jpg", alt: "小さな傷から細菌が皮膚の奥に入り、赤みが広がる蜂窩織炎のしくみの図", caption: "小さな傷やひび割れから細菌が皮膚の深い層に入り込み、赤み・腫れ・熱感がじわじわ広がっていきます。", altEn: "Diagram of cellulitis: bacteria entering deep skin layers through a small wound and redness spreading", captionEn: "Bacteria enter the deeper layers of the skin through a small wound or crack, and redness, swelling and warmth gradually spread." },
  ],
  "cholecystitis": [
    { section: "pathology", src: "/diseases/cholecystitis-1.jpg", alt: "胆石が胆のうの出口に詰まり、胆のうが赤く腫れて炎症を起こしている様子を示す模式図", caption: "胆石が胆のうの出口をふさぐなどして、胆のうに炎症が起こった状態です（模式図）。", altEn: "Schematic diagram of a gallstone blocking the outlet of a swollen, inflamed gallbladder", captionEn: "Cholecystitis is inflammation of the gallbladder, often because a gallstone blocks its outlet (schematic)." },
  ],
  "chronic-kidney-disease": [
    { section: "pathology", src: "/diseases/chronic-kidney-disease-1.jpg", alt: "左右の腎臓と、フィルターのように働く腎臓のイメージの図", caption: "慢性腎臓病は、腎臓の機能が慢性的に低下した状態、または尿にたんぱくが漏れ出る状態が3か月以上続く状態です。", altEn: "Illustration of both kidneys working like filters", captionEn: "Chronic kidney disease means reduced kidney function or protein leaking into the urine for 3 months or longer." },
  ],
  "common-cold": [
    { section: "pathology", src: "/diseases/common-cold-1.jpg", alt: "鼻からのどにかけての上気道にウイルス感染が起こる図", caption: "風邪の多くはウイルス感染が原因で、鼻からのどにかけての粘膜に炎症が起こります。", altEn: "Diagram of a viral infection of the upper airway from the nose to the throat", captionEn: "Most colds are caused by viruses that inflame the lining from the nose to the throat." },
  ],
  "community-acquired-pneumonia": [
    { section: "tests", src: "/diseases/community-acquired-pneumonia-1.jpg", alt: "胸部X線写真と血液検査の試験管のイラスト", caption: "肺炎の確認には、胸部X線検査や血液検査などを行います。", altEn: "Illustration of a chest X-ray and blood test tubes", captionEn: "Pneumonia is checked with tests such as a chest X-ray and blood tests." },
  ],
  "constipation": [
    { section: "treatment", src: "/diseases/constipation-1.jpg", alt: "便秘症の生活習慣の基本である水分・食物繊維・運動の図", caption: "水分・食物繊維の摂取、適度な運動、排便習慣の見直しがまず基本となります。", altEn: "Diagram of the basics for constipation: fluids, dietary fiber and exercise", captionEn: "The first basics are getting enough fluid and fiber, moderate exercise, and reviewing your bowel habits." },
  ],
  "covid-19": [
    { section: "pathology", src: "/diseases/covid-19-1.jpg", alt: "新型コロナウイルス感染症で、のどの痛みや咳が出るイメージの図", caption: "発熱・のどの痛み・咳・倦怠感など、かぜに似た症状が中心です。", altEn: "Illustration of COVID-19 causing a sore throat and cough", captionEn: "The main symptoms resemble a cold: fever, sore throat, cough and fatigue." },
  ],
  "diverticulosis": [
    { section: "pathology", src: "/diseases/diverticulosis-1.jpg", alt: "大腸の壁の一部が袋状に突出した憩室の図", caption: "大腸の壁の一部が外側に袋状に突出した状態（憩室）が複数できることを指します。", altEn: "Diagram of diverticula: pouches bulging outward from the wall of the large intestine", captionEn: "Diverticulosis means several pouches (diverticula) bulging outward from the wall of the large intestine." },
  ],
  "dysautonomia": [
    { section: "pathology", src: "/diseases/dysautonomia-1.jpg", alt: "交感神経と副交感神経のバランスが乱れる自律神経の図", caption: "交感神経と副交感神経のバランスが乱れることで、めまい・動悸・頭痛・倦怠感など多彩な症状が出ると考えられています。", altEn: "Diagram of the autonomic nervous system with the sympathetic and parasympathetic nerves out of balance", captionEn: "An imbalance between the sympathetic and parasympathetic nerves is thought to cause a wide range of symptoms such as dizziness, palpitations, headache and fatigue." },
  ],
  "dyslipidemia": [
    { section: "pathology", src: "/diseases/dyslipidemia-1.jpg", alt: "血管の壁に脂質が溜まり血管の中が狭くなる様子の図", caption: "自覚症状がないまま、血管の壁に脂質が溜まり、動脈硬化が進んでいきます。", altEn: "Diagram of lipids building up in the blood vessel wall and narrowing the vessel", captionEn: "Without any symptoms, lipids build up in the vessel wall and atherosclerosis progresses." },
  ],
  "fatty-liver-disease": [
    { section: "pathology", src: "/diseases/fatty-liver-disease-1.jpg", alt: "肝臓の中に脂肪の粒がたまった脂肪肝のイメージの図", caption: "脂肪肝は、肝臓に脂肪が過剰に蓄積した状態です。自覚症状はほとんどありません。", altEn: "Illustration of a fatty liver with fat droplets inside", captionEn: "Fatty liver is a build-up of excess fat in the liver. It usually causes almost no symptoms." },
  ],
  "gallstones": [
    { section: "pathology", src: "/diseases/gallstones-1.jpg", alt: "胆のうの中に複数の胆石が入っている様子を示す模式図", caption: "胆のうの中にできた石が胆石です（模式図）。", altEn: "Schematic diagram of several gallstones inside the gallbladder", captionEn: "Gallstones are stones that form inside the gallbladder (schematic)." },
  ],
  "gastritis": [
    { section: "pathology", src: "/diseases/gastritis-1.jpg", alt: "胃の内側の粘膜に炎症が起きている図", caption: "胃炎は胃の内側の粘膜に炎症が起きた状態です。", altEn: "Diagram of inflammation in the inner lining of the stomach", captionEn: "Gastritis is inflammation of the inner lining of the stomach." },
  ],
  "gastroenteritis": [
    { section: "pathology", src: "/diseases/gastroenteritis-1.jpg", alt: "胃腸炎で腸の粘膜に炎症が起きている図", caption: "胃腸炎は胃や腸の粘膜に炎症が起き、下痢や嘔吐などを起こします。", altEn: "Diagram of gastroenteritis with inflammation in the intestinal lining", captionEn: "Gastroenteritis is inflammation of the lining of the stomach or intestines, causing diarrhea, vomiting and more." },
  ],
  "h-pylori": [
    { section: "pathology", src: "/diseases/h-pylori-1.jpg", alt: "胃の内側の粘膜にピロリ菌がついている様子の図", caption: "ピロリ菌は胃に感染する細菌で、慢性胃炎・胃潰瘍・胃がんのリスク要因として知られています。", altEn: "Diagram of H. pylori bacteria on the inner lining of the stomach", captionEn: "H. pylori is a bacterium that infects the stomach and is known as a risk factor for chronic gastritis, stomach ulcers and stomach cancer." },
  ],
  "hay-fever": [
    { section: "pathology", src: "/diseases/hay-fever-1.jpg", alt: "スギの木から飛んだ花粉が鼻や目に届き、くしゃみや鼻水が出る図", caption: "花粉に対するアレルギー反応で、くしゃみ・鼻水・鼻づまり・目のかゆみ等が起こります。", altEn: "Diagram of cedar pollen reaching the nose and eyes and causing sneezing and runny nose", captionEn: "An allergic reaction to pollen causes sneezing, runny nose, blocked nose, itchy eyes and more." },
  ],
  "headache": [
    { section: "pathology", src: "/diseases/headache-1.jpg", alt: "片頭痛・緊張型頭痛・群発頭痛の3つのタイプの痛み方の違いを示す図", caption: "片頭痛は片側の脈打つ痛み、緊張型頭痛は頭全体の締め付け、群発頭痛は片側の目の奥の激しい痛みが特徴です。", altEn: "Diagram of how migraine, tension-type headache and cluster headache hurt differently", captionEn: "Migraine is a throbbing pain on one side, tension-type headache a tight band around the whole head, and cluster headache a severe pain behind one eye." },
  ],
  "heart-failure": [
    { section: "pathology", src: "/diseases/heart-failure-1.jpg", alt: "心臓のポンプ機能が低下して全身に十分な血液を送れなくなり、息切れや足のむくみが出る心不全のしくみの図", caption: "心不全は心臓のポンプ機能が低下し、全身に十分な血液を送れなくなった状態です。階段や坂道での息切れ、足のむくみは代表的なサインです。", altEn: "Diagram of heart failure: a weakened heart pump that cannot send enough blood, causing breathlessness and leg swelling", captionEn: "Heart failure is when the heart's pumping power falls and it cannot send enough blood around the body. Breathlessness on stairs or slopes and swollen legs are typical signs." },
  ],
  "heat-stroke": [
    { section: "pathology", src: "/diseases/heat-stroke-1.jpg", alt: "暑さで体温調節が追いつかず、体内に熱がこもる熱中症のしくみの図", caption: "高温多湿な環境では体温の調節が追いつかなくなり、体内に熱がこもってしまいます。", altEn: "Diagram of heat stroke: the body cannot keep up with cooling and heat builds up inside", captionEn: "In hot, humid conditions, the body's temperature control cannot keep up and heat builds up inside." },
  ],
  "herpes-labialis": [
    { section: "pathology", src: "/diseases/herpes-labialis-1.jpg", alt: "唇の周りに小さな水ぶくれがまとまってできた図", caption: "口唇ヘルペスでは、唇やその周囲に小さな水ぶくれがまとまって現れます。", altEn: "Illustration of a cluster of small blisters around the lips", captionEn: "With cold sores (herpes labialis), clusters of small blisters appear on or around the lips." },
  ],
  "human-metapneumovirus-infection": [
    { section: "pathology", src: "/diseases/human-metapneumovirus-infection-1.jpg", alt: "春に流行しやすく咳・鼻水を起こすヒトメタニューモウイルス感染症の図", caption: "ヒトメタニューモウイルスは春に流行しやすく、発熱・咳・鼻水を起こします。", altEn: "Illustration of human metapneumovirus infection, which tends to spread in spring and causes cough and runny nose", captionEn: "Human metapneumovirus tends to spread in spring and causes fever, cough and a runny nose." },
  ],
  "hypertension": [
    { section: "pathology", src: "/diseases/hypertension-1.jpg", alt: "血圧が高い状態が続くと血管の壁が厚く硬くなるしくみの図", caption: "血圧が高い状態が続くと、血管の壁に負担がかかり、厚く硬くなっていきます。", altEn: "Diagram of how persistently high blood pressure thickens and stiffens the blood vessel wall", captionEn: "When blood pressure stays high, the vessel wall is strained and gradually becomes thicker and stiffer." },
  ],
  "hyperuricemia-gout": [
    { section: "pathology", src: "/diseases/hyperuricemia-gout-1.jpg", alt: "足の親指の付け根の関節に尿酸の結晶がたまる図", caption: "尿酸値が高い状態が続くと関節内に尿酸の結晶がたまり、足の親指の付け根などに痛風発作を起こすことがあります。", altEn: "Diagram of uric acid crystals collecting in the joint at the base of the big toe", captionEn: "When uric acid stays high, crystals collect in the joints and can trigger gout attacks, for example at the base of the big toe." },
  ],
  "ibs": [
    { section: "pathology", src: "/diseases/ibs-1.jpg", alt: "脳と腸が互いに影響し合う脳腸相関の図", caption: "脳と腸が互いに影響し合う「脳腸相関」という仕組みの乱れが背景にあると考えられています。", altEn: "Diagram of the brain and gut influencing each other (the brain-gut connection)", captionEn: "A disturbance in the brain-gut connection, in which the brain and gut affect each other, is thought to lie behind it." },
  ],
  "impetigo": [
    { section: "pathology", src: "/diseases/impetigo-1.jpg", alt: "かいた手からとびひが次々と広がるしくみの図", caption: "かいた手で他の部位を触ることで、とびひは次々と広がります。", altEn: "Diagram of impetigo spreading from a scratching hand", captionEn: "Impetigo spreads when a hand that has scratched the sores touches other parts of the body." },
  ],
  "influenza": [
    { section: "pathology", src: "/diseases/influenza-1.jpg", alt: "インフルエンザで高熱が出て布団で休むイメージの図", caption: "インフルエンザでは、38℃以上の急な発熱や強い倦怠感が現れることが多くあります。", altEn: "Illustration of resting in bed with a high fever from influenza", captionEn: "Influenza often brings a sudden fever of 38°C or higher and strong fatigue." },
  ],
  "ingrown-nail": [
    { section: "pathology", src: "/diseases/ingrown-nail-1.jpg", alt: "爪の端が皮膚に食い込む様子と、角を残して四角く切った爪の図", caption: "爪は指の先端より少し長めに、角を残して四角く切ることが勧められます。", altEn: "Diagram of a nail edge digging into the skin and a nail cut straight across with the corners left", captionEn: "It is recommended to cut nails straight across, slightly longer than the fingertip, leaving the corners." },
  ],
  "insect-bites": [
    { section: "pathology", src: "/diseases/insect-bites-1.jpg", alt: "蚊は刺されてすぐ、ブユはあとからかゆみや腫れが出るなど、虫の種類で症状の出方が違う図", caption: "虫刺されは、刺す虫の種類によって症状の出方が大きく異なります。蚊はすぐかゆみが出ることが多く、ブユは半日〜1日後に強いかゆみ・腫れが遅れて出ることがあります。", altEn: "Diagram showing how symptoms differ by insect: mosquito bites itch right away, black fly bites itch and swell later", captionEn: "Insect bites vary greatly by insect. Mosquito bites usually itch right away, while black fly bites can cause strong itching and swelling half a day to a day later." },
  ],
  "insomnia": [
    { section: "pathology", src: "/diseases/insomnia-1.jpg", alt: "夜、ベッドで目を開けて眠れずにいる人と、窓の外の月・星、目覚まし時計のイラスト", caption: "不眠症では、寝つきが悪い、夜中に目が覚めるなどの症状が続きます。", altEn: "Illustration of a person lying awake in bed at night with the moon outside and an alarm clock", captionEn: "With insomnia, problems such as trouble falling asleep or waking during the night continue." },
  ],
  "iron-deficiency-anemia": [
    { section: "pathology", src: "/diseases/iron-deficiency-anemia-1.jpg", alt: "体内の鉄が不足し、ヘモグロビンが十分に作れなくなるしくみの図", caption: "体内の鉄が不足すると、酸素を運ぶヘモグロビンが十分に作れなくなり、疲れやすさや息切れなどの症状が出ます。", altEn: "Diagram of how a lack of iron in the body means not enough hemoglobin can be made", captionEn: "When the body runs short of iron, it cannot make enough of the oxygen-carrying hemoglobin, causing tiredness and shortness of breath." },
  ],
  "knee-osteoarthritis": [
    { section: "pathology", src: "/diseases/knee-osteoarthritis-1.jpg", alt: "膝関節のクッションである軟骨がすり減って関節の隙間が狭くなり、階段の上り下りで痛む変形性膝関節症の図", caption: "膝関節のクッションの役割をする軟骨がすり減ることで、痛みや動かしにくさが生じます。階段の上り下りで痛むことが多くみられます。", altEn: "Diagram of knee osteoarthritis: worn cartilage narrowing the joint space and pain on stairs", captionEn: "When the cartilage that cushions the knee wears away, pain and stiffness appear. Pain on going up and down stairs is common." },
  ],
  "legionellosis": [
    { section: "tip", src: "/diseases/legionellosis-1.jpg", alt: "加湿器のタンクに新しい水を入れ替える様子のイラスト", caption: "家庭では、加湿器の水を毎日入れ替え、タンクをこまめに洗うことが予防の基本です。", altEn: "Illustration of refilling a humidifier tank with fresh water", captionEn: "At home, change the humidifier water every day and wash the tank often; this is the basis of prevention." },
  ],
  "lipoma": [
    { section: "pathology", src: "/diseases/lipoma-1.jpg", alt: "皮膚の下に薄い被膜に包まれた柔らかい脂肪のかたまりがある脂肪腫の断面図", caption: "成熟した脂肪細胞が薄い被膜に包まれてできる柔らかいしこりで、皮膚がドーム状に盛り上がります。", altEn: "Cross-section diagram of a lipoma: a soft lump of fat wrapped in a thin capsule under the skin", captionEn: "A lipoma is a soft lump of mature fat cells wrapped in a thin capsule, raising the skin into a dome." },
  ],
  "lumbar-spinal-stenosis": [
    { section: "pathology", src: "/diseases/lumbar-spinal-stenosis-1.jpg", alt: "腰の脊柱管が狭くなり神経が圧迫されて、足のしびれが出るしくみの図", caption: "背骨の中の神経の通り道（脊柱管）が狭くなると、神経が圧迫され、歩くと足のしびれや痛みが出やすくなります。", altEn: "Diagram of lumbar spinal stenosis: a narrowed spinal canal pressing on nerves and causing leg numbness", captionEn: "When the nerve passage in the spine (spinal canal) narrows, nerves are compressed and walking tends to bring numbness or pain in the legs." },
  ],
  "meniere-disease": [
    { section: "pathology", src: "/diseases/meniere-disease-1.jpg", alt: "内耳に内リンパ液が過剰に溜まってむくむメニエール病のしくみの図", caption: "内耳を満たす内リンパ液が過剰に溜まってむくんだ状態になることで、めまいや難聴・耳鳴りが繰り返し起こります。", altEn: "Diagram of Ménière's disease: excess fluid (endolymph) building up and swelling the inner ear", captionEn: "When too much endolymph builds up and the inner ear swells, dizziness, hearing loss and ringing in the ears occur repeatedly." },
  ],
  "mycoplasma-pneumonia": [
    { section: "pathology", src: "/diseases/mycoplasma-pneumonia-1.jpg", alt: "長引く乾いた咳が特徴のマイコプラズマ肺炎の図", caption: "マイコプラズマ肺炎では、しつこい乾いた咳が長く続くことが特徴です。", altEn: "Illustration of mycoplasma pneumonia, marked by a long-lasting dry cough", captionEn: "Mycoplasma pneumonia is marked by a stubborn dry cough that lasts a long time." },
  ],
  "orthostatic-hypotension": [
    { section: "pathology", src: "/diseases/orthostatic-hypotension-1.jpg", alt: "立ち上がったときに血圧が下がってふらつく起立性低血圧の図", caption: "急に立ち上がると血圧が大きく下がり、めまい・ふらつき・目の前が暗くなる感じが起こることがあります。", altEn: "Diagram of orthostatic hypotension: blood pressure falling and lightheadedness on standing up", captionEn: "Standing up suddenly can make blood pressure drop sharply, causing dizziness, unsteadiness or blacking out." },
  ],
  "osteoporosis": [
    { section: "pathology", src: "/diseases/osteoporosis-1.jpg", alt: "骨の量が減り、中の網目状の構造がもろくなる骨粗鬆症の図", caption: "骨粗鬆症では骨密度が減り、骨の中の構造がもろくなることで、骨折しやすくなります。痛みがないまま進むことが特徴です。", altEn: "Diagram of osteoporosis: less bone, with the inner mesh-like structure becoming fragile", captionEn: "In osteoporosis, bone density falls and the inner structure becomes fragile, making fractures more likely. It typically progresses without pain." },
  ],
  "overactive-bladder": [
    { section: "pathology", src: "/diseases/overactive-bladder-1.jpg", alt: "膀胱が自分の意思と関係なく縮もうとして、強い尿意が起こる様子の模式図", caption: "過活動膀胱では、急に強い尿意が起こり我慢が難しくなることがあります。", altEn: "Schematic of the bladder squeezing on its own, causing a sudden strong urge to urinate", captionEn: "With overactive bladder, a sudden strong urge to urinate can be hard to hold back." },
  ],
  "pulmonary-ntm": [
    { section: "tip", src: "/diseases/pulmonary-ntm-1.jpg", alt: "シャワーヘッドの清掃、加湿器、マスクをつけての土いじりを示すイラスト", caption: "浴室の換気・清掃、シャワーヘッドや加湿器のこまめな手入れ、土いじりの際のマスク着用で、菌を吸い込む機会を減らせます。", altEn: "Illustration of cleaning a shower head, a humidifier, and gardening while wearing a mask", captionEn: "Ventilating and cleaning the bathroom, caring for shower heads and humidifiers, and wearing a mask when gardening reduce the chance of breathing in the bacteria." },
  ],
  "reflux-esophagitis": [
    { section: "pathology", src: "/diseases/reflux-esophagitis-1.jpg", alt: "胃の内容物が食道に逆流するしくみの図", caption: "胃の内容物（胃酸など）が食道に逆流し、食道の粘膜に炎症を起こす状態です。", altEn: "Diagram of stomach contents flowing back into the esophagus", captionEn: "Reflux esophagitis is when stomach contents such as acid flow back into the esophagus and inflame its lining." },
  ],
  "renal-anemia": [
    { section: "pathology", src: "/diseases/renal-anemia-1.jpg", alt: "腎臓から骨髄への指令が弱くなり、赤血球が作られにくくなる図", caption: "慢性腎臓病が進むと、血液を作るよう骨髄に指令を出すホルモンの分泌が低下し、鉄が十分にあっても赤血球が作られにくくなります。", altEn: "Diagram of weaker signals from the kidneys to the bone marrow, so fewer red blood cells are made", captionEn: "As chronic kidney disease progresses, less of the hormone that tells the bone marrow to make blood is produced, so red blood cells are made less easily even with enough iron." },
  ],
  "rsv-infection": [
    { section: "pathology", src: "/diseases/rsv-infection-1.jpg", alt: "RSウイルスで乳児の細気管支が狭くなるしくみの図", caption: "乳児では細気管支に炎症が起こり、呼吸が苦しくなることがあります。", altEn: "Diagram of RSV narrowing the small airways (bronchioles) of an infant", captionEn: "In infants, RSV can inflame the bronchioles and make breathing difficult." },
  ],
  "sinusitis": [
    { section: "pathology", src: "/diseases/sinusitis-1.jpg", alt: "頬や額の副鼻腔に炎症が起こる副鼻腔炎の場所の図", caption: "鼻の奥から頬・額にかけて広がる空洞（副鼻腔）に炎症が起こる病気です。", altEn: "Diagram of the sinuses in the cheeks and forehead where sinusitis occurs", captionEn: "Sinusitis is inflammation of the air spaces (sinuses) that extend from behind the nose to the cheeks and forehead." },
  ],
  "streptococcal-pharyngitis": [
    { section: "pathology", src: "/diseases/streptococcal-pharyngitis-1.jpg", alt: "溶連菌感染症の強いのどの痛みとイチゴ舌の図", caption: "溶連菌感染症では強いのどの痛みが起こり、イチゴ舌を伴うことがあります。", altEn: "Illustration of strep throat: a sore throat and strawberry tongue", captionEn: "Strep throat causes a severe sore throat and may come with a strawberry tongue." },
  ],
  "terminal-ileitis": [
    { section: "pathology", src: "/diseases/terminal-ileitis-1.jpg", alt: "炎症が回腸末端だけにある場合と、盲腸にも広がる場合を正面から比べた模式図（赤みが炎症の範囲）", caption: "回腸末端炎は、小腸の末端（回腸末端）に炎症の所見が見られる状態を指す言葉です。炎症が回腸末端だけにとどまることも、盲腸まで広がること（回盲部炎）もあります。", altEn: "Front-view diagram comparing inflammation limited to the terminal ileum with inflammation that also involves the cecum (red shows the inflamed area)", captionEn: "Terminal ileitis is a term for findings of inflammation at the end of the small intestine (the terminal ileum). The inflammation may stay in the terminal ileum or spread to the cecum (ileocecal inflammation)." },
  ],
  "thyroid": [
    { section: "pathology", src: "/diseases/thyroid-1.jpg", alt: "首の前側にある甲状腺の場所と、ホルモンが全身に広がるイメージの図", caption: "甲状腺は首の前側にあり、働きが過剰または不足すると全身にさまざまな症状が出ることがあります。", altEn: "Diagram of the thyroid at the front of the neck and its hormones reaching the whole body", captionEn: "The thyroid sits at the front of the neck; when it works too much or too little, symptoms can appear throughout the body." },
  ],
  "tick-bite-sfts": [
    { section: "tip", src: "/diseases/tick-bite-sfts-1.jpg", alt: "長袖・長ズボンで草むらに入り、屋外活動の後は体を確認するマダニ予防の図", caption: "草むら・畑・山林に入る際は長袖・長ズボンを着用し、屋外活動の後は体を確認しましょう。刺されないことが最大の予防策です。", altEn: "Illustration of tick prevention: long sleeves and long trousers in grass, and checking the body after outdoor activities", captionEn: "Wear long sleeves and long trousers in grass, fields and woods, and check your body after being outdoors. Avoiding bites is the best prevention." },
  ],
  "tinea-pedis": [
    { section: "pathology", src: "/diseases/tinea-pedis-1.jpg", alt: "足の指の間や裏に白癬菌が感染する足白癬（水虫）の図", caption: "白癬菌というカビが足の皮膚に感染し、指の間や足の裏などに症状が出ます。", altEn: "Diagram of athlete's foot (tinea pedis): a fungal infection between the toes and on the sole", captionEn: "Athlete's foot is a skin infection by a fungus called Trichophyton, causing symptoms between the toes and on the soles." },
  ],
  "ureteral-stone": [
    { section: "pathology", src: "/diseases/ureteral-stone-1.jpg", alt: "腎臓から膀胱へつながる尿管に結石が詰まり、尿の流れが止まっている模式図", caption: "結石が尿管に詰まると、尿の通り道がふさがれて腎臓に尿がたまります。", altEn: "Schematic diagram of a stone blocking the ureter between the kidney and the bladder", captionEn: "When a stone gets stuck in the ureter, urine cannot pass and backs up into the kidney." },
  ],
  "vasovagal-syncope": [
    { section: "pathology", src: "/diseases/vasovagal-syncope-1.jpg", alt: "心拍がゆっくりになり血管が広がって、脳への血流が一時的に減るしくみの図", caption: "迷走神経が刺激されると、血管が広がり心拍数も低下して、一時的に脳への血流が不足します。", altEn: "Diagram of the heart rate slowing and blood vessels widening, briefly reducing blood flow to the brain", captionEn: "When the vagus nerve is stimulated, blood vessels widen and the heart rate falls, briefly reducing blood flow to the brain." },
  ],
  "viral-gastroenteritis": [
    { section: "treatment", src: "/diseases/viral-gastroenteritis-1.jpg", alt: "手洗いと、経口補水液を少量ずつこまめに飲む家庭ケアの図", caption: "ウイルスそのものに効く薬はなく、脱水を防ぐため経口補水液を少量ずつ、こまめに飲むことが治療の中心です。吐物・便の処理時の手洗い・消毒も大切です。", altEn: "Illustration of home care: handwashing and sipping oral rehydration solution little and often", captionEn: "There is no medicine that acts on the virus itself; the main treatment is sipping oral rehydration solution little and often to prevent dehydration. Washing hands and disinfecting after handling vomit or stool is also important." },
  ],
  "wound-care": [
    { section: "treatment", src: "/diseases/wound-care-1.jpg", alt: "傷を水道水でしっかり洗い、保護材で覆う初期対応の図", caption: "感染予防には、まず水道水でしっかり洗うことが大切です。", altEn: "Diagram of first aid: washing a wound well with tap water and covering it with a dressing", captionEn: "To prevent infection, the first step is to wash the wound well with tap water." },
  ],
  "diabetes": [
    { section: "pathology", src: "/diseases/diabetes-1.jpg", alt: "インスリンが細胞の入口に働いて糖が細胞へ入るしくみと、働きが弱いと糖が血液に残るしくみを左右に並べた図", caption: "インスリンの働きが低下すると、糖が細胞へ入りにくくなり、血液の中に残って血糖値が高くなります。", altEn: "Side-by-side diagram: insulin opens the cell's entrance so sugar moves in from the blood, and when insulin works poorly the sugar stays in the blood", captionEn: "When insulin works poorly, sugar has trouble entering cells and stays in the blood, raising blood sugar." },
  ],
  "chronic-cystitis": [
    { section: "tests", src: "/diseases/chronic-cystitis-1.jpg", alt: "尿検査の容器と、下腹部にプローブを当てて膀胱を画面に映す超音波検査の図", caption: "繰り返す場合は、尿検査に加えて背景の評価を行います。", altEn: "A urine sample cup and an ultrasound probe placed on the lower abdomen showing the bladder on the screen", captionEn: "When cystitis keeps coming back, a urine test and an evaluation of the underlying cause are done." },
  ],
  "stomatitis": [
    { section: "pathology", src: "/diseases/stomatitis-1.jpg", alt: "下唇の内側の粘膜にできた、白っぽい丸い浅いくぼみと赤いふちの口内炎の図", caption: "アフタ性口内炎では、頬の内側や唇の裏、舌の縁などに、境界のはっきりした浅い潰瘍ができます。", altEn: "A mouth ulcer on the inner lower lip: a round, shallow whitish sore with a red rim", captionEn: "In aphthous stomatitis, shallow, well-defined sores form inside the cheeks or lips or on the edge of the tongue." },
  ],
  "ischemic-colitis": [
    { section: "pathology", src: "/diseases/ischemic-colitis-1.jpg", alt: "お腹の中の大腸のうち、体の左側の大腸への血流が弱まり赤く炎症を起こす図", caption: "大腸の血流が一時的に不足すると、粘膜に炎症や潰瘍が生じることがあります。", altEn: "The large intestine seen from the front, with the left side of the colon inflamed because its blood flow is reduced", captionEn: "When blood flow to the colon drops temporarily, the lining can become inflamed or ulcerated." },
  ],
  "herpes-zoster": [
    { section: "pathology", src: "/diseases/herpes-zoster-1.jpg", alt: "背中から脇腹を通ってお腹の前まで、体の片側だけに帯状に発疹が出る帯状疱疹の図（背中側と前側）", caption: "帯状疱疹では、体の片側に神経の走行に沿って帯状に発疹が現れます。", altEn: "Shingles rash in a band on one side of the trunk, from the back around the flank to the front (back and front views)", captionEn: "In shingles, a band-shaped rash appears on one side of the body along a nerve." },
  ],
  "angina-ischemic-heart-disease": [
    { section: "pathology", src: "/diseases/angina-ischemic-heart-disease-1.jpg", alt: "心臓の表面を走る冠動脈の内側が狭くなった所と、階段で胸を押さえる人の図", caption: "冠動脈が狭くなると心臓の筋肉に十分な血液が届かなくなり、坂道や階段で胸が締め付けられるような違和感が出ることがあります。", altEn: "A coronary artery on the heart's surface narrowed from the inside, and a person holding their chest while climbing stairs", captionEn: "When a coronary artery narrows, the heart muscle does not get enough blood, and chest tightness may appear on slopes or stairs." },
  ],
  "urticaria": [
    { section: "pathology", src: "/diseases/urticaria-1.jpg", alt: "腕の皮膚に淡いピンク色の膨疹が出て、多くは24時間以内に跡形なく消えることを示す図", caption: "かゆみを伴う紅斑・膨疹が、多くは24時間以内に跡形なく消えることを繰り返すのが特徴です。", altEn: "Pale pink wheals on the skin of an arm that, in most cases, disappear within 24 hours", captionEn: "Itchy red patches and wheals repeatedly appear and, in most cases, disappear without a trace within 24 hours." },
  ],
  "asthma": [
    { section: "pathology", src: "/diseases/asthma-1.jpg", alt: "ふつうの気道と、炎症で壁が厚くなり、たんがたまって通り道が狭くなった気道の輪切りを並べた図", caption: "気道の慢性的な炎症により、気道が過敏になって狭くなりやすい状態です。", altEn: "Cross-sections of a normal airway and an inflamed airway whose wall is thickened and partly filled with mucus, narrowing the passage", captionEn: "Chronic inflammation makes the airways oversensitive and prone to narrowing." },
  ],
  "functional-dyspepsia": [
    { section: "pathology", src: "/diseases/functional-dyspepsia-1.jpg", alt: "機能性ディスペプシアの食後のもたれとみぞおちの痛みの2つのタイプの図", caption: "食後の胃もたれや早期満腹感が中心のタイプと、みぞおちの痛みや焼ける感じが中心のタイプがあります。", altEn: "Two types of functional dyspepsia: heaviness after meals, and pain in the pit of the stomach", captionEn: "One type centers on heaviness after meals or feeling full quickly; the other on pain or burning in the pit of the stomach." },
  ],
  "hemorrhoids": [
    { section: "pathology", src: "/diseases/hemorrhoids-1.jpg", alt: "直腸から肛門までを縦に切った断面で、肛門の少し内側の壁がふくらんだ痔核（いぼ痔）の図", caption: "痔核は肛門の内側の血管を含む組織が膨らんだ状態です。", altEn: "Lengthwise cross-section from the rectum to the anus showing a hemorrhoid bulging from the wall just inside the anus", captionEn: "A hemorrhoid is a swelling of the tissue, including blood vessels, just inside the anus." },
  ],
  "peptic-ulcer": [
    { section: "pathology", src: "/diseases/peptic-ulcer-1.jpg", alt: "胃と十二指腸の内側の粘膜に、くぼみ（潰瘍）がそれぞれ1つずつできた図", caption: "胃潰瘍・十二指腸潰瘍は、粘膜が深く傷ついてくぼんだ状態です。", altEn: "The stomach and duodenum, each with one ulcer (a hollow in the lining)", captionEn: "Gastric and duodenal ulcers are deep injuries that leave a hollow in the lining." },
  ],
  "anal-fistula": [
    { section: "pathology", src: "/diseases/anal-fistula-1.jpg", alt: "直腸から肛門までを縦に切った断面で、肛門の内側からお尻の皮膚へ細い管（ろう管）がつながった痔ろうの図", caption: "痔ろうは肛門の周りに膿がたまり、管ができてしまう状態です。", altEn: "Lengthwise cross-section showing an anal fistula: a thin tunnel running from inside the anus to the skin of the buttock", captionEn: "An anal fistula is a tunnel that forms after pus collects near the anus." },
  ],
  "croup": [
    { section: "pathology", src: "/diseases/croup-1.jpg", alt: "子どもの横顔の断面で、鼻・口から喉頭・気管への空気の通り道と、喉頭が腫れて狭くなる所を示す図", caption: "喉頭から気管にかけて炎症が起こり、気道が狭くなります。", altEn: "Side cross-section of a child's head and neck showing the airway from the nose and mouth to the larynx and trachea, with the swollen, narrowed larynx", captionEn: "Inflammation from the larynx to the trachea narrows the airway." },
  ],
  "megaloblastic-anemia": [
    { section: "pathology", src: "/diseases/megaloblastic-anemia-1.jpg", alt: "ビタミンB12・葉酸が不足すると、ふつうの赤血球より大きな赤血球が作られることを示す図", caption: "ビタミンB12・葉酸が不足すると、骨髄で作られる赤血球が異常に大きくなり、正常に機能しないまま壊れてしまうため貧血が起こります。", altEn: "When vitamin B12 or folate is lacking, red blood cells larger than normal are made", captionEn: "When vitamin B12 or folate is lacking, red blood cells made in the bone marrow become abnormally large and break down before working properly, causing anemia." },
  ],
  "ear-infection": [
    { section: "pathology", src: "/diseases/ear-infection-1.jpg", alt: "耳の断面で、耳の入り口側の外耳、鼓膜、その奥の中耳（小さな骨3つ）の位置を示す図", caption: "耳の痛みは、鼓膜の内側の中耳の炎症か、耳の入り口側の外耳の炎症かで、原因も治療も異なります。", altEn: "Cross-section of the ear showing the outer ear canal, the eardrum, and the middle ear with three tiny bones behind it", captionEn: "Ear pain has different causes and treatments depending on whether the middle ear behind the eardrum or the outer ear canal is inflamed." },
  ],
  "bppv": [
    { section: "pathology", src: "/diseases/bppv-1.jpg", alt: "内耳の小さな袋にある耳石がはがれて、三半規管の中に入り込む様子の図", caption: "内耳の耳石が本来の場所からはがれて三半規管に入り込むと、頭の位置を変えたときにめまいが起こります。", altEn: "Inner ear: ear crystals (otoliths) come loose from the small sac and drift into a semicircular canal", captionEn: "When ear crystals in the inner ear come loose and enter the semicircular canals, changing head position causes dizziness." },
  ],
  "sas": [
    { section: "pathology", src: "/diseases/sas-1.jpg", alt: "起きているときと眠っているときの、のどの縦の断面を並べ、眠ると舌のつけ根が後ろへ下がって空気の通り道が細くなることを示す図", caption: "睡眠中に上気道（のど）が狭くなったり塞がったりすることで、無呼吸・低呼吸を繰り返します。", altEn: "Side-by-side cross-sections of the throat awake and asleep: during sleep the base of the tongue falls back and narrows the airway", captionEn: "During sleep, the upper airway (throat) narrows or closes, causing repeated pauses or shallow breathing." },
  ],
};
