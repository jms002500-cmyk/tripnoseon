// 이날의 메인 (v0.91.0, 2026-11-16 사용자 요청: "메인이 되는 위치를 선택하면 그 근처에 있는 것들을 추천해서 동선을 짜주는 것")
//   일정 단계 날짜 카드의 '🎯 이날의 메인'. 순수 함수(테스트 대상) — 일정 계산은 logic.js plan(메인 날로 근처 곳을 모음),
//   화면은 views.js mainRow·mainNear, 누르기는 app.js
import { NEAR_MAIN_KM, isFood, buildDays, allPlaces, dist, plan, pinPlan, mealStop, MAX_MEALS, placeCity } from './logic.js';
import { latLngOf } from './gplace.js';
import { DAY_COLORS, AREAS, cityOfArea, CITY_KO } from './data.js';
import { dayTimes } from './ics.js';
import { legMinutes } from './transit.js';
import { koTime, minText, HOTEL_DROP, departTimes, backSeg } from './flight.js';

// 이날의 메인 정하기 (key: 날짜, id: 장소 id, ''면 메인 풀기) → s를 고침
//   · 다른 날의 메인이던 곳이면 그날 것은 풀고, 메인은 담은 곳으로
//   · 하루 종일 곳이면 그날을 그 곳으로(fullDay), 그날로 정해 둔 다른 하루 종일 곳은 풀어 자리를 비움
//   · 다른 장소는 지금 날짜에 고정(pinPlan)하되, 메인 2.5km 안에서 자동으로 놓였던 곳(손으로 옮긴 적 없는 곳)은 풀어 메인 날로 모이게
export function setMain(s, key, id){
  const days = buildDays(s); const d = days.find(x => x.key === key); if(!d) return false;
  const dm = Object.assign({}, s.dmain || {});
  if(!id){ delete dm[key]; s.dmain = dm; return true; }
  const p = allPlaces(s).find(x => x.id === id); if(!p) return false;
  const before = Object.assign({}, s.assign || {}); const P0 = plan(s);
  Object.keys(dm).forEach(k => { if(dm[k] === id) delete dm[k]; });
  dm[key] = id; s.dmain = dm;
  s.picked = Object.assign({}, s.picked, { [id]:true });
  if(p.full){
    const fd = Object.assign({}, s.fullDay || {});
    Object.keys(fd).forEach(k => { if(k !== id && fd[k] === d.i) delete fd[k]; });
    fd[id] = d.i; s.fullDay = fd;
  }
  const a = pinPlan(s, P0); delete a[id];
  const near = q => latLngOf(q) && dist(p, q) <= NEAR_MAIN_KM;
  // 근처인데 자동으로 놓였던 곳 → 풀어서 메인 날로 모이게
  allPlaces(s).forEach(q => { if(q.id !== id && s.picked[q.id] && before[q.id] == null && near(q)) delete a[q.id]; });
  // 메인 날에 자동으로 놓여 있던 먼 곳 → 풀어서 다른 날로 (그대로 두면 메인 근처 곳이 들어갈 자리가 없음)
  const d0 = P0.days.find(x => x.key === key);
  if(d0) d0.items.forEach(q => { if(q.id !== id && before[q.id] == null && !near(q)) delete a[q.id]; });
  s.assign = a;
  return true;
}

// 메인 근처 (일정 plan 결과 P의 그날 d): 다른 날·못 넣은 곳에 있는 담은 곳(이날로 옮길 후보)과 안 담은 추천(가까운 순 6곳)
//   하루 종일 메인 날이면 먹을 곳만(그날은 다른 장소를 넣을 시간이 없어서)
//   → { other:[{ p, km, day(지금 날 i | null) }], recs:[{ p, km }] } | null(메인 없음)
//   limit: 안 담은 추천을 몇 곳까지 (메인 주변 약도는 범위 안 전부, views.js mainMapBox)
export function nearMain(s, P, d, km = NEAR_MAIN_KM, limit = 6){
  const m = d && d.main; if(!m || !latLngOf(m)) return null;
  const at = {};
  P.days.forEach(x => { if(x.full) at[x.full.id] = x.i; x.items.forEach(p => { at[p.id] = x.i; }); (x.meals || []).forEach(p => { at[p.id] = x.i; }); });
  const ok = p => !p.full && (!d.full || isFood(p));
  const near = allPlaces(s).filter(p => p.id !== m.id && latLngOf(p) && ok(p)).map(p => ({ p, km:dist(m, p) })).filter(o => o.km <= km).sort((a, b) => a.km - b.km);
  return {
    other:near.filter(o => s.picked[o.p.id] && at[o.p.id] !== d.i).map(o => Object.assign(o, { day:at[o.p.id] != null ? at[o.p.id] : null })),
    recs:near.filter(o => !s.picked[o.p.id]).slice(0, limit)
  };
}

// 메인 고르기 목록: 담은 곳 — 꼭 갈 곳 먼저, 그다음 지금 그날에 있는 곳, 나머지는 이름순
export function mainChoices(s, d){
  const here = new Set([...(d.full ? [d.full.id] : []), ...d.items.map(p => p.id)]);
  const rank = p => (s.must && s.must[p.id] ? 0 : here.has(p.id) ? 1 : 2);
  return allPlaces(s).filter(p => s.picked && s.picked[p.id]).sort((a, b) => rank(a) - rank(b) || String(a.name).localeCompare(String(b.name), 'ko'));
}

// 이날 근처로 옮기기·담기 (하루 종일 날이면 먹을 곳은 그날 '먹을 곳'으로·다른 곳은 날짜를 풀고, 아니면 다른 곳은 그대로 두고 그날로)
//   식당이면: 그날 식당이 점심·저녁 두 곳(MAX_MEALS)을 넘게 되면, 새 식당에서 가장 먼 식당을 풀어 다른 날로 보냄
//   (v0.92.1, 폰 시뮬레이션: 메인을 고르면 식당도 그날에 고정돼서, '이날 담기'를 누르면 저녁이 두 곳이 됐음)
//   → { moved:[다른 날로 보낸 식당] }
export function pullToDay(s, id, di, full){
  const P0 = full ? null : plan(s);
  const a = full ? Object.assign({}, s.assign) : pinPlan(s, P0);   // 담기 전 일정 기준으로 다른 곳을 고정 (담은 뒤에 재면 다른 곳이 한 번 섞임)
  s.picked = Object.assign({}, s.picked, { [id]:true });
  const p = allPlaces(s).find(x => x.id === id);
  if(full && !isFood(p)) delete a[id]; else a[id] = di;
  const moved = [];
  const d0 = P0 && P0.days[di];
  if(d0 && mealStop(p)){
    const main = (s.dmain || {})[d0.key];
    const meals = d0.items.filter(q => q.id !== id && mealStop(q));
    const over = meals.length + 1 - MAX_MEALS;   // 메인인 식당도 세지만 풀지는 않음
    meals.filter(q => q.id !== main).sort((x, y) => dist(p, y) - dist(p, x)).slice(0, Math.max(0, over))   // 먼 곳부터
      .forEach(q => { delete a[q.id]; moved.push(q); });
  }
  s.assign = a;
  return { moved };
}

// 구글 지도에 겹쳐 볼 하루 (v0.95.0, 2026-12-17 사용자 요청: "구글 지도에다 2일차 일정 인근에 저장해 놓은 곳을 표시만 해서 엎어서.
//   한 곳이 빠지면 뺀 걸로 다시 업데이트돼서 표시. 구글 지도에 저장하라는 게 아니고" + 날마다 한 장씩 만든 여행 지도 PDF를 참고로 줌:
//   '2일차 · 날짜' 머리띠, 원 안에 2A·2B 방문 순서, 순서대로 잇는 점선(실제 도로 아님), 아래에 시각·이름·한 줄 설명, 정해 둔 시각은 '저장 시각').
//   앱 일정에서 매번 새로 만듦 → gmap.js drawDay가 그림. 순수 함수
//   rows: 지도에 번호를 붙이는 곳(공항·숙소·장소·먹을 곳, 좌표 있음, label '2A')과 정해 둔 시각의 이동·예약(좌표 없음, label 없음)을 시각순으로
//   near: 그날 곳 어느 하나에서 km 안에 있는 담아 둔 다른 곳 — 지금 며칠차(day)·그날 색, 빼 둔 곳(out), 날짜 없는 곳(day null)
//   o.agenda: agenda.js dayAgenda 결과(있으면 정해 둔 시각의 이동·예약을 목록에)
export function dayLayer(s, P, d, o = {}){
  if(!d) return null;
  const km = o.km || NEAR_MAIN_KM, n = d.i + 1;
  const col = i => DAY_COLORS[i % DAY_COLORS.length];
  const LL = p => latLngOf(p);
  const rows = [];
  const src = new Map();   // 줄 → 원래 장소·숙소 (이동 시간은 원래 값으로: 동네·도시를 봄)
  const pinfo = p => ({ area:p.area || (p.key && AREAS[p.key] ? p.key : ''), ...(p.key ? { key:p.key } : {}), ...(p.ja ? { ja:p.ja } : {}), ...(p.gid ? { gid:p.gid } : {}), ...(p.custom ? { custom:true } : {}) });   // 두 곳 사이 시간·길찾기용 (pairtime.js)
  const add = (p, x) => { const ll = LL(p); if(!ll) return null; const r = Object.assign({ id:p.id || '', name:p.name || '', lat:ll.lat, lng:ll.lng }, pinfo(p), x); rows.push(r); src.set(r, p); return r; };
  const T = s.pace && (d.full || (d.items || []).length) ? dayTimes(s, d) : []; const at = new Map(T.map(x => [x.p.id, x]));
  const area = p => (AREAS[p.area] || {}).name || '';
  const mainId = d.main ? d.main.id : null;
  const hop = (a, b) => a && b && LL(a) && LL(b) ? legMinutes(a, b) : null;
  const city = p => !p ? '' : p.key && AREAS[p.key] ? cityOfArea(p.key) : (p.area || p.lat != null) ? placeCity(p) : '';
  const crosses = (a, b) => !!(a && b && city(a) && city(b) && city(a) !== city(b));
  const via = (a, b, what) => { const m = hop(a, b); return m ? `${what || '앞 곳'}에서 약 ${minText(m)}${crosses(a, b) ? ' · 국경 넘기' : ''}` : ''; };
  const hotelName = h => h ? h.name || '숙소' : '숙소';
  const moved = d.from && d.to && LL(d.from) && LL(d.to) && (d.from.name !== d.to.name || dist(LL(d.from), LL(d.to)) > 0.3);
  const first = !!(moved && d.start === d.to);   // 짐을 먼저 새 숙소로 (logic.js bagFirst)
  // 아침: 비행기로 도착 → 숙소 / 숙소를 옮기는 날은 떠나는 숙소부터
  if(d.arrive && d.arrive.ap && d.arrive.ap.lat != null){
    const a = d.arrive;
    add({ id:'', name:`${a.ap.name}${a.ap.term ? ' ' + a.ap.term : ''}`, lat:a.ap.lat, lng:a.ap.lng }, { kind:'airport', min:a.at, when:`${koTime(a.at)} 도착`, sub:'현지 착륙 · 입국·짐 찾기 약 1시간', fixed:true });
    const h = d.start || d.to || d.from;
    if(h) add(h, { kind:'hotel', id:'', name:hotelName(h), min:a.ready - HOTEL_DROP, when:`${koTime(a.ready - HOTEL_DROP)}쯤`, sub:`공항에서 약 ${minText(a.transfer)} · 체크인·짐 맡기기` });
  } else if(moved){
    add(d.from, { kind:'hotel', id:'', name:hotelName(d.from), min:null, when:'아침', sub:'체크아웃 · 짐 챙기기' });
    if(first) add(d.to, { kind:'hotel', id:'', name:hotelName(d.to), min:null, when:'짐 먼저', sub:[via(d.from, d.to, '떠나는 숙소'), '새 숙소에 짐 맡기기'].filter(Boolean).join(' · ') });
  }
  // 그날 곳: 하루 종일이면 그곳 + 먹을 곳, 아니면 순서대로 (시각은 ics.js dayTimes 어림)
  let prev = d.arrive ? (d.start || d.to) : (d.start || d.from);
  if(d.full){
    const f = d.full; const fx = (s.ptime || {})[f.id] ? at.get(f.id) : null; const t0 = fx ? fx.start : d.arrive ? d.arrive.ready : null;
    add(f, { kind:'stop', main:f.id === mainId, min:t0, fixed:!!fx, when:t0 != null ? `${koTime(t0)}${fx ? ' 시작 · ' : '부터 '}종일` : '하루 종일', sub:[via(prev, f, '숙소'), area(f)].filter(Boolean).join(' · ') });
    (d.meals || []).forEach(p => add(p, { kind:'meal', min:null, when:'먹을 곳', sub:[p.kind || '', area(p)].filter(Boolean).join(' · ') }));
  } else {
    (d.items || []).forEach((p, j) => { const x = at.get(p.id); const fx = x && x.fixed != null;   // 시작 시각을 정한 곳은 '저장 시각' (v0.96.0)
      add(p, { kind:'stop', main:p.id === mainId, min:x ? x.start : null, when:x ? (fx ? `${koTime(x.fixed)} 시작` : `${koTime(x.start)} 전후`) : '', fixed:fx,
        sub:[via(prev, p, j ? '' : '숙소'), x && x.late ? `정한 시각보다 약 ${minText(x.late)} 늦게 닿음` : '', p.id === mainId ? '이날의 메인' : '', area(p)].filter(Boolean).join(' · ') }); prev = p; });
  }
  // 저녁: 숙소를 옮긴 날은 새 숙소로 / 돌아가는 날은 숙소 → 공항
  if(moved && !first && !d.depart) add(d.to, { kind:'hotel', id:'', name:hotelName(d.to), min:null, when:'저녁', sub:[via(prev, d.to), '새 숙소 체크인'].filter(Boolean).join(' · ') });
  const z = d.depart && d.depart.leave >= 0 ? d.depart : null;
  if(z && z.ap){
    const h = d.from || d.to; const unk = !!z.ap.unknown;
    if(h) add(h, { kind:'hotel', id:'', name:hotelName(h), min:z.leave, when:`${koTime(z.leave)} 출발`, sub:`짐 챙겨 공항으로${unk ? ' · 출발 공항은 오는 편 항공권으로 확인해 주세요' : ''}`, fixed:!!z.set });
    if(!unk && z.ap.lat != null){ const fno = z.fno || (backSeg(s) || {}).fno || ''; const tm = departTimes(Object.assign({}, z, { fno }));
      add({ id:'', name:tm.ap, lat:z.ap.lat, lng:z.ap.lng }, { kind:'airport', min:tm.rec, when:`${koTime(tm.rec)} 도착 목표`,
        sub:`${koTime(z.at)} 출발${fno ? ` · ${fno}` : ''}${tm.close != null ? ` · 체크인 마감 ${koTime(tm.close)}` : ''}`, fixed:true }); }
  }
  // 숙소를 옮기는 날 정해 둔 시각에 떠나면(예: 11:20 차), 그날 곳의 어림 시각을 그 뒤로 밂 (dayTimes는 아침부터 셈)
  const fixedGo = (o.agenda || []).filter(x => x.kind === 'move' && x.m && x.m.k === 'etc' && x.m.time && x.min != null && !x.home).map(x => x.min);
  if(moved && !first && !d.arrive && fixedGo.length){
    const st0 = rows.find(r => r.kind === 'stop' && r.min != null);
    if(st0){ const go = Math.min(...fixedGo); const leave = st0.min - (hop(d.from, src.get(st0)) || 0); const sh = go - leave;
      if(sh > 0) rows.forEach(r => { if((r.kind === 'stop' || r.kind === 'meal') && r.min != null){ r.min += sh; r.when = `${koTime(r.min)} 전후`; } }); }
  }
  rows.forEach((r, j) => { r.label = `${n}${j < 26 ? String.fromCharCode(65 + j) : j + 1}`; });
  // 정해 둔 시각의 이동·예약 (좌표 없음): 오가는 길 숙소 ↔ 공항과 집 ↔ 공항은 위 공항·숙소 줄이 대신함
  (o.agenda || []).filter(x => x.min != null && !x.home && !x.guess && ((x.kind === 'move' && x.m && x.m.time && x.m.k !== 'in' && x.m.k !== 'out') || x.kind === 'book'))
    .forEach(x => rows.push({ label:'', min:x.min, when:koTime(x.min), name:x.text, sub:x.sub || '', fixed:true, kind:'time' }));
  // 시각순(시각 없는 줄은 앞 줄 뒤에 그대로): 번호 붙인 곳의 순서는 바꾸지 않고, 시각 줄만 사이에 끼움
  const pins = rows.filter(r => r.label), times = rows.filter(r => !r.label).sort((a, b) => a.min - b.min);
  const list = []; let k = 0; let last = -Infinity;
  pins.forEach(r => { const m = r.min != null ? r.min : last; while(k < times.length && times[k].min < m) list.push(times[k++]); list.push(r); last = m; });
  while(k < times.length) list.push(times[k++]);
  // 근처에 담아 둔 다른 곳
  const dayOf = {};
  P.days.forEach(x => { if(x.full) dayOf[x.full.id] = x.i; x.items.forEach(p => { dayOf[p.id] = x.i; }); (x.meals || []).forEach(p => { dayOf[p.id] = x.i; }); });
  const ids = new Set(pins.map(r => r.id).filter(Boolean)); const here = pins.filter(r => r.kind === 'stop' || r.kind === 'meal');
  const near = here.length ? allPlaces(s).filter(p => s.picked && s.picked[p.id] && !ids.has(p.id)).map(p => {
    const ll = LL(p); if(!ll) return null;
    const k2 = Math.min(...here.map(q => dist(q, ll))); if(k2 > km) return null;
    const day = dayOf[p.id] != null ? dayOf[p.id] : null;
    return { id:p.id, name:p.name, lat:ll.lat, lng:ll.lng, ...pinfo(p), day, color:day != null ? col(day) : null, out:day == null && (s.assign || {})[p.id] === -1, km:Math.round(k2 * 100) / 100 };
  }).filter(Boolean).sort((a, b) => a.km - b.km) : [];
  const tops = d.full ? [d.full] : [d.main && (d.items || []).some(p => p.id === mainId) ? d.main : null].concat((d.items || []).filter(p => p.id !== mainId && !isFood(p))).filter(Boolean);
  const names = (tops.length ? tops : (d.items || [])).map(p => String(p.name || '').replace(/\s*\([^)]*\)/g, '').trim() || p.name);   // 제목은 짧게: 괄호 설명 뺌
  const cx = moved && crosses(d.from, d.to) ? `${CITY_KO[city(d.from)] || ''} → ${CITY_KO[city(d.to)] || ''}` : '';
  const title = d.arrive ? `${d.arrive.ap ? d.arrive.ap.name.replace(/ ?(국제)?공항$/, '') : ''} 도착${names.length ? ' · ' + names.slice(0, 2).join(' · ') : ''}`
    : z ? `${names.length ? names.slice(0, 2).join(' · ') + ' · ' : ''}공항 · 귀국`
    : cx ? [cx].concat(names.slice(0, 2)).join(' · ')
    : names.length ? (d.full ? `${names[0]} 종일` : names.slice(0, 3).join(' · ')) : moved ? '숙소 옮기는 날' : '쉬는 날';
  const st = d.start || d.from; const sp = st && LL(st);
  return { i:d.i, n, total:P.days.length, date:d.label || d.key, title, color:col(d.i), km, full:!!d.full,
    main:d.main && LL(d.main) ? { id:d.main.id, name:d.main.name, ...LL(d.main) } : null,
    start:sp && !pins.some(r => r.kind === 'hotel') ? { name:hotelName(st), lat:sp.lat, lng:sp.lng } : null,
    rows:list, pins, near };
}
