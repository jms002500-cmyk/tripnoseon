// 계산만 하는 순수 함수 모음 (DOM을 건드리지 않음 → tests/에서 바로 테스트 가능)
import { AREAS, PLACES, PACE, WD, REGION, disneyArea, cityOfArea, CITY_KO, EVENTS, EATS } from './data.js';
import { ratesOf } from './ledger.js';
import { arriveInfo, departInfo, capBetween, retFlight, toMin } from './flight.js';
import { legOverride } from './moves.js';
import { bestPrice } from './prices.js';
import { bagCapCut, bagFirst } from './bags.js';

export function clone(o){ return JSON.parse(JSON.stringify(o)); }

// 두 지점 사이 직선거리(km)
export function dist(a, b){
  const R = 6371, toR = Math.PI / 180;
  const dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
  const h = Math.sin(dLat/2)**2 + Math.cos(a.lat*toR) * Math.cos(b.lat*toR) * Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function centroid(items){
  const n = items.length;
  return { lat: items.reduce((s,p)=>s+p.lat, 0)/n, lng: items.reduce((s,p)=>s+p.lng, 0)/n };
}

// 'YYYY-MM-DD'를 현지 날짜로 (UTC로 해석하면 하루 밀리는 문제를 피함)
export function parseDate(str){ const [y,m,d] = str.split('-').map(Number); return new Date(y, m-1, d); }
// 장소·식당 찾기. 띄어쓰기·문장부호를 무시하고, 낱말이 모두 들어 있는 곳만. 이름에 맞는 곳이 먼저
const normText = x => String(x || '').toLowerCase().replace(/[\s·,.()'’/-]+/g, '');
export function searchPlaces(list, q, areas = {}){
  const toks = String(q || '').trim().split(/\s+/).map(normText).filter(Boolean);
  if(!toks.length) return [];
  return list.map(p => {
    const name = normText(p.name), tiers = [[name, 8], [normText([p.ja, p.local, p.addr, (areas[p.area] || {}).name].join(' ')), 4],
      [normText([p.kind, p.menu, ...(p.tags || [])].join(' ')), 2], [normText(p.note), 1]];
    let sc = 0;
    for(const t of toks){
      const hit = tiers.find(([h]) => h.includes(t)); if(!hit) return null;
      sc += hit[1] + (name.startsWith(t) ? 4 : 0);
    }
    return { p, sc };
  }).filter(Boolean).sort((a, b) => b.sc - a.sc).map(x => x.p);
}
const shiftDate = (str, n) => { const d = parseDate(str); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// 가는 날·오는 날 고치기. 가는 날을 오는 날 뒤로 옮기면 여행 길이는 그대로 두고 오는 날도 같이 옮김 (날짜가 뒤집혀 일정이 사라지지 않게)
export const datesReversed = s => !!s.start && !!s.end && s.start > s.end;
export function setTripDate(s, k, v){
  const len = s.start && s.end ? Math.max(0, Math.round((parseDate(s.end) - parseDate(s.start)) / 864e5)) : 0;
  s[k] = v;
  if(datesReversed(s)){ if(k === 'start') s.end = shiftDate(s.start, len); else s.start = shiftDate(s.end, -len); }
}

// 지금 여행 지역 범위 안인지 (지역을 바꿔도 전에 담은 다른 지역 장소·숙소 후보는 지우지 않고 숨김)
export function inRegion(pt){ return !!pt && pt.lat != null && dist(REGION.center, pt) <= (REGION.radiusKm || 80); }
// 이번 여행에서 가는 도시들 (AREAS에 적힌 순서, 홍콩 → 선전). 홍콩만·선전만 고르면 그 도시 하나, 도쿄는 []
export function tripCities(s){
  const all = [...new Set(Object.values(AREAS).map(a => a.city).filter(Boolean))];
  return s && s.cityOnly && all.includes(s.cityOnly) ? [s.cityOnly] : all;
}
// 한 도시만 가면 그 도시 키, 아니면 ''
export const onlyCity = s => { const c = tripCities(s); return s && s.cityOnly && c.length === 1 ? c[0] : ''; };
// 홍콩만·선전만이면 다른 도시 장소는 숨김 (담은 표시는 지우지 않아서 다시 둘 다로 바꾸면 돌아옴)
//   담은 가족 식당(EATS)도 장소 모양으로 같이 (eatPlace, v0.92.0)
export function allPlaces(s){
  const all = PLACES.concat((s.custom || []).filter(inRegion), pickedEats(s)); const c = onlyCity(s);
  return c ? all.filter(p => placeCity(p) === c) : all;
}
export function pickedPlaces(s){ return allPlaces(s).filter(p => s.picked[p.id]); }
// 그날 쉬는지: 휴무 요일(closed) 또는 그 날짜만 쉬는 날(closedDates 'YYYY-MM-DD' 배열, 임시 휴관·점검일). d는 buildDays의 날({ wd, key })
export const closedOn = (p, d) => !!(p && d && ((p.closed && p.closed.includes(d.wd)) || (p.closedDates && d.key && p.closedDates.includes(d.key))));
// 쉬는 날이 많으면(조명 쇼처럼 금·토만 하는 곳) 여는 요일로. 날짜 휴관은 '12/8 휴관'처럼 뒤에 붙임
export function closedText(p){
  const out = [];
  if(p.closed && p.closed.length){
    const open = [0, 1, 2, 3, 4, 5, 6].filter(w => !p.closed.includes(w));
    out.push(open.length && open.length <= 3 ? open.map(w => WD[w]).join('·') + '요일만 해요' : p.closed.map(w => WD[w]).join('·') + '요일 휴무');
  }
  if(p.closedDates && p.closedDates.length) out.push(p.closedDates.map(k => { const [, m, d] = k.split('-').map(Number); return `${m}/${d}`; }).join('·') + ' 휴관');
  return out.join(' · ');
}
// 여행 기간에 열리는 행사 (지역 데이터의 EVENTS: { id, name, city, from, to, wd?, ... }).
// 그날 열리는지: from~to 안 + (wd가 있으면) 그 요일
export const eventOn = (e, d) => !!(e && d && d.key && d.key >= e.from && d.key <= e.to && (!e.wd || e.wd.includes(d.wd)));
// 이번 여행 날짜와 겹치고 가는 도시의 행사 → [{ e, days:[날 번호…], whole:여행 내내 열리는지 }] (시작 날짜 순)
export function tripEvents(s, days = buildDays(s)){
  const cs = tripCities(s);
  return (EVENTS || []).filter(e => !e.city || !cs.length || cs.includes(e.city))
    .map(e => { const on = days.filter(d => eventOn(e, d)).map(d => d.i); return { e, days:on, whole:on.length === days.length }; })
    .filter(x => x.days.length)
    .sort((a, b) => a.days[0] - b.days[0] || a.e.from.localeCompare(b.e.from));
}
// 날짜 카드에 한 줄로 보여 줄 그날 행사: 여행 내내 하는 행사는 그 장소가 그날 일정에 있을 때만 (날마다 같은 줄이 붙지 않게)
//   d는 plan(s).days의 날. 도시가 둘이면 그날 자는 도시의 행사만 (모르면 모두)
export function dayEvents(s, d, list = tripEvents(s)){
  const ids = new Set((d.items || []).map(p => p.id).concat(d.full ? [d.full.id] : []));
  const cs = new Set([d.from, d.to].map(x => x && x.key ? cityOfArea(x.key) : '').filter(Boolean));
  return list.filter(x => x.days.includes(d.i) && (!x.e.city || !cs.size || cs.has(x.e.city)) && (!x.whole || (x.e.place && ids.has(x.e.place)))).map(x => x.e);
}
export function kindLabel(k){ return { arrive:'도착하는 날', depart:'돌아오는 날', full:'온종일', single:'당일' }[k]; }

// 여행 날짜 목록. 첫날·마지막 날은 이동 때문에 쓸 수 있는 시간이 절반
export function buildDays(s){
  if(!s.start || !s.end) return [];
  let a = parseDate(s.start), b = parseDate(s.end);
  if(b < a){ const t = a; a = b; b = t; }
  const dates = [];
  for(let d = new Date(a); d <= b && dates.length < 10; d.setDate(d.getDate()+1)) dates.push(new Date(d));
  const base = PACE[s.pace].hours;
  // 비행기 시간을 넣었으면 첫날은 시내에 나서는 시각부터, 마지막 날은 공항 가러 숙소를 나서기 전까지 (js/flight.js)
  //   공항~숙소 시간은 첫날은 처음 가는 도시, 마지막 날은 마지막 도시 기준 (홍콩 → 선전 순). 오가는 길(js/moves.js)에 시각·걸리는 시간을 넣었으면 그 값
  //   오는 편 공항은 직접 고른 값 → 실제 오는 편 항공권 → 모르면 '확인 필요'(js/flight.js retAp, HKG로 짐작하지 않음)
  const cs = tripCities(s); const A = arriveInfo(s.flight, s.city, cs[0] || '', base, legOverride(s, 'in')), Z = departInfo(retFlight(s), s.city, cs[cs.length - 1] || '', base, legOverride(s, 'out'));
  return dates.map((d, i) => {
    const kind = dates.length === 1 ? 'single' : i === 0 ? 'arrive' : i === dates.length-1 ? 'depart' : 'full';
    let cap = (kind === 'arrive' || kind === 'depart') ? Math.max(2, Math.round(base/2)) : base;
    const a = (kind === 'arrive' || kind === 'single') ? A : null, z = (kind === 'depart' || kind === 'single') ? Z : null;
    if(a && z) cap = capBetween(a.ready, z.leave - 30, base); else if(a) cap = a.cap; else if(z) cap = z.cap;
    const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { i, date:d, key, wd:d.getDay(), kind, cap, label:`${d.getMonth()+1}/${d.getDate()} (${WD[d.getDay()]})`,
      ...(a ? { arrive:a } : {}), ...(z ? { depart:z } : {}) };
  });
}

// 동행·취향에 맞는 정도. why는 화면에 보여줄 이유, neg는 주의 사항
export function fitScore(p, s){
  let sc = 0; const why = []; const neg = [];
  const ov = (p.tags || []).filter(t => s.styles.includes(t));
  sc += ov.length * 2; if(ov.length) why.push(ov.join('·'));
  const kids = s.who === 'family' ? s.kids : [];
  if(kids.length){
    const teen = kids.find(a => a >= 10); const young = kids.some(a => a < 7);
    if(p.kid === 'adult'){ sc -= 4; neg.push('어른 취향 골목'); }
    if(p.kid === 'teen' && teen != null){ sc += 2; why.push(`${teen}살이 좋아할 곳`); }
    if(p.kid === 'kids'){ sc += 2; why.push('아이와 가기 좋아요'); }
    if(p.kid === 'teen' && young && teen == null) sc -= 1;
  } else if(s.who === 'parents'){
    if((p.tags || []).some(t => t === '문화·역사' || t === '자연·산책')){ sc += 1.5; why.push('부모님과 천천히 둘러보기 좋아요'); }
    if(p.kid === 'teen') sc -= 1;
  } else if(s.who){
    if(p.kid === 'kids') sc -= 1;
    if(p.kid === 'adult'){ sc += 1; why.push('어른끼리 가기 좋아요'); }
  }
  if(p.book) neg.push('예약 필요');
  return { score:sc, why, neg };
}

// 하루 종일 쓰는 곳(디즈니 등)을 어느 날에 둘지. 사용자가 고른 날 우선, 없으면 평일 온종일 날
// 일차별 확정: s.dlock { 'YYYY-MM-DD': true } (함께 짜기로 공유). 확정한 날은 장소를 고정(assign·fullDay)해 두고
// 자동 배치·다시 짜기·비 오는 날 바꾸기가 그날을 건드리지 않음. 날짜를 바꾸면 풀림
export const isLocked = (s, d) => !!(d && s.dlock && s.dlock[d.key]);
export function lockDay(s, i){
  const P = plan(s); const d = P.days[i]; if(!d) return s;
  d.items.forEach(p => { s.assign[p.id] = i; });
  if(d.full) s.fullDay = Object.assign({}, s.fullDay, { [d.full.id]:i });
  s.dlock = Object.assign({}, s.dlock, { [d.key]:true });
  return s;
}
export function unlockDay(s, i){
  const d = buildDays(s)[i]; if(!d || !s.dlock) return s;
  const o = Object.assign({}, s.dlock); delete o[d.key]; s.dlock = o; return s;
}
// '다시 짜기': 확정한 날에 고정한 장소만 남기고 손으로 옮긴 것을 지움
export function keepLockedAssign(s){
  const days = buildDays(s); const out = {};
  Object.entries(s.assign || {}).forEach(([id, di]) => { if(di >= 0 && isLocked(s, days[di])) out[id] = di; });
  return out;
}

// 날마다 출발·돌아갈 숙소가 있는 도시 (홍콩·선전처럼 도시가 둘인 지역만, 아니면 빈 집합)
const dayCities = (s, days) => dayHotels(s, days).map(h => new Set([h.from, h.to].map(x => x && x.key ? cityOfArea(x.key) : '').filter(Boolean)));
// 그날 자는 도시가 아닌 곳이면 true (국경을 왕복해야 함)
const offCity = (dc, p) => { const c = placeCity(p); return !!c && dc.size > 0 && !dc.has(c); };

// ── 이날의 메인 (v0.91.0, 2026-11-16 사용자 요청: 메인(예: 디즈니랜드)을 고르면 그 근처 담은 곳으로 그날 동선을 짬) ──
//   s.dmain { 'YYYY-MM-DD': 장소 id } (함께 짜기로 공유). 담은 곳만 메인이 됨. 한 곳은 하루의 메인만
export const NEAR_MAIN_KM = 2.5;   // 메인 근처: 걸어서·지하철 한두 정거장
export const isFood = p => !!p && (p.kind === '먹거리' || (p.tags || []).includes('맛집'));

// ── 앱이 고른 가족 식당 담기 (v0.92.0, 2026-11-16 사용자 요청: 앱에 보이는 식당·장소는 모두 담을 수 있게, 담은 것들로 동선을 짜게) ──
//   식당 자료(EATS)는 장소(PLACES)와 따로 두고, 담은 식당만 장소 모양으로 바꿔 allPlaces에 넣음 → 일정·메인·지도·공유·저장 목록에 같이 쓰임
const EAT_SNACK = new Set(['디저트', '카페']);
const eatCache = new WeakMap();
export function eatPlace(e){
  let p = eatCache.get(e); if(p) return p;
  p = { id:e.id, name:e.name, ja:e.local || '', addr:e.addr || '', mapq:e.mapq || '', area:e.area, lat:+e.lat, lng:+e.lng,
    kind:'먹거리', ekind:e.kind || '', indoor:e.indoor, hours:EAT_SNACK.has(e.kind) ? 0.5 : 1, tags:['맛집'], kid:'kids',
    closed:Array.isArray(e.closed) ? e.closed.slice() : [], note:[e.kind, e.menu].filter(Boolean).join(' · '), eat:true };
  eatCache.set(e, p); return p;
}
function pickedEats(s){ return (EATS || []).filter(e => s && s.picked && s.picked[e.id]).map(eatPlace); }
// 끼니로 먹는 곳(그날 점심·저녁 자리에 넣음): 담은 가족 식당(디저트·카페 빼고)과 구글 지도에서 담은 식당
export const mealStop = p => !!p && (p.eat ? !EAT_SNACK.has(p.ekind) : !!(p.custom && p.kind === '먹거리' && p.hours >= 1));
export const MAX_MEALS = 2;     // 하루에 자동으로 넣는 식당 (점심·저녁). 날짜를 직접 정하면 더 넣을 수 있음
export const LUNCH_BY = 13.5;   // 이 시각 전에 다니기 시작하는 날만 점심 자리가 있음
// 식당은 원래 비워 둔 식사 시간(하루 끝 계산의 식사 1시간 30분)에 먹어서, 다닐 시간·하루 장소 수에는 안 셈
const useOf = p => mealStop(p) ? 0 : p.hours;
// 짐 들고 국경 넘는 날(plan의 d.cross, 짐을 먼저 옮긴 날 d.start는 빼고) → [떠나는 도시, 자는 도시] | null
const stayCity = h => h && (h.key || h.area) && AREAS[h.key || h.area] ? cityOfArea(h.key || h.area) : '';
export const crossOf = d => d && d.cross && !d.start && stayCity(d.from) && stayCity(d.to) && stayCity(d.from) !== stayCity(d.to) ? [stayCity(d.from), stayCity(d.to)] : null;
// 그날 다니기 시작하는 시각(시): 도착하는 날 오후 2시, 짐을 먼저 옮긴 날은 그만큼 늦게 (food.js mealSlots와 같은 기준)
export const dayStartH = d => d.kind === 'arrive' ? 14 : 10 + (d.lead || 0) / 60;
// 그날 식당이 점심인지 저녁인지 (orderDay가 첫 식당을 점심 자리, 다음 식당을 저녁 자리에 둠) → { 장소 id: '점심' | '저녁' }
//   시각 어림: 다니기 시작하는 시각 + 앞 곳마다 머무는 시간·이동 30분 + 도시가 바뀌면(국경) 1시간 30분. 3시 전 첫 식당이 점심
export const BORDER_H = 1.5;
const cityOf = p => p && (p.area || p.lat != null) ? placeCity(p) : '';
export function mealLabels(d){
  const out = {}; let t = dayStartH(d), lunch = t < LUNCH_BY, prev = '';
  (d.items || []).forEach(p => {
    const c = cityOf(p); if(prev && c && c !== prev) t += BORDER_H; if(c) prev = c;
    if(mealStop(p)){ out[p.id] = lunch && t < 15 ? '점심' : '저녁'; if(out[p.id] === '점심') lunch = false; }
    t += p.hours + 0.5;
  });
  return out;
}
// 메인 → 그날 번호 { 장소 id: 날 i }
export function mainIdx(s, days){
  const out = {}; const dm = s.dmain || {};
  days.forEach(d => { const id = dm[d.key]; if(id && s.picked && s.picked[id] && out[id] == null) out[id] = d.i; });
  return out;
}

export function fullAssign(s, days){
  const res = {}; const used = new Set(); const dc = dayCities(s, days);
  const fulls = pickedPlaces(s).filter(p => p.full);
  const fullIdx = days.filter(d => d.kind === 'full' || d.kind === 'single').map(d => d.i);
  const pool = fullIdx.length ? fullIdx : days.map(d => d.i);
  // 메인으로 고른 날이 먼저: 하루 종일 메인은 그날에, 하루 종일이 아닌 메인이 있는 날은 다른 하루 종일 곳을 자동으로 안 넣음
  const mi = mainIdx(s, days); const fullIds = new Set(fulls.map(p => p.id));
  const reserved = new Set(Object.keys(mi).filter(id => !fullIds.has(id)).map(id => mi[id]));
  fulls.forEach(p => { const w = mi[p.id]; if(w != null && !used.has(w)){ res[p.id] = w; used.add(w); } });
  fulls.forEach(p => { if(res[p.id] != null) return; const w = s.fullDay[p.id]; if(w != null && pool.includes(w) && !used.has(w) && !reserved.has(w)){ res[p.id] = w; used.add(w); } });
  fulls.forEach(p => {
    if(res[p.id] != null) return;
    const free = pool.filter(i => !used.has(i) && !reserved.has(i) && !isLocked(s, days[i]) && !closedOn(p, days[i])); if(!free.length){ res[p.id] = null; return; }   // 확정한 날·쉬는 날·메인 날에는 자동으로 안 넣음
    const inCity = free.filter(i => !offCity(dc[i], p)); const base = inCity.length ? inCity : free;   // 그 도시에서 자는 날 먼저
    const wk = base.filter(i => days[i].wd >= 1 && days[i].wd <= 5);
    const pick = (wk.length ? wk : base)[0]; res[p.id] = pick; used.add(pick);
  });
  return res;
}

// 하루 종일 쓰는 날을 뺀 나머지 날의 시간 합계 vs 담은 곳에 필요한 시간
export function capacity(s){
  const days = buildDays(s); const fa = fullAssign(s, days);
  const fullDays = new Set(Object.values(fa).filter(v => v != null));
  const total = days.filter(d => !fullDays.has(d.i)).reduce((x,d) => x + d.cap, 0);
  const used = pickedPlaces(s).filter(p => !p.full).reduce((x,p) => x + useOf(p), 0);   // 식당은 식사 시간에 먹어서 안 셈
  return { total, used };
}

// 장소·숙소가 속한 도시 (홍콩·선전처럼 한 여행에 도시가 둘인 지역만, 도쿄는 '')
export const placeCity = p => cityOfArea(p.area && AREAS[p.area] ? p.area : nearestArea(p).key);

// 숙소 동네 순위: 담은 곳까지 평균 직선거리 + (디즈니가 있으면) 디즈니 이동 시간 가중
//   city를 주면 그 도시 동네만, 그 도시에 담은 곳만으로 따짐 (나눠 자기 추천용)
export function rankAreas(s, city = onlyCity(s)){
  const picked = pickedPlaces(s); let dayPicks = picked.filter(p => !p.full);
  const hasDisney = picked.some(p => p.full && p.area === disneyArea()) && (!city || cityOfArea(disneyArea()) === city);
  if(city) dayPicks = dayPicks.filter(p => placeCity(p) === city);
  return Object.entries(AREAS).filter(([, a]) => a.hotel && (!city || a.city === city)).map(([key, a]) => {
    const ds = dayPicks.map(p => dist(a, p));
    const avg = ds.length ? ds.reduce((x,y) => x+y, 0)/ds.length : 0;
    const near = ds.filter(x => x <= 2.5).length;
    const score = avg + (hasDisney ? a.disneyMin/12 : 0);
    return { key, a, avg, near, score };
  }).sort((x, y) => x.score - y.score);
}

// 두 도시에 장소를 담았을 때 나눠 자기 추천: 도시마다 담은 시간(하루 종일 곳은 하루치)에 비례해 밤을 나눔
//   도시마다 최소 1박, 순서는 AREAS에 적힌 도시 순서(홍콩 → 선전). 한 도시뿐이거나 2박 미만이면 null
export function suggestSplit(s){
  const n = nights(s); if(n < 2) return null;
  const order = tripCities(s); if(order.length < 2) return null;
  const hrs = {}; const dayH = PACE[s.pace].hours;
  pickedPlaces(s).forEach(p => { const c = placeCity(p); if(c) hrs[c] = (hrs[c] || 0) + (p.full ? dayH : p.hours); });
  const cities = order.filter(c => hrs[c] > 0); if(cities.length < 2 || cities.length > n) return null;
  const tot = cities.reduce((x, c) => x + hrs[c], 0);
  const out = cities.map(c => ({ city:c, hours:hrs[c], nights:Math.max(1, Math.round(n * hrs[c] / tot)) }));
  const sum = () => out.reduce((x, o) => x + o.nights, 0);
  while(sum() > n){ const o = out.filter(o => o.nights > 1).sort((a, b) => b.nights - a.nights)[0]; o.nights--; }
  while(sum() < n){ out.slice().sort((a, b) => b.hours / b.nights - a.hours / a.nights)[0].nights++; }
  return out.map(o => { const r = rankAreas(s, o.city)[0]; return { ...o, key:r.key, a:r.a }; });
}
// 추천대로 밤마다 동네 정하기 → s.nights 값
export function splitNights(s, sp){
  const list = buildDays(s).slice(0, -1); const out = {}; let i = 0;
  sp.forEach(o => { for(let k = 0; k < o.nights && i < list.length; k++) out[list[i++].key] = 'area:' + o.key; });
  return out;
}

// 가장 가까운 동네
export function nearestArea(pt){
  let best = null, bd = Infinity;
  Object.entries(AREAS).forEach(([k, a]) => { const d = dist(a, pt); if(d < bd){ bd = d; best = k; } });
  return { key:best, km:bd };
}

// 일정의 출발점. 숙소 후보를 정했으면 그 호텔 위치, 아니면 정한 동네(없으면 1순위 동네) 중심
const hotelPt = h => { const k = h.area || nearestArea(h).key; return { ...AREAS[k], key:k, name:h.name, lat:h.lat, lng:h.lng, cand:true, hid:h.id }; };
export function hotelOf(s){
  const h = (s.hotels || []).find(x => x.id === s.hotelPick && x.lat != null && inRegion(x));
  if(h) return hotelPt(h);
  const k = s.hotelArea && AREAS[s.hotelArea] ? s.hotelArea : rankAreas(s)[0].key; return { key:k, ...AREAS[k] };
}

// 담은 곳(하루 종일 쓰는 곳 제외)까지 평균 직선거리. 담은 곳이 없으면 null
// 나눠 자기: s.nights { '그날 밤 YYYY-MM-DD': 숙소 후보 id } (함께 짜기로 공유). 정하지 않은 밤은 정한 숙소(hotelOf)
//   값이 'area:동네키'면 숙소를 아직 안 정하고 동네만 정한 밤 (홍콩·선전처럼 밤마다 도시가 바뀔 때)
//   정하지 않은 밤은, 동네·숙소를 아직 안 정했고 두 도시에 장소를 담았으면 나눠 자기 추천(suggestSplit)대로
export function autoNight(s, key){
  if((s.hotelArea && AREAS[s.hotelArea]) || (s.hotels || []).some(x => x.id === s.hotelPick && x.lat != null && inRegion(x))) return null;
  const sp = suggestSplit(s); const v = sp && splitNights(s, sp)[key]; return v ? v.slice(5) : null;
}
export function nightHotel(s, key){
  let id = s.nights && s.nights[key];
  if(!id){ const ak = autoNight(s, key); if(ak) id = 'area:' + ak; }
  if(id && id.startsWith('area:')){ const k = id.slice(5); if(AREAS[k]) return { key:k, ...AREAS[k], name:AREAS[k].name }; }
  const h = id && (s.hotels || []).find(x => x.id === id && x.lat != null && inRegion(x));
  return h ? hotelPt(h) : hotelOf(s);
}
// 날마다 출발 숙소(전날 밤)·돌아갈 숙소(그날 밤). 첫날은 그날 밤 숙소에서, 마지막 날은 전날 밤 숙소로
export function dayHotels(s, days){
  return days.map((d, i) => {
    const night = i < days.length - 1 || days.length === 1 ? nightHotel(s, d.key) : null;
    const prev = i > 0 ? nightHotel(s, days[i - 1].key) : null;
    return { from:prev || night, to:night || prev };
  });
}
// 숙소를 옮기는지 (밤마다 숙소가 하나라도 다르면)
export const isSplitStay = (s, days) => new Set(dayHotels(s, days).flatMap(h => [h.from.name, h.to.name])).size > 1;

export function avgToPicks(s, pt){
  const ds = pickedPlaces(s).filter(p => !p.full).map(p => dist(pt, p));
  return ds.length ? ds.reduce((x,y) => x+y, 0)/ds.length : null;
}

export function nights(s){ const n = buildDays(s).length; return n > 1 ? n - 1 : 0; }
export function partySize(s){ return !s.who ? 0 : s.who === 'solo' ? 1 : s.who === 'family' ? s.adults + s.kids.length : s.adults; }

// 숙소 후보 비교. 위치 점수는 동네 순위와 같은 방식(담은 곳까지 평균 직선거리 + 디즈니 이동 시간 가중)
//   sort: 'place' 위치 점수순 | 'price' 1박 가격순 (가격 없는 곳은 뒤로)
//   가격은 카드 가격과 사이트별로 적은 가격 중 가장 싼 것(환율 s.fx로 s.hotelCur에 맞춤)
//   위치를 아직 모르는 후보는 noLoc으로 따로 돌려줌
export function compareHotels(s, sort){
  const picked = pickedPlaces(s); const dayPicks = picked.filter(p => !p.full);
  const hasDisney = picked.some(p => p.full && p.area === disneyArea());
  const n = nights(s); const ppl = partySize(s);
  const rows = []; const noLoc = [];
  (s.hotels || []).forEach(h => {
    if(h.lat == null){ noLoc.push(h); return; }
    if(!inRegion(h)) return;   // 다른 지역 숙소 후보는 숨김
    const area = h.area || nearestArea(h).key; const a = AREAS[area];
    const ds = dayPicks.map(p => dist(h, p));
    const avg = ds.length ? ds.reduce((x,y) => x+y, 0)/ds.length : 0;
    const near = ds.filter(x => x <= 2.5).length;
    const disneyMin = a.disneyMin != null ? a.disneyMin : 60;
    const score = avg + (hasDisney ? disneyMin/12 : 0);
    const best = bestPrice(h, s.hotelCur, ratesOf(s));
    const price = best ? best.value : null;
    const total = price && n ? price * n : null;
    rows.push({ h, area, a, avg, near, score, best, price, total, per: total && ppl ? Math.round(total / ppl) : null });
  });
  const byPlace = (x, y) => x.score - y.score;
  rows.sort(sort === 'price' ? (x, y) => ((x.price || Infinity) - (y.price || Infinity)) || byPlace(x, y) : byPlace);
  return { rows, noLoc, hasDisney, nights:n, people:ppl, dayCount:dayPicks.length };
}

// 언제 가면 좋은 곳인지: 2 = 저녁에만(야시장·빛 쇼·야경), 1 = 해 질 녘부터가 좋음, 0.5 = 오후부터(점심 뒤에 가게가 여는 시장), 0 = 아무 때나. 자료에 eve를 적었으면 그 값
const NIGHT_KIND = /야경|일루미네이션/, NIGHT_NAME = /야시장|night\s*market|夜市|灯光秀|燈光|light\s*show|빛 쇼|조명 쇼/i;
export function lateOf(p){
  if(!p) return 0; if(p.eve === 0 || p.eve === 0.5 || p.eve === 1 || p.eve === 2) return p.eve;
  return NIGHT_KIND.test(p.kind || '') || NIGHT_NAME.test(`${p.name || ''} ${p.ja || ''}`) ? 2 : 0;
}
export const LATE_AT = { 1:16 * 60 + 30, 2:18 * 60 };   // 이 시각 전에 가면 덜 좋음 (12월 홍콩 해 지는 때 5시 40분쯤)
export const NIGHT_END = 21 * 60 + 30;                  // 저녁 곳이 있는 날은 이때까지 다님
export const lateText = p => ({ 0.5:'오후에 가요', 1:'해 질 녘이 좋아요', 2:'저녁에 가요' })[lateOf(p)] || '';
// 하루 순서: 아무 때나 가는 곳(사원·공원) → 오후부터 여는 곳 → 해 질 녘 곳 → 저녁 곳 (각각 앞 곳에서 가까운 순)
//   식당(mealStop)은 따로 빼서 점심 자리(12시쯤 있을 곳 다음)·저녁 자리(저녁 곳 바로 앞, 없으면 맨 끝)에 끼움. t0: 다니기 시작하는 시각
//   cities: 짐 들고 국경 넘는 날 [떠나는 도시, 자는 도시] → 떠나는 도시 곳을 먼저 다 돌고 넘어가서 자는 도시 곳 (식당도 각 도시 안에서 점심·저녁 자리)
export function orderDay(items, start, t0 = 10, cities){
  if(cities && cities[0] && cities[1] && cities[0] !== cities[1]){
    const after = items.filter(p => cityOf(p) === cities[1]), before = items.filter(p => !after.includes(p));
    if(before.length && after.length){
      const A = orderDay(before, start, t0);
      const t1 = t0 + A.reduce((t, p) => t + p.hours + 0.5, 0) + BORDER_H;
      return A.concat(orderDay(after, A[A.length - 1], t1));
    }
  }
  const meals = items.filter(p => mealStop(p) && lateOf(p) === 0); const rest = items.filter(p => !meals.includes(p));
  const out = []; let cur = start;
  [0, 0.5, 1, 2].forEach(k => { const list = rest.filter(p => lateOf(p) === k); if(!list.length) return; const o = orderNN(list, cur || list[0]); out.push(...o); cur = o[o.length - 1]; });
  if(!meals.length) return out;
  const nearest = (list, pt) => { let bi = 0, bd = Infinity; if(pt) list.forEach((p, i) => { const k = dist(pt, p); if(k < bd){ bd = k; bi = i; } }); return bi; };
  const put = k => { const m = meals.splice(nearest(meals, k ? out[k - 1] : start), 1)[0]; out.splice(k, 0, m); };
  if(t0 < LUNCH_BY){   // 점심: 아무 때나 가는 곳을 돌다 12시쯤 된 자리 (오후부터 여는 곳·해 질 녘 곳보다는 앞)
    let t = t0, k = 0; while(k < out.length && t < 11.75 && lateOf(out[k]) === 0){ t += out[k].hours + 0.5; k++; }
    put(k);
  }
  while(meals.length){ const k = out.findIndex(p => lateOf(p) === 2); put(k < 0 ? out.length : k); }   // 저녁
  return out;
}

// 가장 가까운 곳부터 차례로 (간단한 동선 정렬)
export function orderNN(items, start){
  const left = items.slice(); const out = []; let cur = start;
  while(left.length){
    let bi = 0, bd = Infinity;
    left.forEach((p, i) => { const d = dist(cur, p); if(d < bd){ bd = d; bi = i; } });
    cur = left.splice(bi, 1)[0]; out.push(cur);
  }
  return out;
}

// 하루에 자동으로 넣는 장소 수 한도 (동행 단계의 속도). 30분 이하로 지나가는 곳은 반 곳으로 셈
export const MAX_STOPS = { relaxed:4, normal:5, packed:7 };
const stopN = p => mealStop(p) ? 0 : p.hours <= 0.5 ? 0.5 : 1;   // 식당은 안 셈 (하루 식당은 MAX_MEALS로 따로)
// 두 곳 사이 이동 어림(분): 1km 안은 걸어서, 그보다 멀면 지하철 (하루 시간 계산용, 국경은 안 넘음)
const hopMin = (a, b) => { if(!a || !b || a.lat == null || b.lat == null) return 0; const k = dist(a, b); return k <= 1 ? Math.round(k * 1.3 / 4.5 * 60) : Math.round(10 + k * 1.3 / 30 * 60); };
// 손으로 한 곳을 옮길 때: 지금 일정의 다른 곳은 그 날짜에 그대로 고정 (옮긴 곳을 기준으로 나머지가 다시 묶여 다른 날까지 바뀌지 않게)
export function pinPlan(s, P){
  const a = Object.assign({}, s.assign); (P || plan(s)).days.forEach(d => d.items.forEach(p => { if(a[p.id] == null) a[p.id] = d.i; })); return a;
}

// 날짜별 일정 초안
//  1) 하루 종일 쓰는 곳을 먼저 배치
//  2) 사용자가 직접 옮긴 곳(s.assign) 배치 (-1은 빼두기)
//  3) 나머지는 동네끼리 묶어서, 시간·휴무일을 지키며 가까운 날에 배치
export function plan(s){
  const days = buildDays(s); const dh = dayHotels(s, days);
  const res = days.map((d, i) => ({ ...d, full:null, items:[], used:0, locked:isLocked(s, d), from:dh[i].from, to:dh[i].to, main:null, meals:[] }));
  const hotel = hotelOf(s); const fa = fullAssign(s, days); const unassigned = []; const auto = []; const dc = dayCities(s, days);
  // 메인: 하루 종일이 아닌 메인은 그날에 넣고(손으로 옮긴 것보다 먼저), 하루 종일 메인 날에는 그 근처에 담아 둔 먹을 곳을 '먹을 곳'(meals)으로 붙임
  const mi = mainIdx(s, days); const byId = {}; pickedPlaces(s).forEach(p => { byId[p.id] = p; });
  const fmd = days.map(d => { const id = (s.dmain || {})[d.key]; const p = id && byId[id]; return p && p.full && fa[p.id] === d.i ? { i:d.i, main:p } : null; }).filter(Boolean);
  const maxN = MAX_STOPS[s.pace] || MAX_STOPS.normal;
  // 짐 들고 국경을 넘는 날(홍콩 → 선전 숙소)은 체크아웃·출입국에 2시간쯤 빼고 계산
  res.forEach(d => { if(dc[d.i].size > 1){ d.cap = Math.max(Math.min(2, d.cap), d.cap - 2); d.cross = true; } });
  res.forEach(d => { const c = bagCapCut(s, d); if(c) d.cap = Math.max(0, d.cap - c); });   // 짐 맡겼다 찾으러 되돌아가는 시간 (js/bags.js)
  // '먼저 옮기기'를 고른 날: 아침에 새 숙소에 짐을 맡긴 뒤 그 근처에서 다님 → 출발점은 새 숙소(d.start), 그만큼 늦게 시작(d.lead 분).
  //   국경을 넘는 날이면 떠나는 도시의 장소는 자동으로 안 넣음(다시 국경을 넘어야 하니까. 손으로는 옮길 수 있음)
  res.forEach(d => { if(!bagFirst(s, d)) return; d.start = d.to; d.lead = d.cross ? 120 : hopMin(d.from, d.to) + 20;
    const c = d.cross && d.to && d.to.key ? cityOfArea(d.to.key) : ''; if(c) dc[d.i] = new Set([c]); });
  pickedPlaces(s).forEach(p => {
    if(p.full){
      const di = fa[p.id];
      if(di == null){ unassigned.push({ p, why:'하루를 통째로 쓸 날이 없어요' }); return; }
      res[di].full = p; res[di].used = res[di].cap; if(mi[p.id] === di) res[di].main = p; return;
    }
    const md = mi[p.id];
    if(md != null && !res[md].full){ res[md].items.push(p); res[md].used += useOf(p); res[md].n = (res[md].n || 0) + stopN(p); res[md].main = p; return; }
    const m = s.assign[p.id];
    if(m == null && fmd.length && isFood(p)){   // 하루 종일 메인(디즈니 등) 근처에 담은 식당 → 그날 먹을 곳
      const nb = fmd.map(x => ({ x, k:dist(p, x.main) })).filter(o => o.k <= NEAR_MAIN_KM).sort((a, b) => a.k - b.k)[0];
      if(nb){ res[nb.x.i].meals.push(p); return; }
    }
    if(m === -1){ unassigned.push({ p, why:'직접 빼둔 곳' }); return; }
    if(m != null && m >= 0 && m < res.length && res[m].full && isFood(p)){ res[m].meals.push(p); return; }   // 하루 종일 날로 정한 식당 → 그날 먹을 곳 (시간엔 안 넣음)
    if(m != null && m >= 0 && m < res.length && !res[m].full){ res[m].items.push(p); res[m].used += useOf(p); res[m].n = (res[m].n || 0) + stopN(p); return; }
    auto.push(p);
  });
  // 꼭 갈 곳을 먼저 (시간이 모자라면 꼭 갈 곳이 아닌 곳이 빠지게), 그다음 동네 단위로 묶기: 큰 묶음(그리고 꼭 갈 곳이 있는 묶음)부터 배치
  const groupHours = {}, groupMust = {};
  auto.forEach(p => { groupHours[p.area] = (groupHours[p.area] || 0) + useOf(p); if(s.must[p.id]) groupMust[p.area] = 1; });
  auto.sort((a, b) => (s.must[b.id]?1:0) - (s.must[a.id]?1:0) || (groupMust[b.area]||0) - (groupMust[a.area]||0) || groupHours[b.area] - groupHours[a.area]
    || a.area.localeCompare(b.area) || (s.must[b.id]?1:0) - (s.must[a.id]?1:0) || b.hours - a.hours);
  auto.forEach(p => {
    let best = null, bestCost = Infinity, bestHop = 0, blockedByClosed = false, blockedByCity = false, blockedByMeal = false;
    const meal = mealStop(p);
    res.forEach(d => {
      if(d.full || d.locked) return;
      if(d.used + useOf(p) > d.cap + 0.01) return;
      if(meal && (!(d.cap > 0) || d.items.filter(mealStop).length >= MAX_MEALS)){ if(d.cap > 0) blockedByMeal = true; return; }   // 식당은 하루 점심·저녁 두 곳까지
      if(meal && crossOf(d)){   // 짐 들고 국경 넘는 날: 떠나는 도시 식당은 점심 한 곳(점심 자리가 있는 날만), 자는 도시 식당은 저녁 한 곳 (v0.92.2, 폰에서 찾음: 선전에 넘어간 뒤 홍콩 저녁)
        const [, cTo] = crossOf(d); const here = cityOf(p) === cTo;
        if(d.items.some(q => mealStop(q) && (cityOf(q) === cTo) === here) || (!here && dayStartH(d) >= LUNCH_BY)){ blockedByMeal = true; return; }
      }
      if((d.n || 0) + stopN(p) > maxN + 0.01) return;   // 하루 장소 수 한도
      const hop = d.items.length ? Math.min(...d.items.map(q => hopMin(q, p))) : hopMin(d.start || d.from, p);
      if(d.used * 60 + (d.trav || 0) + hop + useOf(p) * 60 > (d.cap + 3) * 60) return;   // 이동까지 더하면 하루가 넘치는 날
      if(closedOn(p, d)){ blockedByClosed = true; return; }
      if(offCity(dc[d.i], p)){ blockedByCity = true; return; }   // 그날 자는 도시가 아니면 국경 왕복이라 자동으로는 안 넣음 (손으로는 옮길 수 있음)
      let c;
      if(d.items.some(q => q.area === p.area)) c = dist(p, centroid(d.items)) * 0.2;
      else if(d.items.length){ const k = dist(p, centroid(d.items)); c = k <= 4 ? 1 + k : 8 + k; }
      else c = 5 + (dist(p, d.start || d.from) + dist(p, d.to)) * 0.05 + (d.kind === 'full' || d.kind === 'single' ? 0 : 2);
      if(lateOf(p) === 2 && d.from && d.to && d.from.name !== d.to.name) c += 30;   // 저녁 곳은 숙소 옮기는 날을 피함 (짐 들고 밤늦게 이동)
      if(d.main){ const k = dist(p, d.main); c = k <= NEAR_MAIN_KM ? k * 0.1 - 20 : c + 6; }   // 메인 날: 근처(2.5km)는 그날로 모으고, 먼 곳은 덜 넣음
      if(meal) c += d.items.filter(mealStop).length * 1.5;   // 식당은 아직 식당이 없는 날을 조금 더
      if(c < bestCost){ bestCost = c; best = d; bestHop = hop; }
    });
    if(best){ best.items.push(p); best.used += useOf(p); best.n = (best.n || 0) + stopN(p); best.trav = (best.trav || 0) + bestHop; }
    else unassigned.push({ p, why: blockedByMeal ? `${CITY_KO[placeCity(p)] ? CITY_KO[placeCity(p)] + '에서 ' : ''}점심·저녁 식당 자리(하루 ${MAX_MEALS}곳)가 다 찼어요. 날짜를 직접 고르면 더 넣을 수 있어요`
      : blockedByCity ? `${CITY_KO[placeCity(p)] || '그 도시'}에서 자는 날에 시간이 없어요${blockedByClosed ? '(휴무일 포함)' : ''}. 다른 날로 옮기면 국경을 오가야 해요`
      : blockedByClosed ? '남은 날짜가 휴무일이에요' : '시간이 모자라요' });
  });
  res.forEach(d => { d.items = orderDay(d.items, d.start || d.from, dayStartH(d), crossOf(d)); d.items = applyOrder(s, d, dayStartH(d)); });   // 야시장·야경은 그날 맨 뒤, 식당은 점심·저녁 자리, 국경 넘는 날은 떠나는 도시 먼저
  return { days:res, unassigned, hotel };
}

// 손으로 정한 하루 순서·시작 시각 (v0.96.0, 2026-12-17 사용자 요청: "순서 바꾸기·시각 정하기도 넣어줘")
//   s.dorder: { 'YYYY-MM-DD': [장소 id…] } 그날 순서를 손으로 정했으면 그대로(나중에 그날로 들어온 곳은 자동 순서대로 뒤에), d.manual = true
//   s.ptime:  { 장소 id: 'HH:MM' } 그 시각에 시작(예약·입장 시각, ics.js dayTimes가 그 시각까지 기다리고 늦으면 late)
//   순서를 손으로 안 정한 날은 시각 정한 곳을 그 시각 자리로 끼움: 나머지는 자동 순서대로 어림 시각(앞 곳 + 20분 이동)을 매겨 같이 줄 세움
export const fixedMin = (s, p) => p && s.ptime ? toMin(s.ptime[p.id]) : null;
export function applyOrder(s, d, t0 = 10){
  const items = d.items || []; const man = (s.dorder || {})[d.key];
  if(Array.isArray(man) && man.length){
    const at = new Map(man.map((id, j) => [id, j])); const idx = new Map(items.map((p, j) => [p.id, j]));
    const k = p => at.has(p.id) ? at.get(p.id) : man.length + idx.get(p.id);
    d.manual = true; return items.slice().sort((a, b) => k(a) - k(b));
  }
  if(!items.some(p => fixedMin(s, p) != null)) return items;
  const key = new Map(); let t = Math.round(t0 * 60);
  items.forEach(p => { if(fixedMin(s, p) != null) return; if(lateOf(p) === 2 && t < LATE_AT[2]) t = LATE_AT[2]; key.set(p.id, t); t += Math.round((p.hours || 1) * 60) + 20; });
  items.forEach(p => { const f = fixedMin(s, p); if(f != null) key.set(p.id, f); });
  return items.map((p, j) => [p, j]).sort((a, b) => key.get(a[0].id) - key.get(b[0].id) || a[1] - b[1]).map(x => x[0]);
}
// 그날 순서에서 한 곳을 앞(-1)·뒤(+1)로: 지금 순서를 그날 손 순서(s.dorder)로 남기고, 그날 곳은 그날에 고정(s.assign)
export function moveInDay(s, i, id, dir){
  const P = plan(s); const d = P.days[i]; if(!d) return s;
  const ids = d.items.map(p => p.id); const j = ids.indexOf(id); const k = j + dir;
  if(j < 0 || k < 0 || k >= ids.length) return s;
  [ids[j], ids[k]] = [ids[k], ids[j]];
  s.dorder = Object.assign({}, s.dorder, { [d.key]:ids });
  s.assign = Object.assign({}, s.assign); d.items.forEach(p => { s.assign[p.id] = i; });
  return s;
}
// 시작 시각 정하기·지우기: 'HH:MM'이 아니면 지움. 정하면 그곳을 지금 날짜에 고정(하루 종일 곳은 fullDay가 이미 날짜)
export function setPlaceTime(s, id, hm){
  const o = Object.assign({}, s.ptime);
  if(toMin(hm) == null){ delete o[id]; s.ptime = o; return s; }
  o[id] = hm; s.ptime = o;
  const P = plan(s); const d = P.days.find(x => x.items.some(p => p.id === id));
  if(d) s.assign = Object.assign({}, s.assign, { [id]:d.i });
  return s;
}

// 숙소 옮기는 날 짐 방법(s.bags)을 바꿀 때: 그날 다닐 시간·도시가 달라져 전체가 다시 묶이면, 다른 날 곳은 지금 날짜에 고정하고 그날 곳만 다시 놓음.
//   key: 그 날짜, bags: 바꾼 뒤 값 → { assign: 새 s.assign, out: 이 때문에 새로 일정에서 빠진 곳들 }
export function rebag(s, key, bags){
  const P0 = plan(s); const at0 = {}; P0.days.forEach(d => d.items.forEach(p => { at0[p.id] = d.i; }));
  const u0 = new Set(P0.unassigned.map(u => u.p.id)); const d0 = P0.days.find(d => d.key === key);
  const s1 = Object.assign({}, s, { bags }); let assign = s.assign;
  if(d0 && plan(s1).days.some(d => d.i !== d0.i && d.items.some(p => at0[p.id] !== d.i))){
    assign = pinPlan(s, P0); d0.items.forEach(p => { if(s.assign[p.id] == null) delete assign[p.id]; });
  }
  const P1 = plan(Object.assign({}, s1, { assign }));
  return { assign, out:P1.unassigned.filter(u => !u0.has(u.p.id)).map(u => u.p) };
}

// 추천 순서대로 남은 시간을 채울 장소 id 목록
export function autoPickIds(s){
  const cap = capacity(s); let left = cap.total - cap.used; const ids = [];
  allPlaces(s).filter(p => !s.picked[p.id] && !p.full)
    .map(p => ({ p, sc: fitScore(p, s).score })).sort((x, y) => y.sc - x.sc)
    .forEach(({ p, sc }) => { if(sc > 0 && p.hours <= left){ ids.push(p.id); left -= p.hours; } });
  return ids;
}
