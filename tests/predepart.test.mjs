// 출발 전 점검 (2026-12-16): 오는 편 출발 공항·공항 도착 권장/체크인 마감, 항공사 보조배터리 규칙, 선전 길찾기·국경 구간
//   편명·날짜·숙소·주소는 모두 지어낸 값
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/data.js';
import { clone, buildDays } from '../js/logic.js';
import { retAp, retAirport, departTimes, AIRPORTS } from '../js/flight.js';
import { powerbankFor, POWERBANK, checkinClose, tripPowerbank, PB_RULE } from '../js/airlines.js';
import { suggestPacking } from '../js/packing.js';
import { dayAgenda } from '../js/agenda.js';
import { airportWays } from '../js/airportways.js';
import { legLink, zhOf, pointCity, amapNav } from '../js/golink.js';

const trip = extra => Object.assign(clone(D.DEFAULT), { city:'hksz', country:'hk', start:'2027-03-06', end:'2027-03-10', who:'family', adults:2, kids:[10] }, extra);
const back = (from, extra) => ({ b1:Object.assign({ dir:'back', fno:'KE901', date:'2027-03-10', from, to:'ICN', dep:'12:40', arr:'17:00', who:['a1', 'a2'] }, extra) });
const SZX = AIRPORTS.hksz.find(a => a.code === 'SZX'), HKG = AIRPORTS.hksz.find(a => a.code === 'HKG');

test('오는 편 출발 공항: 직접 고른 값 → 실제 오는 편 항공권 → 모르면 확인 필요 (HKG로 짐작 안 함)', () => {
  assert.deepEqual(retAp(trip({ flight:{ ap:'HKG', dep:'12:40' } })), { code:'', src:'', fno:'' });   // 도착 공항이 HKG여도 오는 편은 모름
  assert.deepEqual(retAp(trip({ flight:{ ap:'HKG', dep:'12:40' }, fsegs:back('SZX') })), { code:'SZX', src:'ticket', fno:'KE901' });
  assert.equal(retAp(trip({ flight:{ ap:'HKG', ap2:'HKG', dep:'12:40' }, fsegs:back('SZX') })).code, 'HKG');   // 직접 고른 값은 그대로
  const o = retAirport(trip({ fsegs:back('CAN') }));   // 목록 밖 공항도 그대로 (시간은 가장 먼 공항으로 어림)
  assert.equal(o.code, 'CAN'); assert.ok(o.other); assert.ok(!o.unknown);
  // 같은 날 두 편이면 더 많은 사람이 타는 편
  const two = { x:{ dir:'back', fno:'HX901', date:'2027-03-10', from:'HKG', dep:'09:00', who:['a1'] }, y:{ dir:'back', fno:'KE901', date:'2027-03-10', from:'SZX', dep:'12:40', who:['a1', 'a2', 'k1'] } };
  assert.equal(retAp(trip({ fsegs:two })).code, 'SZX');
});

test('마지막 날: 선전 공항 12:40 → 공항 도착 권장 09:40(공항 안내 3시간)과 체크인 마감 11:40(대한항공 60분)을 따로', async () => {
  await D.loadRegion('hksz');
  try{
    const s = trip({ flight:{ ap:'HKG', arr:'10:30', dep:'12:40' }, fsegs:back('SZX') });
    const last = buildDays(s).pop(); const z = last.depart;
    assert.equal(z.ap.code, 'SZX'); assert.equal(z.at, 760); assert.equal(z.rec, 580); assert.equal(z.leave, z.rec - z.transfer); assert.equal(z.fno, 'KE901');
    const T = departTimes(z);
    assert.equal(T.ap, '선전 바오안 공항 T3'); assert.equal(T.close, 700); assert.match(T.closeWhy, /대한항공.*60분.*공항 안내/); assert.match(T.recWhy, /3~4시간/);
    const L = dayAgenda(s, Object.assign({ i:4, key:'2027-03-10' }, last), {});
    const at = re => (L.find(x => re.test(x.text)) || {}).min;
    assert.equal(at(/도착 \(권장\)/), 580); assert.equal(at(/체크인 카운터 마감/), 700); assert.equal(at(/출발 · KE901/), 760);
    // 직접 홍콩공항을 고르면 그 공항 기준 (앱 기본 2시간 30분 전), 카운터 마감은 대한항공 안내 60분
    const h = buildDays(trip({ flight:{ ap:'HKG', ap2:'HKG', dep:'12:40' }, fsegs:back('SZX') })).pop().depart;
    assert.equal(h.ap.code, 'HKG'); assert.equal(h.rec, 610); assert.equal(departTimes(h).close, 700); assert.match(departTimes(h).closeWhy, /항공사 안내/);
    // 모르면 확인 필요: 가장 이른 권장(3시간)·가장 먼 공항 시간으로 늦지 않게
    const u = buildDays(trip({ flight:{ ap:'HKG', dep:'12:40' } })).pop().depart;
    assert.ok(u.ap.unknown); assert.equal(u.ap.name, '출발 공항(확인 필요)'); assert.equal(u.rec, 580);
    assert.ok(u.transfer >= Math.max(...AIRPORTS.hksz.map(a => Math.min(...Object.values(a.min)))));
    const LU = dayAgenda(trip({ flight:{ ap:'HKG', dep:'12:40' } }), Object.assign({ i:4, key:'2027-03-10' }, buildDays(trip({ flight:{ ap:'HKG', dep:'12:40' } })).pop()), {});
    assert.ok(LU.some(x => x.text.startsWith('출발 공항 확인 필요')));
    assert.ok(!LU.some(x => /홍콩 국제공항/.test(x.text)));
  } finally { D.useRegion('tokyo'); }
});

test('오는 편 공항을 모르면 공항 가는 방법도 홍콩공항으로 짐작하지 않음', () => {
  assert.deepEqual(airportWays('out', { region:'hksz', ap:'', city:'hk' }), []);
  assert.equal(airportWays('out', { region:'hksz', ap:'SZX', city:'sz' })[0].title, '지하철 11호선');
});

test('카운터 마감: 공항 안내(항공사별) → 항공사 안내 순', () => {
  assert.deepEqual(checkinClose('KE901', SZX), { min:60, src:'airport' });
  assert.deepEqual(checkinClose('ZZ901', SZX), { min:45, src:'airport' });   // 공항 안내의 '그 밖 항공사'
  assert.deepEqual(checkinClose('HX901', HKG), { min:60, src:'airline' });
  assert.deepEqual(checkinClose('KE901', HKG), { min:60, src:'airline' });
  assert.equal(checkinClose('HX901', { code:'NRT' }), null);
});

test('보조배터리: 대한항공·홍콩항공 규칙이 먼저, 일반 "5개" 문구는 없음', () => {
  assert.ok(!/5개/.test(POWERBANK.KR)); assert.match(POWERBANK.KR, /2개/);
  ['KE901', 'HX901'].forEach(f => {
    const L = powerbankFor(f, f === 'KE901' ? 'SZX' : 'ICN', f === 'KE901' ? 'ICN' : 'HKG');
    assert.ok(L[0].air); assert.match(L[0].url, /^https:\/\//);
    ['100Wh', '2개', '합선', '들고만', '선반', '사용·충전 금지'].forEach(w => assert.ok(L[0].text.includes(w), `${f} ${w}`));
    assert.ok(!L.some(x => /5개/.test(x.text)), f);
  });
  assert.match(powerbankFor('KE901', 'SZX', 'ICN')[0].text, /^대한항공/); assert.match(powerbankFor('HX901', 'ICN', 'HKG')[0].text, /^홍콩항공/);
  assert.match(powerbankFor('OZ901', 'ICN', 'HKG')[0].text, /^아시아나항공: /);   // 규칙 전체가 없는 항공사도 항공사 줄이 먼저
  assert.equal(tripPowerbank({}), null);
  const T = tripPowerbank({ a:{ dir:'out', fno:'HX901' }, b:{ dir:'back', fno:'KE901' } });
  assert.deepEqual(T.names.sort(), ['대한항공', '홍콩항공']); assert.ok(T.same); assert.equal(T.text, PB_RULE);
  // 준비물: 타는 항공사 규칙으로, 없으면 일반 안내(2개)
  const why = s => suggestPacking(s, null).find(x => x.key === 'battery').why;
  assert.ok(why(trip({ fsegs:{ a:{ dir:'out', fno:'HX901' }, b:{ dir:'back', fno:'KE901' } } })).includes(PB_RULE));
  assert.match(why(trip()), /2개/); assert.ok(!/5개/.test(why(trip())));
});

test('길찾기: 선전 안은 가오더 + 확인된 중국어만 복사, 홍콩은 구글, 국경 구간은 넘은 뒤 지금 위치에서 (검사장 핀 없음)', async () => {
  await D.loadRegion('hksz');
  try{
    const P = id => D.PLACES.find(p => p.id === id);
    const pingan = P('sz_pingan'), space = P('hk_space');
    const sf = D.AREAS.futian, ts = D.AREAS.tst;
    const szH = { ...sf, key:'futian', name:'가상 선전 호텔', lat:sf.lat, lng:sf.lng, cand:true, hid:'h1' };
    const hkH = { ...ts, key:'tst', name:'가상 홍콩 호텔', lat:ts.lat, lng:ts.lng, cand:true, hid:'h2' };
    const s = trip({ hotels:[{ id:'h1', name:'Test Hotel', addr:'深圳市福田区测试路1号', lat:sf.lat, lng:sf.lng, area:'futian' }, { id:'h2', name:'HK Test Hotel', lat:ts.lat, lng:ts.lng, area:'tst' }], hotelPick:'h1' });
    assert.equal(pointCity(szH), 'sz'); assert.equal(pointCity(space), 'hk'); assert.equal(pointCity(pingan), 'sz');
    // 선전 안: 가오더, 출발·도착 좌표(WGS84), 중국어 이름·주소는 앱 자료
    const a = legLink(s, szH, pingan);
    assert.equal(a.kind, 'amap'); assert.match(a.url, /^https:\/\/uri\.amap\.com\/navigation\?from=114\.\d+,22\.\d+,/); assert.match(a.url, /coordinate=wgs84/); assert.match(a.url, /mode=bus/);
    assert.equal(a.zh.name, '平安金融中心 云际观光层'); assert.match(a.zh.addr, /^平安金融中心, 深圳市/);
    // 숙소로 돌아갈 때: 예약 확인서에서 넣은 중국어 주소만 (영어 숙소 이름은 복사하지 않음)
    const b = legLink(s, pingan, szH); assert.equal(b.kind, 'amap'); assert.deepEqual([b.zh.name, b.zh.addr], ['', '深圳市福田区测试路1号']);
    // 긴급 정보에 적은 주소도 (정한 숙소일 때만)
    assert.equal(zhOf(trip({ hotels:[{ id:'h1', name:'T', lat:1, lng:1 }], hotelPick:'h1', safety:{ addr:'深圳市南山区测试街2号' } }), szH).addr, '深圳市南山区测试街2号');
    // 구글에서 담은 곳(custom)은 확인 안 된 글이라 복사 없음 — 가오더 링크는 좌표로
    const cu = { id:'g1', name:'담은 카페', ja:'某咖啡', addr:'深圳市某路', area:'futian', lat:22.54, lng:114.06, custom:true };
    const c = legLink(s, szH, cu); assert.equal(c.kind, 'amap'); assert.equal(c.zh, null);
    // 홍콩 안: 구글 그대로
    const h = legLink(s, hkH, space); assert.equal(h.kind, 'google'); assert.match(h.url, /^https:\/\/www\.google\.com\/maps\/dir\//); assert.equal(h.zh, null);
    // 국경 넘는 구간: 홍콩 → 선전은 가오더를 '지금 위치에서'(from 없음), 선전 → 홍콩은 구글 출발지 없이
    const x = legLink(s, space, pingan); assert.equal(x.kind, 'cross'); assert.equal(x.toCity, 'sz'); assert.ok(!/from=/.test(x.url)); assert.match(x.url, /^https:\/\/uri\.amap\.com\//);
    const y = legLink(s, pingan, hkH); assert.equal(y.kind, 'cross'); assert.ok(!/origin=/.test(y.url)); assert.match(y.url, /google\.com\/maps\/dir/);
    // 검사장 좌표는 어느 링크에도 안 들어감
    const coords = D.BORDER.map(p => (+p.lng).toFixed(5));
    [a, b, c, x, y].forEach(L => coords.forEach(k => assert.ok(!L.url.includes(k), `${L.kind} ${k}`)));
    // 숙소 옮기는 날(홍콩 숙소 → 선전 숙소)도 국경 구간
    assert.equal(legLink(s, hkH, szH).kind, 'cross');
    assert.match(amapNav(s, null, pingan), /to=114\.\d+,22\.\d+,%E5%B9%B3/);   // 이름은 중국어(인코딩)
  } finally { D.useRegion('tokyo'); }
  // 도쿄는 그대로 구글
  const t = D.PLACES.slice(0, 2); assert.equal(legLink(clone(D.DEFAULT), t[0], t[1]).kind, 'google');
});

test('화면: 선전 일정의 길찾기는 가오더·중국어 복사, 국경 넘는 날은 넘은 뒤 링크, 마지막 날은 권장 도착·체크인 마감', async () => {
  await D.loadRegion('hksz');
  const V = await import('../js/views.js');
  try{
    const s = trip({ end:'2027-03-09', picked:{ hk_space:true, sz_pingan:true }, nights:{ '2027-03-06':'area:tst', '2027-03-07':'area:tst', '2027-03-08':'area:futian' },
      flight:{ ap:'HKG', arr:'10:30', dep:'12:40' }, fsegs:back('SZX', { date:'2027-03-09' }) }); s.sh = {};
    const html = V.vPlan(s);
    assert.ok(html.includes('https://uri.amap.com/navigation'), '선전 구간은 가오더');
    assert.ok(html.includes('data-copy="平安金融中心 云际观光层"'), '중국어 이름 복사');
    assert.ok(/국경 넘은 뒤 [^<]+까지 \((가오더|구글) 지도\)/.test(html), '국경 구간은 넘은 뒤 링크');
    const w = V.vWhere(s);
    assert.ok(w.includes('09:40까지 공항 도착 권장') && w.includes('체크인 마감 11:40') && w.includes('선전 바오안 공항 T3'), '비행기 칸');
    assert.ok(!V.vWhere(trip({ flight:{ ap:'HKG', dep:'12:40' } })).includes('선전 바오안 공항 T3'));
    assert.ok(V.vWhere(Object.assign(trip({ flight:{ ap:'HKG', dep:'12:40' } }), { sh:{} })).includes('오는 편 출발 공항을 아직 몰라요'));
    s.sh = { today:'2027-03-09' };
    const td = V.vToday(s);
    assert.ok(td.includes('공항 도착 권장 09:40') && td.includes('체크인 마감 11:40'), '오는 날 오늘 화면');
  } finally { D.useRegion('tokyo'); }
});
