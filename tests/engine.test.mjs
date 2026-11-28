import test from "node:test";
import assert from "node:assert/strict";
import {
  QUESTIONS,
  ARCHETYPES,
  computeResult,
  encodeDuoPayload,
  decodeDuoPayload,
  computeDuoSynergy,
} from "../site/engine.js";
import { CONFIG } from "../site/config.js";

test("all 8/8 archetypes are reachable across the 4^8 answer space", () => {
  const keys = ["a", "b", "c", "d"];
  const counts = Object.fromEntries(ARCHETYPES.map((a) => [a.id, 0]));

  // Exhaustively iterate all 4^8 = 65,536 combinations
  for (let mask = 0; mask < 65536; mask++) {
    const ans = {};
    let m = mask;
    for (let i = 0; i < QUESTIONS.length; i++) {
      ans[QUESTIONS[i].id] = keys[m & 3];
      m >>= 2;
    }
    const res = computeResult(ans);
    counts[res.archetype.id] += 1;
    assert.ok(res.survivalScore >= 60 && res.survivalScore <= 100);
    for (const v of Object.values(res.scores)) {
      assert.ok(v >= 40 && v <= 100);
    }
  }

  for (const arch of ARCHETYPES) {
    assert.ok(
      counts[arch.id] > 0,
      `Archetype ${arch.id} was unreachable! Distribution: ${JSON.stringify(counts)}`
    );
  }
});

test("bilingual integrity and valid companion bundle keys", () => {
  assert.equal(QUESTIONS.length, 8);
  for (const q of QUESTIONS) {
    assert.ok(q.promptEn.length > 5 && q.promptKo.length > 5);
    assert.equal(q.options.length, 4);
    for (const o of q.options) {
      assert.ok(o.labelEn.length > 3 && o.labelKo.length > 3);
    }
  }
  assert.equal(ARCHETYPES.length, 8);
  for (const a of ARCHETYPES) {
    assert.ok(a.nameEn && a.nameKo && a.taglineEn && a.taglineKo);
    assert.ok(a.outgrewEn && a.outgrewKo && a.advantageEn && a.advantageKo);
    assert.ok(a.cutEn && a.cutKo && a.peakMonthEn && a.peakMonthKo);
    assert.ok(
      CONFIG.liveBundles[a.bundleKey],
      `Archetype ${a.id} references unknown bundleKey ${a.bundleKey}`
    );
  }
});

test("duo payload round-trip encode/decode handles UTF-8 Korean monikers", () => {
  const mine = computeResult(
    { q1: "a", q2: "d", q3: "d", q4: "d", q5: "d", q6: "a", q7: "c", q8: "a" },
    { moniker: "민욱_2027", word: "주권" }
  );
  const token = encodeDuoPayload(mine);
  const decoded = decodeDuoPayload(token);
  assert.ok(decoded);
  assert.equal(decoded.moniker, "민욱_2027");
  assert.equal(decoded.archetype.id, mine.archetype.id);
  assert.deepEqual(decoded.scores, mine.scores);
});

test("duo payload rejects malformed or tampered tokens cleanly", () => {
  assert.equal(decodeDuoPayload(""), null);
  assert.equal(decodeDuoPayload("!!!not-valid-base64!!!"), null);
  assert.equal(decodeDuoPayload("e30"), null);
  assert.equal(decodeDuoPayload("a".repeat(500)), null);
});

test("duo synergy score and copy stay within valid range", () => {
  const a = computeResult(
    { q1: "a", q2: "b", q3: "a", q4: "b", q5: "a", q6: "a", q7: "a", q8: "a" },
    { moniker: "ALEX" }
  );
  const b = computeResult(
    { q1: "d", q2: "c", q3: "b", q4: "c", q5: "c", q6: "b", q7: "d", q8: "b" },
    { moniker: "SOO" }
  );
  const syn = computeDuoSynergy(a, b);
  assert.ok(syn);
  assert.ok(syn.score >= 70 && syn.score <= 99);
  assert.ok(syn.tierEn && syn.tierKo && syn.noteEn && syn.noteKo);
});
