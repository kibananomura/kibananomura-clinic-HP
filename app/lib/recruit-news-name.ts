/**
 * 面接を受けた方へのお知らせ（/recruit-news）のパスワード＝名字のローマ字を、表記ゆれをそろえてからハッシュにする。
 * 登録側（開業支援チーム/scripts/recruit-news.py）と同じ手順にすること。
 * 例：Ohno・Oono・Ōno・ONO → ono、Satou・Satoh → sato
 */
export function normalizeSurname(input: string): string {
  let s = input.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  s = s.replace(/o[ouh](?=[^aeiouy]|$)/g, "o").replace(/uu/g, "u");
  return s;
}
