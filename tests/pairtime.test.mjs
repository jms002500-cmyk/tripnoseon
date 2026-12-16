// 두 곳 사이 수단별 이동 시간 (v0.97.0, 2026-12-17 사용자 요청). 지어낸 날짜·좌표만 씀
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/data.js';
import { clone, plan, buildDays } from '../js/logic.js';
import { modeTimes } from '../js/transit.js';
import { pairResult, pairDefaults, pairSelect } from '../js/pairtime.js';

const tokyo = () => {
  const s = clone(D.DEFAULT);
  Object.assign(s, { city:'tokyo', start:'2027-03-08', end:'2027-03-12', hotelArea:'asakusa', pace:'normal' });
  ['sensoji', 'skytree', 'uenozoo', 'ameyoko', 'kahaku'].forEach(id => { s.picked[id] = true; });
  return s;
};
const A = { lat:35.7148, lng:139.7967, name:'지어낸 곳 A' };

test('수단별 어림: 아주 가까우면 지하철 없음, 1~2km는 셋 다, 멀면 걷기엔 멀어요, 좌표 없으면 null', () => {
  const near = modeTimes(A, { lat:35.7158, lng:139.7972 }); assert.equal(near.transit, null); assert.ok(near.walk.min <= 3);
  const mid = modeTimes(A, { lat:35.7101, lng:139.8107 });
  assert.ok(mid.walk && mid.transit && mid.car); assert.ok(mid.walk.min > mid.car.min);
  assert.ok(['walk', 'transit', 'car'].includes(mid.best)); assert.equal(mid.transit.mode, '지하철');
  const far = modeTimes(A, { lat:35.6595, lng:139.7005 }); assert.ok(far.walk.min > 60); assert.notEqual(far.best, 'walk');
  assert.ok(far.car.min % 5 === 0 && far.transit.min % 5 === 0);
  assert.equal(modeTimes(A, { name:'x' }), null);
});

test('홍콩 → 선전: 걷기는 없고, 지하철·차는 출입국 시간 포함', async () => {
  await D.loadRegion('hksz');
  try{
    const R = modeTimes({ lat:22.2988, lng:114.1722, area:'tst' }, { lat:22.4833, lng:113.9133, area:'nanshan' });
    assert.equal(R.walk, null); assert.ok(R.transit.border); assert.ok(R.car.border); assert.ok(R.car.min >= 60);
    const html = pairResult(clone(D.DEFAULT), { lat:22.2988, lng:114.1722, area:'tst', name:'가' }, { lat:22.4833, lng:113.9133, area:'nanshan', name:'나' });
    assert.ok(!html.includes('href='), '국경 넘는 구간은 한 번에 길찾기 안 엶'); assert.ok(html.includes('국경을 넘는 차는 미리 예약'));
    const sz = pairResult(clone(D.DEFAULT), { lat:22.4833, lng:113.9133, area:'nanshan', name:'가' }, { lat:22.5400, lng:114.0580, area:'futian', name:'나' });
    assert.ok(sz.includes('uri.amap.com') && sz.includes('mode=walk') && sz.includes('mode=bus') && sz.includes('mode=car'), '선전 안은 가오더');
  } finally { await D.loadRegion('tokyo'); }
});

test('결과 글: 구글 길찾기 수단별 링크, 같은 곳이면 안내, 글은 이스케이프', () => {
  const html = pairResult(tokyo(), A, { lat:35.7101, lng:139.8107, name:'<b>지어낸</b>' });
  ['travelmode=walking', 'travelmode=transit', 'travelmode=driving'].forEach(m => assert.ok(html.includes(m), m));
  assert.ok(html.includes('걷기') && html.includes('지하철·전철') && html.includes('택시·차') && html.includes('가장 빠름') && html.includes('대략값'));
  assert.ok(!html.includes('<b>지어낸'));
  assert.match(pairResult(tokyo(), A, A), /다르게 골라/);
  assert.ok(pairSelect('출발', 'data-pair="k|a"', [{ v:'x', label:'<i>' }], 'x').includes('&lt;i&gt;'));
});

test('기본으로 고르는 두 곳: 1번·2번, 한 곳뿐이면 숙소 → 그곳, 고른 값이 있으면 유지', () => {
  const pts = [{ v:'h', label:'숙소', base:true }, { v:'p1', label:'1' }, { v:'p2', label:'2' }, { v:'o', label:'다른', group:'g' }];
  assert.deepEqual(pairDefaults(pts), { a:'p1', b:'p2' });
  assert.deepEqual(pairDefaults(pts.filter(x => x.v !== 'p2')), { a:'h', b:'p1' });
  assert.deepEqual(pairDefaults(pts, { a:'o', b:'h' }), { a:'o', b:'h' });
  assert.deepEqual(pairDefaults(pts, { a:'없음', b:'p2' }), { a:'p1', b:'p2' });
});

test('일정 화면: 날마다 두 곳 사이 시간 버튼, 열면 출발·도착 고르기와 수단별 시간', async () => {
  const V = await import('../js/views.js');
  const s = tokyo(); s.sh = {}; const d = plan(s).days.find(x => x.items.length >= 2);
  let html = V.vPlan(s); assert.ok(html.includes(`data-act="pairopen" data-v="${d.key}"`)); assert.ok(!html.includes('data-pair='));
  s.sh.pairOpen = { [d.key]:true }; html = V.vPlan(s);
  assert.ok(html.includes(`data-pair="${d.key}|a"`) && html.includes(`data-pair="${d.key}|b"`));
  assert.ok(html.includes(`data-act="pairswap" data-v="${d.key}|${d.items[0].id}|${d.items[1].id}"`), '기본은 1번 → 2번');
  assert.ok(html.includes('travelmode=driving')); assert.ok(html.includes('다른 날·담아 둔 곳') || plan(s).days.every(x => x.items.length === 0 || x === d));
  s.sh.pair = { [d.key]:{ a:'h:from', b:d.items[1].id } }; html = V.vPlan(s);
  assert.ok(html.includes(`data-v="${d.key}|h:from|${d.items[1].id}"`));
});

test('구글 지도 일정 자료: 숙소 줄에도 동네가 있어 국경을 알아봄', async () => {
  const { dayLayer } = await import('../js/daymain.js');
  await D.loadRegion('hksz');
  try{
    const s = clone(D.DEFAULT);
    Object.assign(s, { city:'hksz', start:'2027-03-06', end:'2027-03-10', pace:'normal', picked:{ sz_seaworld:true }, assign:{ sz_seaworld:2 },
      nights:{ '2027-03-06':'area:tst', '2027-03-07':'area:tst', '2027-03-08':'area:nanshan', '2027-03-09':'area:nanshan' } });
    const P = plan(s); const L = dayLayer(s, P, P.days[2]);
    const h = L.pins.find(r => r.kind === 'hotel'); assert.equal(h.area, 'tst');
    const sw = L.pins.find(r => r.id === 'sz_seaworld'); assert.ok(modeTimes(h, sw).transit.border);
  } finally { await D.loadRegion('tokyo'); }
});
