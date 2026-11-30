#!/usr/bin/env node
// Gera a página com a lista de presentes (docs/presentes/), a partir de
// presentes.json. Não mexe no sorteio.
//
// Uso:  node gerar-presentes.mjs
//
// presentes.json tem uma chave por pessoa (o link dela) com a lista do que ela
// pediu, na ordem em que pediu. Lista vazia = ainda não pediu nada.
//   "bruno": [
//     { "presente": "Livro Torto Arado" },
//     { "presente": "Fone JBL Tune 520", "link": "https://..." }
//   ]
// Para acrescentar um recado (tamanho, cor...), use um objeto:
//   "osvaldo": { "pedidos": [ ... ], "obs": "Tamanho EXG." }
// Quando o link é encurtado (share.google, bit.ly...), "site" diz o nome que
// aparece no botão: { "presente": "...", "link": "https://share.google/...", "site": "Noma" }

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { carregarFoto, lerNomes, raiz, slug } from "./comum.mjs";
import { paginaPresentes } from "./templates.mjs";

function falhar(msg) {
  console.error(`\n✖ ${msg}\n`);
  process.exit(1);
}

const arq = join(raiz, "presentes.json");
if (!existsSync(arq)) falhar("Não achei presentes.json.");
const dados = JSON.parse(readFileSync(arq, "utf8"));

const nomes = lerNomes(join(raiz, "nomes.txt"));
const slugs = new Set(nomes.map(slug));
for (const k of Object.keys(dados)) {
  if (!slugs.has(k)) falhar(`"${k}" está em presentes.json, mas não está em nomes.txt.`);
}

const pessoas = nomes
  .map((nome) => {
    const d = dados[slug(nome)] || [];
    const pedidos = Array.isArray(d) ? d : d.pedidos || [];
    const obs = Array.isArray(d) ? "" : d.obs || "";
    for (const p of pedidos) {
      if (!p.presente) falhar(`Pedido sem descrição para ${nome}.`);
      if (p.link && !/^https?:\/\//.test(p.link)) falhar(`Link inválido para ${nome}: ${p.link}`);
    }
    return { nome, pedidos, obs, foto: carregarFoto(slug(nome), 200) };
  })
  .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

const hoje = new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
mkdirSync(join(raiz, "docs", "presentes"), { recursive: true });
writeFileSync(join(raiz, "docs", "presentes", "index.html"), paginaPresentes(pessoas, hoje));

const semPedido = pessoas.filter((p) => !p.pedidos.length).map((p) => p.nome);
console.log(`\n✔ docs/presentes/ gerada (${pessoas.length} pessoas).`);
if (semPedido.length) console.log(`  Ainda sem pedido: ${semPedido.join(", ")}`);
console.log("");
