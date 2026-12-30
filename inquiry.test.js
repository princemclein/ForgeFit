import assert from "node:assert/strict";
import test from "node:test";
import { draftUrl, inbox } from "./src/components/inquiry.js";

test("contact drafts preserve special characters and keep the subject out of the body", () => {
  const fields = new FormData();
  fields.set("Name", "  José  ");
  fields.set("Subject", "Plans & hours?");
  fields.set("Message", "A+B #1 &cc=example");
  const url = new URL(draftUrl(fields));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, inbox);
  assert.equal(url.searchParams.get("subject"), "Plans & hours?");
  assert.equal(url.searchParams.get("body"), "Name: José\r\nMessage: A+B #1 &cc=example");
  assert.equal(url.searchParams.has("cc"), false);
});

test("membership drafts identify the plan and omit empty fields", () => {
  const fields = new FormData();
  fields.set("Branch", "Main Gym");
  fields.set("Notes", " ");
  const url = new URL(draftUrl(fields, "1 Month (Upfront)"));
  assert.equal(url.searchParams.get("subject"), "ForgeFit membership inquiry - 1 Month (Upfront)");
  assert.equal(url.searchParams.get("body"), "Branch: Main Gym");
});
