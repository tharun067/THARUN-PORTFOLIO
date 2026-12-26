import assert from "node:assert/strict";
import { test } from "node:test";

import { answerPortfolioQuestion } from "./portfolioNavigator.js";
import { certifications } from "./portfolio.js";

test("answers certification questions with each matching Credly verification link", () => {
  const answer = answerPortfolioQuestion("What certifications have I earned?");
  const verificationLinks = answer.links.filter((link) => link.external);

  assert.ok(certifications.every(({ title }) => answer.text.includes(title)));
  assert.equal(verificationLinks.length, certifications.length);
  assert.deepEqual(
    verificationLinks.map(({ label, href }) => [label, href]),
    certifications.map(({ title, verificationUrl }) => [`Verify ${title}`, verificationUrl])
  );
  assert.ok(answer.links.some((link) => link.href === "#certifications"));
});

test("recognizes Claude credentials in certification questions", () => {
  const answer = answerPortfolioQuestion("Can I see my Claude credentials?");

  assert.equal(answer.links.filter((link) => link.external).length, certifications.length);
});
