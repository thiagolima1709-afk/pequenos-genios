// Pequenos Gênios: recebe os avisos (webhooks) da Greenn e libera ou bloqueia o acesso vitalício.
//
// Venda única (R$ 49,90). A Greenn envia um POST em JSON a cada mudança de status da venda:
//   type           "sale" (venda) | "lead" (checkout abandonado) | "contract" (assinatura, não usamos)
//   currentStatus  paid, waiting_payment, refused, refunded, chargedback
//   client.email, product.id, sale.id
//
// A Greenn não assina os avisos. Por isso a URL cadastrada no painel leva um token secreto:
//   https://SEU-PROJETO.supabase.co/functions/v1/pg-greenn-webhook?token=SEU_TOKEN
//
// Segredos (Supabase > Edge Functions > Secrets):
//   PG_WEBHOOK_TOKEN   token secreto (longo e aleatório), diferente do token do Lumi Foco
//   PG_PRODUCT_IDS     opcional: ids dos produtos da Greenn aceitos, separados por vírgula
// SUPABASE_URL e a chave de serviço já existem nas funções do Supabase.
// Publicar sem verificação de JWT (a Greenn não manda login do Supabase; a proteção é o token).

import { createClient } from "npm:@supabase/supabase-js@2";

const LIBERA = new Set(["paid", "approved", "completed"]);
const BLOQUEIA = new Set(["refunded", "chargedback", "chargeback", "canceled", "cancelled"]);

const resposta = (msg: string, status = 200) => new Response(msg, { status });

function chaveServico(): string {
  const legado = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legado) return legado;
  try {
    const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}");
    return k.default ?? Object.values(k)[0] ?? "";
  } catch { return ""; }
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return resposta("Use POST", 405);

  const token = Deno.env.get("PG_WEBHOOK_TOKEN") ?? "";
  if (!token || new URL(req.url).searchParams.get("token") !== token) return resposta("Não autorizado", 401);

  let ev: any;
  try { ev = await req.json(); } catch { return resposta("JSON inválido", 400); }

  if (ev?.type === "lead") return resposta("Checkout abandonado: ignorado");
  if (ev?.type === "contract") return resposta("Assinatura: ignorado (produto de venda única)");

  const email = String(ev?.client?.email ?? "").trim().toLowerCase();
  const status = String(ev?.currentStatus || ev?.sale?.status || "").toLowerCase();
  const produtoId = String(ev?.product?.id ?? "");
  // Respondemos 200 nos casos ignorados para a Greenn não reenviar sem fim.
  if (!email || !status) return resposta("Sem e-mail ou status: ignorado");

  const aceitos = (Deno.env.get("PG_PRODUCT_IDS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (aceitos.length && !aceitos.includes(produtoId)) return resposta("Outro produto: ignorado");

  // Aguardando Pix/boleto, recusada etc. não mudam o acesso.
  if (!LIBERA.has(status) && !BLOQUEIA.has(status)) return resposta(`Status ${status}: ignorado`);

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, chaveServico(), { auth: { persistSession: false } });
  const { error } = await sb.from("compras_pequenos_genios").upsert({
    email,
    ativo: LIBERA.has(status),
    status,
    produto_id: produtoId || null,
    venda_id: ev?.sale?.id != null ? String(ev.sale.id) : null,
    atualizado_em: new Date().toISOString(),
  }, { onConflict: "email" });

  if (error) {
    console.error("Erro ao salvar compra", error.message);
    return resposta("Erro ao salvar", 500); // a Greenn pode tentar de novo
  }
  return resposta("ok");
});
