import test from "node:test";
import assert from "node:assert/strict";
import { parseVacanciesFromHtml } from "./vacancyFetcher.js";

test("parses unique vacancy links and resolves their official URLs", () => {
  const portal = { force: "ARMY", url: "https://official.example/" };
  const html = `
    <a href="/careers/pma">PMA Long Course Registration</a>
    <a href="/careers/pma">PMA Long Course Registration</a>
    <a href="/faq">Frequently Asked Questions</a>
  `;

  assert.deepEqual(parseVacanciesFromHtml(html, portal), [
    {
      force: "ARMY",
      title: "PMA Long Course Registration",
      eligibility: "Check Official Notification",
      lastDate: null,
      sourceUrl: "https://official.example/careers/pma",
    },
  ]);
});

test("ignores unrelated and out-of-range titles", () => {
  const portal = { force: "NAVY", url: "https://official.example/" };
  const html = `
    <a href="/about">About the Navy</a>
    <a href="/registration">Registration Slips</a>
    <a href="/jobs">${"A".repeat(141)} Sailor</a>
  `;

  assert.deepEqual(parseVacanciesFromHtml(html, portal), []);
});

