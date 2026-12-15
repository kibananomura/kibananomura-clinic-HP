/** 正式表記：木花のむら診療所（届出名称のみを使用。副名称は使用しない。2026-12-10 保健所・厚生局との打ち合わせで「総合」は使えないため「木花のむら総合診療所」から改称） */
export const BRAND = {
  ja: {
    primary: "木花のむら診療所",
    withSub: "木花のむら診療所",
    /** 各ページの <title> 末尾に付与する、地域名・開所時期を含んだ表記 */
    titleSuffix: "宮崎市熊野の木花のむら診療所（2027年10月開所予定）",
    logoEmblemAlt: "木花のむら診療所 ロゴマーク",
    logoAlt: "木花のむら診療所 MIYAZAKI JAPAN",
    copyright: "木花のむら診療所",
    alternateNames: [] as const,
    seoDescription:
      "宮崎市熊野の木花のむら診療所（所長 野村信介／外科専門医・消化器外科専門医）。内科・外科・小児科を中心に対応予定。CT・胃カメラ・外科処置に診療所内で対応できる体制を整備予定。現在は建設準備中です（2027年10月1日開所予定）。",
  },
  en: {
    primary: "Kibana Nomura Clinic",
    withSub: "Kibana Nomura Clinic",
    titleSuffix: "Kibana Nomura Clinic, Kumano, Miyazaki City (opening October 2027)",
    logoEmblemAlt: "Kibana Nomura Clinic logo mark",
    logoAlt: "Kibana Nomura Clinic / MIYAZAKI, JAPAN",
    copyright: "Kibana Nomura Clinic",
    alternateNames: [] as const,
    seoDescription:
      "Kibana Nomura Clinic in Kumano, Miyazaki City (opening October 2027). Centered on internal medicine, surgery and pediatric care, with on-site CT, gastroscopy and minor surgery planned.",
  },
} as const;
