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
