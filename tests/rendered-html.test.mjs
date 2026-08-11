import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";

const previewRoot = new URL("../app/_sites-preview/", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the institutional home", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Consult Assessoria/i);
  assert.match(html, /A Consult surgiu/i);
  assert.match(html, /Consultoria Contábil e Auditoria/i);
  assert.match(html, /Como podemos ajudar sua empresa/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("server-renders services and contact routes", async () => {
  const [servicesResponse, contactResponse] = await Promise.all([
    render("/servicos"),
    render("/contato"),
  ]);

  assert.equal(servicesResponse.status, 200);
  assert.equal(contactResponse.status, 200);

  const servicesHtml = await servicesResponse.text();
  const contactHtml = await contactResponse.text();

  assert.match(servicesHtml, /Planejamento Tributário e Fiscal/i);
  assert.match(servicesHtml, /Compensação de Impostos/i);
  assert.match(contactHtml, /Enviar mensagem/i);
  assert.match(contactHtml, /contato@consultassessoria\.com\.br/i);
});

test("removes the temporary starter preview files", async () => {
  await assert.rejects(readdir(previewRoot));
});
