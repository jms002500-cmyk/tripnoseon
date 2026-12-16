// 메인 주변 지도 (v0.94.0, 2026-12-17 사용자 요청: "일정 입력에서 메인을 기준으로 인근 지역까지 지도로").
//   지어낸 날짜·장소만 씀 (도쿄 기본 자료 + 홍콩·선전 지역 자료)
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/data.js';
import { clone, plan, buildDays } from '../js/logic.js';
import { setMain, nearMain, pullToDay } from '../js/daymain.js';
import { mainMapSVG, MAIN_MAP_KM } from '../js/map.js';

const tokyo = () => {
  const s = clone(D.DEFAULT);
  Object.assign(s, { city:'tokyo', start:'2027-03-08', end:'2027-03-12', hotelArea:'shinjuku', pace:'normal' });
  ['sensoji', 'skytree', 'kappabashi', 'scramble', 'meiji'].forEach(id => { s.picked[id] = true; });
  return s;
};

test('근처 목록: 추천은 기본 6곳, 지도용(Infinity)은 범위 안 전부·가까운 순', () => {
  const s = tokyo(); const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  const P = plan(s); const d = P.days[2];
  const few = nearMain(s, P, d); const all = nearMain(s, P, d, MAIN_MAP_KM * 1.3, Infinity);
  assert.ok(few.recs.length <= 6);
  assert.ok(all.recs.length >= few.recs.length);
  assert.ok(all.recs.every(o => o.km <= MAIN_MAP_KM * 1.3 && !s.picked[o.p.id]));
  assert.deepEqual(all.recs.map(o => o.km), all.recs.map(o => o.km).slice().sort((a, b) => a - b));
  assert.equal(nearMain(s, P, P.days[1]), null, '메인 없는 날은 없음');
});

test('약도: 메인 별·이름·2.5km 원, 이날 순서 번호, 근처 곳은 눌러서 고르기(장소|날짜), 숫자가 깨지지 않음', () => {
  const s = tokyo(); const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  const P = plan(s); const d = P.days[2]; const N = nearMain(s, P, d, MAIN_MAP_KM * 1.3, Infinity);
  const svg = mainMapSVG(s, d, N, '');
  assert.ok(svg.includes('class="m-star"') && svg.includes('class="m-ring"') && svg.includes('메인에서 2.5km'));
  assert.ok(svg.includes('센소지'), '메인 이름');
  assert.ok(!/NaN|undefined/.test(svg));
  const rec = N.recs[0]; assert.ok(rec, '근처 안 담은 곳이 있어야 함');
  assert.ok(svg.includes(`data-act="mmsel" data-v="${rec.p.id}|${key}"`));
  assert.ok(!svg.includes('m-selring'));
  assert.ok(mainMapSVG(s, d, N, rec.p.id).includes('m-selring'), '고른 곳은 테두리');
  // 이날 다른 곳은 번호 (메인 자신은 번호 대신 별 + 이름 앞 번호)
  assert.equal((svg.match(/class="m-num"/g) || []).length, d.items.filter(p => p.id !== 'sensoji').length);
});

test('약도: 사용자 이름은 이스케이프, 범위 밖 곳은 안 그림', () => {
  const s = tokyo();
  s.custom = [{ id:'cx1', name:'<b>가짜</b> 가게', kind:'먹거리', area:'asakusa', lat:35.7140, lng:139.7960, hours:1, indoor:true, custom:true, src:'link' },
    { id:'cx2', name:'먼 곳', kind:'먹거리', area:'shinjuku', lat:35.6900, lng:139.7000, hours:1, indoor:true, custom:true, src:'link' }];
  s.picked.cx1 = true; s.picked.cx2 = true; s.assign = { cx1:3, cx2:3 };
  const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  const P = plan(s); const d = P.days[2]; const N = nearMain(s, P, d, MAIN_MAP_KM * 1.3, Infinity);
  const svg = mainMapSVG(s, d, N, '');
  assert.ok(svg.includes('&lt;b&gt;가짜&lt;/b&gt;') && !svg.includes('<b>가짜'));
  assert.ok(!svg.includes('data-v="cx2|'), '7km 밖 신주쿠는 안 그림');
});

test('홍콩: 메인 주변엔 MTR 역 이름이 보이고, 선전 메인도 그려짐', async () => {
  await D.loadRegion('hksz');
  try{
    const s = clone(D.DEFAULT);
    Object.assign(s, { city:'hksz', start:'2027-03-06', end:'2027-03-10', pace:'normal', who:'family',
      nights:{ '2027-03-06':'area:tst', '2027-03-07':'area:tst', '2027-03-08':'area:tst', '2027-03-09':'area:futian' } });
    ['hk_history', 'hk_avenue', 'hk_space', 'sz_pingan', 'sz_huaqiangbei'].forEach(id => { s.picked[id] = true; });
    const days = buildDays(s); setMain(s, days[1].key, 'hk_history'); setMain(s, days[3].key, 'sz_pingan');
    const P = plan(s);
    const hk = P.days[1]; const svg = mainMapSVG(s, hk, nearMain(s, P, hk, MAIN_MAP_KM * 1.3, Infinity), '');
    assert.ok(svg.includes('m-staname') && svg.includes('MTR 지하철'));
    const sz = P.days[3]; assert.equal(sz.main && sz.main.id, 'sz_pingan');
    const svg2 = mainMapSVG(s, sz, nearMain(s, P, sz, MAIN_MAP_KM * 1.3, Infinity), '');
    assert.ok(svg2.includes('class="m-star"') && !/NaN/.test(svg2));
  } finally { D.useRegion('tokyo'); }
});

test('화면: 메인이 있는 날에 지도 펴기 버튼, 펴면 약도, 점을 고르면 이름과 이날로·이날 담기', async () => {
  const V = await import('../js/views.js');
  const s = tokyo(); s.sh = {}; const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  let html = V.vPlan(s);
  assert.ok(html.includes(`data-act="mmap" data-v="${key}"`) && html.includes('메인 주변 지도 보기'));
  assert.ok(!html.includes('mmapfig'));
  s.sh.mmap = { [key]:true };
  html = V.vPlan(s);
  assert.ok(html.includes('mmapfig') && html.includes('메인 주변 지도 접기') && html.includes('점을 누르면 이름이 보이고'));
  const P = plan(s); const N = nearMain(s, P, P.days[2], MAIN_MAP_KM * 1.3, Infinity);
  const rec = N.recs[0]; s.sh.mmSel = { [key]:rec.p.id };
  html = V.vPlan(s);
  assert.ok(html.includes(`data-act="mainadd" data-v="${rec.p.id}|2"`) && html.includes('이날 담기'));
  // 다른 날 담은 곳을 고르면 '이날로'
  const far = N.other[0];
  if(far){ s.sh.mmSel = { [key]:far.p.id }; assert.ok(V.vPlan(s).includes(`data-act="mainpull" data-v="${far.p.id}|2"`)); }
  // 이날로 옮기고 나면 고른 표시 대신 안내로
  pullToDay(s, rec.p.id, 2, false); s.sh.mmSel = { [key]:rec.p.id };
  assert.ok(!V.vPlan(s).includes(`data-act="mainadd" data-v="${rec.p.id}|2"`));
});

// 구글 지도에 하루 겹쳐 보기 (v0.95.0): 앱 일정에서 매번 새로 만드는 자료 (daymain.js dayLayer). 그리기는 gmap.js(구글 지도)
//   사용자가 준 날마다 한 장 지도 PDF처럼: '2A' 방문 순서, 시각·이름·설명, 정해 둔 시각은 '저장 시각', 근처에 담아 둔 다른 날 곳
test('하루 겹쳐 보기 자료: 2A·2B 순서와 어림 시각, 메인, 근처에 담아 둔 다른 곳(며칠차·빼 둔 곳), 빼면 바로 빠짐', async () => {
  const { dayLayer } = await import('../js/daymain.js');
  const s = tokyo(); s.picked.uenozoo = true; s.picked.ameyoko = true; s.assign = { uenozoo:3, ameyoko:1 };   // 손으로 다른 날에 둔 근처 곳
  const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  let P = plan(s); const d = P.days[2]; let L = dayLayer(s, P, d);
  assert.equal(L.n, 3); assert.equal(L.total, P.days.length); assert.equal(L.date, d.label);
  assert.ok(L.title.startsWith('센소지'), '메인이 제목 맨 앞');
  assert.deepEqual(L.pins.map(r => r.id), d.items.map(p => p.id));
  assert.deepEqual(L.pins.map(r => r.label), d.items.map((_, j) => '3' + 'ABCDEFGHIJ'[j]));
  assert.ok(L.pins.find(r => r.id === 'sensoji').main);
  assert.ok(L.pins.every(r => /^\d\d:\d\d 전후$/.test(r.when)), '어림 시각');
  const mins = L.pins.map(r => r.min); assert.deepEqual(mins, mins.slice().sort((a, b) => a - b));
  assert.match(L.pins[0].sub, /숙소에서 약/);
  assert.ok(L.start && Number.isFinite(L.start.lat), '보통 날은 출발 숙소를 번호 없이');
  assert.ok(L.near.every(p => s.picked[p.id] && !L.pins.some(q => q.id === p.id) && p.km <= 2.5));
  assert.ok(!L.near.some(p => p.id === 'scramble' || p.id === 'meiji'), '시부야·하라주쿠는 멀어서 안 나옴');
  const one = L.near[0]; assert.ok(one, '근처에 담아 둔 다른 곳이 있어야 함'); assert.ok(one.day != null && one.color);
  // 근처 곳을 빼 두면 회색 '빼 둔 곳', 아예 빼면(담기 취소) 지도에서도 빠짐
  s.assign[one.id] = -1; P = plan(s); L = dayLayer(s, P, P.days[2]);
  const o2 = L.near.find(p => p.id === one.id); assert.ok(o2 && o2.out && o2.day == null && !o2.color);
  delete s.picked[one.id]; P = plan(s); L = dayLayer(s, P, P.days[2]);
  assert.ok(!L.near.some(p => p.id === one.id));
  // 그날 곳을 빼면 바로 빠지고 번호가 당겨짐
  const st = L.pins.find(r => !r.main); const before = L.pins.length; s.assign[st.id] = -1; P = plan(s); L = dayLayer(s, P, P.days[2]);
  assert.ok(!L.pins.some(r => r.id === st.id)); assert.equal(L.pins[L.pins.length - 1].label, '3' + 'ABCDEFGHIJ'[L.pins.length - 1]);
  assert.ok(L.pins.length <= before);
  assert.equal(dayLayer(s, P, null), null);
});

test('하루 겹쳐 보기: 도착 날은 공항(저장 시각)·숙소부터, 돌아가는 날은 숙소 → 공항(출발 시각·편명)', async () => {
  const { dayLayer } = await import('../js/daymain.js');
  const s = tokyo(); s.flight = { ap:'HND', arr:'12:00', dep:'18:00', ap2:'HND' };
  const P = plan(s); const a = dayLayer(s, P, P.days[0]); const z = dayLayer(s, P, P.days[P.days.length - 1]);
  assert.equal(a.pins[0].kind, 'airport'); assert.equal(a.pins[0].label, '1A'); assert.equal(a.pins[0].when, '12:00 도착'); assert.ok(a.pins[0].fixed);
  assert.equal(a.pins[1].kind, 'hotel'); assert.match(a.pins[1].sub, /공항에서 약/);
  assert.ok(a.title.includes('도착')); assert.equal(a.start, null, '숙소에 번호가 있으면 따로 안 그림');
  const ap = z.pins[z.pins.length - 1]; assert.equal(ap.kind, 'airport'); assert.ok(ap.fixed); assert.match(ap.sub, /18:00 출발/);
  assert.equal(z.pins[z.pins.length - 2].kind, 'hotel'); assert.ok(z.title.endsWith('공항 · 귀국'));
  // 오는 편 공항을 모르면 숙소에서 나서는 줄만 (공항 점은 짐작해서 찍지 않음)
  s.flight.ap2 = ''; const Q = plan(s); const z2 = dayLayer(s, Q, Q.days[Q.days.length - 1]);
  assert.ok(!z2.pins.some(r => r.kind === 'airport')); assert.match(z2.pins[z2.pins.length - 1].sub, /확인/);
});

test('하루 겹쳐 보기: 정해 둔 시각의 이동은 번호 없이 시각 사이에 끼고, 하루 종일 날은 그곳 하나', async () => {
  const { dayLayer } = await import('../js/daymain.js');
  const s = tokyo(); const P = plan(s); const d = P.days[2];
  const ag = [{ min:12 * 60 + 5, text:'🧭 지어낸 버스', sub:'', kind:'move', m:{ k:'etc', time:'12:05' } }, { min:600, text:'숙소 → 공항', kind:'move', m:{ k:'out', time:'10:00' } }];
  const L = dayLayer(s, P, d, { agenda:ag });
  const k = L.rows.findIndex(r => r.kind === 'time'); assert.ok(k >= 0); assert.equal(L.rows[k].label, ''); assert.ok(L.rows[k].fixed);
  assert.equal(L.rows.filter(r => r.kind === 'time').length, 1, '숙소 ↔ 공항 이동은 공항·숙소 줄이 대신');
  assert.ok(L.rows.slice(0, k).every(r => r.min == null || r.min <= 12 * 60 + 5) && L.rows.slice(k + 1).every(r => r.min == null || r.min >= 12 * 60 + 5));
  const f = tokyo(); f.picked.tdl = true; f.fullDay = { tdl:2 }; const Q = plan(f); assert.equal(Q.days[2].full && Q.days[2].full.id, 'tdl');
  const F = dayLayer(f, Q, Q.days[2]); assert.equal(F.full, true); assert.equal(F.pins[0].id, 'tdl'); assert.ok(F.title.endsWith('종일'));
});

test('하루 겹쳐 보기: 홍콩 → 선전 숙소 옮기는 날은 국경 표시·정해 둔 차 시각 뒤로 어림 시각을 밂', async () => {
  const { dayLayer } = await import('../js/daymain.js');
  await D.loadRegion('hksz');
  try{
    const s = clone(D.DEFAULT);
    Object.assign(s, { city:'hksz', start:'2027-03-06', end:'2027-03-10', pace:'normal', picked:{ sz_seaworld:true }, assign:{ sz_seaworld:2 },
      nights:{ '2027-03-06':'area:tst', '2027-03-07':'area:tst', '2027-03-08':'area:nanshan', '2027-03-09':'area:nanshan' } });
    let P = plan(s); let d = P.days[2]; let L = dayLayer(s, P, d);
    assert.equal(d.from.key, 'tst'); assert.equal(d.to.key, 'nanshan');
    assert.ok(L.title.startsWith('홍콩 → 선전'), L.title);
    assert.equal(L.pins[0].kind, 'hotel'); assert.equal(L.pins[L.pins.length - 1].kind, 'hotel');
    const sw = L.pins.find(r => r.id === 'sz_seaworld'); assert.match(sw.sub, /국경 넘기/);
    const ag = [{ min:11 * 60 + 20, text:'지어낸 차', sub:'', kind:'move', m:{ k:'etc', time:'11:20' } }];
    const L2 = dayLayer(s, P, d, { agenda:ag }); const sw2 = L2.pins.find(r => r.id === 'sz_seaworld');
    assert.ok(sw2.min > 11 * 60 + 20, '차가 떠난 뒤에 도착'); assert.ok(sw2.min > sw.min);
  } finally { await D.loadRegion('tokyo'); }
});

test('화면: 장소가 있는 날마다 구글 지도로 보기, 메인 주변 약도 아래엔 구글 지도에 겹쳐 보기', async () => {
  const V = await import('../js/views.js');
  const s = tokyo(); s.sh = {}; const key = buildDays(s)[2].key; setMain(s, key, 'sensoji');
  let html = V.vPlan(s);
  const P = plan(s); P.days.filter(d => d.full || d.items.length).forEach(d => assert.ok(html.includes(`data-act="gday" data-v="${d.i}"`)));
  s.sh.mmap = { [key]:true }; html = V.vPlan(s);
  assert.ok(html.includes('구글 지도에 겹쳐 보기'));
});
