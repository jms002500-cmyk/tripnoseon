// 비행기 시간으로 첫날·마지막 날 쓸 수 있는 시간 계산. 시각은 모두 현지 시각을 분(0~1439)으로 셈. 순수 함수(테스트 대상).
//   s.flight = { ap:'HKG', arr:'10:30'(첫날 도착), dep:'18:00'(마지막 날 출발) } — 함께 짜기로 공유. 비우면 예전처럼 첫날·마지막 날은 반나절
// 공항~시내 시간은 어림 (2026-10 기준 일반 경로: 홍콩 공항철도+갈아타기, 나리타 스카이라이너·하네다 게이큐 등)
import { checkinClose, airlineOf } from './airlines.js';
export const DAY_START = 9 * 60 + 30;   // 보통 날 숙소에서 나서는 시각
export const AFTER_LANDING = 60;        // 내려서 입국 심사·짐 찾기
export const HOTEL_DROP = 30;           // 숙소에 짐 맡기기
export const EARLY = 150;               // 국제선 출발 2시간 30분 전 공항 도착
export const BAG_PICKUP = 30;           // 마지막 날 숙소에 들러 짐 찾기
export const NIGHT_DEP = 5 * 60;         // 자정~새벽 5시 전 출발은 '마지막 날 밤' 비행기: 오는 날(s.end)은 비행기 날짜 전날, 그날 밤 숙소에서 나섬
export const AIRPORTS = {
  tokyo:[{ code:'NRT', name:'나리타 공항', min:80, lat:35.7720, lng:140.3929 }, { code:'HND', name:'하네다 공항', min:40, lat:35.5494, lng:139.7798 }],   // lat·lng: 구글 지도 하루 겹쳐 보기의 공항 점(대략, 여객 터미널 쪽)
  hksz:[{ code:'HKG', name:'홍콩 국제공항', min:{ hk:50, sz:120 }, lat:22.3134, lng:113.9145 },
    // SZX: 선전 바오안 공항 '국제선 출발' 안내(url, 2026-12-16 확인) — 국제·지역 노선은 출발 3~4시간 전 도착 권장(rec: 짧은 쪽 3시간), 국제선 체크인 D·E 구역,
    //   카운터 마감(close, 항공사 코드별 분, '' 그 밖): 중국남방 40·말레이시아·에미레이트·대한항공 60·그 밖 45분. 터미널 T3은 이 공항의 여객 터미널(안내 본문에는 없음)
    { code:'SZX', name:'선전 바오안 공항', min:{ hk:130, sz:50 }, term:'T3', lat:22.6393, lng:113.8107, rec:180, recText:'공항 안내: 국제선은 출발 3~4시간 전 도착', desk:'국제선 체크인 D·E 구역', close:{ CZ:40, MH:60, EK:60, KE:60, '':45 },
      url:'https://www.szairport.com/szairport/gjcfzy/202008/13aa8ef8c455432b929e5e825b8ff1ca.shtml' }]   // 다른 도시로 가면 국경 포함
};

// 출발·도착 공항 고르기 목록 (보관함 항공권): 한국 공항 + 여행지 공항. 쳐서 넣어도 됨
export const APT_LIST = [{ code:'ICN', name:'인천국제공항' }, { code:'GMP', name:'김포공항' }, { code:'PUS', name:'김해공항' }, { code:'CJU', name:'제주공항' }, { code:'TAE', name:'대구공항' }, { code:'CJJ', name:'청주공항' }, { code:'MWX', name:'무안공항' }]
  .concat(Object.values(AIRPORTS).flat().map(a => ({ code:a.code, name:a.name })));
export const aptLabel = c => { const a = APT_LIST.find(x => x.code === c); return a ? `${a.name} (${a.code})` : c || ''; };
// 친 글 → { code, text }: '(HKG)'·'HKG'·'홍콩'처럼 이름 앞부분도 알아봄. 모르는 공항은 글 그대로
export function aptOf(v){
  const t = String(v || '').trim().slice(0, 30); if(!t) return { code:'', text:'' };
  const m = /\(([A-Za-z]{3})\)/.exec(t) || /^([A-Za-z]{3})$/.exec(t);
  if(m) return { code:m[1].toUpperCase(), text:t };
  const k = t.replace(/\s+/g, ''); const a = APT_LIST.find(x => x.name.replace(/\s+/g, '').startsWith(k) || k.startsWith(x.name.replace(/\s+/g, '').replace(/(국제)?공항$/, '')));
  return a ? { code:a.code, text:t } : { code:'', text:t };
}
// 편도: way 'out\'(가는 편만 비행기)이면 마지막 날 출발 시각을, 'back'(오는 편만)이면 첫날 도착 시각을 안 씀.
//   돌아올 때 배·기차·육로로 가거나 다른 여행으로 이어 가는 경우. 값은 지우지 않아서 왕복으로 되돌리면 다시 쓰임
export const FLIGHT_WAYS = [['', '왕복'], ['out', '가는 편만'], ['back', '오는 편만']];
export const CHECKIN_BEFORE = 150;   // 국제선: 출발 2시간 30분 전 공항 도착
// 가는 날 출발 전 (한국 시각): 비행기 출발 → 공항 도착(2시간 30분 전) → 집에서 나서는 시각(집→공항 걸리는 시간을 알면)
//   goMin: 오가는 길 '집 → 공항'에 넣은 걸리는 시간(분), goAt: 그 이동에 넣은 나서는 시각
export function beforeFlight(f, goMin, goAt){
  const x = effFlight(f); const t = toMin(x.odep); if(t == null) return null;
  const at = t - CHECKIN_BEFORE; const leave = toMin(goAt) != null ? toMin(goAt) : goMin > 0 ? at - goMin : null;
  return { dep:t, at, leave, late:leave != null && toMin(goAt) != null && goMin > 0 && leave + goMin > t - 90 };
}
export function effFlight(f){
  const x = Object.assign({ ap:'', arr:'', dep:'', ap2:'', way:'' }, f || {});
  if(x.way === 'out'){ x.dep = ''; x.rarr = ''; } else if(x.way === 'back'){ x.arr = ''; x.odep = ''; }
  return x;
}
// 오는 편 공항 (따로 안 골랐으면 도착 공항과 같음 — 홍콩 도착, 선전 출발처럼 다를 수 있음)
//   예전 값만 볼 때 쓰는 것. 일정 계산·화면은 실제 오는 편 항공권을 먼저 보는 retAp(s)를 씀
export const depAp = f => (f && (f.ap2 || f.ap)) || '';
// 실제 오는 편 (s.fsegs, 함께 짜기로 공유): 가장 많은 사람이 타는 편, 같으면 이른 편
export function backSeg(s){
  return Object.values((s && s.fsegs) || {}).filter(x => x && x.dir === 'back' && x.fno)
    .sort((a, b) => ((b.who || []).length - (a.who || []).length) || String((a.date || '') + (a.dep || '')).localeCompare(String((b.date || '') + (b.dep || ''))))[0] || null;
}
// 오는 편 출발 공항 (2026-12-16): ① 직접 고르거나 항공권으로 채운 값(s.flight.ap2) ② 실제 오는 편 항공권의 출발 공항
//   ③ 둘 다 없으면 모름('') — 도착 공항이나 목록 첫 공항(HKG)으로 짐작하지 않고 화면에 '확인 필요'
//   → { code, src:'set'|'ticket'|'', fno: 오는 편 편명(있으면) }
export function retAp(s){
  const f = (s && s.flight) || {}; const b = backSeg(s); const fno = b ? b.fno : '';
  if(/^[A-Z]{3}$/.test(f.ap2 || '')) return { code:f.ap2, src:'set', fno };
  if(b && /^[A-Z]{3}$/.test(b.from || '')) return { code:b.from, src:'ticket', fno };
  return { code:'', src:'', fno };
}
// 오는 편 출발 공항 정보 (화면 이름·공항 ↔ 숙소 시간): 모르면 { unknown:true, name:'출발 공항(확인 필요)' }
export const retAirport = s => depAirport((s && s.city) || '', retAp(s).code);
// 일정 계산에 넘길 비행기 값: 오는 편 공항을 retAp로 정해 둠(ret:true면 departInfo가 ap2만 봄)
export function retFlight(s){ const r = retAp(s); return Object.assign({}, (s && s.flight) || {}, { ap2:r.code, ret:true, rfno:r.fno }); }
// 출발 공항 정보: 목록에 있으면 그 공항, 목록 밖(광저우 등)이면 이름만 두고, 모르면 '확인 필요'(공항이 하나뿐인 지역은 그 공항).
//   목록 밖·모름은 공항 ↔ 숙소 시간을 모르므로 그 지역 공항 가운데 가장 먼 쪽·가장 이른 도착 권장으로 어림(늦지 않게)
function depAirport(region, code){
  const l = AIRPORTS[region] || []; const a = l.find(x => x.code === code); if(a) return a;
  if(!code && l.length === 1) return l[0];
  const cities = [...new Set(l.flatMap(x => typeof x.min === 'number' ? [] : Object.keys(x.min)))];
  const far = c => Math.max(60, ...l.map(x => transferMin(x, c)));
  const min = cities.length ? Object.fromEntries(cities.map(c => [c, far(c)])) : far('');
  const rec = Math.max(EARLY, ...l.map(x => x.rec || 0));
  return Object.assign({ code, name:code ? aptLabel(code) : '출발 공항(확인 필요)', min, rec }, code ? { other:true } : { unknown:true });
}

// 오는 날 공항 시각을 따로: 권장 공항 도착(rec)과 카운터 마감(close). z: departInfo 결과
//   → { ap: '선전 바오안 공항 T3', rec, recWhy, close(없으면 null), closeWhy, unknown, other }
export function departTimes(z){
  if(!z || !z.ap) return null; const c = checkinClose(z.fno, z.ap); const al = airlineOf(z.fno);
  const lead = z.lead || z.ap.rec || EARLY; const rec = z.rec != null ? z.rec : z.at - lead;
  const recWhy = z.ap.unknown ? '출발 공항을 몰라 가장 이른 권장 시각으로 어림' : z.ap.recText || (lead === EARLY ? '국제선 2시간 30분 전' : `출발 ${minText(lead)} 전`);
  return { ap:`${z.ap.name}${z.ap.term ? ' ' + z.ap.term : ''}`, rec, recWhy, close:c ? z.at - c.min : null,
    closeWhy:c ? `${al ? al.name + ' ' : ''}출발 ${c.min}분 전 · ${c.src === 'airport' ? '공항 안내' : '항공사 안내'}` : '', unknown:!!z.ap.unknown, other:!!z.ap.other };
}

export const toMin = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
// 오는 편 출발 시각(분, 마지막 날 0시 기준). 밤 비행기(NIGHT_DEP 전)는 다음 날 새벽이라 1440을 더함 (예: 00:55 → 1495)
export const depMin = f => { const t = toMin(f && f.dep); return t != null && t < NIGHT_DEP ? t + 1440 : t; };
export const hm = m => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
// 친 시각 → 'HH:MM' (24시간). '1430'·'14:30'·'14.30'·'9:5'·'930'·'9'·'14시 30분' 다 받음, 못 읽으면 ''
export function normHHMM(v){
  const t = String(v == null ? '' : v).trim(); if(!t) return '';
  let h, m; const a = /^(\d{1,2})\s*[:.시h]\s*(\d{1,2})?\s*분?$/i.exec(t), b = /^(\d{1,4})$/.exec(t);
  if(a){ h = +a[1]; m = a[2] ? +a[2] : 0; }
  else if(b){ const d = b[1]; if(d.length <= 2){ h = +d; m = 0; } else { h = +d.slice(0, d.length - 2); m = +d.slice(-2); } }
  else return '';
  return h >= 0 && h < 24 && m >= 0 && m < 60 ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` : '';
}
export const minText = m => m < 60 ? `${m}분` : `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ''}`;
// 시간(소수) → '1시간 30분'·'30분'·'29시간 15분' (0.25시간처럼 소수로 안 보이게)
export const hrText = h => { const m = Math.max(0, Math.round((+h || 0) * 60)); return m ? minText(m) : '0시간'; };
// '오후 1시', '오전 9:30'
export const koTime = m => hm(((Math.round(m) % 1440) + 1440) % 1440);   // 24시간 '14:30' (사용자 요청: 오전·오후 말고 12·13·14…) };

// 편명 → 운항 상태(지연·게이트) 바로가기. 공항 공식 운항 정보 페이지(주소 확인 2026-10-31) + 구글 검색(편명이 구글로 감)
export const FLIGHT_PAGES = {
  ICN:{ name:'인천공항 운항정보', url:'https://www.airport.kr/ap_ko/869/subview.do' },
  HKG:{ name:'홍콩 공항', arr:'https://www.hongkongairport.com/en/flights/arrivals/passenger.page', dep:'https://www.hongkongairport.com/en/flights/departures/passenger.page' },
  NRT:{ name:'나리타 공항 운항정보', url:'https://www.narita-airport.jp/ko/flight/' },
  HND:{ name:'하네다 공항 항공편', url:'https://tokyo-haneda.com/ko/flight/index.html' }
};
export const normFno = t => { const m = /^([A-Z0-9]{2})\s*-?\s*(\d{1,4}[A-Z]?)$/.exec(String(t || '').trim().toUpperCase()); return m && /[A-Z]/.test(m[1]) ? m[1] + m[2] : ''; };
// dir 'out'(한국 → 여행지) | 'back'. ap: 여행지 공항 코드
export function flightLinks(fno, ap, dir){
  const f = normFno(fno); const out = [];
  if(f) out.push({ label:`${f} 실시간 상태 (구글)`, url:`https://www.google.com/search?q=${encodeURIComponent(f + ' flight status')}`, google:true });
  const page = (code, way) => { const p = FLIGHT_PAGES[code]; if(!p) return null; return { label:p.arr ? `${p.name} ${way === 'arr' ? '도착' : '출발'} 안내` : p.name, url:p[way] || p.url }; };
  const here = page(ap, dir === 'out' ? 'arr' : 'dep'), home = page('ICN', dir === 'out' ? 'dep' : 'arr');
  if(dir === 'out'){ if(home) out.push(home); if(here) out.push(here); } else { if(here) out.push(here); if(home) out.push(home); }
  return out;
}

export const airportOf = (region, code) => { const l = AIRPORTS[region] || []; return l.find(a => a.code === code) || l[0] || null; };
// 공항 ↔ 그 도시 숙소 (분)
export const transferMin = (ap, city) => !ap ? 60 : typeof ap.min === 'number' ? ap.min : (ap.min[city] || Object.values(ap.min)[0]);
// 보통 하루가 끝나는 시각: 다니는 시간 + 이동·식사 여유 2시간 30분
export const dayEnd = base => DAY_START + Math.round((base + 2.5) * 60);
// from~to 사이 다닐 수 있는 시간(0.5시간 단위). 그 사이 이동·식사 여유를 보통 날과 같은 비율로 뺌
export const capBetween = (from, to, base) => Math.max(0, Math.min(base, Math.round((to - from) / 60 * base / (base + 2.5) * 2) / 2));

// 첫날: 도착 → 시내에 나서는 시각(ready)·다닐 시간. city: 첫 밤을 자는 도시('' = 도시 하나인 지역)
//   o: 오가는 길(js/moves.js legOverride)에 넣은 공항 → 숙소 { time:타는 시각(분), min:걸리는 시간 } — 있으면 어림 대신 씀
//   예약한 차가 입국·짐 찾기(1시간)보다 이르면 early: 비행기가 늦으면 기사님께 알려야 함
export function arriveInfo(f, region, city, base, o){
  f = effFlight(f); const t = toMin(f.arr); if(t == null) return null;
  const ap = airportOf(region, f.ap); const tr = o && o.min ? o.min : transferMin(ap, city);
  const pick = o && o.time != null && o.time >= t ? o.time : null;   // 도착보다 이른 시각은 날짜를 잘못 넣은 것으로 보고 무시
  const ready = Math.max(t + AFTER_LANDING, pick || 0) + tr + HOTEL_DROP;
  return { at:t, ready, transfer:tr, ap, cap:capBetween(ready, dayEnd(base), base),
    ...(pick != null ? { pick } : {}), ...(pick != null && pick < t + AFTER_LANDING ? { early:true } : {}) };
}
// 마지막 날: 출발 → 숙소에서 나서야 하는 시각(leave)·다닐 시간 (짐 찾으러 숙소에 들르는 30분 빼고)
//   o: 숙소 → 공항 { time, min } — 시각을 넣었으면 그 시각에 나섬. 출발 1시간 30분 전에도 공항에 못 닿으면 late
//   f.ret(retFlight로 만든 값)이면 오는 편 공항은 f.ap2만 봄 — 비었으면 '확인 필요'(ap.unknown)로 두고 HKG로 짐작하지 않음
//   권장 공항 도착(rec) = 출발 − 공항이 권하는 시간(ap.rec, 없으면 2시간 30분). 체크인 마감은 항공사·공항마다 달라 airlines.js checkinClose
export function departInfo(f, region, city, base, o){
  f = effFlight(f); const t = depMin(f); if(t == null) return null;
  const ap = f.ret ? depAirport(region, f.ap2 || '') : airportOf(region, depAp(f)); const tr = o && o.min ? o.min : transferMin(ap, city);
  const lead = ap && ap.rec ? ap.rec : EARLY;
  const set = !!(o && o.time != null && o.time < t); const leave = set ? o.time : t - lead - tr;
  return { at:t, leave, transfer:tr, ap, rec:t - lead, lead, cap:capBetween(DAY_START, leave - (f.itc ? 0 : BAG_PICKUP), base),   // 시내 체크인(f.itc)이면 짐은 아침에 미리 부침
    ...(f.rfno ? { fno:f.rfno } : {}), ...(set ? { set:true } : {}), ...(set && leave + tr > t - 90 ? { late:true } : {}) };
}
