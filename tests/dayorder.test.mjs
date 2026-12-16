// 하루 순서 바꾸기·시작 시각 정하기 (v0.96.0, 2026-12-17 사용자 요청: "순서 바꾸기·시각 정하기도 넣어줘")
//   지어낸 날짜·장소만 씀 (도쿄 기본 자료)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/data.js';
import { clone, plan, moveInDay, setPlaceTime, applyOrder, fixedMin } from '../js/logic.js';
import { dayTimes } from '../js/ics.js';
import { cleanShared, diffShared, sharedOf } from '../js/sharecore.js';

const tokyo = () => {
  const s = clone(D.DEFAULT);
  Object.assign(s, { city:'tokyo', start:'2027-03-08', end:'2027-03-12', hotelArea:'asakusa', pace:'normal' });
  ['sensoji', 'skytree', 'uenozoo', 'ameyoko', 'kahaku', 'yanaka'].forEach(id => { s.picked[id] = true; });
  return s;
};
const busy = s => plan(s).days.find(d => d.items.length >= 3);

test('▲▼: 그날 순서를 바꾸면 손 순서로 남고 그날 곳은 그날에 고정, 되돌리면 자동 순서', () => {
  const s = tokyo(); const d0 = busy(s); assert.ok(d0, '세 곳 넘는 날'); const ids0 = d0.items.map(p => p.id);
  moveInDay(s, d0.i, ids0[1], -1);
  const d1 = plan(s).days[d0.i];
  assert.deepEqual(d1.items.map(p => p.id), [ids0[1], ids0[0], ...ids0.slice(2)]);
  assert.equal(d1.manual, true); assert.deepEqual(s.dorder[d0.key], [ids0[1], ids0[0], ...ids0.slice(2)]);
  ids0.forEach(id => assert.equal(s.assign[id], d0.i));
  moveInDay(s, d0.i, ids0[1], -1);   // 이미 맨 앞이면 그대로
  assert.deepEqual(plan(s).days[d0.i].items.map(p => p.id), [ids0[1], ids0[0], ...ids0.slice(2)]);
  delete s.dorder[d0.key]; const d2 = plan(s).days[d0.i];
  assert.deepEqual(d2.items.map(p => p.id), ids0); assert.ok(!d2.manual);
});

test('손 순서에 없는 곳(나중에 그날로 온 곳)은 자동 순서대로 뒤에', () => {
  const s = tokyo(); const d0 = busy(s); const ids = d0.items.map(p => p.id);
  const d = { key:d0.key, items:d0.items.slice() };
  s.dorder = { [d0.key]:[ids[2], ids[0]] };
  assert.deepEqual(applyOrder(s, d).map(p => p.id), [ids[2], ids[0], ids[1], ...ids.slice(3)]);
});

test('시작 시각: 그 시각까지 기다리고, 자동 순서 날은 그 시각 자리로 끼움, 앞 일정이 길면 늦음 표시', () => {
  const s = tokyo(); const d0 = busy(s); const ids = d0.items.map(p => p.id); const last = ids[ids.length - 1];
  setPlaceTime(s, last, '09:00');
  assert.equal(fixedMin(s, { id:last }), 540); assert.equal(s.assign[last], d0.i, '정하면 그날에 고정');
  let d = plan(s).days[d0.i]; assert.equal(d.items[0].id, last, '아침 9시 곳이 맨 앞으로');
  let T = dayTimes(s, d); assert.equal(T[0].start, 540); assert.equal(T[0].fixed, 540); assert.ok(!T[0].late);
  // 손 순서로 맨 뒤에 두면 9시에 못 닿음 → late
  s.dorder = { [d0.key]:ids }; d = plan(s).days[d0.i]; T = dayTimes(s, d);
  const x = T.find(r => r.p.id === last); assert.ok(x.late > 0); assert.equal(x.start, 540 + x.late);
  // 늦은 시각이면 기다렸다 시작
  setPlaceTime(s, last, '20:30'); d = plan(s).days[d0.i]; T = dayTimes(s, d);
  assert.equal(T[T.length - 1].start, 20 * 60 + 30); assert.ok(!T[T.length - 1].late);
  // 지우기·틀린 값
  setPlaceTime(s, last, ''); assert.ok(!(last in s.ptime)); setPlaceTime(s, last, '25:00'); assert.ok(!(last in s.ptime));
});

test('하루 종일 곳도 시작 시각', () => {
  const s = tokyo(); s.picked.tdl = true; s.fullDay = { tdl:2 }; setPlaceTime(s, 'tdl', '08:30');
  const d = plan(s).days[2]; assert.equal(d.full.id, 'tdl'); const T = dayTimes(s, d);
  assert.equal(T[0].start, 510); assert.equal(T[0].fixed, 510);
});

test('함께 짜기·백업: 순서·시각은 공유 칸, 이상한 값은 걸러냄', () => {
  const s = tokyo(); const d0 = busy(s); moveInDay(s, d0.i, d0.items[1].id, -1); setPlaceTime(s, d0.items[0].id, '10:15');
  const diff = diffShared(sharedOf(tokyo()), sharedOf(s)).map(x => x[0]);
  assert.ok(diff.includes(`p.dorder.${d0.key}`)); assert.ok(diff.includes(`p.ptime.${d0.items[0].id}`));
  const c = cleanShared(Object.assign(clone(D.DEFAULT), { dorder:{ '2027-03-08':['a', 3, 'b'], bad:['x'], '2027-03-09':'x' }, ptime:{ a:'10:15', b:'25:00', c:7, d:'9:05' } }));
  assert.deepEqual(c.dorder, { '2027-03-08':['a', 'b'] }); assert.deepEqual(c.ptime, { a:'10:15', d:'9:05' });
});

test('일정 화면: 장소마다 시각, 순서·시각 정하기를 열면 ▲▼·시작 시각 칸, 늦으면 알림', async () => {
  const V = await import('../js/views.js');
  const s = tokyo(); s.sh = {}; const d0 = busy(s);
  let html = V.vPlan(s);
  assert.ok(html.includes(`data-act="ordedit" data-v="${d0.key}"`)); assert.match(html, /\d\d:\d\d쯤 · /);
  assert.ok(!html.includes('data-act="pord"'));
  s.sh.ordEd = { [d0.key]:true }; html = V.vPlan(s);
  assert.ok(html.includes(`data-act="pord" data-v="${d0.items[0].id}|${d0.i}|-1" disabled`), '맨 앞은 ▲ 못 누름');
  assert.ok(html.includes(`data-ptime="${d0.items[0].id}"`));
  const ids = d0.items.map(p => p.id); s.dorder = { [d0.key]:ids }; setPlaceTime(s, ids[ids.length - 1], '09:00'); s.dorder = { [d0.key]:ids };
  html = V.vPlan(s);
  assert.ok(html.includes('⏰ 09:00 시작')); assert.ok(html.includes('늦게 닿아요')); assert.ok(html.includes('data-act="pordreset"'));
});

test('도착 날은 시작 시각이 비행기보다 이르면 당기지 않고 늦음으로', () => {
  const s = tokyo(); s.flight = { ap:'HND', arr:'12:00', dep:'18:00', ap2:'HND' };
  const d0 = plan(s).days[0]; if(!d0.items.length){ s.assign = { sensoji:0 }; }
  const d = plan(s).days[0]; const p = d.items[0]; assert.ok(p, '도착 날에 한 곳');
  setPlaceTime(s, p.id, '09:00'); const T = dayTimes(s, plan(s).days[0]);
  assert.ok(T[0].start > 12 * 60 && T[0].late > 0);
});
