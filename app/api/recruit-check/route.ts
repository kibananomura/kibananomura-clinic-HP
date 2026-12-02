import { createHash } from "node:crypto";
import { isAllowedOrigin } from "../../lib/chatbot-server";

/**
 * 採用テスト（選択式・現場スタイル確認シート）の受付。画面は app/recruit-check。
 * 開業支援チームの Supabase の関数（recruit_check_start / _answer / _finish）を呼ぶだけで、
 * 問題文も点数もこのコード（公開リポジトリ）には置かない。問題文は正しいパスワードの1回目にだけ Supabase から返る。
 * パスワードの発行・回答の取り出し・採点は 開業支援チーム/scripts/recruit-check.py。
 */

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const Q_ID = /^(Q([1-9]|[1-3][0-9]|40)|[NR](0[1-9]|10))$/;

// パスワードの総当たりを防ぐ（同じ接続元から1時間に10回まで）
const tries = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (tries.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  tries.set(ip, recent);
  return recent.length > 10;
}

async function rpc(name: string, args: Record<string, unknown>) {
  const url = process.env.CHATBOT_LOG_SUPABASE_URL;
  const key = process.env.CHATBOT_LOG_SUPABASE_KEY;
  if (!url || !key) return null;
  const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify(args),
  }).catch(() => null);
  if (!res?.ok) {
    console.error("recruit check rpc failed", name, res?.status);
    return null;
  }
  return res.json();
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  if (body.action === "start") {
    const xff = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
    const ip = request.headers.get("x-real-ip")?.trim() || xff[xff.length - 1] || "unknown";
    if (tooMany(ip)) return Response.json({ status: "busy" }, { status: 429 });
    const password = typeof body.password === "string" ? body.password.trim().toUpperCase().replace(/\s/g, "") : "";
    if (!/^[A-Z0-9]{4}-?[A-Z0-9]{4}$/.test(password)) return Response.json({ status: "invalid" });
    const normalized = password.includes("-") ? password : `${password.slice(0, 4)}-${password.slice(4)}`;
    const result = await rpc("recruit_check_start", { p_token_hash: createHash("sha256").update(normalized).digest("hex") });
    if (!result) return Response.json({ status: "error" }, { status: 503 });
    return Response.json(result);
  }

  const session = typeof body.session === "string" && UUID.test(body.session) ? body.session : null;
  if (!session) return Response.json({ error: "invalid" }, { status: 400 });

  if (body.action === "answer") {
    const { q, choice, seconds, order } = body;
    if (typeof q !== "string" || !Q_ID.test(q) || typeof choice !== "string" || !/^[ABCD]$/.test(choice)
      || typeof seconds !== "number" || typeof order !== "number") {
      return Response.json({ error: "invalid" }, { status: 400 });
    }
    const result = await rpc("recruit_check_answer", {
      p_session: session, p_q: q, p_choice: choice, p_seconds: Math.max(0, Math.min(1600, seconds)), p_order: order,
    });
    return Response.json({ status: result ?? "error" });
  }

  if (body.action === "finish") {
    const result = await rpc("recruit_check_finish", { p_session: session });
    return Response.json({ status: result ?? "error" });
  }

  return Response.json({ error: "invalid" }, { status: 400 });
}
