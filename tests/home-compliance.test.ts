import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Home from "../app/page.tsx";
import ImpressumPage from "../app/impressum/page.tsx";
import DatenschutzPage from "../app/datenschutz/page.tsx";
import sitemap from "../app/sitemap.ts";

test("renders startup home page with matching nav anchors, legal links, and no legacy leaks", () => {
  const html = renderToStaticMarkup(createElement(Home));

  for (const id of ["top", "problem", "ueber-uns", "leistungen", "ablauf", "faq", "kontakt"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const href of ["/#ueber-uns", "/#leistungen", "/#ablauf", "/#kontakt"]) {
    assert.match(html, new RegExp(`href="${href}"`));
  }
  assert.match(html, /href="\/impressum"/);
  assert.match(html, /href="\/datenschutz"/);
  assert.match(html, /mailto:hello@jnsw\.de/);
  assert.match(html, /Niederrhein \/ NRW/);

  for (const forbidden of [
    "Berlin / Germany",
    "Wohnungssuche",
    "Bewerbungswerkstatt",
    "SimpliSan",
    "GmbH",
  ]) {
    assert.doesNotMatch(html, new RegExp(forbidden));
  }
});

test("marks legal draft pages explicitly as incomplete drafts", () => {
  const impressumHtml = renderToStaticMarkup(createElement(ImpressumPage));
  const datenschutzHtml = renderToStaticMarkup(createElement(DatenschutzPage));
  assert.match(impressumHtml, /Entwurf/);
  assert.match(impressumHtml, /§ 5 DDG/);
  assert.match(datenschutzHtml, /Entwurf/);
  assert.match(datenschutzHtml, /DSGVO/);
});

test("excludes internal routes from public sitemap", () => {
  const urls = sitemap().map((entry) => entry.url);
  assert.ok(urls.includes("https://jnsw.de/"));
  assert.ok(!urls.some((url) => url.includes("/community") || url.includes("/projekte/jw-dev")));
});
