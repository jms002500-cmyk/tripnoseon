// 폰 캘린더에 넣기: 일정·비행기·보관함 예약을 .ics 파일(iCalendar)로. 알림(VALARM)은 폰 캘린더가 울려 줌 → 서버·인터넷 없이.
// 시각은 어림: 그날 나서는 시각(보통 9:30, 첫날은 비행기 도착 뒤)부터 이동 시간(transit.js 어림)과 머무는 시간을 차례로 더함.
// 순수 함수(테스트 대상). 파일 만들기·보내기는 app.js.
import { legMinutes } from './transit.js';
import { DAY_START, dayEnd, hm, toMin, depMin, effFlight, hrText, departTimes } from './flight.js';
import { movesOn, moveEnds, moveMin, howOf, legOf, isEmptyMove } from './moves.js';
import { prepTasks } from './prep.js';
import { flightDir, addDay } from './bookings.js';
import { lateOf, LATE_AT, fixedMin } from './logic.js';
import { PACE } from './data.js';

export const TZ_OFFSET = { tokyo:9, hksz:8 };   // 현지 시각 → UTC (두 곳 다 서머타임 없음)
const HOME_TZ = 9;                       // 집 ↔ 공항은 한국 시각

// 집 ↔ 공항(한국 시각) 이동이 그날 몇 시인지 → { min: 그날 0시 기준 현지 분, day: 한국 날짜가 그날과 며칠 다른지 } | null(시각 없음)
//   밤 비행기로 가는 날 전날 집에서 나서면(현지 시각이 비행기 도착보다 늦음) 전날(-1, min은 음수),
//   자정 넘어 한국에 내려 집에 가면(현지 시각이 비행기 출발보다 이름) 다음 날(+1, min은 1440 이상). 비행기 시각을 모르면 예전처럼 그날 안에서
export function homeTime(s, m){
  const t = toMin(m && m.time); if(t == null) return null;
  const diff = (HOME_TZ - (TZ_OFFSET[s.city] ?? HOME_TZ)) * 60; const f = effFlight(s.flight);
  const a = m.k === 'go' ? toMin(f.arr) : null, z = m.k === 'back' ? depMin(f) : null; const x = t - diff;   // 밤 비행기면 z는 1440 이상
  if(a != null) return x > a ? { min:x - 1440, day:-1 } : { min:x, day:0 };
  if(z != null) return x < z ? { min:x + 1440, day:1 } : { min:x, day:0 };
  return { min:(x + 1440) % 1440, day:0 };
}

// 그날 장소마다 어림 시각 [{ p, start, end }] (분). 하루 종일 곳은 나서는 시각 ~ 하루 끝. 저녁 곳(logic.js lateOf)은 그 시각부터
export function dayTimes(s, d){
  const base = PACE[s.pace].hours; let t = d.arrive ? d.arrive.ready : DAY_START + (d.lead || 0);   // 짐을 먼저 옮긴 날은 새 숙소에 닿은 뒤부터
  if(d.full){ const fx = fixedMin(s, d.full); const st = fx != null ? fx : t; return [{ p:d.full, start:st, end:Math.max(st + 60, dayEnd(base)), ...(fx != null ? { fixed:fx } : {}) }]; }
  let prev = d.start || d.from; const out = [];
  (d.items || []).forEach(p => {
    t += prev ? legMinutes(prev, p) : 0;
    // 시작 시각을 정한 곳(logic.js fixedMin, v0.96.0)은 그 시각까지 기다리고, 앞 일정 때문에 늦으면 late(분)
    const fx = fixedMin(s, p); let late = 0;
    if(fx != null){ if(t <= fx || (!out.length && !d.arrive)) t = fx; else late = t - fx; }   // 첫 곳이면 그 시각에 맞춰 숙소에서 일찍 나섬 (비행기로 닿는 날은 못 당김)
    else if(lateOf(p) === 2 && t < LATE_AT[2]) t = LATE_AT[2];   // 야시장·야경은 저녁에 (그 사이 저녁 먹기). 해 질 녘 곳은 순서만 뒤로
    const end = t + Math.round(p.hours * 60);
    out.push({ p, start:t, end, ...(fx != null ? { fixed:fx } : {}), ...(late ? { late } : {}) }); t = end; prev = p;
  });
  return out;
}

const esc = x => String(x || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
// 'YYYY-MM-DD' + 현지 분 → UTC '20261206T034500Z'
function utc(key, min, tz){
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 0, min) - tz * 3600000);
  return dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}
// 한 줄 75바이트 넘으면 접기 (iCalendar 규칙, 한글은 3바이트)
function fold(line){
  const enc = new TextEncoder(); if(enc.encode(line).length <= 75) return line;
  const out = []; let cur = '', n = 0;
  for(const ch of line){ const b = enc.encode(ch).length; if(n + b > (out.length ? 74 : 75)){ out.push(cur); cur = ''; n = 0; } cur += ch; n += b; }
  out.push(cur); return out.join('\r\n ');
}
const alarm = (min, text) => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(text)}`, `TRIGGER:-PT${min}M`, 'END:VALARM'];

// P: plan(s) 결과, vault: 보관함 예약(영수증 빼고). now: 만든 시각(Date). ctx: 오가는 길 기본 이름(views.js moveCtx)
export function buildIcs(s, P, vault, now, ctx){
  const tz = TZ_OFFSET[s.city] != null ? TZ_OFFSET[s.city] : 9; const stamp = utc(new Date(now).toISOString().slice(0, 10), 0, 0);
  const ev = []; let seq = 0; const shown = new Set();   // 이벤트로 넣은 이동 id (그 이동에서 만든 교통 예약은 다시 안 넣음)
  const add = (key, start, end, title, o = {}) => {
    ev.push(['BEGIN:VEVENT', `UID:${key}-${++seq}-${o.id || 'x'}@tripnoseon`, `DTSTAMP:${stamp}`,
      ...(start == null ? [`DTSTART;VALUE=DATE:${key.replace(/-/g, '')}`] : [`DTSTART:${utc(key, start, o.tz || tz)}`, `DTEND:${utc(key, Math.max(end, start + 15), o.tz || tz)}`]),
      `SUMMARY:${esc(title)}`, ...(o.loc ? [`LOCATION:${esc(o.loc)}`] : []), ...(o.desc ? [`DESCRIPTION:${esc(o.desc)}`] : []),
      ...(o.alarms || []).flatMap(([m, t]) => alarm(m, t)), 'END:VEVENT']);
  };
  P.days.forEach(d => {
    const tag = `${d.i + 1}일차`; const mv = movesOn(s, d.key).filter(m => !isEmptyMove(m)); const out = mv.find(m => m.k === 'out');
    // 오가는 길: 시각을 넣은 것만 (숙소 → 공항은 아래 '공항으로 출발'에 합침). 여행 중 이동은 시각이 없으면 그날 하루 일정으로
    mv.filter(m => m.k !== 'out' && (toMin(m.time) != null || m.k === 'etc')).forEach(m => {
      const st = toMin(m.time); const e = moveEnds(m, ctx); const h = howOf(m.how); const L = legOf(m.k);
      const title = `${h ? h.icon : L.icon} ${h ? h.label : L.label} · ${e.from} → ${e.to}${m.booked ? ' (예약)' : ''}`;
      const ht = L.home ? homeTime(s, m) : null; shown.add(m.id);
      add(ht && ht.day ? addDay(d.key, ht.day) : d.key, st, st == null ? null : st + (moveMin(m) || 30), title, { id:'mv' + m.id, tz:L.home ? HOME_TZ : 0,
        alarms:st == null ? [] : m.k === 'go' ? [[60, `1시간 뒤 ${e.to}(으)로 출발해요.`], [15, `15분 뒤 ${e.to}(으)로 출발해요.`]] : [[30, `30분 뒤 ${h ? h.label : '이동'} 출발 · ${e.from} → ${e.to}`]],
        desc:[moveMin(m) ? `약 ${moveMin(m)}분` : '', m.note || '', L.home ? '한국 시각' : '', m.booked ? '예약번호·바우처는 트립노선 보관함에서 보세요.' : ''].filter(Boolean).join('\n') });
    });
    if(d.arrive) add(d.key, d.arrive.at, d.arrive.at + 30, `✈️ ${tag} 도착 · ${d.arrive.ap.name}`, { id:'arr', desc:`입국·짐 찾기 뒤 숙소로. ${hm(d.arrive.ready)}쯤부터 다니는 걸로 짰어요.` });
    dayTimes(s, d).forEach(({ p, start, end }, j) => {
      const al = [];
      if(j === 0) al.push([30, `${tag} 첫 장소 ${p.name}: 30분 뒤 출발`]);
      else if(p.book || s.must[p.id]) al.push([30, `${p.name}: 30분 뒤`]);
      add(d.key, start, end, `${tag} · ${p.name}`, { id:p.id, loc:[p.name, p.ja].filter(Boolean).join(' '), alarms:al,
        desc:[p.full ? '하루 종일' : `약 ${hrText(p.hours)}`, p.book ? '예약 필요' : '', p.note || '', '시각은 트립노선 어림이에요. 실제와 다를 수 있어요.'].filter(Boolean).join('\n') });
    });
    if(d.depart && d.depart.leave >= 0){
      const h = out && howOf(out.how);
      add(d.key, d.depart.leave, d.depart.leave + d.depart.transfer, `🧳 숙소에서 공항으로 출발${h ? ` · ${h.label}${out.booked ? '(예약)' : ''}` : ''} · ${d.depart.ap.name}`, { id:'leave',
        alarms:[[60, '1시간 뒤 공항으로 출발해요. 짐을 챙기세요.'], [15, '15분 뒤 공항으로 출발해요.']], desc:[`비행기 ${hm(d.depart.at)}${d.depart.at >= 1440 ? '(다음 날 새벽)' : ''} 출발 · ${d.depart.set ? '오가는 길에 넣은 시각' : `공항 도착 권장 ${hm(d.depart.rec)}`}`, (T => T && T.close != null ? `체크인 마감 ${hm(T.close)} (${T.closeWhy})` : '')(departTimes(d.depart)), d.depart.ap.unknown ? '출발 공항 확인 필요' : '', out && out.note || ''].filter(Boolean).join('\n') });
      add(d.key, d.depart.at, d.depart.at + 30, `✈️ ${tag} 출발 비행기`, { id:'dep' });
    }
  });
  // 출발 전 할 일 (js/prep.js): 아직 안 했고 오늘 이후인 것만, 그날 오전 9시(한국 시각) 알림
  const today = new Date(now).toISOString().slice(0, 10);
  prepTasks(s).filter(x => !x.done && x.date >= today).forEach(x => add(x.date, 9 * 60, 9 * 60 + 30, `🗓 D-${x.dday || 'day'} ${x.t}`, { id:'prep' + x.key, tz:HOME_TZ,
    alarms:[[0, `오늘 할 일: ${x.t}`]], desc:x.why }));
  (vault || []).filter(it => /^\d{4}-\d{2}-\d{2}$/.test(it.date || '') && !(it.moveId && shown.has(it.moveId))).forEach(it => {   // 오가는 길에서 만든 교통 예약은 위 이동 이벤트로
    const m = /^(\d{1,2}):(\d{2})$/.exec(it.time || ''); const st = m ? +m[1] * 60 + +m[2] : null;
    const icon = { flight:'✈️', hotel:'🏨', transport:'🚆', entry:'🛂', insurance:'🛡️' }[it.kind] || '🎟️';
    const mv = it.moveId ? (s.moves || []).find(x => x.id === it.moveId) : null;
    const home = (it.kind === 'flight' && flightDir(s, it) === 'out') || !!(mv && legOf(mv.k).home);   // 가는 편 출발·집 ↔ 공항 시각은 한국 시각
    add(it.date, st, st == null ? null : st + 60, `${icon} ${it.title || '예약'}`, { id:it.id, tz:home ? HOME_TZ : 0, alarms:st == null ? [] : [[60, `${it.title || '예약'}: 1시간 뒤`]],
      desc:'보관함에 넣은 예약이에요. 예약번호·QR은 트립노선 보관함에서 보세요.' });
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//tripnoseon//ko', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:트립노선 여행',
    ...ev.flat(), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
