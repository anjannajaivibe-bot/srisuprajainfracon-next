import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/lib/lead-notifications.ts",import.meta.url),"utf8")
  .replace(/^import .*$/gm,"").replace("export async","async");
function fixture(status, environment="production") {
  const log = [];
  const row = {event_id:"test-event",state:"pending",attempt_count:0,created_at:"2026-12-28T00:00:00Z",next_attempt_at:"2000-01-01T00:00:00Z"};
  const db = {from(){
    const filters=[];
    let update;
    return {
      select(){return this}, order(){return this}, limit(){return this},
      eq(k,v){filters.push(()=>row[k]===v);return this},
      in(k,v){filters.push(()=>v.includes(row[k]));return this},
      lte(k,v){filters.push(()=>row[k]<=v);return this},
      gte(k,v){filters.push(()=>row[k]>=v);return this},
      update(v){update=v;return this},
      then(resolve){
        if (!filters.every(check=>check()))return resolve({data:[]});
        if(update)Object.assign(row,update);
        resolve({data:[{...row}]});
      }
    };
  }};
  const drain=runInNewContext(stripTypeScriptTypes(source)+"\ndrainLeadNotifications", {
    db,AbortSignal,PRIMARY_ADMIN_EMAIL:"admin@example.invalid",
    process:{env:{VERCEL_ENV:environment,RESEND_API_KEY:"mock",NEWSLETTER_FROM_EMAIL:"mock"}},
    fetch:async(_,options)=>{log.push(options);return {ok:status===200,json:async()=>({id:"mock"})}}
  });
  return {row,log,drain};
}
test("only one concurrent worker may send, using a stable event key",async()=>{
  const {drain,row,log}=fixture(200);
  await Promise.all([drain(),drain()]);
  assert.equal(log.length,1);
  assert.equal(log[0].headers["Idempotency-Key"],"lead-test-event");
  assert.equal(row.state,"delivered");
});
test("provider failure stays retryable and stops after four attempts",async()=>{
  const {drain,row,log}=fixture(503);
  await assert.rejects(drain());
  assert.equal(row.state,"pending");
  await drain();
  assert.equal(log.length,1);
  row.attempt_count=3;
  row.next_attempt_at="2000-01-01T00:00:00Z";
  await assert.rejects(drain());
  assert.equal(row.state,"failed");
});
test("no preview mail or historical replay",async()=>{
  const preview=fixture(200,"preview");
  await preview.drain();
  assert.equal(preview.log.length,0);
  const {row,log,drain}=fixture(200);
  row.created_at="2026-12-20T09:34:11Z";
  await drain();
  assert.equal(log.length,0);
});
