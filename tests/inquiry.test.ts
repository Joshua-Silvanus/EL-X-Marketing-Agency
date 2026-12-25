import assert from "node:assert/strict";
import { test } from "node:test";
import { parseInquiry } from "../lib/inquiry.ts";
import { createToken, verifyToken } from "../lib/session.ts";

const valid = {
  name: "Test Person", company: "", email: "test@example.com", phone: "",
  service: "Not sure yet", budget: "Not sure yet", message: "A message that is long enough to pass.",
};

test("accepts a complete inquiry", () => assert.ok("data" in parseInquiry(valid)));

test("reports each invalid field", () => {
  const r = parseInquiry({ ...valid, name: "", email: "nope", phone: "abc", service: "Unknown", budget: "x", message: "short" });
  assert.ok("errors" in r);
  assert.deepEqual(Object.keys(r.errors).sort(), ["budget", "email", "message", "name", "phone", "service"]);
});

test("rejects line breaks in single-line fields", () => {
  assert.ok("errors" in parseInquiry({ ...valid, name: "A\nBcc: someone@example.com" }));
});

test("admin session: valid, tampered, expired, password changed", () => {
  const secret = "s".repeat(32);
  const token = createToken(secret, "password-one", 0);
  assert.equal(verifyToken(token, secret, "password-one", 1000), true);
  assert.equal(verifyToken("9" + token, secret, "password-one", 1000), false);
  assert.equal(verifyToken(token, secret, "password-one", 9 * 3600_000), false);
  assert.equal(verifyToken(token, secret, "password-two", 1000), false);
  assert.equal(verifyToken(undefined, secret, "password-one"), false);
});
