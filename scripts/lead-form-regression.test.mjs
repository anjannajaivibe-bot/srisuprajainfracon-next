import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  classifyLeadFormResponse, normalizeLeadPhone, prepareLeadContact, MIN_LEAD_FORM_COMPLETION_MS,
} from "../src/lib/lead-form-validation.ts";

const mobile = "9876500042"; // Offline format fixture only; never submitted.

test("accepts keyboard and mobile autofill formats", () => {
  for (const value of [mobile, "+91 98765 00042", "91"+mobile, "0"+mobile, "(98765) 00042"]) {
    assert.equal(normalizeLeadPhone(value), mobile, value);
  }
  assert.deepEqual(prepareLeadContact("  O’Neill  ", mobile), {ok: true, name: "O'Neill", phone: mobile});
  assert.equal(prepareLeadContact("అంజన్న", mobile).ok, true);
});

test("rejects unrelated country codes, bad locals and invalid names", () => {
  for (const value of ["", "1234567890", "+44"+mobile, "+"+mobile, "+0"+mobile, "ext "+mobile, mobile+"12"]) {
    assert.equal(normalizeLeadPhone(value), null, value);
  }
  assert.equal(prepareLeadContact("A", mobile).ok, false);
  assert.equal(prepareLeadContact("John8", mobile).ok, false);
});

test("only confirms a response carrying a persisted lead ID", () => {
  assert.deepEqual(classifyLeadFormResponse(true, 200, {success: true, lead: {id: "offline-test-id"}}), {saved: true});
  for (const payload of [null,{success:true},{success:true,lead:{id:""}},{success:false}]) {
    assert.equal(classifyLeadFormResponse(true, 200, payload).saved,false);
  }
});

test("uses safe API messages and allowlisted telemetry categories", () => {
  for (const code of ["invalid_json","invalid_input","invalid_form_timing","invalid_phone"]) {
    const r = classifyLeadFormResponse(false,400,{code,message:"Correct the highlighted field."});
    assert.equal(r.reason, "http_400_"+code);
    assert.equal(r.message, "Correct the highlighted field.");
  }
  assert.equal(classifyLeadFormResponse(false,400,{code:"arbitrary free text"}).reason,"http_400");
  assert.equal(classifyLeadFormResponse(false,429,null).reason,"http_429");
  assert.equal(classifyLeadFormResponse(false,503,null).saved,false);
});

test("reads actual route and form source to check integration wiring", () => {
  const route = readFileSync(new URL("../src/app/api/leads/route.ts", import.meta.url),"utf8");
  const contact = readFileSync(new URL("../src/app/contact-us/ContactForm.tsx", import.meta.url),"utf8");
  const popup = readFileSync(new URL("../src/components/forms/ContactFormPopup.tsx", import.meta.url),"utf8");
  assert.equal(MIN_LEAD_FORM_COMPLETION_MS,1500);
  assert.match(route,/!isSameOrigin\(request\)/);
  assert.match(route,/Invalid submission origin\.", 403/);
  assert.match(route,/elapsed < MIN_LEAD_FORM_COMPLETION_MS/);
  assert.match(route,/RATE_LIMIT_MAX_REQUESTS = 5/);
  assert.match(route,/findDuplicateLead\(phone\)/);
  assert.match(route,/getNextAssignee\(\)/);
  assert.match(route,/from\("leads"\)\s*\.insert/);
  assert.match(route,/success: true, lead: data/);
  assert.match(route,/ALLOWED_CROSS_ORIGIN_HOSTS = \["info\.srisuprajainfracon\.com"\]/);
  assert.match(contact,/if \(submissionInFlight\.current\) return/);
  assert.match(contact,/classifyLeadFormResponse\(/);
  assert.match(contact,/Continue on WhatsApp/);
  assert.match(contact,/type="tel"/);
  assert.match(contact,/inputMode="tel"/);
  assert.match(popup,/formId="website-contact-popup-form"/);
});
