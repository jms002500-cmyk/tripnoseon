// 단계별 화면. 각 함수는 상태(s)를 받아 HTML 문자열을 돌려줌.
// 버튼은 data-act / data-v, 입력은 data-kid / data-date / data-full / data-move 로 app.js가 처리.
import { AREAS, PLACES, WHO, STYLES, PACE, DAY_COLORS, CURRENCY, KINDS, STEPS, REGIONS, REGION, EATS, BORDER, disneyArea, cityOfArea, CITY_KO, CITY_FLAG } from './data.js';
import { PACK_CATS, packCatOf, suggestPacking, missingSuggestions, bulkSuggestions, packView, PACK_GO } from './packing.js';
import { dayRain, outdoorStops, indoorAlternatives, betterFullDay, indoorShare } from './rain.js';
import { CHECKED, PHRASES, QUAKE, LOST, EMBASSY, telHref, callsFor, hotelCard as tonightCard, otherHotelCards, kidCardJa } from './safety.js';
const sosHotel = s => tonightCard(s, (s.sh || {}).today, (s.sh || {}).nowMin);   // 그날 밤 숙소 카드 (새벽 4시 전엔 어젯밤 숙소)
import * as HK from './regions/hksz-guide.js';
import { mealSlots, rankFood, moreFoodUrl, foodKey, walkMin } from './food.js';
import { eatIcon, eatsNear, eatsByArea, priceText, eatMapUrl, eatAmapUrl, srcName, pricey } from './eats.js';
import { canShareLoc, locList, kmText, locMapUrl } from './loc.js';
import { transitPlan, transitTip, transitYen as tyen, transitRange, PASSES, CHECKED as FARE_CHECKED, dayTrips, legMinutes, legSegments, legMode, minText } from './transit.js';
// 한 구간 이동 시간 한 줄: '약 15분 · 지하철' (직선거리 어림)
const legText = (a, b) => { const segs = legSegments(a, b); return `약 ${minText(legMinutes(a, b, segs))} · ${legMode(segs)}`; };
const STEP = name => STEPS.indexOf(name);   // 단계 번호는 이름으로 찾음 (단계를 끼워 넣어도 버튼이 안 틀리게)
import { searchPlaces, datesReversed, nightHotel, isSplitStay, parseDate, buildDays, kindLabel, fitScore, fullAssign, capacity, rankAreas, plan, allPlaces, pickedPlaces, closedText, closedOn, mealLabels, tripEvents, dayEvents, compareHotels, nights, avgToPicks, suggestSplit, autoNight, hotelOf, tripCities, onlyCity, placeCity, dist, lateOf, LATE_AT, lateText } from './logic.js';
import { partyNote, RK_RADIUS } from './rakuten.js';
import { koHotelName } from './janame.js';
import { clothesTip } from './weather.js';
import { mergeHko, hkDates, freshWarns, freshNow, hkTime, HKO_LINK } from './hko.js';
import { SITES, siteUrl, priceOptions, sitesFor, addKrw } from './prices.js';
import { voteSummary, inviteLink, defaultTitle } from './sharecore.js';
import { VAULT_KINDS, kindOf, groupVault, missingBookings, placeName, sizeText, bookings, receiptOf, idCopies, idWipeDue } from './vault.js';
import { CATS, PAYS, catOf, partyOf, defaultPayer, defaultDay, dayLabel, tripDates, ledgerSummary, ledgerHint, money as lmoney, personUsed, mainCur, ratesOf, rateOf, CUR_NAME } from './ledger.js';
import { budgetOf, budgetView, budgetLines, catLine, manwon } from './budget.js';
import { phaseOf, dayToShow, shownDate, nextStopIndex, fromFor, dayVault, dayWeather, phaseText, doneKey } from './today.js';
import { mapSVG, mainMapSVG, MAIN_MAP_KM } from './map.js';
import { pairSelect, pairDefaults, pairResult } from './pairtime.js';
import { REQS, SAYS, ASKS, REPLIES, talkOf, talkWords } from './asktalk.js';
import { nearbyOf, googleNearUrl, amapNearUrl, nearDirUrl, amapDirUrl, WALK_KM } from './nearby.js';
import { ASK_KINDS, askKindOf, askGroups, askOrder, askRecItem, askTalkCurs, askCount, askLastList, askPrompt, receiptLine, askKeys, AI_SITES, aiSitesFor, ASK_KEY_PAGE, VERTEX_KEY_PAGE, freeKeyBlocked, QUICK_TRANSLATE, quickHref, quickNote, planPrompt, aiToPick } from './askai.js';
import { FLIGHT_WAYS, effFlight, depAp, AIRPORTS, AFTER_LANDING, airportOf, toMin, koTime, minText as fminText, hrText, flightLinks, normFno, APT_LIST, aptLabel, beforeFlight, CHECKIN_BEFORE, retAp, retAirport, departTimes } from './flight.js';
const nightTag = m => m >= 1440 ? '(다음 날 새벽)' : '';   // 밤 비행기(flight.js depMin)
import { bookingRows, flightDir, PLACE_KINDS, bookingSpendOf, fnoKey } from './bookings.js';
import { dayAgenda, nextUp } from './agenda.js';
import { clockView, diffText } from './clock.js';
import { prepTasks, prepNow } from './prep.js';
import { KR_AIRPORTS, krAirport, moveKap, crowdOf, ERR_TEXT as PK_ERR, PK_PAGES } from './parking.js';
import { BUS_AREAS, BUS_PAGES, BUS_ERR, isWeekend, nextTimes, gapOf, hhmm } from './airbus.js';
import { MTR_STATIONS, MTR_LINES, MTR_ERR, MTR_SOURCE, nearStations, distText, stationKo, waitText, dirText } from './hktransit.js';
import { THEMES, themeOf, inTheme, themeCounts } from './themes.js';
import { grOf, rateText } from './grating.js';
import { nearMain, mainChoices } from './daymain.js';
import { CPS, cpOfBorder, crossDir, moveCross, BORDER_ALT, lateCross } from './border.js';
import { homeTime, dayTimes } from './ics.js';
import { tomorrowOf, EVE_FROM } from './tomorrow.js';
import { addDay } from './bookings.js';
import { guideFor } from './guide.js';
import { MOVE_HOW, STD_LEGS, legOf, moveEnds, movesOn, moveMin, moveText, etcMinutes, isEmptyMove, timetableLinks, TT_CHECKED, moveDate } from './moves.js';
import { airportWays } from './airportways.js';
import { moveDay, bagChoices, checkoutList } from './bags.js';
import { catchUp } from './catchup.js';
import { recordOf, MAX_DAY_PHOTOS } from './record.js';
import { esc, chip, badge, gmap, gdir } from './ui.js';
import { legLink } from './golink.js';
// 길찾기 링크 (js/golink.js): 선전 안은 가오더 지도 + 확인된 중국어 이름·주소 복사, 국경 넘는 구간은 안내 + '넘은 뒤 지금 위치에서', 그 밖은 구글 지도
//   label·cls는 코드에 적은 글(사용자 글은 esc해서 넘김). show: 중국어 글을 화면에도 보여 줌(오늘 화면)
function goLink(s, from, to, label, cls, show){
  const L = legLink(s, from, to); if(!L) return '';
  const zh = L.zh ? `<span class="zhcopy">${show ? `<span class="zhtext" lang="zh-Hans">${esc([L.zh.name, L.zh.addr].filter(Boolean).join(' · '))}</span>` : ''}${L.zh.name ? `<button type="button" class="link" data-copy="${esc(L.zh.name)}" data-copymsg="중국어 이름을 복사했어요. 가오더·디디에 붙여 넣거나 기사님께 보여 주세요.">📋 중국어 이름 복사</button>` : ''}${L.zh.addr ? `<button type="button" class="link" data-copy="${esc(L.zh.addr)}" data-copymsg="중국어 주소를 복사했어요. 가오더·디디에 붙여 넣거나 기사님께 보여 주세요.">📋 중국어 주소 복사</button>` : ''}</span>` : '';
  if(L.kind === 'cross') return `<span class="gocross"><span class="fine">🛂 ${L.toCity === 'sz' ? '홍콩 → 선전' : '선전 → 홍콩'} 국경을 넘는 구간이라 한 번에 찾지 않아요. 넘는 곳·방법은 국경 안내(🛂)를 보고, 넘은 뒤에 눌러 지금 위치에서 찾아요.</span><a class="${cls}" href="${esc(L.url)}" target="_blank" rel="noopener">국경 넘은 뒤 ${esc(to.name)}까지 (${L.app}) ↗</a>${zh}</span>`;
  return `<a class="${cls}" href="${esc(L.url)}" target="_blank" rel="noopener">${label}${L.kind === 'amap' ? ' · 가오더 지도' : ''} ↗</a>${zh}`;
}
import { safeMapUrl, safeHttpsUrl, nearestArea, FAR_KM } from './gimport.js';
import { gsaveUrl, gsaveList, isSaved } from './gsave.js';
import { docsOf, docLabel } from './docs.js';
import { travellers, paxOf, PAX_KINDS } from './pax.js';
import { airlineOf, airlineCode, onlineText, powerbankFor, checkinState, checkinClose, CHECKED as AL_CHECKED } from './airlines.js';
import { askKeyNow } from './askai.js';

export function partyText(s){
  if(!s.who) return '동행 미정';
  if(s.who === 'solo') return '혼자';
  if(s.who === 'family'){
    const n = (+s.adults || 0) + s.kids.length;   // 숫자로만 (공유 여행·백업에서 온 값이 글자여도 HTML이 되지 않게)
    return `가족 ${n}명` + (s.kids.length ? ` (아이 ${s.kids.map(a => (+a || 0) + '살').join(', ')})` : '');
  }
  const w = WHO.find(x => x.key === s.who); return `${w ? w.label : '동행'} ${+s.adults || 0}명`;
}

/* 함께 짜기: 누가 담았는지 (두 사람 넘게 함께 짤 때만). 사람마다 참여 순서로 색 --who0~5 */
const sharedMany = s => !!(s.shareId && s.sh && s.sh.user && s.sh.trip && (s.sh.trip.memberUids || []).length > 1);
function whoOf(s, uid){
  const t = s.sh.trip, me = s.sh.user.uid, i = (t.memberUids || []).indexOf(uid);
  return { i:i < 0 ? 5 : i % 6, me:uid === me, gone:i < 0, name:uid === me ? '나' : i < 0 ? '나간 사람' : ((t.members[uid] || {}).name || '참여자').slice(0, 12) };
}
const whoChip = w => `<span class="who" style="--who:var(--who${w.i})">${esc(w.name)}</span>`;
const byOf = (s, id) => (s.by || {})[id] || null;
function whoTag(s, p){
  if(!sharedMany(s)) return '';
  const b = byOf(s, p.id); if(!b || !b.u) return '';
  const me = s.sh.user.uid, now = Date.now(), DAY = 864e5;
  const fresh = (b.u !== me && now - (b.at || 0) < DAY) || (b.m && b.m !== me && now - (b.mt || 0) < DAY);
  return `<p class="whoby">${whoChip(whoOf(s, b.u))} 담음${b.m && b.m !== b.u ? ` · ${whoChip(whoOf(s, b.m))} 날짜 바꿈` : ''}${fresh ? ' <span class="whonew">새로</span>' : ''}</p>`;
}
// 이름을 눌러 한 사람 것만 볼 때 나머지를 흐리게
const whoDim = (s, p) => { const f = s.sh && s.sh.whoFocus; return f && sharedMany(s) && (byOf(s, p.id) || {}).u !== f ? ' whodim' : ''; };
function whoBox(s, where){
  if(!sharedMany(s)) return '';
  const t = s.sh.trip, f = s.sh.whoFocus, picked = pickedPlaces(s);
  const n = uid => picked.filter(p => (byOf(s, p.id) || {}).u === uid).length;
  const notes = s.sh.whoNotes || [];
  return `<div class="box" id="whobox"><h2>누가 담았는지<small>사람마다 색으로</small></h2>
    ${notes.map((x, i) => `<div class="whonote"><p class="warnline">${esc(x.text)}</p><div class="pfoot"><button type="button" class="ghost small" data-act="whoundo" data-v="${i}">${x.kind === 'gone' ? '다시 담기' : '되돌리기'}</button><button type="button" class="link" data-act="whook" data-v="${i}">괜찮아요</button></div></div>`).join('')}
    <div class="chips" role="group" aria-label="누가 담았는지 보기">${chip('whofocus', '', '모두', !f)}${t.memberUids.map(u => { const w = whoOf(s, u);
      return `<button type="button" class="chip whochip" data-act="whofocus" data-v="${esc(u)}" aria-pressed="${f === u}" style="--who:var(--who${w.i})">${esc(w.name)} ${n(u)}곳</button>`; }).join('')}</div>
    <p class="fine">${where === 'plan' ? '이름을 누르면 그 사람이 담은 곳만 진하게 보여요.' : '이름을 누르면 그 사람이 담은 곳만 보여요.'} 다른 사람이 하루 안에 담거나 날짜를 바꾼 곳엔 '새로'가 붙고, 내가 담은 곳을 누가 빼거나 옮기면 여기에 알려 드려요.</p>
  </div>`;
}
// 여러 사람이 담은 곳이 한 날에 몰려 시간이 넘침
function crowdWarn(s, d){
  if(!sharedMany(s) || d.full || !(d.used > d.cap)) return '';
  const us = [...new Set(d.items.map(p => (byOf(s, p.id) || {}).u).filter(Boolean))]; if(us.length < 2) return '';
  return `<p class="warnline">여러 사람이 담은 곳이 이날에 몰렸어요(${us.map(u => whoChip(whoOf(s, u))).join(' ')}). 약 ${hrText(d.cap)}에 ${hrText(d.used)}어치예요. 의견을 나눠 한 곳을 다른 날로 옮겨 보세요.</p>`;
}

/* 함께 짜기: 장소마다 투표·의견 (공유 여행일 때만) */
function voteBar(s, p){
  if(!s.shareId || !s.sh || !s.sh.user) return '';
  const v = voteSummary(s.sh.votes, p.id, s.sh.user.uid);
  const cms = (s.sh.comments || []).filter(c => c.placeId === p.id);
  const open = s.sh.cmPlace === p.id;
  return `${whoTag(s, p)}<div class="votes">
      <button type="button" class="vbtn" data-act="vote" data-v="${esc(p.id)}|1" aria-pressed="${v.mine === 1}" aria-label="좋아요">👍 ${v.up || ''}</button>
      <button type="button" class="vbtn" data-act="vote" data-v="${esc(p.id)}|-1" aria-pressed="${v.mine === -1}" aria-label="글쎄요">🤔 ${v.down || ''}</button>
      <button type="button" class="vbtn" data-act="cmopen" data-v="${esc(p.id)}" aria-expanded="${open}">의견 ${cms.length || ''}</button>
    </div>
    ${open ? commentList(s, cms, p.id) : ''}`;
}

function commentList(s, cms, placeId){
  const me = s.sh.user;
  return `<div class="cms">
      ${cms.length ? `<ul class="cmlist">${cms.map(c => `<li><b>${esc(c.name)}</b> <span class="fine">${esc(c.at)}</span>${c.uid === me.uid ? ` <button type="button" class="link" data-act="cmdel" data-v="${esc(c.id)}">지우기</button>` : ''}<p>${esc(c.text)}</p></li>`).join('')}</ul>` : '<p class="fine">아직 의견이 없어요.</p>'}
      <form class="cmform" data-place="${esc(placeId || '')}"><textarea id="cmtext-${placeId ? esc(placeId) : 'all'}" rows="2" maxlength="500" placeholder="${placeId ? '이 장소에 대한 의견' : '여행 전체에 대한 의견'}" aria-label="의견 쓰기"></textarea><button type="submit" class="ghost small">보내기</button></form>
    </div>`;
}

// 내 계정의 공유 여행 (다른 기기에서 만든 여행을 이 기기에서 열기)
const tripSpan = t => t.start ? `${+t.start.slice(5, 7)}/${+t.start.slice(8, 10)}${t.end ? `~${+t.end.slice(5, 7)}/${+t.end.slice(8, 10)}` : ''}` : '날짜 미정';
// 로그인한 계정: 이름이 같은 다른 구글 계정과 헷갈리지 않게 이메일까지 (이 기기 화면에만)
const ACCOUNT = me => `<p class="fine">${esc(me.name)}${me.email ? ` · <b>${esc(me.email)}</b>` : ''} 계정으로 로그인됨 · <button type="button" class="link" data-act="logout">로그아웃</button></p>`;
function mineBox(s){
  const sh = s.sh;
  if(sh.mineBusy && !sh.mine) return '<p class="fine">이 계정의 여행을 찾는 중…</p>';
  if(sh.mineErr) return `<p class="warnline">이 계정의 여행을 불러오지 못했어요. <button type="button" class="link" data-act="mineagain">다시 찾기</button></p>`;
  const L = sh.mine || [];
  if(!L.length) return sh.mine ? `<p class="pnote">${sh.user && sh.user.email ? `<b>${esc(sh.user.email)}</b> 계정` : '이 계정'}으로 함께 짜는 여행이 아직 없어요. 다른 기기(폰·PC)에서 만든 여행이 안 보이면 그 기기와 다른 구글 계정일 수 있어요 — 그 기기의 ‘함께 짜기’ 아래에 나오는 이메일과 같은지 보고, 다르면 로그아웃한 뒤 같은 계정으로 로그인하세요.</p>` : '';
  return `<div class="box" id="minebox"><h2>내 계정의 함께 짜는 여행</h2>
      <p class="fine">다른 기기(폰·PC)에서 이 구글 계정으로 만들거나 참여한 여행이에요. 열면 두 기기가 같은 여행으로 이어져서, 어느 쪽에서 고쳐도 서로 바로 보여요.</p>
      <ul class="implist">${L.map(t => `<li class="imp"><div class="sbody"><b>${esc(t.title)}</b><span>${esc([(REGIONS[t.city] || {}).name, tripSpan(t), `${t.n}명`, t.picked ? `장소 ${t.picked}곳` : ''].filter(Boolean).join(' · '))}</span></div>
        <button type="button" class="primary small" data-act="mineopen" data-v="${esc(t.id)}">이 기기에서 열기</button></li>`).join('')}</ul>
    </div>`;
}
const DEVICE_TIP = '<p class="fine">📱💻 폰과 PC를 같이 쓰려면 두 기기에서 같은 구글 계정으로 로그인하세요. 다른 기기에서 “함께 짜기” → 구글로 로그인만 하면 이 여행이 바로 열리고, 그 뒤로는 앱만 열면 돼요. 어느 쪽에서 고쳐도 서로 바로 보여요.</p>';

// 함께 짜기 창
export function SHEET(s){
  const sh = s.sh; const me = sh.user; const t = sh.trip;
  const head = `<div class="mshead"><b>함께 짜기</b><button type="button" class="ghost small" data-act="shareclose">닫기</button></div>`;
  const note = `<p class="fine">공유를 시작한 여행만 서버(구글 Firebase, 서울)에 저장되고, 초대받은 사람만 보고 고칠 수 있어요. 일정과 가계부가 함께 보이고, 보관함(예약번호·티켓)은 공유하지 않아요. 참여자 이름(구글 이름)은 '누가 고쳤는지' 표시에 쓰여요. 라쿠텐 키·날씨·환율은 각자 기기에만 있어요.</p>`;
  let body;
  if(!sh.authReady) body = '<p class="fine">불러오는 중…</p>';
  else if(!me) body = `<h2>가족·친구와 일정을 함께 짜요</h2>
      <p class="pnote">${sh.pendingJoin ? '초대받은 여행에 참여하려면 구글로 로그인해 주세요.' : '구글로 로그인하고 이 여행을 공유하면, 초대 링크를 받은 사람이 함께 장소를 담고 숙소를 고르고 의견을 남길 수 있어요. 바꾼 내용은 서로의 화면에 바로 보여요.'}</p>
      <div><button type="button" class="primary small" data-act="login">구글로 로그인</button></div>${sh.pendingJoin ? '' : '<p class="fine">📱💻 다른 기기(폰·PC)에서 짜던 여행이 있으면, 그 기기와 같은 구글 계정으로 로그인하세요. 그 여행을 이 기기에서 바로 열 수 있어요.</p>'}${note}`;
  else if(sh.pendingJoin && sh.pendingJoin !== s.shareId){ const mt = (sh.mine || []).find(x => x.id === sh.pendingJoin); body = `${mt ? `<h2>'${esc(mt.title)}'을(를) 이 기기에서 열까요?</h2>
      <p class="pnote">이 기기의 일정이 그 여행 일정(${esc(tripSpan(mt))}${mt.picked ? `, 장소 ${mt.picked}곳` : ''})으로 바뀌고, 그 뒤로는 다른 기기와 서로 바로 이어져요. 지금 이 기기의 일정은 따로 보관해 두니, 나중에 되돌릴 수 있어요.</p>
      <div class="pfoot"><button type="button" class="primary small" data-act="joinok"${sh.busy ? ' disabled' : ''}>${sh.busy ? '여는 중…' : '이 기기에서 열기'}</button>` : `<h2>초대받은 여행에 참여할까요?</h2>
      <p class="pnote">참여하면 이 기기의 일정이 공유 여행 일정으로 바뀌어요. 지금 일정은 따로 보관해 두니, 나중에 되돌릴 수 있어요.</p>
      <div class="pfoot"><button type="button" class="primary small" data-act="joinok"${sh.busy ? ' disabled' : ''}>${sh.busy ? '참여하는 중…' : `${esc(me.name)}(으)로 참여하기`}</button>`}<button type="button" class="ghost small" data-act="joincancel">취소</button></div>${note}`; }
  else if(!s.shareId) body = `${mineBox(s)}<h2>${(sh.mine || []).length ? '또는 이 기기의 일정을 새로 공유해요' : '이 여행을 공유해요'}</h2>
      <label for="sharetitle" class="shlabel">여행 이름<input id="sharetitle" type="text" maxlength="40" value="${esc(defaultTitle(s))}"></label>
      <div><button type="button" class="primary small" data-act="sharestart"${sh.busy ? ' disabled' : ''}>${sh.busy ? '만드는 중…' : '공유 시작하고 초대 링크 받기'}</button></div>
      ${sh.hasBackup ? '<p class="fine">공유 여행에 참여하기 전의 내 일정이 보관돼 있어요. <button type="button" class="link" data-act="restore">그 일정으로 되돌리기</button></p>' : ''}
      ${note}${ACCOUNT(me)}`;
  else if(!t) body = '<p class="fine">공유 여행을 불러오는 중…</p>';
  else {
    const owner = me.uid === t.ownerUid;
    const members = t.memberUids.map(uid => ({ uid, name:(t.members[uid] && t.members[uid].name) || '참여자' }));
    const allCms = (sh.comments || []).filter(c => !c.placeId);
    body = `<h2>${esc(t.title)}</h2>
      <p class="fine">${t.updatedBy ? `마지막으로 ${esc(t.updatedBy.name)}님이 고쳤어요.` : ''}</p>
      <div class="box">
        <h2>초대 링크${owner ? `<small>${t.open ? '열려 있어요' : '닫혀 있어요 · 새로 참여할 수 없어요'}</small>` : ''}</h2>
        <input type="text" readonly value="${esc(inviteLink(location.href, s.shareId))}" aria-label="초대 링크" onclick="this.select()">
        <div class="pfoot"><button type="button" class="primary small" data-act="sendlink">링크 보내기</button><button type="button" class="ghost small" data-act="copylink">복사</button>
          ${owner ? `<button type="button" class="link" data-act="linkopen">${t.open ? '초대 링크 닫기' : '초대 링크 다시 열기'}</button>` : ''}</div>
        <p class="fine">이 링크를 받은 사람은 구글로 로그인해 참여할 수 있어요. 다 모이면 링크를 닫아 두세요.</p>
        ${DEVICE_TIP}
      </div>
      <div class="box"><h2>참여자 ${members.length}명</h2>
        <ul class="implist">${members.map(m => `<li class="imp"><div class="sbody"><b>${esc(m.name)}${m.uid === me.uid ? ' (나)' : ''}</b><span>${m.uid === t.ownerUid ? '여행 주인' : '참여자'}</span></div>
          ${owner && m.uid !== me.uid ? `<button type="button" class="link" data-act="kick" data-v="${esc(m.uid)}">빼기</button>` : ''}</li>`).join('')}</ul>
        ${owner && t.open && members.length > 1 ? '<p class="fine">뺀 사람도 초대 링크가 열려 있으면 그 링크로 다시 들어올 수 있어요. 빼기 전에 위에서 초대 링크를 닫아 주세요.</p>' : ''}
      </div>
      <div class="box"><h2>여행 전체 의견<small>장소별 의견은 장소 카드의 '의견'에서</small></h2>${commentList(s, allCms, null)}</div>
      <div class="box"><h2>최근 바뀐 것</h2>
        ${(sh.log || []).length ? `<ul class="loglist">${sh.log.map(l => `<li><b>${esc(l.name)}</b> ${esc(l.text)} <span class="fine">${esc(l.at)}</span></li>`).join('')}</ul>` : '<p class="fine">아직 기록이 없어요.</p>'}
      </div>
      <div class="pfoot">
        ${owner ? `<button type="button" class="ghost small${sh.delArmed ? ' armed' : ''}" data-act="sharedel">${sh.delArmed ? '한 번 더 누르면 모두에게서 지워져요' : '공유 여행 지우기'}</button>` : '<button type="button" class="ghost small" data-act="leave">이 여행에서 나가기</button>'}
        <button type="button" class="link" data-act="unlink">이 기기에서만 공유 끊기</button>
        <button type="button" class="link" data-act="logout">로그아웃</button>
      </div>${note}${ACCOUNT(me)}`;
  }
  return `<div class="mapsheet sheet" role="dialog" aria-label="함께 짜기">${head}<div class="shbody">${sh.msg ? `<p class="warnline">${esc(sh.msg)}</p>` : ''}${body}</div></div>`;
}

/* AI 도우미 창: 사진 + 상황에 맞는 부탁 문장을 내 AI 앱으로 (js/askai.js). photo: { url } 고른 사진(app.js가 들고 있음) */
// AI 답 카드: 칸으로 받은 답을 종류별 화면으로 (js/askai.js ASK_SCHEMA). 금액은 숫자로 받아 앱 환율로 원화를 붙임
const askMoney = (s, cur, n) => n > 0 ? addKrw(cur === 'HKD' ? `HK$${n}` : cur === 'CNY' ? `${n}위안` : `${n}엔`, ratesOf(s), 'CNY') : '';
const askList = a => (Array.isArray(a) ? a : []).filter(Boolean).map(x => `<li>${esc(String(x))}</li>`).join('');
const askLine = (title, l, lang) => l && l.local ? `<div class="askorder"><b>${title}</b><p class="askloc"${lang ? ` lang="${lang}"` : ''}>${esc(l.local)}</p><p>${esc(l.ko || '')}</p>
    <button type="button" class="ghost small" data-act="askline">이 문장 복사</button></div>` : '';
const askNote = d => `${d.more ? `<p class="fine">${esc(String(d.more))}</p>` : ''}${d.unclear ? `<p class="fine">잘 안 보인 곳: ${esc(String(d.unclear))}</p>` : ''}`;
const hot = n => n > 0 ? `<span>${'🌶'.repeat(Math.min(3, Math.max(1, Math.round(+n) || 0)))}</span>` : '<span>안 매움</span>';
// 메뉴 한 줄. 면/밥처럼 가격이 둘이면 줄을 나누고 줄마다 수량을 고름
const askQty = (r, k) => { const n = askCount(r.cart, k); return `<div class="askqty${n ? ' on' : ''}" data-k="${k}"><button type="button" class="ghost small" data-act="askdel" data-v="${k}" aria-label="하나 빼기">−</button><b>${n}</b><button type="button" class="ghost small" data-act="askadd" data-v="${k}" aria-label="하나 담기">+</button></div>`; };
const askPrices = (s, r, x) => { const d = r.data, i = d.items.indexOf(x), a = (x.prices || []).length ? x.prices : [{}];
  return a.map((p, j) => `<div class="askprice"><div>${p.label ? `${esc(p.label)} ` : ''}${esc(askMoney(s, d.currency, p.price)) || '가격 안 보임'}</div>${askQty(r, `${i}:${j}`)}</div>`).join(''); };
const askRow = (s, r, x) => `<div class="askitem${x.alert ? ' warned' : ''}"><b>${esc(x.ko)}</b>
      <p class="fine" lang="${talkWords(r.data.currency).html}">${esc(x.local || '')}</p><p>${esc(x.desc || '')}</p>
      ${x.alert ? `<p class="warnline">⚠️ ${esc(x.alert)}</p>` : ''}
      <p class="asktags">${hot(x.spicy)}<span class="kid-${esc(x.kid)}">아이 ${esc(x.kid)}</span>${(x.contains || []).map(c => `<span>${esc(c)}</span>`).join('')}</p>
      ${askPrices(s, r, x)}</div>`;
// 메뉴가 많으면 분류별로 접음. 접혀 있어도 주의할 메뉴 수는 제목에 보이고, 고른 메뉴가 있는 분류는 펼쳐 둠
function askMenu(s, r){
  const d = r.data, items = d.items || [], groups = askGroups(items), picked = x => Object.keys(r.cart || {}).some(k => +k.split(':')[0] === items.indexOf(x));
  if(items.length <= 12 || groups.length < 2) return items.map(x => askRow(s, r, x)).join('');
  return groups.map((g, i) => { const warn = g.items.filter(x => x.alert).length;
    return `<details class="more askgroup"${!i || g.items.some(picked) ? ' open' : ''}><summary>${esc(g.name)} ${g.items.length}개${warn ? ` · ⚠️ ${warn}` : ''}</summary>${g.items.map(x => askRow(s, r, x)).join('')}</details>`; }).join('');
}
const askSum = (s, d, o) => `${o.total > 0 ? `합계 ${esc(askMoney(s, d.currency, o.total))}` : '합계 모름'}${o.total > 0 && o.unknown ? ' + 가격 안 보이는 메뉴' : ''}`;
// 주문 문장 칸: 고른 메뉴가 있으면 그 메뉴로, 없으면 추천 1번 문장. 수량이 바뀌면 이 칸만 다시 그림(분류가 접히지 않게)
export function askOrderBox(s, r){
  const d = r.data, o = askOrder(d, r.cart, r), lang = talkWords(d.currency).html;
  const stale = String(s.askNote || '').trim() !== String(r.note || '').trim() ? '<p class="warnline">덧붙일 말이 바뀌었어요. 주문 문장에 넣으려면 아래 요청을 고르거나 사진을 다시 읽어 주세요.</p>' : '';
  if(!o.count) return `${askLine('🗣 직원에게 보여 주세요', d.order, lang)}<p class="fine">메뉴의 + 를 눌러 고르면 고른 메뉴로 주문 문장이 바뀌어요. 여러 개 고를 수 있어요.</p>${stale}`;
  return `<div class="askorder"><b>🗣 직원에게 보여 주세요 · ${o.count}개</b><p class="askloc" lang="${lang}">${esc(o.local)}</p><p class="askmeaning">${esc(o.ko)}</p>
    <p class="asksum">${askSum(s, d, o)}</p>
    <div class="askrow"><button type="button" class="primary small" data-act="askbig" data-v="order">크게 보여 주기</button><button type="button" class="ghost small" data-act="askline">복사</button><button type="button" class="ghost small" data-act="askcartclear">다 지우기</button></div></div>
    ${stale}${askReqBox(r, o)}`;
}
// 요청 넣기: 전체 또는 메뉴 하나를 고르고 요청을 누름 (문구는 미리 준비해 둬서 인터넷 없이 됨)
function askReqBox(r, o){
  const to = o.lines.some(l => l.k === r.reqFor) ? r.reqFor : '*', on = (r.reqs || {})[to] || [];
  return `<div class="askreqs"><b>🙏 요청 넣기</b>
    <div class="chips">${chip('askreqfor', '*', '전체 메뉴', to === '*')}${o.lines.map(l => chip('askreqfor', l.k, `${esc(l.ko)} ${l.n}개${l.k.split(':').length > 2 ? ' · 따로' : ''}`, to === l.k)).join('')}</div>
    <div class="chips">${REQS.map(x => chip('askreq', x.key, x.ko, on.includes(x.key))).join('')}</div>
    ${(r.cart || {})[to] > 1 ? `<div><button type="button" class="ghost small" data-act="asksplit" data-v="${esc(to)}">이 중 1개만 따로 요청하기</button></div>` : ''}</div>`;
}
export function askCartBar(s, r){
  const o = askOrder(r.data, r.cart, r);
  return o.count ? `<button type="button" class="primary" data-act="askcartgo">🛒 ${o.count}개 · ${askSum(s, r.data, o).replace('합계 ', '')} ▲</button>` : '';
}
function askCard(s, r){
  const d = r.data, k = r.kind;
  if(k === 'menu') return `${(d.rules || []).length ? `<div class="askrules"><b>📌 가게 안내</b><ul>${askList(d.rules)}</ul></div>` : ''}
    ${(d.recommend || []).length ? `<h3>👍 우리 가족 추천</h3><ol class="askrec">${d.recommend.map(x => { const m = askRecItem(d, x), local = (m && m.local) || x.local; return `<li><b>${esc(x.name)}</b>${local ? `<p class="fine" lang="${talkWords(d.currency).html}">${esc(local)}</p>` : ''}<span>${esc(x.why)}</span>${m ? askPrices(s, r, m) : ''}</li>`; }).join('')}</ol>` : ''}
    <div id="askorderbox">${askOrderBox(s, r)}</div>
    <h3>메뉴 ${(d.items || []).length}개</h3>
    <p class="fine">AI가 읽은 값이라 이름·가격이 틀릴 수 있어요. 주문 전에 메뉴판과 한 번 확인하세요.</p>
    ${askMenu(s, r)}
    ${askNote(d)}
    <div id="askcartbar" class="askbar">${askCartBar(s, r)}</div>`;
  if(k === 'receipt'){ const line = receiptLine(d); return `<h3>🧾 ${esc(d.store || '영수증')}</h3>${d.date ? `<p class="fine">${esc(d.date)}${d.pay ? ` · ${esc(d.pay)}` : ''}</p>` : ''}
    ${(d.items || []).map(x => `<div class="askitem"><div class="asktop"><b>${esc(x.ko)}</b><span class="askwon">${esc(askMoney(s, d.currency, x.price))}</span></div><p class="fine">${esc(x.local || '')}</p></div>`).join('')}
    ${d.service > 0 ? `<p>봉사료 ${esc(askMoney(s, d.currency, d.service))}</p>` : ''}${d.tax > 0 ? `<p>세금 ${esc(askMoney(s, d.currency, d.tax))}</p>` : ''}
    <p class="asktotal">합계 ${esc(askMoney(s, d.currency, d.total)) || '잘 안 보임'}</p>
    ${line ? `<button type="button" class="primary small" data-act="askledger"${r.saved ? ' disabled' : ''}>${r.saved ? '가계부에 적었어요 ✓' : `가계부에 넣기 · ${esc(line)}`}</button>` : ''}${askNote(d)}`; }
  if(k === 'sign') return `<p class="askmain">${esc(d.meaning)}</p>${(d.todo || []).length ? `<h3>✅ 지금 할 일·조심할 점</h3><ul>${askList(d.todo)}</ul>` : ''}${(d.facts || []).length ? `<h3>🔢 숫자 정보</h3><ul>${askList(d.facts)}</ul>` : ''}${askNote(d)}`;
  if(k === 'medicine') return `<h3>💊 ${esc(d.name)}</h3><p class="askmain">${esc(d.use)}</p>${(d.warn || []).length ? `<h3>⚠️ 주의</h3><ul>${askList(d.warn)}</ul>` : ''}
    <h3>먹는 법</h3><p>${esc(d.dose)}</p>${d.kid ? `<p>👧 ${esc(d.kid)}</p>` : ''}${d.similar ? `<p>비슷한 한국 제품: ${esc(d.similar)}</p>` : ''}
    ${askLine('🗣 약사에게 보여 주세요', d.pharmacist)}${askNote(d)}`;
  return `<h3>🍽️ ${esc(d.name)}</h3><p class="fine">${esc(d.local || '')}</p><p class="asktags">${hot(d.spicy)}${d.kid ? `<span>아이: ${esc(d.kid)}</span>` : ''}</p><p class="askmain">${esc(d.how)}</p>${(d.warn || []).length ? `<h3>⚠️ 주의</h3><ul>${askList(d.warn)}</ul>` : ''}${askNote(d)}`;
}
// 앱 안에서 바로 받은 답 (js/askai.js, 키가 있을 때만)
function askAnswer(s, hasKey, k){
  const r = (s.sh.ask || {}).res;
  if(!hasKey && !(r && r.data)) return '';
  if(r && r.busy) return '<p class="pnote" role="status">✨ 사진을 읽고 있어요… (메뉴가 많으면 30초쯤)</p>';
  if(r && r.data) return `<div class="askcard" id="askres">${askCard(s, r)}</div>
    <p class="fine">AI 답은 틀릴 수 있어요. 알레르기·약은 직원·약사에게 한 번 더 확인하세요.</p>`;
  if(r && r.text) return `<div class="askres" id="askres">${esc(r.text)}</div>
    <button type="button" class="ghost small" data-act="askresult">답 복사</button>
    <p class="fine">AI 답은 틀릴 수 있어요. 알레르기·약은 직원·약사에게 한 번 더 확인하세요.</p>`;
  return `${r && r.err ? `<p class="warnline">${esc(r.err)}</p>` : ''}<button type="button" class="primary" data-act="asknow">✨ ${k.label} 바로 보기</button>`;
}
// 키 넣기 (v0.97.1, 2026-12-18 사용자 요청: 메뉴판 읽기 키를 버텍스로도 넣게): 구글 무료 키와 버텍스 키를 같은 높이에서 고름.
//   홍콩·선전 여행은 구글 무료 키를 쓸 수 있는 지역이 아니라서(askai.js freeKeyBlocked) 버텍스를 먼저 보여 줌. 고른 칸은 화면에서만(s.sh.askKeyTab)
function askKeyBox(ks, blocked, tab0, top){
  const kept = (slot, name) => `<p class="fine">${name} 저장됨</p><div><button type="button" class="ghost small" data-act="askkeydel" data-v="${slot}">${name} 지우기</button></div>`;
  const gForm = `<p class="fine">구글 계정으로 무료 키를 만들어 한 번만 넣으면, 사진을 찍거나 저장된 사진을 고르기만 해도 이 화면에 답이 나와요. 카드 등록은 하지 마세요. 등록하지 않으면 요금이 나오지 않아요.</p>
      <ol class="fine asksteps"><li><a class="link" href="${ASK_KEY_PAGE}" target="_blank" rel="noopener">구글 AI 스튜디오 열기 ↗</a></li><li>Create API key를 눌러 키를 복사</li><li>아래 칸에 붙여 넣고 저장</li></ol>
      <label for="askkey" class="shlabel">구글 무료 키 (이 폰에만 저장)<input id="askkey" type="password" autocomplete="off" spellcheck="false" maxlength="6000"></label>
      <div><button type="button" class="primary small" data-act="askkeysave" data-v="g">구글 무료 키 저장</button></div>`;
  const vForm = `<p class="fine">구글 클라우드(버텍스 AI)의 키를 넣는 칸이에요. 버텍스 API 키나 서비스 계정 JSON을 통째로 붙여 넣으세요. 쓴 만큼 크레딧이 줄고, 크레딧이 끝나면 요금이 나올 수 있어요.</p>
      <ol class="fine asksteps"><li><a class="link" href="${VERTEX_KEY_PAGE}" target="_blank" rel="noopener">구글 클라우드 콘솔 열기 ↗</a></li><li>버텍스 AI를 켠 프로젝트에서 서비스 계정 JSON 키를 내려받거나 API 키(서비스 계정에 연결)를 만들기</li><li>아래에서 그 파일을 고르거나 키를 붙여 넣기</li></ol>
      <div class="askpick"><label class="primary filebtn">📂 키 파일 고르기 (JSON·텍스트)<input type="file" data-askkeyfile="v" hidden></label></div>
      <p class="fine">다운로드한 서비스 계정 JSON 파일이나 키를 적어 둔 텍스트 파일을 고르면 바로 저장돼요. 파일은 이 폰 안에서만 읽고 어디에도 보내지 않아요.</p>
      <label for="askvkey" class="shlabel">또는 키를 직접 붙여 넣기 (이 폰에만 저장)<input id="askvkey" type="password" autocomplete="off" spellcheck="false" maxlength="6000"></label>
      <div><button type="button" class="ghost small" data-act="askkeysave" data-v="v">붙여 넣은 버텍스 키 저장</button></div>`;
  const form = x => x === 'v' ? vForm : gForm, name = { g:'구글 무료 키', v:'버텍스 키' };
  const missing = (blocked ? ['v', 'g'] : ['g', 'v']).filter(x => !ks[x]);
  let add = '';
  if(missing.length === 2){ const tab = missing.includes(tab0) ? tab0 : missing[0];
    add = `<p class="fine"><b>어떤 키를 넣을까요?</b></p><div class="chips">${missing.map(x => chip('askkeytab', x, name[x], x === tab)).join('')}</div>${form(tab)}`; }
  else if(missing.length === 1){ const x = missing[0];
    add = x === 'v' && blocked ? vForm : `<details class="more"><summary>${name[x]}도 넣기 (선택)</summary>${form(x)}</details>`; }
  return `<details class="more askkeybox"${blocked && ks.use !== 'v' ? ' open' : ''}><summary>✨ ${ks.use ? `앱 안에서 바로 받기 켜짐 · ${name[ks.use]}` : '사진만 고르면 앱 안에서 바로 답 받기 (구글 무료 키나 버텍스 키를 한 번 넣기)'}</summary>
    ${ks.use ? `<p class="fine">사진을 고르면 공유 창 없이 이 화면에 바로 답이 나와요.${ks.use === 'v' ? ' 버텍스로 물어요. 쓴 만큼 크레딧이 줄어요.' : ''}</p>` : ''}
    ${blocked && ks.use !== 'v' && !top ? '<p class="warnline">홍콩·중국 본토는 구글 무료 키를 쓸 수 있는 지역 목록에 없어요. 구글은 그럴 때 버텍스(구글 클라우드)를 쓰라고 안내해요. 이 여행에서는 버텍스 키를 넣어 주세요.</p>' : ''}
    ${ks.g && ks.v ? `<div class="chips">${chip('askkeyuse', 'v', '버텍스로 묻기', ks.use === 'v')}${chip('askkeyuse', 'g', '구글 무료 키로 묻기', ks.use === 'g')}</div>` : ''}
    ${ks.v ? kept('v', '버텍스 키') : ''}${ks.g ? kept('g', '구글 무료 키') : ''}
    ${add}
    <p class="fine">이 기능을 쓰면 사진과 부탁 문장이 이 폰에서 구글로 바로 가요.${ks.use === 'v' ? '' : ' 무료 사용분은 구글이 제품 개선에 쓸 수 있어요.'} 여권·카드·얼굴이 나온 사진은 보내지 마세요.</p>
  </details>`;
}
// 말이 안 통할 때: 누르면 크게 뜨고 직원이 답을 눌러 줌. 문구는 인터넷 없이 됨, 직접 쓰기 번역만 키와 인터넷이 필요
export const askTalkCur = s => { const r = s.sh.ask && s.sh.ask.res, c = askTalkCurs(s); return (r && r.data && r.data.currency) || (s.sh.ask && s.sh.ask.cur) || c[0]; };
function askTalk(s, hasKey){
  const cur = askTalkCur(s), curs = askTalkCurs(s), name = { HKD:'홍콩 말', CNY:'선전 말', JPY:'일본어' };
  return `<details class="more" id="asktalk"${s.sh.ask && s.sh.ask.talk ? ' open' : ''}><summary>💬 말이 안 통할 때 (식당·가게·택시)</summary>
    <p class="fine">누르면 현지어가 크게 떠요. 직원에게 보여 주면 직원이 답을 눌러 주고, 답이 한국어로 나와요. 인터넷이 없어도 돼요.</p>
    ${curs.length > 1 ? `<div class="chips">${curs.map(c => chip('asktalkcur', c, name[c], c === cur)).join('')}</div>` : ''}
    <h3>부탁하기</h3><div class="chips">${SAYS.map(x => chip('askbig', `say:${x.key}`, x.ko)).join('')}</div>
    <h3>물어보기</h3><div class="chips">${ASKS.map(x => chip('askbig', `ask:${x.key}`, x.ko)).join('')}</div>
    ${hasKey ? `<label for="asktr" class="shlabel">하고 싶은 말을 직접 쓰기<input id="asktr" type="text" maxlength="300" placeholder="예: 아이 것은 작은 그릇에 담아 주세요"></label>
    <div><button type="button" class="primary small" data-act="asktrans">현지어로 옮기기</button></div><p class="fine">직접 쓴 말은 번역을 위해 구글로 가요. 인터넷이 있어야 해요.</p>` : ''}
  </details>`;
}
// 크게 보여 주기 화면. 다시 그려도 사라지지 않게 시트 밖에 띄움 (app.js askBigShow)
// 숫자로 답받기 (값·시간·사람 수): 숫자는 말이 달라도 통함. 키·인터넷 없이 됨
const numBox = (w, act) => `<p class="askbighead">${esc(w.num)}</p><div class="askbigwrite"><input id="${act}in" type="text" inputmode="decimal" maxlength="12" aria-label="숫자"><button type="button" data-act="${act}">OK</button></div>`;
// 상대가 쓴 숫자 → 한국어 안내 (그 나라 돈이면 원화 어림도)
export function numSay(s, raw, cur){
  const n = String(raw || '').replace(/[^\d.,]/g, '').replace(/,/g, ''); if(!n || isNaN(+n)) return '';
  const money = cur === 'HKD' ? `HK$${n}` : cur === 'JPY' ? `${n}엔` : `${n}위안`;
  const won = addKrw(money, ratesOf(s), s.city === 'tokyo' ? 'JPY' : 'CNY');
  return `👉 상대가 쓴 숫자: ${n}${won !== money ? ` · 돈이면 ${won}` : ''}`;
}
export function askBigHtml(s, v){
  const r = s.sh.ask && s.sh.ask.res, cur = v.cur || askTalkCur(s), w = talkWords(cur);
  const answers = `<p class="askbighead">${esc(w.reply)}</p><div class="askans">${REPLIES.map(x => `<button type="button" data-act="askreply" data-v="${x.key}">${esc(talkOf(x, cur))}</button>`).join('')}</div>${numBox(w, 'asknum')}`;
  const write = v.hasKey ? `<p class="askbighead">${esc(w.write)}</p><div class="askbigwrite"><input id="askstaff" type="text" maxlength="300"><button type="button" data-act="askstaff">${esc(w.go)}</button></div>` : '';
  const msg = v.msg ? `<p class="askbigmsg" role="status">${esc(v.msg)}</p>` : '';
  const close = `<div class="askbigtop"><button type="button" class="askbigclose" data-act="askbigclose">닫기</button>${globalThis.speechSynthesis ? '<button type="button" data-act="askspeak">🔊 소리로 들려주기</button>' : ''}</div>`;
  if(v.type === 'order'){ const o = askOrder(r.data, r.cart, r);
    return `${close}${msg}<div class="askbigtext">${esc(o.local.split('\n')[0])}</div>
      <div class="askgone">${o.lines.map(l => `<button type="button" data-act="askgone" data-v="${l.k}">${esc(l.say)}</button>`).join('')}</div>
      <p class="askbighead">${esc(w.gone)}</p>
      ${o.local.split('\n').slice(1 + o.lines.length).map(t => `<div class="askbigsub">${esc(t)}</div>`).join('')}
      <p class="askbigko">${esc(o.ko)}</p>${answers}${write}`; }
  if(v.type === 'text') return `${close}${msg}<div class="askbigtext">${esc(v.out || '')}</div><p class="askbigko">${esc(v.src || '')}</p>
    ${v.add ? `<button type="button" class="askbigclose" data-act="askfreeadd">주문 문장에 넣기</button>` : ''}${v.toKo ? '' : answers}${write}`;
  const x = (v.type === 'say' ? SAYS : ASKS).find(y => y.key === v.key);
  return `${close}${msg}<div class="askbigtext">${esc(talkOf(x, cur))}</div><p class="askbigko">${esc((x || {}).ko || '')}</p>${answers}${write}`;
}
// 읽어 둔 메뉴판 다시 보기: 고른 주문까지 그대로, 인터넷이 없어도 열림
function askRecent(){
  let a = []; try{ a = askLastList(localStorage); }catch(e){}
  if(!a.length) return '';
  const when = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  return `<div class="askrecent"><b>🕘 읽어 둔 메뉴판</b>
    <div class="chips">${a.map(x => chip('asklast', String(x.id), `${esc((x.data && x.data.shop) || '메뉴판')} · ${when(x.id)}`)).join('')}</div>
    <div><button type="button" class="link" data-act="asklastclear">기록 지우기</button></div></div>`;
}
// 📍 내 주변 가볼 만한 곳 (app.js nearLocate가 위치를 받음, 좌표는 화면에서만 쓰고 저장·전송 안 함)
export function NEARSHEET(s){
  const n = s.sh.near || {}, pt = n.pt;
  const head = `<div class="mshead"><b>📍 내 주변 가볼 만한 곳</b><button type="button" class="ghost small" data-act="nearclose">닫기</button></div>`;
  const note = '<p class="fine">위치는 이 폰 안에서만 쓰고 남기지 않아요. 앱에 담긴 장소·가족 식당에서 찾아서 인터넷이 없어도 돼요. 지도 링크를 누를 때만 지금 좌표가 그 지도 회사로 가요.</p>';
  const wrap = body => `<div class="mapsheet sheet" role="dialog" aria-label="내 주변 가볼 만한 곳">${head}<div class="shbody">${body}${note}</div></div>`;
  // 위치를 못 받을 때(쇼핑몰·지하) 대신: 오늘 일정 장소·숙소 중 지금 있는 곳 고르기
  const pd = s.start && s.sh.today ? plan(s).days.find(x => x.key === s.sh.today) : null;
  const pickFrom = (() => { if(!pd) return '';
    const L = [pd.from, ...(pd.full ? [pd.full] : pd.items), pd.to].filter((p, i, a) => p && Number.isFinite(+p.lat) && Number.isFinite(+p.lng) && a.findIndex(q => q && q.name === p.name) === i);
    return L.length ? `<p class="fine">위치 없이 보려면 지금 있는 곳을 골라요</p><div class="chips">${L.map(p => `<button type="button" class="chip" data-act="nearat" data-v="${(+p.lat).toFixed(5)},${(+p.lng).toFixed(5)}|${esc(p.name)}">${p === pd.from || p === pd.to ? '🏨 ' : ''}${esc(p.name)}</button>`).join('')}</div>` : ''; })();
  if(n.busy && !pt) return wrap('<p class="pnote">지금 위치를 찾고 있어요… 건물 안이면 조금 걸릴 수 있어요.</p>' + pickFrom);
  if(!pt) return wrap(`<p class="warnline">${n.err === 'deny' ? '위치 허락이 꺼져 있어요. 폰 설정 → 이 앱(또는 브라우저)의 위치를 허용으로 바꾼 뒤 다시 눌러 주세요.' : n.err === 'none' ? '이 폰에서는 위치를 쓸 수 없어요.' : '위치를 못 받았어요. 하늘이 보이는 곳에서 다시 눌러 주세요.'}</p>
    <div class="pfoot"><button type="button" class="primary small" data-act="nearagain">다시 찾기</button><button type="button" class="ghost small" data-act="sbig" data-v="hotel">🏨 숙소 카드</button></div>${pickFrom}`);
  const wd = s.sh.today ? new Date(s.sh.today + 'T00:00:00Z').getUTCDay() : null, hour = Math.floor((s.sh.nowMin || 0) / 60);
  const R = nearbyOf({ places:PLACES.concat(s.custom || []), eats:EATS, s, pt, wd, hour });
  const nearArea = Object.keys(AREAS).map(k => ({ k, km:dist(pt, AREAS[k]) })).sort((a, b) => a.km - b.km)[0];
  const inSz = REGION.key === 'hksz' && nearArea && nearArea.km <= 25 && cityOfArea(nearArea.k) === 'sz';
  const day = s.start ? buildDays(s).find(d => d.key === s.sh.today) : null;
  const age = Math.max(0, Math.round((Date.now() - (n.at || 0)) / 60000));
  const sta = REGION.key === 'hksz' && !inSz ? nearStations(pt, 1, 3)[0] : null;
  const far = R.far || !nearArea || nearArea.km > 25;
  const item = x => { const p = x.p;
    return `<li class="nearit"><div class="sbody"><b>${esc(p.name)}</b>${p.ja ? `<span class="ja" lang="${REGION.key === 'tokyo' ? 'ja' : 'zh-HK'}">${esc(p.ja)}</span>` : ''}
      <span>${p.kind ? esc(kindName(p.kind)) + ' · ' : ''}${esc(kmText(x.km))} · ${x.byWalk ? `걸어서 약 ${x.walk}분` : '지하철·택시로'}${p.full ? ' · 하루 종일' : p.hours ? ` · 약 ${hrText(p.hours)}` : ''}</span>
      <span class="nearbadges">${x.picked ? '<span class="nb on">담은 곳</span>' : ''}${x.off ? '<span class="nb off">오늘 쉬어요</span>' : ''}${x.night ? `<span class="nb">🌙 ${hour >= 17 || hour < 4 ? '지금 보기 좋아요' : '저녁에 가요 (6시 뒤)'}</span>` : x.dusk ? '<span class="nb">🌇 해 질 녘이 좋아요</span>' : ''}${p.indoor === true ? '<span class="nb">실내</span>' : ''}${x.why.map(w => `<span class="nb">${esc(w)}</span>`).join('')}</span>
      ${p.note ? `<span class="fine">${esc(p.note.length > 90 ? p.note.slice(0, 88) + '…' : p.note)}</span>` : ''}
      <span class="nearacts"><a class="link" href="${esc(nearDirUrl(pt, p, x.byWalk))}" target="_blank" rel="noopener">${x.byWalk ? '🚶' : '🚇'} 길찾기 ↗</a>${inSz ? `<a class="link" href="${esc(amapDirUrl(pt, p, x.byWalk))}" target="_blank" rel="noopener">가오더 길찾기 ↗</a>` : ''}
        ${day && !x.off ? `<button type="button" class="link" data-act="neartoday" data-v="${esc(p.id)}">${(s.assign || {})[p.id] === day.i || (s.fullDay || {})[p.id] === day.i ? '✓ 오늘 일정에 있어요' : '+ 오늘 일정에 넣기'}</button>` : ''}
        ${x.picked ? '' : `<button type="button" class="link" data-act="nearpick" data-v="${esc(p.id)}">담기</button>`}</span></div></li>`; };
  const eat = e => `<li class="nearit"><div class="sbody"><b>${eatIcon(e)} ${esc(e.name)}</b>${e.local ? `<span class="ja" lang="${REGION.key === 'tokyo' ? 'ja' : 'zh-HK'}">${esc(e.local)}</span>` : ''}
      <span>${esc(e.kind || '')} · ${esc(kmText(e.km))} · 걸어서 약 ${e.walk}분${priceText(e.price) ? ` · ${esc(priceText(e.price))}` : ''}${e.off ? ' · <span class="closed">오늘 쉬어요</span>' : ''}</span>
      <span class="nearacts"><a class="link" href="${esc(nearDirUrl(pt, Object.assign({}, e, { mapq:e.mapq || e.addr || e.local }), true))}" target="_blank" rel="noopener">🚶 길찾기 ↗</a>${inSz ? `<a class="link" href="${esc(eatAmapUrl(e))}" target="_blank" rel="noopener">가오더 지도 ↗</a>` : ''}
        ${s.picked[e.id] ? '<span class="nb on">담은 곳</span>' : `<button type="button" class="link" data-act="nearpick" data-v="${esc(e.id)}">담기</button>`}</span></div></li>`;
  return wrap(`<p class="fine">${n.pick ? `고른 곳 <b>${esc(n.pick)}</b> 기준` : `${age < 1 ? '방금' : `${age}분 전`} 찾은 위치 기준${pt.acc ? ` · 오차 약 ${esc(kmText(pt.acc / 1000))}` : ''}`} · <button type="button" class="link" data-act="nearagain">${n.busy ? '찾는 중…' : '지금 위치로 다시 찾기'}</button></p>
    ${(() => { if(!pd || n.pick) return ''; const at = pd.items.findIndex(p => p.lat != null && dist(pt, p) <= 0.3); if(at < 1) return ''; const before = pd.items.slice(0, at).filter(p => !(s.tdone || {})[doneKey(s.sh.today, p.id)]); if(!before.length) return '';
      return `<p class="pnote">지금 <b>${esc(pd.items[at].name)}</b> 근처예요. 앞의 ${before.length}곳도 다녀오셨으면 <button type="button" class="link" data-act="tdoneupto" data-v="${esc(pd.items[at - 1].id)}">다녀옴으로 표시</button></p>`; })()}
    ${sta ? `<p class="pnote">🚇 가장 가까운 MTR역: <b>${esc(stationKo(sta.code))}</b> ${esc(distText(sta.km))}</p>` : ''}
    ${far ? `<p class="warnline">${!nearArea || nearArea.km > 25 ? '여행지에서 먼 곳이에요. 앱에 담긴 장소가 근처에 없어서 아래 지도 앱에서 찾아 주세요.' : `앱에 담긴 장소가 4km 안에 없어서 가장 가까운 곳을 보여 드려요.`}</p>` : `<p class="pnote">${R.radius}km 안에서 ${R.items.length}곳을 골랐어요. 가까운 순이고, 오늘 쉬는 곳은 뒤로 뺐어요.</p>`}
    ${R.items.length && !(far && (!nearArea || nearArea.km > 25)) ? `<ul class="nearlist">${R.items.map(item).join('')}</ul>` : ''}
    ${R.eats.length ? `<h3>근처 가족 식당 (1km 안)</h3><ul class="nearlist">${R.eats.map(eat).join('')}</ul>` : ''}
    <div class="pfoot"><a class="ghost small" href="${esc(googleNearUrl(pt))}" target="_blank" rel="noopener">구글 지도에서 주변 명소 더 보기 ↗</a>${inSz ? `<a class="ghost small" href="${esc(amapNearUrl(pt))}" target="_blank" rel="noopener">가오더 지도에서 보기 ↗</a>` : ''}</div>
    <div class="pfoot"><button type="button" class="ghost small" data-act="sbig" data-v="hotel">🏨 숙소로 돌아갈 때: 숙소 카드</button></div>`);
}
export function ASKSHEET(s, photo){
  let ks = { g:'', v:'', use:'' }; try{ ks = askKeys(localStorage); }catch(e){}
  const hasKey = !!ks.use, blocked = freeKeyBlocked(REGION.key), keyName = ks.use === 'v' ? '버텍스 키' : '구글 무료 키';
  const k = askKindOf(s.sh.ask && s.sh.ask.kind), res = s.sh.ask && s.sh.ask.res, restored = !photo && !!(res && res.restored);
  // 키가 있으면 사진을 고르는 즉시 이 화면에서 답함(AI 앱으로 가지 않음). 홍콩·선전에서 키가 없으면 키 칸을 맨 위로 (v0.97.2)
  const keyTop = blocked && !hasKey, keyBox = askKeyBox(ks, blocked, (s.sh || {}).askKeyTab, keyTop);
  return `<div class="mapsheet sheet" role="dialog" aria-label="AI에게 묻기">
    <div class="mshead"><b>📷 AI에게 묻기</b><button type="button" class="ghost small" data-act="askclose">닫기</button></div>
    <div class="shbody">
      ${hasKey ? `<p class="pnote">사진을 찍거나 고르면 넣어 둔 <b>${keyName}</b>로 이 화면에서 바로 답해요. 다른 AI 앱(Claude·ChatGPT 등)으로 넘어가지 않아요.</p>`
        : blocked ? `<p class="warnline">홍콩·중국에서는 Claude·ChatGPT도, 구글 무료 키도 쓸 수 없어요(각 회사 지원 지역 밖). 아래에 버텍스 키를 한 번 넣어 두면 AI 앱으로 넘어가지 않고 이 화면에서 바로 답해요.</p>${keyBox}`
        : '<p class="pnote">사진을 찍거나 저장된 사진을 고르면 상황에 맞는 부탁 문장을 붙여 <b>내 폰의 AI 앱</b>(제미나이·ChatGPT·Claude 등)으로 넘겨요. 무료 계정이어도 돼요.</p>'}
      <div class="quicktr"><p class="fine">⚡ <b>간판·표지판처럼 한 단어만 빨리 볼 때</b>는 카메라를 비추면 바로 바뀌는 번역 앱이 더 빨라요. 메뉴판처럼 설명이 필요하면 아래 AI에게 물어보세요.</p>
        <div class="chips">${QUICK_TRANSLATE.map(x => `<a class="chip" href="${esc(quickHref(x, globalThis.navigator && navigator.userAgent))}" target="_blank" rel="noopener">${esc(x.label)} ↗</a>`).join('')}</div>
        <p class="fine">${QUICK_TRANSLATE.map(x => esc(x.tip)).join(' ')} ${esc(quickNote(globalThis.navigator && navigator.userAgent))}</p></div>
      <h2>무슨 사진인가요?</h2>
      <div class="chips">${ASK_KINDS.map(x => chip('askkind', x.key, `${x.icon} ${x.label}`, x.key === k.key)).join('')}</div>
      ${photo || restored ? `${photo ? `<figure class="askphoto"><img src="${photo.url}" alt="고른 사진"><figcaption><button type="button" class="link" data-act="askclear">다른 사진 고르기</button></figcaption></figure>` : '<p class="fine">저장해 둔 메뉴판이에요. <button type="button" class="link" data-act="askclear">다른 사진 고르기</button></p>'}
      ${askAnswer(s, hasKey, k)}
      ${restored ? '' : `      <button type="button" class="${hasKey ? 'ghost' : 'primary'}" data-act="asksend">${k.icon} AI 앱으로 보내기</button>
      <p class="fine">사진 위에 부탁 문장을 넣은 그림 한 장으로 보내요. 앱 목록에서 쓰는 AI를 고르고 전송만 누르세요. 답이 엉뚱하면 입력칸을 꾹 눌러 붙여 넣으세요(문장은 복사돼 있어요).${blocked ? ' 홍콩·중국에서는 Claude·ChatGPT를 쓸 수 없어요. 앱 목록에서 고른다면 제미나이(홍콩에서만)를 고르세요.' : ''}</p>`}`
      : `<div class="askpick">
        <label class="primary filebtn">📷 사진 찍기<input type="file" accept="image/*" capture="environment" data-askphoto hidden></label>
        <label class="ghost filebtn">🖼️ 저장된 사진 고르기<input type="file" accept="image/*" data-askphoto hidden></label>
      </div>${askRecent()}`}
      <label for="asknote" class="shlabel">AI에게 늘 덧붙일 말 (이 폰에만 저장)<input id="asknote" type="text" maxlength="200" value="${esc(s.askNote || '')}" placeholder="예: 땅콩 알레르기 있어요, 매운 건 못 먹어요" data-asknote></label>
      <details class="more"><summary>보낼 부탁 문장 보기</summary><pre class="askprompt">${esc(askPrompt(s, k.key, s.askNote))}</pre>
        <div><button type="button" class="ghost small" data-act="askcopy">문장만 복사</button></div></details>
      ${askTalk(s, hasKey)}
      ${keyTop ? '' : keyBox}
      <details class="more"><summary>보내기가 안 될 때</summary>
        <p class="fine">'문장만 복사'를 누른 뒤 아래에서 AI를 열고, 사진은 AI 화면에서 직접 붙여 주세요.</p>
        <div class="chips">${aiSitesFor(REGION.key).map(x => `<a class="chip" href="${x.url}" target="_blank" rel="noopener">${x.label} 열기 ↗</a>`).join('')}</div>
      </details>
      <p class="fine">보내는 것은 고른 사진과 이 문장뿐이에요. 보관함·여권·위치는 보내지 않아요. AI 답은 틀릴 수 있으니 알레르기·약은 직원·약사에게 한 번 더 확인하세요.</p>
    </div></div>`;
}

// 늦었을 때 남은 일정 다시 맞추기 (js/catchup.js). 오늘을 보고 있을 때만
function catchBox(s, P, i, date){
  const sh = s.sh || {}; const msg = sh.cuMsg ? `<p class="lmsg" role="status">${esc(sh.cuMsg)}${sh.cuUndo ? ' <button type="button" class="link" data-act="cuundo">되돌리기</button>' : ''}</p>` : '';
  const c = sh.nowMin != null ? catchUp(s, P, i, date, sh.nowMin) : null; if(!c) return msg;
  if(!c.drop.length) return `${msg}<p class="fine">⏰ 지금 출발하면 남은 ${c.left.length}곳을 ${koTime(c.finish)}쯤 다 돌아요.</p>`;
  const d = P.days[i];
  const mv = x => `${x.to != null ? `<button type="button" class="link" data-act="cumove" data-v="${esc(x.p.id)}|${x.to}">${x.to + 1}일차로</button>` : ''}<button type="button" class="link" data-act="cumove" data-v="${esc(x.p.id)}|-1">오늘 빼기</button>`;
  // 하루가 이미 끝난 시각: 큰 경고 대신 다녀온 곳 표시를 먼저 권하고, 못 간 곳 옮기기는 접어 둠
  if(sh.nowMin >= c.end) return `${msg}<div class="box">
    <h2>🌙 오늘 다녀온 곳을 표시해 주세요<small>${c.left.length}곳 남음</small></h2>
    <p class="pnote">아래 '이날 동선'에서 다녀온 곳에 ✓를 눌러 주세요(마지막으로 간 곳의 '여기까지 다녀왔어요'를 누르면 한 번에 돼요). 그래야 내일 일정과 기록이 맞아요.</p>
    <details class="more"><summary>못 간 곳을 뒷날로 옮기기 (${c.drop.length}곳)</summary>
      <ul class="implist">${c.drop.map(x => `<li class="imp"><div class="sbody"><b>${esc(x.p.name)}${s.must[x.p.id] ? ' ★' : ''}</b><span>${x.to != null ? `${x.to + 1}일차 · ${P.days[x.to].label}에 자리가 있어요` : '들어갈 뒷날이 없어요'}</span></div>${mv(x)}</li>`).join('')}</ul></details>
  </div>`;
  return `${msg}<div class="box warnbox">
    <h2>⏰ 오늘 남은 곳을 다 가기 어려워요</h2>
    ${c.left.length === d.items.length && d.items.length > 1 && sh.nowMin >= 13 * 60 ? `<p class="pnote"><b>이미 다녀온 곳이 있나요?</b> 먼저 표시하면 남은 곳만 다시 계산해요. <button type="button" class="link" data-act="jump" data-v="routebox">다녀온 곳 표시하러 ↓</button></p>` : ''}
    <p class="pnote">지금 ${koTime(sh.nowMin)}이에요. 남은 ${c.left.length}곳을 다 가면 ${koTime(c.allFinish)}쯤 끝나요(${d.depart ? '공항 갈 준비' : '보통 하루 끝'} ${koTime(c.end)}). 아래 ${c.drop.length}곳을 옮기면 ${koTime(c.finish)}쯤 끝나요.</p>
    <ul class="implist">${c.drop.map(x => `<li class="imp"><div class="sbody"><b>${esc(x.p.name)}${s.must[x.p.id] ? ' ★' : ''}</b><span>${x.to != null ? `${x.to + 1}일차 · ${P.days[x.to].label}에 자리가 있어요` : '들어갈 뒷날이 없어요'}</span></div>
      ${x.to != null ? `<button type="button" class="link" data-act="cumove" data-v="${esc(x.p.id)}|${x.to}">${x.to + 1}일차로</button>` : ''}<button type="button" class="link" data-act="cumove" data-v="${esc(x.p.id)}|-1">오늘 빼기</button></li>`).join('')}</ul>
    <div class="pfoot"><button type="button" class="primary small" data-act="cuall">추천대로 다 옮기기</button></div>
    <p class="fine">오늘 남기는 곳은 오늘에 그대로 둬요. 뺀 곳은 일정 단계의 '아직 일정에 못 넣은 곳'에 있어요. 하루 끝 시각은 어림이에요.</p>
  </div>`;
}

// 여행 기록 한 장 (js/record.js): s.mode 'record'
export function recordHead(s){
  const days = buildDays(s); const where = s.city === 'hksz' && onlyCity(s) ? CITY_KO[onlyCity(s)] : (REGIONS[s.city] || {}).name || '여행';
  return `${where} 여행${days.length ? ` · ${days[0].label.split(' ')[0]}~${days[days.length - 1].label.split(' ')[0]}` : ''} · ${partyText(s)}`;
}
export function vRecord(s){
  const P = plan(s);
  if(!P.days.length) return `<section class="step"><p class="eyebrow">여행 기록</p><h1>여행 기록 한 장</h1><div class="box tip"><p>여행 날짜를 정하면 날짜별로 간 곳·쓴 돈·사진을 한 장으로 묶어 드려요.</p></div></section>`;
  const R = recordOf(s, P);
  return `<section class="step record">
    <p class="eyebrow">여행 기록</p>
    <h1>${esc(recordHead(s))}</h1>
    <ul class="facts"><li><span>다녀온 곳</span><b>${R.doneCount ? `${R.doneCount}곳` : `${R.placeCount}곳 계획`}</b></li><li><span>쓴 돈</span><b>${R.total ? lmoney(R.total, R.base) : '—'}</b></li><li><span>날짜</span><b>${P.days.length}일</b></li></ul>
    <div class="pfoot noprint"><button type="button" class="primary small" data-act="rshare">글로 보내기</button><button type="button" class="ghost small" data-act="rprint">PDF로 저장·인쇄</button></div>
    <p class="fine noprint">사진과 한마디는 이 폰에만 저장돼요(함께 짜기로 안 보내요). 다녀왔어요(✓) 표시는 오늘 화면에서 해요.</p>
    ${R.days.map(x => { const d = x.d; const pts = [d.start || d.from].concat(x.places.map(y => y.p)).filter(Boolean);
      return `<article class="pcard rday" style="--day:${DAY_COLORS[d.i % DAY_COLORS.length]}">
        <header>${badge(d.i)}<div><h3>${d.i + 1}일차 · ${d.label}</h3><p>${x.spent ? `쓴 돈 ${lmoney(x.spent, R.base)}` : '적은 지출 없음'}</p></div></header>
        ${x.places.length ? mapSVG('plan', s, { days:[d], hotel:P.hotel }, pts) : ''}
        ${x.places.length ? `<ol class="stops">${x.places.map((y, j) => `<li class="${y.done ? 'done' : ''}"><span class="num">${j + 1}</span><div class="sbody"><b>${esc(y.p.name)}${y.done ? ' ✓' : ''}</b></div></li>`).join('')}</ol>` : '<p class="fine">쉬어 가는 날</p>'}
        ${x.files.length ? `<div class="rphotos">${x.files.map(f => `<button type="button" class="vthumb" data-act="vview" data-v="${esc((s.vault.find(it => it.kind === 'photo' && it.date === d.key) || {}).id || '')}|${esc(f.fid)}" aria-label="사진 크게 보기"><img data-fid="${esc(f.fid)}" alt=""></button>`).join('')}</div>` : ''}
        <div class="noprint">${x.files.length < MAX_DAY_PHOTOS ? `<label class="ghost small filebtn">📷 사진 넣기 (${x.files.length}/${MAX_DAY_PHOTOS})<input type="file" accept="image/*" multiple data-rphoto="${d.key}" hidden></label>` : ''}</div>
        <label class="shlabel noprint" for="rnote-${d.key}">그날 한마디<input id="rnote-${d.key}" type="text" maxlength="100" value="${esc(x.note)}" placeholder="예: 아이가 스타페리를 제일 좋아했어요" data-rnote="${d.key}"></label>
        ${x.note ? `<p class="pnote printonly">"${esc(x.note)}"</p>` : ''}
      </article>`; }).join('')}
    <div class="pfoot noprint"><button type="button" class="ghost small" data-act="tclose">계획으로</button></div>
  </section>`;
}

// 글씨 크기 (이 기기에만). 동행 단계 아래·오늘 화면 아래에 둠
const SIZES = [['', '보통'], ['big', '크게'], ['bigger', '아주 크게']];
function sizeChips(s){
  return `<div class="sizes"><span>글씨 크기</span>${SIZES.map(([k, l]) => `<button type="button" class="chip" data-act="tsize" data-v="${k}" aria-pressed="${(s.textSize || '') === k}">${l}</button>`).join('')}</div>`;
}

/* Step 1 · 동행 */
export function vWho(s){
  const counter = (label) => `<div class="row"><span>${label}</span><div class="counter"><button type="button" data-act="adults" data-v="-1" aria-label="한 명 빼기">−</button><b>${esc(s.adults)}</b><button type="button" data-act="adults" data-v="1" aria-label="한 명 더하기">+</button></div></div>`;
  const party = s.who === 'family' ? `
    <div class="box">
      ${counter('어른')}
      ${s.kids.map((a, i) => `<div class="row"><label for="kid${i}">아이 ${i+1} 나이</label><div class="kidin"><input id="kid${i}" type="number" min="0" max="17" inputmode="numeric" value="${esc(a)}" data-kid="${i}"><span>살</span><button type="button" class="link" data-act="kiddel" data-v="${i}">빼기</button></div></div>`).join('')}
      ${s.kids.length < 5 ? `<div><button type="button" class="ghost small" data-act="kidadd">+ 아이 추가</button></div>` : ''}
      <p class="fine">아이 나이에 맞춰 놀이기구 키 제한, 입장료 구분, 걷는 양을 따질 거예요.</p>
    </div>` : s.who && s.who !== 'solo' ? `<div class="box">${counter('인원')}</div>` : '';
  return `<section class="step">
    <p class="eyebrow">Step 1 · 동행</p>
    <h1>누구와 함께 가나요?</h1>
    <p class="lead">함께 가는 사람에 따라 갈 곳도, 하루에 다닐 양도 달라져요.</p>
    <div class="chips">${WHO.map(w => chip('who', w.key, w.label, s.who === w.key)).join('')}</div>
    ${party}
    <h2>어떤 여행을 좋아하세요?<small>여러 개 고를 수 있어요</small></h2>
    <div class="chips">${STYLES.map(t => chip('style', t, t, s.styles.includes(t))).join('')}</div>
    <h2>하루를 어떻게 보낼까요?</h2>
    <div class="seg">${Object.entries(PACE).map(([k, p]) => `<button type="button" class="segopt" data-act="pace" data-v="${k}" aria-pressed="${s.pace === k}"><b>${p.label}</b><span>${p.desc}</span></button>`).join('')}</div>
    <div class="summary">${esc(partyText(s))} · ${s.styles.length ? esc(s.styles.join('·')) : '취향 미정'} · 하루 약 ${PACE[s.pace].hours}시간<span>이 정보로 장소 추천 순서와 하루 일정 양이 정해져요.</span></div>
    ${sizeChips(s)}
  </section>`;
}

/* Step 2 · 여행지 */
export function vWhere(s){
  const days = buildDays(s);
  const regions = [['tokyo','🇯🇵 도쿄',true],['hksz','🇭🇰 홍콩·🇨🇳 선전',true],['osaka','오사카',false],['fukuoka','후쿠오카',false]];
  const opt = (act, cur) => ([k, l, on]) => chip(act, k, on ? l : `${l}<span class="soon">준비 중</span>`, cur === k, !on);
  const sh = s.sh || {};
  return `<section class="step">
    <p class="eyebrow">Step 2 · 여행지</p>
    <h1>어디로, 언제 가나요?</h1>
    <p class="lead">큰 지역부터 정하고, 그 안의 동네는 장소를 담으면서 자연스럽게 정해져요.</p>
    <h2>여행 지역</h2>
    <div class="chips">${regions.map(opt('city', s.city)).join('')}</div>
    ${sh.cityMsg ? `<p class="warnline">${esc(sh.cityMsg)}</p>` : ''}
    ${s.city === 'hksz' ? `<h2>어느 도시에 가나요?</h2>
    <div class="chips">${[['', '🇭🇰 홍콩 + 🇨🇳 선전'], ['hk', '🇭🇰 홍콩만'], ['sz', '🇨🇳 선전만']].map(([k, l]) => chip('cityonly', k, l, (s.cityOnly || '') === k)).join('')}</div>
    <p class="fine">${onlyCity(s) ? `${CITY_KO[onlyCity(s)]}만 가는 여행으로 짜요. 꼭 갈 곳·장소·숙소 동네에 ${CITY_KO[onlyCity(s)]}만 보여 드려요.` : '홍콩과 선전을 한 여행으로 짜요. 국경을 넘는 날은 이동 시간에 출입국 시간을 더하고, 숙소 동네 단계에서 밤마다 홍콩·선전 숙소를 나눠 정할 수 있어요.'}</p>` : ''}
    <h2>날짜</h2>
    <div class="dates">
      <label for="dstart">가는 날<input id="dstart" type="date" value="${esc(s.start)}" data-date="start"></label>
      <label for="dend">오는 날<input id="dend" type="date" value="${esc(s.end)}"${s.start && !datesReversed(s) ? ` min="${esc(s.start)}"` : ''} data-date="end"></label>
    </div>
    ${datesReversed(s) ? '<p class="warnline">가는 날이 오는 날보다 늦어요. 오는 날을 다시 골라 주세요.</p>' : ''}
    ${days.length ? flightBox(s, days) : `<div class="box"><h2>비행기 표가 있나요?<small>있으면 넣어 주세요</small></h2>${FLREAD}<p class="fine">항공권 확인서를 넣으면 보관함으로 옮겨 이 기기 안에서 바로 읽고, 저장하면 가는 날·오는 날과 비행기 시간을 채워요.</p></div>`}
    ${days.length ? `<div class="box">
      <div class="row"><h2>${days.length-1}박 ${days.length}일</h2><span class="fine">${PACE[s.pace].label} 기준</span></div>
      <ol class="daystrip">${(() => { const G = [];
        days.forEach(d => { const txt = `${d.cap > 0 || (!d.arrive && !d.depart) ? `${kindLabel(d.kind)} · ` : ''}${d.cap > 0 ? `쓸 수 있는 시간 약 ${hrText(d.cap)}` : d.arrive ? '도착해서 쉬는 날' : d.depart ? '짐 싸고 공항 가는 날' : '쉬는 날'}${d.arrive ? ` · ${koTime(d.arrive.ready)}부터` : ''}${d.depart && d.depart.leave >= 0 ? ` · ${koTime(d.depart.leave)} 숙소에서 공항으로` : ''}`;
          const g = G[G.length - 1]; if(g && g.txt === txt && !d.arrive && !d.depart) g.to = d; else G.push({ from:d, to:d, txt }); });
        return G.map(g => `<li>${badge(g.from.i)}<div><b>${g.from === g.to ? g.from.label : `${g.from.label} ~ ${g.to.label}`}</b><span>${g.from === g.to ? '' : `${g.from.i + 1}~${g.to.i + 1}일차 · 날마다 `}${g.txt}</span></div></li>`).join(''); })()}</ol>
      ${days.length >= 10 ? '<p class="fine">지금은 최대 10일까지만 계산해요.</p>' : ''}
    </div>` : '<p class="fine">가는 날과 오는 날을 고르면 하루씩 나눠서 쓸 수 있는 시간을 보여 드려요.</p>'}
    ${days.length ? weatherBox(s) : ''}
  </section>`;
}

// 📄 항공권 확인서 넣기 (여행지 단계): 고르거나 끌어다 놓으면 보관함으로 옮겨 이 기기 안에서 바로 읽음 (app.js readFromWhere)
const FLREAD = `<label class="flread" for="flreadfile" data-dropread="where">📄 항공권 확인서 넣기 <small>사진·PDF 여러 장 한 번에 · 일행 표를 한 사람이 다 넣어도, 각자 자기 폰에서 넣어도 돼요</small><input id="flreadfile" type="file" accept="image/*,application/pdf" multiple></label>`;
// 항공사 체크인·수하물 안내 (js/airlines.js): 접어 둔 상자. bag: 확인서·예약에 적힌 위탁 수하물
function airlineBox(fno, from, to, bag){
  const a = airlineOf(fno); const code = airlineCode(fno); if(!code) return '';
  const row = (k, v) => v ? `<li><span>${k}</span><b>${esc(v)}</b></li>` : '';
  const pbs = powerbankFor(fno, from, to);   // 항공사 규칙이 먼저 (js/airlines.js)
  const body = a ? `<ul class="facts alfacts">
      ${row('온라인 체크인', a.online ? onlineText(a) : '앱·공항에서 (아래 안내)')}${row('공항 카운터', a.counter)}${row('탑승구', a.gate)}
      ${row('인천공항', a.icn ? `제${a.icn.slice(1)}여객터미널(${a.icn})` : '')}${row('홍콩공항', a.hkg)}${row('기내 수하물', a.carry || '항공사 수하물 안내를 보세요')}${row('내 위탁 수하물', bag ? `${bag} (확인서에 적힌 대로)` : '')}${row(bag ? '위탁 기준' : '위탁 수하물', a.checked ? `${a.checked}${bag ? '' : ' — 내 운임은 확인서·예약 화면에서'}` : bag ? '' : '운임마다 달라요 — 확인서·예약 화면을 보세요')}
    </ul>${(a.notes || []).map(n => `<p class="fine">· ${esc(n)}</p>`).join('')}`
    : `<p class="fine">${esc(code)} 항공사 안내는 아직 앱에 없어요. 항공사 누리집에서 '온라인 체크인'과 '수하물'을 찾아보세요.${bag ? ` 확인서의 위탁 수하물: ${esc(bag)}.` : ''}</p>`;
  const links = a ? Object.entries(a.url || {}).map(([k, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${({ checkin:'체크인 공식 안내', counter:'공항 카운터 안내', baggage:'수하물 공식 안내' })[k] || '공식 안내'} ↗</a>`).join('')
    : `<a class="link" href="https://www.google.com/search?q=${encodeURIComponent(`${normFno(fno) || fno} 온라인 체크인 수하물`)}" target="_blank" rel="noopener noreferrer">체크인·수하물 찾아보기 (구글) ↗</a>`;
  return `<details class="alinfo"><summary>🧾 ${esc(a ? a.name : code)} 체크인·수하물 안내</summary>${body}
    ${pbs.length ? `<p class="fine"><b>🔋 보조배터리</b>${pbs[0].air ? ' · 타는 항공사 규칙이 먼저예요' : ''}</p>${pbs.map(x => `<p class="fine">· ${x.air ? `<b>${esc(x.text)}</b>` : esc(x.text)}${x.url ? ` <a class="link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">항공사 안내 ↗</a>` : ''}</p>`).join('')}` : ''}
    <span class="mvtt">${links}</span>
    <p class="fine">${a ? `${AL_CHECKED.slice(0, 4)}년 ${+AL_CHECKED.slice(5, 7)}월 ${+AL_CHECKED.slice(8)}일에 항공사·공항·정부 공식 누리집에서 확인했어요. 운임·노선마다 다를 수 있으니 출발 전 항공사 안내를 한 번 더 보세요.` : ''}</p>
  </details>`;
}
// 누가 어느 편 (s.fsegs, 함께 짜기로 공유) + 이 기기 보관함의 그 편 예약(예약번호·서류·사람별 티켓)
function fsegBox(s){
  const segs = Object.entries(s.fsegs || {}).filter(([, x]) => x && x.fno).sort(([, a], [, b]) => (a.date + a.dep).localeCompare(b.date + b.dep));
  if(!segs.length) return '';
  const T = travellers(s); const nm = k => (T.find(t => t.key === k) || {}).name || '';
  const dayTxt = k => { const d = parseDate(k); return d ? `${d.getMonth() + 1}/${d.getDate()}(${['일','월','화','수','목','금','토'][d.getDay()]})` : ''; };
  const row = ([id, x]) => {
    const mine = (s.vault || []).filter(it => it.kind === 'flight' && fnoKey(it.fno) === fnoKey(x.fno) && it.date === x.date);
    const who = (x.who || []).map(nm).filter(Boolean);
    const links = flightLinks(x.fno, x.dir === 'back' ? x.from : x.to, x.dir);
    return `<li class="fseg"><div class="fsegh"><b>${x.dir === 'back' ? '🛬 오는 편' : '🛫 가는 편'} · ${esc(x.fno)}</b><button type="button" class="link" data-act="fsegdel" data-v="${esc(id)}" aria-label="${esc(x.fno)} 편 지우기">지우기</button></div>
      <span class="fsegt">${esc(dayTxt(x.date))} ${esc(x.dep || '')} ${esc(x.from || '')} → ${esc(x.arr || '')} ${esc(x.to || '')}</span>
      ${who.length ? `<span class="fine">👪 ${esc(who.join(' · '))}${who.length === T.length && T.length > 1 ? ' (일행 모두)' : ''}</span>` : ''}
      ${(st => { if(!st || !(x.who || []).length) return ''; const a = airlineOf(x.fno);
        const chips = (x.who || []).map(k => { const on = (x.ck || []).includes(k); return `<button type="button" class="chip${on ? ' on' : ''}" data-act="fsegck" data-v="${esc(id)}|${esc(k)}" aria-pressed="${on}">${on ? '✓' : '○'} ${esc(nm(k))}</button>`; }).join('');
        const warn = st.open && st.left.length ? `<p class="warnline">📲 온라인 체크인이 열렸어요${a ? `(${esc(onlineText(a))})` : ''}. 아직 안 한 사람: <b>${esc(st.left.map(nm).join(', '))}</b>${a && a.url && a.url.checkin ? ` · <a class="link" href="${esc(a.url.checkin)}" target="_blank" rel="noopener noreferrer">${esc(a.name)} 체크인 ↗</a>` : ''}</p>` : '';
        return `<div class="ckrow"><span class="fine">체크인${st.done ? ' — 모두 했어요 ✓' : st.opens && !st.open && st.left.length ? ` — ${esc(st.opens.slice(5).replace('-', '/'))}부터 열려요` : ''}</span>${st.open || (x.ck || []).length ? `<div class="chips">${chips}</div>` : ''}</div>${warn}`; })(checkinState(x, (s.sh || {}).today))}
      ${mine.map(codeRows).join('')}
      ${mine.length ? docBtns(s, mine) : '<span class="fine">이 기기에는 이 편 확인서가 없어요 (예약번호·티켓은 넣은 기기에만 있어요)</span>'}
      ${links.length ? `<span class="mvtt">${links.map(l => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</span>` : ''}
      ${airlineBox(x.fno, x.from, x.to, (mine.find(it => it.bag) || {}).bag)}
    </li>`;
  };
  const left = dir => { const on = new Set(segs.filter(([, x]) => x.dir === dir).flatMap(([, x]) => x.who || [])); return on.size ? T.filter(t => !on.has(t.key)).map(t => t.name) : []; };
  const miss = ['out', 'back'].map(d => [d, left(d)]).filter(([, L]) => L.length);
  return `<ul class="fsegs">${segs.map(row).join('')}</ul>
    ${miss.map(([d, L]) => `<p class="fine">${d === 'back' ? '오는' : '가는'} 편이 아직 없는 사람: <b>${esc(L.join(', '))}</b> — 따로 예약했으면 그 사람 폰에서 확인서를 넣거나 여기서 넣어 주세요.</p>`).join('')}`;
}
// 비행기 시간 (js/flight.js): 넣으면 첫날·마지막 날 쓸 수 있는 시간을 비행기에 맞춤
function flightBox(s, days){
  const f = s.flight || {}; const aps = AIRPORTS[s.city] || []; const first = days[0], last = days[days.length - 1];
  const way = ['out', 'back'].includes(f.way) ? f.way : '';
  // 오는 편 공항(ap2): 직접 고른 값 → 실제 오는 편 항공권 → 모르면 '확인 필요' (js/flight.js retAp, HKG로 짐작하지 않음). 목록 밖 공항도 그대로 보여 줌
  const apSel = (id, key, label, cur, ask) => `<label for="${id}">${label}<select id="${id}" data-flight="${key}">${ask && !cur ? '<option value="" selected>출발 공항 확인 필요</option>' : ''}${cur && !aps.some(x => x.code === cur) ? `<option value="${esc(cur)}" selected>${esc(aptLabel(cur))}</option>` : ''}${aps.map(x => `<option value="${x.code}"${cur === x.code ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>`;
  const ap1 = f.ap || (aps[0] || {}).code, R2 = retAp(s), ap2 = R2.code;
  const a = first.arrive, z = last.depart;
  const lines = [];
  { const go = (s.moves || []).find(m => m.k === 'go'); const b = beforeFlight(f, go && go.min, go && go.time);
    if(b) lines.push(`가는 날 ${koTime(b.dep)} 출발(한국 시각) → <b>${koTime(b.at)}까지 공항 도착</b>(국제선 2시간 30분 전)${b.leave != null ? ` → <b>${koTime(b.leave)}에 집에서 나서요</b>` : ` · 집에서 나설 시각은 일정 단계 '오가는 길'의 집 → 공항에 걸리는 시간을 넣으면 계산해요`}.`); }
  if(a) lines.push(a.cap > 0
    ? `첫날 ${koTime(a.at)} 도착 → 입국·짐 찾기 1시간, ${esc(a.ap.name)}에서 숙소까지 약 ${fminText(a.transfer)}, 짐 맡기기 → <b>${koTime(a.ready)}쯤부터 약 ${hrText(first.cap)}</b> 다닐 수 있어요.`
    : `첫날 ${koTime(a.at)} 도착이라 숙소에 들어가 쉬는 날로 둘게요.`);
  if(z && z.at >= 1440){   // 밤 비행기: 오는 날은 숙소에서 나서는 날
    const k = last.key; const [y, mo, dd] = k.split('-').map(Number); const nx = new Date(Date.UTC(y, mo - 1, dd + 1));
    lines.push(`자정 넘어 출발하는 밤 비행기로 계산해요: <b>${+k.slice(5, 7)}/${+k.slice(8)} 밤</b>에 숙소에서 나가 ${nx.getUTCMonth() + 1}/${nx.getUTCDate()} ${esc(f.dep)}에 출발. 비행기 날짜가 이와 다르면 '오는 날'을 비행기 날짜 전날로 맞춰 주세요(그 밤 숙소는 필요 없어요).`);
  }
  if(z){ const T = departTimes(z);
    if(T.unknown) lines.push(`<b>⚠️ 오는 편 출발 공항을 아직 몰라요.</b> 오는 편 항공권을 넣거나 아래 '출발 공항'을 골라 주세요. 그 전까지는 늦지 않게 가장 먼 공항 기준으로 어림해요.`);
    else if(T.other) lines.push(`${esc(T.ap)}은 앱에 공항 ↔ 숙소 시간이 없어 가장 먼 공항 기준으로 어림해요.`);
    lines.push(z.leave < 0 ? '출발이 새벽이에요. 자정을 넘기는 비행기면 오는 날을 하루 앞당겨 주세요.'
    : `마지막 날 ${koTime(z.at)}${nightTag(z.at)} ${esc(T.ap)} 출발${z.fno ? `(${esc(z.fno)})` : ''} → <b>${koTime(T.rec)}까지 공항 도착 권장</b>(${esc(T.recWhy)})${T.close != null ? ` · <b>체크인 마감 ${koTime(T.close)}</b>(${esc(T.closeWhy)})` : ' · 체크인 마감은 항공사 안내 확인'}, 숙소에서 공항까지 약 ${fminText(z.transfer)} → <b>${koTime(z.leave)}에 숙소에서 나가요</b>.${last.cap > 0 ? ` 그 전에 약 ${hrText(last.cap)} 다닐 수 있어요.` : ' 이날은 짐 싸고 공항 가는 날로 둘게요.'}`); }
  return `<div class="box">
    <h2>비행기<small>편·예약·시간 · 몰라도 돼요</small></h2>
    ${fsegBox(s)}
    ${FLREAD}
    ${Object.values(s.fsegs || {}).some(x => x && x.fno) ? `<p class="fine">✈️ 위 항공권 편으로 공항·시간을 채웠어요. 일정은 이 값으로 계산해요.${['out', 'back'].filter(d => !Object.values(s.fsegs || {}).some(x => x && x.dir === d) && (d === 'out' ? way !== 'back' : way !== 'out')).map(d => ` ${d === 'out' ? '가는' : '오는'} 편 항공권은 아직 없어요 — 넣거나 아래에서 직접 적어 주세요.`).join('')}</p><details class="flman" data-v="flman"${VOPEN.has('flman') || ['out', 'back'].some(d => !Object.values(s.fsegs || {}).some(x => x && x.dir === d) && (d === 'out' ? way !== 'back' : way !== 'out')) ? ' open' : ''}><summary>✏️ 공항·시간 직접 고치기 <small>항공권과 다르게 계산하고 싶을 때만</small></summary>` : ''}
    <div class="chips" role="group" aria-label="항공권 종류">${FLIGHT_WAYS.map(([k, l]) => chip('flway', k, l, way === k)).join('')}</div>
    ${way ? `<p class="fine">${way === 'out' ? '돌아오는 비행기가 없어요(배·기차로 다른 곳으로 가거나 아직 안 정함). 마지막 날은 반나절로 계산해요. 돌아오는 길은 일정 단계 \'오가는 길\'에 따로 넣을 수 있어요.' : '가는 비행기가 없어요(다른 곳에서 넘어오거나 배·기차로 옴). 첫날은 반나절로 계산해요.'}</p>` : ''}
    ${aps.length > 1 ? `<div class="dates">${way !== 'back' ? apSel('fap', 'ap', way ? '공항' : '도착 공항', ap1) : ''}${way !== 'out' ? apSel('fap2', 'ap2', way ? '공항' : '출발 공항', ap2, true) : ''}</div>` : ''}
    ${way !== 'back' ? `<div class="dates">
      <label for="fodep">가는 편 출발 <small>한국</small><input id="fodep" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(f.odep || '')}" data-flight="odep"></label>
      <label for="farr">첫날 도착 <small>현지</small><input id="farr" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(f.arr || '')}" data-flight="arr"></label>
    </div>` : ''}
    ${way !== 'out' ? `<div class="dates">
      <label for="fdep">마지막 날 출발 <small>현지</small><input id="fdep" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(f.dep || '')}" data-flight="dep"></label>
      <label for="frarr">한국 도착 <small>한국</small><input id="frarr" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(f.rarr || '')}" data-flight="rarr"></label>
    </div>` : ''}
    ${Object.values(s.fsegs || {}).some(x => x && x.fno) ? '</details>' : ''}
    ${lines.length ? `<p class="pnote">${lines.join('<br>')}</p>` : '<p class="fine">넣으면 첫날은 입국·공항에서 숙소까지 시간을 빼고, 마지막 날은 공항 가러 나서기 전까지만 일정을 짜요. 비우면 첫날·마지막 날은 반나절로 계산해요.</p>'}
    ${airportLegsBox(s)}
    ${f.arr || f.dep ? '<div><button type="button" class="link" data-act="flightclear">비행기 시간 지우기</button></div>' : ''}
  </div>`;
}

// 비행기 칸의 '공항 오가는 길': 네 구간을 어떻게 갈지 한눈에, 누르면 일정 단계 오가는 길에서 그 구간을 정함 (편도면 없는 구간은 뺌)
function airportLegsBox(s){
  const P = plan(s); const ctx = moveCtx(s, P); const mv = s.moves || []; const f = effFlight(s.flight);
  const legs = STD_LEGS.filter(k => !(f.way === 'out' && (k === 'out' || k === 'back')) && !(f.way === 'back' && (k === 'go' || k === 'in')));
  return `<div class="aplegs"><p class="fine"><b>🚐 공항 오가는 길</b> · 공항철도·버스·택시·예약 차량 중에서 구간마다 정해요</p>
    <ul class="mvset">${legs.map(k => { const m = mv.find(x => x.k === k && !isEmptyMove(x)); const L = legOf(k);
      return `<li><div><b>${L.icon} ${L.label}</b><span>${m ? `${esc(moveText(m, ctx, minText))}${m.booked ? ' <span class="mvok">예약함</span>' : ''}` : '<span class="fine">아직 안 정했어요</span>'}</span></div><button type="button" class="ghost small" data-act="mvjump" data-v="${k}">${m ? '고치기' : '정하기'}</button></li>`; }).join('')}</ul></div>`;
}
// 공항 오가는 길 추천 방법을 고를 때 쓰는 자리: 어느 공항·숙소가 어느 도시인지 (js/airportways.js)
export function wayWhere(s, P, k){
  const f = effFlight(s.flight); const D = (P || plan(s)).days; const hotel = k === 'in' ? D[0] && D[0].to : k === 'out' ? D.length && D[D.length - 1].from : null;
  const city = hotel ? (AREAS[hotel.key || hotel.area] || {}).city || '' : '';
  return { region:s.city, ap:k === 'in' ? f.ap || (AIRPORTS[s.city] || [])[0] && AIRPORTS[s.city][0].code : k === 'out' ? retAp(s).code : 'ICN', city:city || (s.cityOnly || '') };
}
// 여행 날짜 날씨: 지난 10년 같은 날짜 평균 + (16일 안이면) 예보
function weatherBox(s){
  const w = wxOf(s);
  if(s.wxBusy && !w) return '<div class="box"><p class="fine">이맘때 날씨를 불러오고 있어요…</p></div>';
  if(!w) return '';
  if(w.error && !w.climate && !(w.forecast || []).length) return `<div class="box"><p class="warnline">${esc(w.error)}</p><div><button type="button" class="ghost small" data-act="wxretry">다시 불러오기</button></div></div>`;
  const c = w.climate;
  const fc = w.forecast && w.forecast.length ? `<h2>일기 예보<small>${esc(w.forecastAt)} 기준</small></h2>
    <ol class="daystrip">${w.forecast.map(f => { const d = parseDate(f.date);
      return `<li><span class="wxd">${d.getMonth()+1}/${d.getDate()}</span><div><b>${esc(f.text || '—')} · ${f.lo}° / ${f.hi}°</b><span>${f.psr ? `큰비 가능성 ${esc(f.psr)} · 홍콩 천문대` : `비 올 확률 ${f.rain != null ? f.rain + '%' : '—'}`}</span></div></li>`; }).join('')}</ol>` : '';
  const hko = (w.forecast || []).some(f => f.src === 'hko');
  return `<div class="box wx">
    <div class="row"><h2>이맘때 ${esc(onlyCity(s) ? CITY_KO[onlyCity(s)] : CITY_NAME[s.city] || '')} 날씨</h2><span class="fine">지난 ${c ? c.years : 10}년 같은 날짜 평균</span></div>
    ${c ? `<ul class="facts">
      <li><span>낮 최고 / 아침 최저</span><b>${c.hi}° / ${c.lo}°</b></li>
      <li><span>평균 습도</span><b>${c.hum}%</b></li>
      <li><span>비 온 날</span><b>${c.rainPct != null ? `10일 중 ${Math.round(c.rainPct / 10)}일꼴` : '—'}</b></li>
      <li><span>낮 길이</span><b>약 ${c.daylight}시간</b></li>
    </ul>
    <p class="pnote">${esc(clothesTip(c.mean))}${c.wind >= 25 ? ' 바람이 센 편이라 체감 온도가 더 낮아요.' : ''}</p>` : '<p class="fine">이 날짜의 지난 기록을 찾지 못했어요.</p>'}
    ${fc}
    <p class="fine">Open-Meteo의 관측·예보 자료예요. 보내는 정보는 도시 위치와 날짜뿐이에요.${fc ? '' : ' 출발 16일 전부터는 실제 예보도 보여 드려요.'}${hkoNote(s, hko)}</p>
  </div>`;
}

const CITY_NAME = { tokyo:'도쿄', hksz:'홍콩·선전' };

// 홍콩 천문대(HKO) 9일 예보를 홍콩 날짜에 끼운 날씨 (js/hko.js mergeHko, 선전 날짜는 Open-Meteo 그대로). 화면에서만 쓰고 저장 안 함
let wxMemo = null;
function wxOf(s, P){
  if(REGION.key !== 'hksz' || !s.hko || !(s.hko.days || []).length) return s.wx;
  if(wxMemo && wxMemo.wx === s.wx && wxMemo.hko === s.hko && (P ? wxMemo.P === P : wxMemo.s === s)) return wxMemo.out;
  const out = mergeHko(s.wx, s.hko, hkDates(P || plan(s), AREAS));
  wxMemo = { wx:s.wx, hko:s.hko, P, s, out }; return out;
}
// 비 올 정도 글자: HKO는 '큰비 가능성 높음'처럼 말로, Open-Meteo는 %로
const probText = r => !r ? '' : r.psr ? `큰비 가능성 ${r.psr}` : r.prob != null ? `${r.prob}%` : '';
function hkoNote(s, used){
  if(REGION.key !== 'hksz' || s.cityOnly === 'sz') return '';
  return used ? ` 홍콩 날짜는 홍콩 천문대 9일 예보로 바꿔 보여 드려요(${esc(hkTime(s.hko && s.hko.fndAt) || '')}${s.hko && s.hko.fndAt ? ' 발표, ' : ''}선전 날짜는 Open-Meteo). 천문대에는 아무 정보도 보내지 않고 자료만 받아요. <a class="link" href="${HKO_LINK.fnd}" target="_blank" rel="noopener noreferrer">천문대 원문 ↗</a>`
    : ' 출발 9일 전부터는 홍콩 날짜를 홍콩 천문대 예보로 보여 드려요(천문대에는 아무 정보도 보내지 않아요).';
}

// 종류 이름 (값은 그대로 두고 보여 주는 이름만 지역에 맞춤)
const kindName = k => REGION.key !== 'tokyo' && k === '신사·절' ? '사원·절' : k;
// 종류 거르기 칩. 목록에 있는 종류만, 개수와 함께
function kindChips(act, cur, items){
  const n = {}; items.forEach(p => { if(p.kind) n[p.kind] = (n[p.kind] || 0) + 1; });
  return `<div class="scroller" role="group" aria-label="종류로 거르기">${chip(act, 'all', `전체 ${items.length}`, cur === 'all')}${KINDS.filter(k => n[k]).map(k => chip(act, k, `${kindName(k)} ${n[k]}`, cur === k)).join('')}</div>`;
}

/* Step 3 · 꼭 갈 곳 */
function daySelect(p, days, fa, s){
  const pool = days.filter(d => d.kind === 'full' || d.kind === 'single'); const opts = pool.length ? pool : days;
  const others = {};
  pickedPlaces(s).filter(q => q.full && q.id !== p.id).forEach(q => { if(fa[q.id] != null) others[fa[q.id]] = q.name; });
  const cur = fa[p.id];
  return `<label class="daysel" for="full-${esc(p.id)}">어느 날 갈까요?
    <select id="full-${esc(p.id)}" data-full="${esc(p.id)}">${opts.map(d => `<option value="${d.i}"${cur === d.i ? ' selected' : ''}>${d.i+1}일차 · ${d.label}${(d.wd === 0 || d.wd === 6) ? ' · 주말이라 붐벼요' : ''}${others[d.i] ? ` · ${esc(others[d.i])} 예정` : ''}</option>`).join('')}</select>
  </label>`;
}

export function vMust(s){
  const days = buildDays(s); const fa = fullAssign(s, days);
  const allAnchors = allPlaces(s).filter(p => p.anchor);
  const cities = tripCities(s); const multi = cities.length > 1;
  // 도시가 둘이면 도시별로 묶어서 (홍콩 → 선전), 목록 순서 = 지도 번호
  const shown = allAnchors.filter(p => s.anchorKind === 'all' || p.kind === s.anchorKind || s.must[p.id]);
  const groups = multi ? cities.map(c => ({ c, list:shown.filter(p => placeCity(p) === c) })).filter(g => g.list.length) : [{ c:'', list:shown }];
  const anchors = groups.flatMap(g => g.list);
  const noDay = pickedPlaces(s).filter(p => p.full && fa[p.id] == null);
  // 목록에서 가장 가까운 다른 곳 (같은 도시 안에서) — 지도 없이도 둘이 가까운지 먼지 알 수 있게
  const nearest = p => { let best = null, bd = Infinity; anchors.forEach(q => { if(q.id === p.id || (multi && placeCity(q) !== placeCity(p))) return; const d = dist(p, q); if(d < bd){ bd = d; best = q; } }); return best ? { q:best, km:bd } : null; };
  const nearText = n => n ? `가장 가까운 곳: ${anchors.indexOf(n.q) + 1}번 ${esc(n.q.name)} · ${n.km < 1 ? Math.round(n.km * 10) * 100 + 'm' : n.km.toFixed(1) + 'km'}${n.km <= 1.2 ? ` (걸어서 약 ${walkMin(n.km * 1.3)}분)` : ''}` : '';
  const card = p => { const on = !!s.must[p.id]; const n = anchors.indexOf(p) + 1;
      return `<article class="pcard${on ? ' on' : ''}${whoDim(s, p)}" id="pc-${esc(p.id)}">
        <div class="ptop"><div><h3><span class="pnum">${n}</span>${esc(p.name)}</h3><p class="ja">${esc(p.ja)}</p></div>
          <button type="button" class="mustbtn" data-act="anchor" data-v="${esc(p.id)}" aria-pressed="${on}">${on ? '꼭 갈 곳 ✓' : '꼭 갈 곳으로'}</button></div>
        <p class="meta">${p.kind ? esc(kindName(p.kind)) + ' · ' : ''}${esc(AREAS[p.area].name)} · ${p.full ? '하루 종일' : '약 ' + hrText(p.hours)}${p.book ? ' · 예약 필요' : ''}${closedText(p) ? ` · <span class="closed">${esc(closedText(p))}</span>` : ''}</p>
        ${anchors.length > 1 ? `<p class="near">${nearText(nearest(p))}</p>` : ''}
        ${p.note ? `<p class="pnote">${esc(p.note)}</p>` : ''}
        ${on && p.full && fa[p.id] != null ? daySelect(p, days, fa, s) : ''}
        <div class="pfoot"><button type="button" class="link" data-act="mapback" data-v="${esc(p.id)}">🗺 약도에서 ${n}번 보기</button></div>
      </article>`; };
  return `<section class="step">
    <p class="eyebrow">Step 3 · 꼭 갈 곳</p>
    <h1>이번 여행에서 꼭 갈 곳이 있나요?</h1>
    <p class="lead">꼭 갈 곳을 먼저 박아두면 숙소와 나머지 일정이 그 주변으로 짜여요.</p>
    ${kindChips('akind', s.anchorKind, allAnchors)}
    ${anchors.length ? mapSVG('must', s, null, anchors) : ''}
    ${noDay.length ? `<p class="warnline">${days.length ? `${noDay.map(p => esc(p.name)).join(', ')}을(를) 넣을 온종일 날짜가 모자라요. 날짜를 늘리거나 하나를 빼 주세요.` : '여행 날짜를 정하면 하루 종일 쓰는 곳을 어느 날 갈지 정해 드려요.'}</p>` : ''}
    ${groups.map(g => `${g.c ? `<h2 class="cityhead">${CITY_FLAG[g.c]} ${CITY_KO[g.c]}<small>${g.list.length}곳</small></h2>` : ''}<div class="list">${g.list.map(card).join('')}</div>`).join('')}
    <p class="fine">목록에 없는 곳은 다음 단계에서 직접 추가할 수 있어요.</p>
  </section>`;
}

/* Step 4 · 장소 담기 */
// 홍콩 장소에서 가장 가까운 MTR역 (1.2km 안, 선전 장소는 국경 너머 역이 잡히지 않게 뺌) → '몽콕역 약 300m' | ''
function stationNear(p){
  if(REGION.key !== 'hksz' || placeCity(p) === 'sz') return '';
  const n = nearStations(p, 1, 1.2)[0]; return n ? `${stationKo(n.code)} ${distText(n.km)}` : '';
}

// 앱에 넣어 둔 장소·식당 자료는 확인한 때의 값이라 바뀔 수 있음 (2026-11-16 사용자 요청: 정보가 바뀔 수 있다는 걸 꼭 알려 주기)
//   REGION.checked: 그 지역 자료를 확인한 때 (없으면 대략값). short: 일정·오늘 하루처럼 글이 많은 화면용 짧은 글
export function infoNote(short){
  const when = REGION.checked ? `${esc(REGION.checked)}에 확인한 값이에요` : '대략값이에요';
  return short ? `<p class="fine infonote">ℹ️ 장소·식당 정보는 ${when}. 바뀌었을 수 있으니 가기 전에 구글 지도에서 영업 여부를 확인하세요.</p>`
    : `<p class="fine infonote">ℹ️ 앱에 담긴 장소·식당 정보는 ${when}. 그 뒤에 문을 닫거나 영업시간·요금·가격이 바뀌었을 수 있으니, 가기 전에 '구글 지도 ↗'로 한 번 확인하세요.</p>`;
}

// 받아 둔 구글 평점 한 조각 ' · 구글 ★4.4 (5,178명)' (js/grating.js, 추천 지도에서 받음 — 목록을 그릴 때 구글을 부르지 않음)
const grBit = id => { const t = rateText(grOf(id)); return t ? ` · <span class="gr">${esc(t)}</span>` : ''; };

// 테마로 골라 보기: 테마를 누르면 우리 가족에 맞는 곳 5곳을 바로 담을 수 있게, 아래 목록도 그 테마로 거름 (js/themes.js)
function themeBox(s){
  const all = allPlaces(s).filter(p => !p.eat); const n = themeCounts(all); const cur = themeOf(s.themeFilter);
  const top = cur ? all.filter(cur.test).map(p => ({ p, f:fitScore(p, s) })).sort((a, b) => (b.f.score + (s.must[b.p.id] ? 100 : 0)) - (a.f.score + (s.must[a.p.id] ? 100 : 0))).slice(0, 5) : [];
  const row = ({ p, f }) => { const on = !!s.picked[p.id]; const st = stationNear(p);
    return `<li><div class="sbody"><b>${esc(p.name)}</b><span>${esc((AREAS[p.area] || {}).name || '')}${st ? ` · 🚇 ${esc(st)}` : ''}${f.why[0] ? ` · ${esc(f.why[0])}` : ''}${grBit(p.id)}</span></div>
      <button type="button" class="pickbtn" data-act="pick" data-v="${esc(p.id)}" aria-pressed="${on}">${on ? '담음 ✓' : '담기'}</button></li>`; };
  return `<div class="box" id="themebox">
      <h2>테마로 골라 보기</h2>
      <p class="fine">하고 싶은 것을 누르면 ${esc(partyText(s))}에게 맞는 곳부터 보여 드려요. 다시 누르면 풀려요.</p>
      <div class="chips" role="group" aria-label="테마">${THEMES.filter(t => n[t.key]).map(t => chip('theme', t.key, `${t.icon} ${t.label} ${n[t.key]}`, !!cur && cur.key === t.key)).join('')}</div>
      <div class="pfoot"><button type="button" class="ghost small" data-act="mapreco">🗺 ${cur ? `${esc(cur.label)} ${n[cur.key]}곳` : '추천 장소 전체'} 지도로 한눈에 보기</button></div>
      <p class="fine">지도에서 어디에 있는지 같이 보고, 구글 평점(별점·매긴 사람 수)도 받아 볼 수 있어요.</p>
      ${cur ? `<ul class="themetop">${top.map(row).join('')}</ul>
      <div class="pfoot"><button type="button" class="ghost small" data-act="helpgo" data-v="picklist">${esc(cur.label)} ${n[cur.key]}곳 모두 보기 ↓</button>${cur.key === 'food' && EATS.length ? '<button type="button" class="ghost small" data-act="helpgo" data-v="eats">가족 식당 보기 ↓</button>' : ''}</div>` : ''}
    </div>`;
}

// 목록 끝에서 바로 다른 테마로 (맨 위 테마 상자까지 다시 올라가지 않게)
function themeEnd(s){
  const n = themeCounts(allPlaces(s).filter(p => !p.eat)); const cur = themeOf(s.themeFilter);
  return `<div class="box" id="themeend"><h2>${cur ? `다른 테마 보기` : '테마로 골라 보기'}</h2>
    <div class="chips" role="group" aria-label="다른 테마">${THEMES.filter(t => n[t.key] && (!cur || t.key !== cur.key)).map(t => chip('themenext', t.key, `${t.icon} ${t.label} ${n[t.key]}`, false)).join('')}</div>
    ${cur ? `<div class="pfoot">${chip('themenext', 'all', '테마 풀고 전체 보기', false)}</div>` : ''}
  </div>`;
}

// ⭐ 내 구글 지도에 저장 (js/gsave.js): 구글이 바로 넣는 길을 막아 둬서, 한 곳씩 구글 지도 앱을 그 장소로 열어 '저장'을 누르게 함
function gsLink(s, x){
  return `<a class="link gslink${x.saved ? ' ok' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener" data-act="gsave" data-v="${esc(x.key)}">${x.saved ? '✓ 내 구글 지도에 저장함 ↗' : '⭐ 내 구글 지도에 저장 ↗'}</a>`;
}
function gsaveBox(s, P){
  const G = gsaveList(s, P); if(!G.total) return '';
  const all = G.done === G.total; const list = `${REGION.name} 여행`;
  const row = x => `<li class="gsit${x.saved ? ' ok' : ''}"><span class="gsn">${esc(x.name)}</span><span class="gsacts">${gsLink(s, x)}${x.saved ? `<button type="button" class="link" data-act="gunsave" data-v="${esc(x.key)}" aria-label="${esc(x.name)} 저장 표시 지우기">취소</button>` : ''}</span>${s.sh.gsLast === x.key ? `<p class="fine gsnow">방금 열었어요. 구글 지도에서 '저장'을 못 눌렀으면 '취소'를 누르고 다시 해 주세요.</p>` : ''}</li>`;
  const body = G.rows.map(r => `<h3 class="gsday">${r.d ? badge(r.d.i) + ' ' : ''}${esc(r.title)}</h3><ul class="gslist">${r.items.map(row).join('')}</ul>`).join('');
  const sz = tripCities(s).includes('sz') ? `<p class="warnline">선전(중국 본토)에서는 로밍이 아니면 구글 지도가 열리지 않아요. 한국에서 미리 저장해 두세요.</p>` : '';
  return `<div class="box" id="gsavebox">
      <h2>⭐ 내 구글 지도에 저장</h2>
      <p class="gsprog"><b>${G.done}</b> / ${G.total}곳 저장${all ? ' · 모두 했어요 ✓' : ''}</p>
      ${all ? `<p class="fine">구글 지도 앱 아래 <b>저장됨</b> → '${esc(list)}'에서 언제든 보세요. 새로 담은 곳이 생기면 여기에 다시 떠요.</p><details class="gsdone"><summary>저장한 곳 보기</summary>${body}</details>`
        : `<ol class="gshow"><li>아래 장소를 누르면 구글 지도 앱이 그 장소로 열려요.</li><li><b>저장</b>을 누르고 목록을 골라요. 처음 한 번은 <b>새 목록</b>으로 '${esc(list)}'을 만들고, 다음부터는 그 목록만 누르면 돼요.</li><li>폰의 뒤로 가기로 트립노선에 돌아와 다음 곳을 눌러요.</li></ol>
      <p class="fine">그러면 구글 지도 아래 <b>저장됨</b> → '${esc(list)}'에서 담은 곳이 모두 지도 위 핀으로 보여요. 그 목록을 구글 지도에서 <b>공유</b>로 가족에게 보내면 같은 목록을 같이 봐요. 구글이 다른 앱에서 바로 넣는 길을 막아 둬서 한 곳씩 눌러야 해요. 저장 표시는 이 폰에만 남아요(구글 계정이 사람마다 달라서).</p>${sz}${body}`}
    </div>`;
}

function placeCard(p, s, n){
  const on = !!s.picked[p.id]; const must = !!s.must[p.id]; const f = fitScore(p, s);
  return `<article class="pcard${on ? ' on' : ''}${whoDim(s, p)}" id="pc-${esc(p.id)}">
    <div class="ptop"><div><h3>${n ? `<span class="pnum">${n}</span>` : ''}${esc(p.name)}</h3>${p.ja ? `<p class="ja">${esc(p.ja)}</p>` : ''}${p.addr ? `<p class="ja">📍 ${esc(p.addr)}</p>` : ''}</div>
      <button type="button" class="pickbtn" data-act="pick" data-v="${esc(p.id)}" aria-pressed="${on}">${on ? '담음 ✓' : '담기'}</button></div>
    <p class="meta">${p.kind ? esc(kindName(p.kind)) + ' · ' : ''}${tripCities(s).length > 1 && placeCity(p) ? CITY_KO[placeCity(p)] + ' ' : ''}${esc(AREAS[p.area].name)} · ${p.full ? '하루 종일' : '약 ' + hrText(p.hours)}${closedText(p) ? ` · <span class="closed">${esc(closedText(p))}</span>` : ''}${p.approx ? ' · 위치 대략' : ''}${grBit(p.id)}</p>
    ${stationNear(p) ? `<p class="meta sta">🚇 가까운 역: ${esc(stationNear(p))}</p>` : ''}
    ${(f.why.length || f.neg.length) ? `<div class="why">${f.why.map(w => `<span>${esc(w)}</span>`).join('')}${f.neg.map(w => `<span class="neg">${esc(w)}</span>`).join('')}</div>` : ''}
    ${p.note ? `<p class="pnote">${esc(p.note)}</p>` : ''}
    ${on ? voteBar(s, p) : ''}
    <div class="pfoot">
      <button type="button" class="link" data-act="must" data-v="${esc(p.id)}" aria-pressed="${must}">${must ? '★ 꼭 갈 곳' : '☆ 꼭 갈 곳으로'}</button>
      ${n ? `<button type="button" class="link" data-act="mapback" data-v="${esc(p.id)}">🗺 약도에서 ${n}번 보기</button>` : ''}
      ${on ? gsLink(s, { key:p.id, url:gsaveUrl(p), saved:isSaved(s, p.id) }) : safeMapUrl(p.url) ? `<a class="link" href="${esc(safeMapUrl(p.url))}" target="_blank" rel="noopener">구글 지도 ↗</a>` : ''}
      ${p.custom ? `<button type="button" class="link" data-act="customdel" data-v="${esc(p.id)}">목록에서 지우기</button>` : `${on ? '' : `<a class="link" href="${esc(gsaveUrl(p))}" target="_blank" rel="noopener">구글 지도 ↗</a>`}${AREAS[p.area] && cityOfArea(p.area) === 'sz' ? ` <a class="link" href="${esc(eatAmapUrl({ local:p.ja }))}" target="_blank" rel="noopener">가오더 지도 ↗</a>` : ''}`}
    </div>
  </article>`;
}

// AI에게 추천 받아 담기: 질문 보내기(사용자의 AI 앱) → 답 붙여 넣기 → 우리 목록에 있으면 담기, 없으면 '가져온 곳'으로 (app.js aiplan*)
function aiPlanBox(s){
  const ap = s.sh.aiPlan || {}; const found = ap.found || [];
  const byId = id => allPlaces(s).find(p => p.id === id);
  const toPick = aiToPick(found, allPlaces(s), s.picked).length;
  const rest = found.filter(x => !(x.id && byId(x.id)) && !x.sent);
  const row = x => { const p = x.id && byId(x.id);
    if(p) return `<li class="imp ok"><div class="sbody"><b>${esc(x.name)}</b><span>우리 목록의 '${esc(p.name)}'</span></div>
      <button type="button" class="link" data-act="pick" data-v="${esc(p.id)}" aria-pressed="${!!s.picked[p.id]}">${s.picked[p.id] ? '✓ 담았어요' : '담기'}</button></li>`;
    return `<li class="imp${x.sent ? ' skip' : ''}"><div class="sbody"><b>${esc(x.name)}</b><span>${x.sent ? '아래 \'가져온 곳\'으로 보냈어요' : `목록에 없는 곳${x.local ? ` · ${esc(x.local)}` : ''}`}</span></div></li>`; };
  return `<div class="box" id="aiplan">
      <h2>🤖 AI에게 추천 받아 담기</h2>
      <p class="fine">쓰시는 AI(제미나이·ChatGPT·Claude 등, 무료 계정도 돼요)에 우리 여행에 맞춘 질문을 보내요. 받은 답을 붙여 넣으면 장소를 찾아 담아 드려요. 앱이 AI를 직접 부르지 않아서 돈이 들지 않아요.</p>
      <label for="aiwant">원하는 것 (안 써도 돼요)<input id="aiwant" type="text" maxlength="100" value="${esc(ap.want || '')}" placeholder="예: 비 와도 갈 곳, 야경, 아이가 좋아할 체험"></label>
      <div><button type="button" class="primary small" data-act="aiplansend">① AI에게 질문 보내기</button></div>
      <p class="fine">AI 앱이 안 열리면 질문이 복사돼 있으니 아래에서 AI를 열고 붙여 넣으세요.</p>
      <div class="chips">${AI_SITES.map(x => `<a class="chip" href="${x.url}" target="_blank" rel="noopener">${x.label} 열기 ↗</a>`).join('')}</div>
      <details class="more"><summary>보낼 질문 보기</summary><pre class="askprompt">${esc(planPrompt(s, ap.want))}</pre></details>
      <label for="aiplanpaste">② AI 답을 통째로 복사해 붙여 넣기<textarea id="aiplanpaste" rows="4" placeholder="AI 답을 여기에 붙여 넣기"></textarea></label>
      <div><button type="button" class="ghost small" data-act="aiplanread">장소 찾기</button></div>
      ${ap.msg ? `<p class="warnline">${esc(ap.msg)}</p>` : ''}
      ${found.length ? `<div class="row"><h2>AI가 추천한 곳 ${found.length}곳</h2><button type="button" class="link" data-act="aiplanclear">지우기</button></div>
        <ul class="implist">${found.map(row).join('')}</ul>
        <div class="chips">${toPick ? `<button type="button" class="primary small" data-act="aiplanpick">목록에 있는 ${toPick}곳 모두 담기</button>` : ''}
          ${rest.length ? `<button type="button" class="ghost small" data-act="aiplanimport">없는 ${rest.length}곳 위치 찾아 가져오기</button>` : ''}</div>
        ${rest.length ? '<p class="fine">목록에 없는 곳은 아래 \'가져온 곳\'에서 이름으로 위치를 찾은 뒤, 맞는지 보고 담아요.</p>' : ''}` : ''}
      <p class="fine">질문에 들어가는 것: 여행지·날짜·동행(아이 나이)·좋아하는 것·담은 장소 이름·적은 말. 이름·연락처·예약 정보는 넣지 않아요. AI 추천은 틀리거나 문 닫은 곳일 수 있으니 구글 지도로 한 번 확인해 주세요.</p>
    </div>`;
}

// 구글 지도에서 가져오기: 파일·붙여넣기 입력 + 가져온 곳 확인 목록
function importRow(r){
  const areaName = r.area ? AREAS[r.area].name : '';
  const far = r.lat != null && nearestArea(r).km > FAR_KM;
  const check = r.lat != null ? ` <a class="link" href="${gmap(r.lat.toFixed(6) + ',' + r.lng.toFixed(6))}" target="_blank" rel="noopener">지도에서 확인 ↗</a>` : '';
  let st;
  if(r.dup) st = '이미 목록에 있는 곳이라 건너뛰어요';
  else if(r.st === 'ok') st = (r.src === 'geo' ? `찾은 위치: ${esc(r.label)}` : '링크에 있는 위치') + ` · ${esc(areaName)}${far ? ' 바깥쪽' : ' 근처'}` + check;
  else if(r.st === 'fail') st = r.area ? `위치를 못 찾아서 ${esc(areaName)} 근처로 대략 표시할게요` : '위치를 못 찾았어요. 동네를 고르거나 좌표가 있는 링크를 붙여 주세요';
  else st = '위치를 아직 안 찾았어요';
  if(r.st !== 'ok' && !r.dup && safeMapUrl(r.url)) st += ` <a class="link" href="${esc(safeMapUrl(r.url))}" target="_blank" rel="noopener">구글 지도에서 열기 ↗</a>`;
  const areaOpts = `<option value="">동네 고르기</option>` + Object.entries(AREAS).map(([k, a]) => `<option value="${k}"${r.area === k ? ' selected' : ''}>${a.name}</option>`).join('');
  return `<li class="imp${r.skip ? ' skip' : ''}${r.st === 'ok' ? ' ok' : ''}">
    <div class="sbody"><b>${esc(r.name)}</b><span>${st}</span></div>
    <button type="button" class="link" data-act="impskip" data-v="${esc(r.k)}" aria-pressed="${!r.skip}">${r.skip ? '되살리기' : '빼기'}</button>
    ${r.skip ? '' : `<div class="row2">
      <select data-imparea="${esc(r.k)}" aria-label="${esc(r.name)} 동네">${areaOpts}</select>
      <select data-imphours="${esc(r.k)}" aria-label="${esc(r.name)} 머무는 시간">${[0.5,1,1.5,2,3,4].map(h => `<option value="${h}"${r.hours === h ? ' selected' : ''}>${hrText(h)}</option>`).join('')}</select>
    </div>
    ${r.st === 'ok' ? '' : `<input type="url" inputmode="url" data-implink="${esc(r.k)}" placeholder="PC 구글 지도 주소창의 긴 주소" aria-label="${esc(r.name)} 구글 지도 주소">`}`}
  </li>`;
}

function importBox(s){
  const rows = s.imports || [];
  const live = rows.filter(r => !r.skip);
  const ready = live.filter(r => r.lat != null || r.area).length;
  const need = live.filter(r => r.st === 'need').length;
  const fail = live.filter(r => r.st === 'fail' && !r.area).length;
  const list = rows.length ? `<div class="box">
      <div class="row"><h2>가져온 곳 ${rows.length}곳</h2><button type="button" class="link" data-act="impclear">모두 취소</button></div>
      ${s.geoBusy ? `<p class="fine">이름으로 위치를 찾고 있어요… 남은 곳 ${need}곳 (1초에 1곳씩)</p>`
        : need ? `<div><button type="button" class="ghost small" data-act="impfind">이름으로 위치 찾기 (${need}곳, 약 ${Math.ceil(need * 1.1)}초)</button></div>` : ''}
      ${s.geoErr ? '<p class="warnline">위치 찾기가 중간에 멈췄어요. 인터넷 연결을 확인하고 다시 눌러 주세요.</p>' : ''}
      <ul class="implist">${rows.map(importRow).join('')}</ul>
      <div><button type="button" class="primary small" data-act="impadd"${ready ? '' : ' disabled'}>${ready}곳 담기</button></div>
      ${fail ? `<p class="fine">위치를 못 찾은 ${fail}곳은 동네를 골라야 담을 수 있어요.</p>` : ''}
      <p class="fine">이름으로 찾은 위치는 OpenStreetMap 검색 결과라 틀릴 수 있어요. '지도에서 확인'으로 맞는지 봐 주세요.</p>
    </div>` : '';
  return `<div class="box">
      <h2>구글 지도에서 가져오기</h2>
      <p class="fine">구글 지도에 저장해 둔 장소를 한 번에 가져와요. 가져온 장소는 이 기기에만 저장돼요. 이름으로 위치를 찾을 때는 장소 이름만 OpenStreetMap 검색 서버로 보내요.</p>
      <details class="more"><summary>📲 파일 없이 하나씩: 구글 지도 앱에서 '공유'</summary>
        <ol class="howto">
          <li>트립노선을 폰 홈 화면에 설치해요(크롬 메뉴 → '홈 화면에 추가').</li>
          <li>구글 지도 앱에서 장소를 열고 <b>공유</b>를 눌러요.</li>
          <li>목록에서 <b>트립노선</b>을 고르면 앱이 열리면서 그 장소 카드가 떠요. '일정에 담기'만 누르면 돼요.</li>
        </ol>
        <p class="fine">구글 계정으로 저장 목록을 통째로 불러오는 방법은 구글이 열어 주지 않아서(유럽 사용자만 되는 내보내기 API) 장소마다 공유하는 방식으로 했어요.</p>
      </details>
      ${s.impMsg ? `<p class="warnline">${esc(s.impMsg)}</p>` : ''}
      <div><label class="ghost small filebtn">파일 고르기 (CSV·JSON)<input type="file" accept=".csv,.json,text/csv,application/json" data-import hidden></label></div>
      <details class="more"><summary>파일은 어떻게 받나요?</summary>
        <ol class="howto">
          <li>PC에서 takeout.google.com 에 들어가요.</li>
          <li>'모두 선택 해제'를 누르고 <b>저장됨</b>과 <b>지도(내 장소)</b>만 체크해요.</li>
          <li>내보내기를 만들고, 메일로 온 압축 파일을 풀어요.</li>
          <li>'저장됨' 폴더의 목록 이름.csv 파일이나 '지도(내 장소)' 폴더의 Saved Places.json 파일을 골라요.</li>
        </ol>
      </details>
      <form id="pasteform" class="pasteform">
        <label for="gpaste">또는 이름이나 링크를 붙여넣기<textarea id="gpaste" rows="3" placeholder="한 줄에 하나씩&#10;예: 센소지&#10;예: https://www.google.com/maps/place/…"></textarea></label>
        <div><button type="submit" class="ghost small">목록에 올리기</button></div>
      </form>
    </div>
    ${list}`;
}

// 장소 담기 검색 결과 (글자를 칠 때마다 이 부분만 다시 그림: 한글 조합이 끊기지 않게)
export function pickSearch(s){
  const q = ((s.sh || {}).pq || '').trim(); if(!q) return '';
  const cities = tripCities(s); const inTrip = x => !cities.length || !AREAS[x.area] || cities.includes(AREAS[x.area].city);
  const places = searchPlaces(allPlaces(s).filter(p => !p.eat && inTrip(p)), q, AREAS), eats = searchPlaces(EATS.filter(inTrip), q, AREAS);
  if(!places.length && !eats.length) return `<p class="empty">'${esc(q)}'에 맞는 곳이 없어요. 다른 이름으로 찾거나 구글 지도에서 찾아 담아 보세요.</p><div><button type="button" class="ghost small" data-act="mapopen">구글 지도 열기</button></div>`;
  return `<p class="fine">장소 ${places.length}곳${eats.length ? ` · 식당 ${eats.length}곳` : ''}을 찾았어요.</p>
    <div class="list">${places.map(p => placeCard(p, s, 0)).join('')}</div>
    ${eats.length ? `<div class="box"><h2>🍜 식당</h2><ul class="implist flist">${eats.map(e => eatRow(s, e)).join('')}</ul></div>` : ''}`;
}

export function vPick(s){
  const cap = capacity(s); const pct = cap.total ? Math.min(100, cap.used / cap.total * 100) : 0; const over = cap.used > cap.total;
  let list = allPlaces(s).filter(p => !p.eat).map(p => ({ p, sc: fitScore(p, s).score + (s.must[p.id] ? 100 : 0) }));
  const theme = themeOf(s.themeFilter);
  if(theme) list = list.filter(x => inTheme(x.p, theme.key));
  if(s.areaFilter !== 'all') list = list.filter(x => x.p.area === s.areaFilter);
  const byArea = list.map(x => x.p);
  if(s.kindFilter !== 'all') list = list.filter(x => x.p.kind === s.kindFilter);
  if(s.sh && s.sh.whoFocus && sharedMany(s)) list = list.filter(x => (byOf(s, x.p.id) || {}).u === s.sh.whoFocus);   // 누가 담았는지: 그 사람 것만
  list.sort((a, b) => b.sc - a.sc);
  const counts = {}; allPlaces(s).filter(p => !p.eat).forEach(p => { counts[p.area] = (counts[p.area] || 0) + 1; });
  // 동네·종류로 거르면 그곳만 번호를 달아 지도에 (너무 많으면 번호 없이 전체 약도)
  const focus = (theme || s.areaFilter !== 'all' || s.kindFilter !== 'all') && list.length && list.length <= 40 ? list.map(x => x.p) : null;
  const cities = tripCities(s); const areaKeys = Object.keys(AREAS).filter(k => !cities.length || cities.includes(AREAS[k].city));
  return `<section class="step">
    <p class="eyebrow">Step 4 · 장소 담기</p>
    <h1>가고 싶은 곳을 담아요</h1>
    <p class="lead">고민은 나중에 하고 일단 담으세요. ${esc(partyText(s))}에게 맞는 순서로 보여드려요. 식당도 담아 두면 일정의 점심·저녁 자리에 넣어 드려요.</p>
    ${infoNote()}
    <div class="psearch"><input id="psearch" type="search" enterkeyhint="search" autocomplete="off" maxlength="40" aria-label="장소와 식당 찾기" placeholder="🔍 장소·식당 이름, 주소, 동네로 찾기" value="${esc((s.sh || {}).pq || '')}"></div>
    <div id="psres">${pickSearch(s)}</div>
    <div id="pickbody"${((s.sh || {}).pq || '').trim() ? ' hidden' : ''}>
    ${mapSVG('pick', s, null, focus)}
    ${focus ? '' : '<p class="fine">아래에서 동네나 종류를 고르면 그곳만 번호를 달아 지도에 보여 드려요.</p>'}
    <div class="box">
      <div class="statline"><span>담은 곳 <b>${pickedPlaces(s).length}</b>곳</span><span>필요한 시간 <b>${hrText(cap.used)}</b> / 쓸 수 있는 시간 <b>${hrText(cap.total)}</b></span></div>
      <div class="meter${over && cap.total ? ' over' : ''}"><span style="width:${pct}%"></span></div>
      <p class="fine">${!cap.total ? '여행 날짜를 정하면 쓸 수 있는 시간을 계산해 드려요.' : over ? '쓸 수 있는 시간보다 많이 담았어요. 일정에서 넘치는 곳은 따로 모아둘게요.' : (cap.total - cap.used < 0.5 ? '쓸 수 있는 시간을 거의 다 채웠어요. 더 담으면 일정에서 넘치는 곳은 따로 모아둘게요.' : `하루 종일 쓰는 곳을 뺀 나머지 날에 ${hrText(cap.total - cap.used)} 정도 여유가 있어요.`)}</p>
      <div><button type="button" class="ghost small" data-act="autopick">추천 순서대로 빈 시간 채우기</button></div>
    </div>
    ${whoBox(s, 'pick')}
    ${themeBox(s)}
    <details class="more keepopen addways" id="addways" data-v="addways"${VOPEN.has('addways') || (s.imports || []).length || ((s.sh || {}).aiPlan || {}).found ? ' open' : ''}><summary>➕ 다른 방법으로 담기 · 구글 지도에서 찾기 · AI 추천 · 저장 목록 가져오기</summary>
    <div class="box">
      <h2>구글 지도에서 찾아 담기</h2>
      <p class="fine">한국어 구글 지도에서 이름으로 찾거나 장소 아이콘을 눌러, 평점·영업시간을 보고 몇 일차에 갈지 골라 바로 담아요. 쉬는 요일은 일정 짜기가 알아서 피해요.</p>
      <p class="fine">지도를 열면 보는 위치·검색어·고른 장소가 구글로 가요. 여기서 담은 곳은 앱을 열 때 25일에 한 번 장소 번호만 구글로 보내 위치·영업시간을 새로 받아요.</p>
      <div><button type="button" class="primary small" data-act="mapopen">구글 지도 열기</button></div>
    </div>
    ${aiPlanBox(s)}
    ${importBox(s)}
    </details>
    ${theme ? `<div class="chips" id="pickfilters">${chip('theme', 'all', `${theme.icon} ${theme.label}만 보는 중 · 풀기 ✕`, true)}</div>` : ''}
    <div class="scroller" role="group" aria-label="동네로 거르기"${theme ? '' : ' id="pickfilters"'}>
      ${chip('filter', 'all', '추천순 전체', s.areaFilter === 'all')}
      ${areaKeys.map(k => chip('filter', k, `${cities.length > 1 ? CITY_FLAG[AREAS[k].city] + ' ' : ''}${AREAS[k].name} ${counts[k] || 0}`, s.areaFilter === k)).join('')}
    </div>
    ${kindChips('kfilter', s.kindFilter, byArea)}
    ${list.length ? '' : `<p class="empty">이 조건에 맞는 곳이 없어요. 다른 동네나 종류${theme ? '·테마' : ''}를 골라 보세요.</p>`}
    <div class="list">${list.map((x, i) => placeCard(x.p, s, focus ? i + 1 : 0)).join('')}</div>
    ${themeEnd(s)}
    ${eatsBox(s, cities)}
    <form class="box" id="customform">
      <h2>목록에 없는 곳 추가</h2>
      <label for="cname">장소 이름<input id="cname" type="text" required maxlength="40" placeholder="예: 구글 지도에서 찾은 라멘집"></label>
      <div class="row2">
        <label for="carea">동네<select id="carea">${Object.entries(AREAS).map(([k, a]) => `<option value="${k}">${a.name}</option>`).join('')}</select></label>
        <label for="chours">머무는 시간<select id="chours">${[1,1.5,2,3,4].map(h => `<option value="${h}"${h === 1.5 ? ' selected' : ''}>${hrText(h)}</option>`).join('')}</select></label>
      </div>
      <div><button type="submit" class="primary small">추가하고 담기</button></div>
      <p class="fine">고른 동네 근처에 대략 표시돼요. 정확한 위치가 필요하면 위의 '구글 지도에서 가져오기'를 써 주세요.</p>
    </form>
    </div>
  </section>`;
}

/* Step 5 · 숙소 후보 비교 */
function money(s, v){ return CURRENCY[s.hotelCur].sign + Math.round(v).toLocaleString('ko-KR'); }

// 숙소 카드 안 '사이트별 가격 비교': 사이트 열기(숙소 이름 복사) + 본 가격 적기 + 가장 싼 곳 표시
function priceCompare(h, s, r){
  const opts = priceOptions(h, s.hotelCur, ratesOf(s));
  const best = r.best; const filled = Object.values(h.prices || {}).filter(p => p.v > 0).length;
  const curOpts = cur => Object.entries(CURRENCY).map(([k, v]) => `<option value="${k}"${cur === k ? ' selected' : ''}>${v.sign}</option>`).join('');
  const base = opts.find(o => o.key === 'base');
  const rows = sitesFor(s).map(site => { const p = (h.prices || {})[site.key] || {}; const isBest = best && best.key === site.key;
    return `<li class="pcrow${isBest ? ' best' : ''}">
      <a class="link" href="${esc(siteUrl(site, h, s))}" target="_blank" rel="noopener noreferrer" data-copy="${esc(h.name)}">${esc(site.label)} ↗</a>
      <div class="pcin"><select data-hpcur="${esc(h.id)}|${site.key}" aria-label="${esc(site.label)} 통화">${curOpts(p.cur || site.cur)}</select><input type="number" min="0" step="1" inputmode="numeric" data-hprice="${esc(h.id)}|${site.key}" value="${p.v > 0 ? p.v : ''}" placeholder="1박" aria-label="${esc(site.label)} 1박 가격"></div>
      ${isBest ? '<span class="pcbest">최저 ✓</span>' : ''}
    </li>`; }).join('');
  return `<details class="pc"${filled ? ' open' : ''}>
    <summary>사이트별 가격 비교${filled ? ` · ${filled}곳 입력` : ''}${best ? ` · 최저 ${esc(best.label)}` : ''}</summary>
    ${base ? `<p class="fine">${esc(base.label)}: ${money(s, base.value)}${best && best.key === 'base' ? ' · 최저 ✓' : ''}</p>` : ''}
    <ul class="pclist">${rows}</ul>
    <p class="fine">사이트 이름을 누르면 숙소 이름이 복사되고 그 사이트가 열려요. 검색창에 붙여넣어 같은 숙소를 찾은 뒤, 객실 1개·세금 포함 <b>1박</b> 가격을 적어 주세요. 날짜·인원은 ${sitesFor(s).filter(x => !x.home).map(x => x.label).join('·')}에 미리 채워져요(아이 인원은 사이트에서 한 번 더 확인).</p>
  </details>`;
}

// 일본어 숙소 이름의 한글 읽기 (라쿠텐에서 담은 곳은 담을 때 받은 읽기, 없으면 이름의 가나·한자로)
const koOf = h => h.ko || koHotelName(h.name, '');

function hotelCard(r, i, s, c){
  const h = r.h; const on = s.hotelPick === h.id; const ko = koOf(h);
  const book = safeHttpsUrl(h.bookUrl); const map = safeMapUrl(h.mapUrl);
  const where = h.approx ? ' 근처 · 위치 대략' : h.src === 'geo' ? ' · 이름으로 찾은 위치' : '';
  return `<article class="acard hcard${i === 0 ? ' top' : ''}${on ? ' on' : ''}">
    <div class="ahead"><span class="rank">${i+1}</span><div><h3>${esc(ko || h.name)}</h3>${ko ? `<p class="ja">${esc(h.name)}</p>` : ''}<p class="ja">${esc(r.a.name)}${where}</p></div></div>
    <ul class="facts">
      ${c.dayCount ? `<li><span>담은 곳까지 평균</span><b>${r.avg.toFixed(1)}km</b></li><li><span>2.5km 안에 담은 곳</span><b>${r.near}곳</b></li>` : ''}
      ${c.hasDisney ? `<li class="wide"><span>디즈니까지 (동네 기준 대략)</span><b>${esc(r.a.disneyText || '알 수 없음')}</b></li>` : ''}
      <li><span>1박${r.best ? ` · ${r.best.key === 'base' ? (h.src === 'rakuten' ? '라쿠텐' : '직접 입력') : esc(r.best.label)}${r.best.cur !== s.hotelCur ? ' 환산' : ''}` : ''}</span><b>${r.price ? (r.best.cur !== s.hotelCur ? '≈' : '') + money(s, r.price) : '가격 미입력'}</b>${h.soldOut ? '<span class="closed">이 날짜엔 라쿠텐 빈방 없음</span>' : ''}</li>
      <li><span>${c.nights ? `${c.nights}박 합계` : '합계'}</span><b>${r.total != null ? money(s, r.total) : '—'}</b>${r.per != null ? `<span>1인당 ${money(s, r.per)}</span>` : ''}</li>
    </ul>
    ${h.memo ? `<p class="pnote">${esc(h.memo)}</p>` : ''}
    ${priceCompare(h, s, r)}
    <div class="pfoot">
      <button type="button" class="${on ? 'primary' : 'ghost'} small" data-act="hpick" data-v="${esc(h.id)}" aria-pressed="${on}">${on ? '이 숙소로 정함 ✓' : '이 숙소로 정하기'}</button>
      ${book ? `<a class="link" href="${esc(book)}" target="_blank" rel="noopener noreferrer">예약 페이지 ↗</a>` : ''}
      <a class="link" href="${map ? esc(map) : gmap(h.lat.toFixed(6) + ',' + h.lng.toFixed(6))}" target="_blank" rel="noopener">지도 ↗</a>
      <button type="button" class="link" data-act="hdel" data-v="${esc(h.id)}">지우기</button>
    </div>
  </article>`;
}

function hotelNoLoc(h, s){
  const areaOpts = `<option value="">동네 고르기</option>` + Object.entries(AREAS).map(([k, a]) => `<option value="${k}">${a.name}</option>`).join('');
  const st = h.st === 'need' ? (s.hotelBusy ? '이름으로 위치를 찾고 있어요…' : '위치를 아직 안 찾았어요') : '위치를 못 찾았어요. 구글 지도 주소를 붙이거나 동네를 골라 주세요';
  return `<li class="imp">
    <div class="sbody"><b>${esc(koOf(h) || h.name)}${h.booked ? ' <span class="mvok">예약함</span>' : ''}</b>${koOf(h) ? `<span>${esc(h.name)}</span>` : ''}<span>${st}</span></div>
    <button type="button" class="link" data-act="hdel" data-v="${esc(h.id)}">지우기</button>
    ${h.st === 'fail' ? `<a class="link" href="${gmap(h.name)}" target="_blank" rel="noopener">구글 지도에서 찾기 ↗</a>` : ''}
    ${h.st === 'fail' ? `<div class="row2"><select data-harea="${esc(h.id)}" aria-label="${esc(h.name)} 동네">${areaOpts}</select></div>
    <input type="url" inputmode="url" data-hlink="${esc(h.id)}" placeholder="PC 구글 지도 주소창의 긴 주소" aria-label="${esc(h.name)} 구글 지도 주소">` : ''}
  </li>`;
}

// 고른 동네에서 숙소를 찾아볼 수 있는 바로가기. 예약 사이트로 가는 링크는 날짜·인원이 넘어간다고 알림
function hotelSearchLinks(s, key){
  const a = AREAS[key]; const n = nights(s);
  const city = REGION.key === 'tokyo' ? '東京' : a.city === 'sz' ? '深圳' : '香港';   // 지역 이름을 붙여야 같은 이름 다른 도시로 안 감
  const p = new URLSearchParams({ ss:`${a.q.replace(/[駅站]$/, '')} ${city}`, no_rooms:'1', group_adults:String(Math.max(1, s.who ? s.adults : 2)) });
  if(n){ p.set('checkin', s.start); p.set('checkout', s.end); }
  const kids = s.who === 'family' ? s.kids : [];
  p.set('group_children', String(kids.length)); kids.forEach(k => p.append('age', String(k)));
  return `<div class="pfoot">
    <a class="link" href="${gmap((REGION.key === 'tokyo' ? 'ホテル ' : 'hotel ') + a.q)}" target="_blank" rel="noopener">구글 지도에서 ${esc(a.name)} 숙소 ↗</a>
    <a class="link" href="https://www.booking.com/searchresults.ko.html?${p}" target="_blank" rel="noopener noreferrer">Booking.com에서 찾기 ↗</a>
  </div>
  <p class="fine">Booking.com 링크를 누르면 여행 날짜와 인원${kids.length ? '(아이 나이 포함)' : ''}이 그 사이트로 전달돼요.</p>`;
}

const yen = v => '¥' + Math.round(v).toLocaleString('ko-KR');   // 라쿠텐 요금은 늘 엔화

// 라쿠텐 트래블 빈방 검색: 키 입력 → 고른 동네 주변 3km 빈방을 싼 순으로 → 후보에 담기
function rakutenBox(s, areaKey){
  if(!s.rkOn) return `<form class="box" id="rkform" autocomplete="off">
      <h2>라쿠텐 트래블에서 빈방·가격 찾기</h2>
      <p class="fine">라쿠텐 개발자 페이지(Your Apps → More Details)의 두 값을 붙여넣어 주세요. 키는 이 기기에만 저장되고 코드나 GitHub에는 올라가지 않아요.</p>
      <label for="rkapp">Application ID<input id="rkapp" type="password" required autocomplete="off" spellcheck="false"></label>
      <label for="rkkey">Access Key<input id="rkkey" type="password" required autocomplete="off" spellcheck="false" placeholder="pk_로 시작해요"></label>
      <div><button type="submit" class="primary small">이 기기에 저장</button></div>
    </form>`;
  const a = AREAS[areaKey]; const r = s.rk; const days = nights(s);
  const taken = new Set((s.hotels || []).map(h => h.hotelNo).filter(Boolean));
  const fresh = r && r.area === areaKey && r.start === s.start && r.end === s.end;
  const list = r && r.items && r.items.length ? `<p class="fine">${esc(AREAS[r.area].name)} 주변 ${RK_RADIUS}km · ${esc(r.party)} · 1박 싼 순 · ${esc(r.at)} 기준${fresh ? '' : ' (지금 조건과 달라요. 다시 찾아 주세요)'}</p>
      <ul class="implist rklist">${r.items.map(it => { const avg = it.lat != null ? avgToPicks(s, it) : null; const on = taken.has(it.hotelNo);
        return `<li class="imp">
          <div class="sbody"><b>${esc(it.ko || it.name)}</b>${it.ko ? `<span>${esc(it.name)}</span>` : ''}<span>${it.station ? esc(it.station) + '역 · ' : ''}${it.review ? `★${it.review.toFixed(1)} (${it.reviewCount}) · ` : ''}${avg != null ? `담은 곳까지 평균 ${avg.toFixed(1)}km` : ''}</span>
            <span class="rkprice">1박 ${yen(it.price)}${it.priceIsPlan ? '' : ' (최저가 목안)'}${it.breakfast ? ' · 조식 포함' : ''}</span></div>
          <button type="button" class="${on ? 'ghost' : 'primary'} small" data-act="rkadd" data-v="${esc(it.hotelNo)}"${on ? ' disabled' : ''}>${on ? '담음 ✓' : '후보에 담기'}</button>
        </li>`; }).join('')}</ul>` : '';
  return `<div class="box">
      <div class="row"><h2>라쿠텐 트래블 빈방·가격</h2><button type="button" class="link" data-act="rkforget">키 지우기</button></div>
      ${days ? `<div><button type="button" class="ghost small" data-act="rksearch" data-v="${esc(areaKey)}"${s.rkBusy ? ' disabled' : ''}>${s.rkBusy ? '라쿠텐에서 찾는 중…' : `${esc(a.name)} 주변 빈방 찾기`}</button></div>
        <p class="fine">${esc(partyNote(s))} 기준, 객실 1개, 첫날 1박 요금이에요. 누르면 여행 날짜·인원·동네 위치가 라쿠텐으로 가요.</p>`
        : '<p class="fine">여행 날짜를 정하면 그 날짜에 실제로 예약할 수 있는 숙소를 찾아 드려요.</p>'}
      ${r && r.msg ? `<p class="warnline">${esc(r.msg)}</p>` : ''}
      ${list}
      ${(s.hotels || []).some(h => h.hotelNo) && days ? `<div><button type="button" class="ghost small" data-act="rkrefresh"${s.rkBusy ? ' disabled' : ''}>담은 라쿠텐 후보 가격 새로 확인</button></div>` : ''}
      <p class="fine">한글 이름은 라쿠텐의 일본어 읽기를 자동으로 옮긴 거라 예약 사이트의 한국어 이름과 조금 다를 수 있어요. 그 아래가 일본어 원래 이름이에요. 실제 요금은 예약 페이지에서 꼭 다시 확인해 주세요.</p>
    </div>`;
}

function hotelSection(s, areaKey){
  const c = compareHotels(s, s.hotelSort); const cur = CURRENCY[s.hotelCur];
  return `<h2>숙소 후보 비교<small>예약 사이트에서 본 숙소를 담아 나란히 비교해요</small></h2>
    <div class="box">
      <p class="fine">${esc(AREAS[areaKey].name)}에서 찾아보기</p>
      ${hotelSearchLinks(s, areaKey)}
    </div>
    ${REGION.key === 'tokyo' ? rakutenBox(s, areaKey) : ''}   ${''/* 라쿠텐 트래블 API는 일본 숙소만 */}
    ${s.hotelMsg ? `<p class="warnline">${esc(s.hotelMsg)}</p>` : ''}
    ${s.fx && rateOf(s) > 0 ? `<p class="fine">환율 1${(CURRENCY[mainCur(s)] || {}).label || '엔'} ≈ ${rateOf(s).toFixed(2)}원 (${esc(s.fx.date)}, ${esc(s.fx.src)}). 통화가 다른 가격은 이 환율로 바꿔 비교해요.</p>` : ''}
    ${c.rows.length > 1 ? `<div class="chips" role="group" aria-label="정렬">${chip('hsort', 'place', '위치 좋은 순', s.hotelSort !== 'price')}${chip('hsort', 'price', '1박 싼 순', s.hotelSort === 'price')}</div>` : ''}
    ${c.rows.length ? `<div class="list" id="hotellist">${c.rows.map((r, i) => hotelCard(r, i, s, c)).join('')}</div>` : ''}
    ${c.noLoc.length ? `<div class="box"><h2>위치를 확인할 후보</h2><ul class="implist">${c.noLoc.map(h => hotelNoLoc(h, s)).join('')}</ul>
      ${s.hotelErr ? '<p class="warnline">위치 찾기가 멈췄어요. 인터넷 연결을 확인하고 다시 눌러 주세요.</p><div><button type="button" class="ghost small" data-act="hfind">다시 찾기</button></div>' : ''}</div>` : ''}
    ${c.rows.length && !c.nights ? '<p class="fine">여행 날짜를 정하면 박 수에 맞춘 합계와 1인당 가격도 보여 드려요.</p>' : ''}
    <form class="box" id="hotelform">
      <h2>숙소 후보 담기</h2>
      <div><button type="button" class="primary small" data-act="hgmap">🗺 구글 지도에서 숙소 찾아 담기</button></div>
      <p class="fine">숙소 이름으로 찾아 누르면 정확한 위치로 들어가요. 구글 지도 앱에서 본 숙소는 '공유 → 트립노선'으로 보내도 돼요. 구글 지도에 저장만 해서는 앱에 들어오지 않아요(구글이 저장 목록을 다른 앱에 열어 주지 않아요).</p>
      <p class="fine"><b>직접 적어 담기</b></p>
      <label for="hname">숙소 이름<input id="hname" type="text" required maxlength="60" placeholder="예: 예약 사이트에 나온 호텔 이름"></label>
      <div class="row2">
        <label for="hprice">1박 가격 (${cur.label})<input id="hprice" type="number" min="0" step="1" inputmode="numeric" placeholder="세금 포함 객실 1개"></label>
        <label for="hcur">통화<select id="hcur" data-hcur>${Object.entries(CURRENCY).filter(([k]) => k === 'KRW' || k === s.hotelCur || (REGION.curs || [REGION.cur]).includes(k)).map(([k, v]) => `<option value="${k}"${s.hotelCur === k ? ' selected' : ''}>${v.label} (${v.sign})</option>`).join('')}</select></label>
      </div>
      <label for="hmap">구글 지도 주소 (위치가 정확해져요)<input id="hmap" type="url" inputmode="url" placeholder="PC 구글 지도에서 숙소를 연 뒤 주소창의 긴 주소"></label>
      <label for="hbook">예약 페이지 주소 (선택)<input id="hbook" type="url" inputmode="url" placeholder="https://"></label>
      <label for="hmemo">메모 (선택)<input id="hmemo" type="text" maxlength="80" placeholder="예: 3명 한 방, 조식 포함, 역 출구 바로 앞"></label>
      <div><button type="submit" class="primary small">후보에 담기</button></div>
      <p class="fine">구글 지도 주소가 없으면 숙소 이름으로 OpenStreetMap에서 위치를 찾아요(숙소 이름만 보내요). 지점이 많은 체인 호텔은 잘 못 찾으니 구글 지도 주소를 넣어 주세요. 담은 후보는 이 기기에만 저장돼요. 통화를 바꿔도 이미 넣은 가격은 바뀌지 않아요.</p>
    </form>`;
}

// 나눠 자기: 밤마다 어느 숙소에서 잘지 (위치를 아는 후보가 2곳 이상일 때)
function nightsBox(s, hasDisney){
  const days = buildDays(s); const cands = compareHotels(s, 'place').rows.map(r => r.h);
  // 숙소 후보가 2곳 이상이거나, 홍콩·선전처럼 밤마다 도시를 바꿀 수 있는 지역이면 (동네만 골라도 됨)
  const areaOpts = REGION.key === 'hksz' ? Object.entries(AREAS).filter(([, a]) => a.hotel) : [];
  if(days.length < 2 || (cands.length < 2 && !areaOpts.length)) return '';
  const nightsList = days.slice(0, -1); const pick = cands.find(h => h.id === s.hotelPick);
  const count = {}; nightsList.forEach(d => { const n = nightHotel(s, d.key).name; count[n] = (count[n] || 0) + 1; });
  const moves = days.slice(1, -1).filter((d, i) => nightHotel(s, nightsList[i].key).name !== nightHotel(s, d.key).name).map(d => d.label);
  const disneyHint = hasDisney && cands.some(h => (h.area || '') === disneyArea() || /마이하마|舞浜|디즈니|ディズニー|迪士尼|Disney/i.test(h.name));
  return `<div class="box" id="nightsbox">
    <h2>밤마다 어디서 잘까요?<small>나눠 자기</small></h2>
    <p class="fine">정하지 않은 밤은 ${pick ? `정한 숙소(${esc(pick.name)})에서` : nightsList.some(d => autoNight(s, d.key)) ? '나눠 자기 추천대로' : s.hotelArea ? '정한 동네에서' : '1순위 동네에서'} 자요. 숙소를 바꾸면 그날 일정·오늘 하루·${REGION.key === 'tokyo' ? '교통패스·' : ''}식당 찾기가 출발·돌아갈 숙소를 따라가요.${disneyHint ? ' 디즈니 가는 날 전날 밤만 마이하마 숙소로 정하면 아침 이동이 없어져요.' : ''}</p>
    <ul class="nightlist">${nightsList.map(d => { const cur = (s.nights || {})[d.key] || '';
      return `<li><span>${esc(d.label)} 밤</span><select data-night="${esc(d.key)}" aria-label="${esc(d.label)} 밤 숙소">
        <option value="">${pick ? `정한 숙소 (${esc(pick.name)})` : (ak => ak ? `추천대로 (${esc(AREAS[ak].name)})` : `${s.hotelArea ? '정한' : '1순위'} 동네 (${esc(hotelOf(s).name)})`)(autoNight(s, d.key))}</option>
        ${cands.length ? `<optgroup label="숙소 후보">${cands.map(h => `<option value="${esc(h.id)}"${cur === h.id ? ' selected' : ''}>${esc(h.name)}</option>`).join('')}</optgroup>` : ''}
        ${areaOpts.length ? ['hk', 'sz'].map(c => `<optgroup label="${c === 'hk' ? '홍콩 동네' : '선전 동네'} (숙소는 나중에)">${areaOpts.filter(([, a]) => a.city === c).map(([k, a]) => `<option value="area:${esc(k)}"${cur === 'area:' + k ? ' selected' : ''}>${esc(a.name)}</option>`).join('')}</optgroup>`).join('') : ''}</select></li>`; }).join('')}</ul>
    <p class="fine">${Object.entries(count).map(([n, c]) => `${esc(n)} ${c}박`).join(' · ')}${moves.length ? ` · 🧳 짐 옮기는 날: ${moves.map(esc).join(', ')}` : ''}${s.shareId ? ' · 함께 짜는 가족에게도 보여요.' : ''}</p>
  </div>`;
}

/* Step 5 · 숙소 동네 */
export function vStay(s){
  const ranked = rankAreas(s); const picked = pickedPlaces(s); const dayPicks = picked.filter(p => !p.full);
  const hasDisney = picked.some(p => p.full && p.area === disneyArea()); const best = ranked[0]; const chosen = s.hotelArea;
  // 두 도시(홍콩·선전)에 담았으면 도시마다 동네 순위를 따로 보여 주고, 동네를 고르면 그 도시에서 자는 밤만 바뀜
  const sp = chosen ? null : suggestSplit(s); const days = buildDays(s);
  const nightKeys = new Set(days.slice(0, -1).map(d => nightHotel(s, d.key).key));
  const card = (r, i) => { const a = r.a; const on = sp ? nightKeys.has(r.key) : chosen === r.key;
    return `<article class="acard${i < 3 ? ' top' : ''}${on ? ' on' : ''}">
      <div class="ahead"><span class="rank">${i+1}</span><div><h3>${esc(a.name)}</h3><p class="ja">${esc(a.station)} 주변</p></div></div>
      <ul class="facts">
        ${dayPicks.length ? `<li><span>담은 곳까지 평균</span><b>${r.avg.toFixed(1)}km</b></li><li><span>2.5km 안에 담은 곳</span><b>${r.near}곳</b></li>` : ''}
        ${hasDisney ? `<li class="${dayPicks.length ? '' : 'wide'}"><span>디즈니까지</span><b>${esc(a.disneyText)}</b></li>` : ''}
        <li><span>체감 가격대</span><b>${esc(a.price)}</b></li>
      </ul>
      <p class="pnote">${esc(a.note)}</p>
      <div class="pfoot">
        <button type="button" class="${on ? 'primary' : 'ghost'} small" data-act="${sp ? 'splitarea' : 'hotel'}" data-v="${r.key}" aria-pressed="${on}">${on ? '이 동네로 정함 ✓' : '이 동네로 정하기'}</button>
        <a class="link" href="${gmap((REGION.key === 'tokyo' ? 'ホテル ' : 'hotel ') + a.q)}" target="_blank" rel="noopener">구글 지도에서 숙소 보기 ↗</a>
      </div>
    </article>`; };
  return `<section class="step">
    <p class="eyebrow">Step 5 · 숙소 동네</p>
    <h1>어느 동네에서 잘까요?</h1>
    <p class="lead">호텔을 고르기 전에 동네부터 정해요. 담은 장소 ${dayPicks.length}곳과의 거리${hasDisney ? ', 디즈니 가는 시간' : ''}을 같이 따져 순서를 매겼어요.</p>
    ${dayPicks.length < 3 ? `<div class="box tip"><p>장소를 3곳 이상 담으면 추천이 더 정확해져요.</p><div><button type="button" class="ghost small" data-act="go" data-v="3">장소 더 담으러 가기</button></div></div>` : ''}
    ${mapSVG('stay', s)}
    ${sp ? (() => { const cn = c => HK.CITY_NAMES[c] || c; const fixed = days.slice(0, -1).every(d => (s.nights || {})[d.key]);
      return `<div class="box tip" id="splitbox"><h2>${sp.map(o => esc(cn(o.city))).join('·')} 나눠 자기 추천</h2>
      <p>담은 곳이 두 도시에 나뉘어 있어요. <b>${sp.map(o => `${esc(cn(o.city))} ${o.nights}박 (${esc(o.a.name)})`).join(' → ')}</b>으로 나눠 자면 국경을 한 번만 넘고, 날마다 그 도시 장소를 다녀요. 담은 시간에 맞춰 밤을 나눴어요.</p>
      <p class="fine">아래에서 도시마다 동네를 바꾸면 그 도시에서 자는 밤만 바뀌어요. 한 동네에서 다 자려면 맨 아래 '밤마다 어디서 잘까요?'에서 고르세요.</p>
      ${fixed ? '' : '<div><button type="button" class="primary small" data-act="splitstay">이대로 밤마다 정하기</button></div>'}</div>`; })() : ''}
    ${!sp && hasDisney && best.key !== disneyArea() ? `<div class="box tip"><h2>나눠 자는 방법도 있어요</h2><p>디즈니 가는 날 전날 1박만 ${esc((AREAS[disneyArea()] || {}).name || '디즈니 근처')}에서 자고, 나머지는 ${esc(best.a.name)}에서 자면 디즈니 아침 이동이 없어져요. 대신 짐을 한 번 옮겨야 해요.</p></div>` : ''}
    ${sp ? sp.map(o => { const rk = rankAreas(s, o.city); return `<h2 class="cityhead">${esc(HK.CITY_NAMES[o.city] || o.city)}에서 잘 동네 <small>${o.nights}박</small></h2>
      <div class="list">${rk.slice(0, 3).map(card).join('')}</div>
      ${rk.length > 3 ? `<details class="more"><summary>${esc(HK.CITY_NAMES[o.city] || o.city)} 다른 동네 ${rk.length-3}곳 더 보기</summary><div class="list">${rk.slice(3).map((r, i) => card(r, i + 3)).join('')}</div></details>` : ''}`; }).join('')
    : `<div class="list">${ranked.slice(0, 3).map(card).join('')}</div>
    ${ranked.length > 3 ? `<details class="more"><summary>다른 동네 ${ranked.length-3}곳 더 보기</summary><div class="list">${ranked.slice(3).map((r, i) => card(r, i + 3)).join('')}</div></details>` : ''}`}
    <p class="fine">거리는 직선거리 기준이에요. 이동 시간과 가격대는 대략값이라 실제와 다를 수 있어요.</p>
    ${hotelSection(s, chosen || (sp ? sp[0].key : best.key))}
    ${nightsBox(s, hasDisney)}
  </section>`;
}

/* 비 오는 날 실내 대안 (일정 단계의 날짜마다, 오늘 하루 화면) */
const ymdStr = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function rainBox(s, P, d){
  const sh = s.sh || {}; const date = ymdStr(d.date); const r = dayRain(wxOf(s, P), date);
  if(d.locked) return r && r.rainy ? `<p class="fine">☔ 비 예보 ${esc(probText(r))} · 확정한 날이라 바꾸지 않았어요. 바꾸려면 확정을 풀어 주세요.</p>` : '';
  const open = (r && r.rainy) || sh.ropen === d.i;
  const undo = sh.rundo && sh.rundo.day === d.i ? `<p class="lmsg" role="status">'${esc(sh.rundo.outName)}' 대신 '${esc(sh.rundo.inName)}'(으)로 바꿨어요. <button type="button" class="link" data-act="rundo">되돌리기</button></p>` : '';
  if(!open) return `${undo}<div><button type="button" class="link" data-act="ropen" data-v="${d.i}">☔ 비 오면?</button></div>`;
  const outs = outdoorStops(d);
  const head = r && r.rainy ? `☔ 비 예보 ${esc(probText(r))}${r.text ? ' · ' + esc(r.text) : ''}` : '☔ 비 오면 이렇게 바꿔요';
  let body;
  if(d.full){
    const b = r && r.rainy ? betterFullDay(P, wxOf(s, P), d.i) : null;
    body = `<p class="pnote">${esc(d.full.name)}은(는) 비가 와도 대부분 운영해요. 우비·방수 신발을 챙기고 실내 어트랙션 위주로 다니세요.</p>
      ${b ? `<p class="pnote">예보로는 <b>${esc(b.label)}</b>이 비 올 확률 ${b.prob != null ? b.prob + '%' : '낮음'}이에요. <button type="button" class="ghost small" data-act="rfull" data-v="${esc(d.full.id)}|${b.i}">그날로 옮기기</button></p>` : ''}`;
  } else if(!outs.length) body = '<p class="pnote">이날 장소는 모두 실내라 비가 와도 그대로 다닐 수 있어요.</p>';
  else body = outs.map(p => { const alts = indoorAlternatives(s, P, d.i, p, 3);
    return `<div class="ralt"><p><b>${esc(p.name)}</b> <span class="fine">${p.indoor === 'part' ? '반쯤 실외' : '실외'}</span></p>
      ${alts.length ? `<ul class="implist">${alts.map(a => `<li class="imp"><div class="sbody"><b>${esc(a.p.name)}</b><span>${a.km < 0.95 ? '걸어서 가까워요' : `약 ${a.km.toFixed(1)}km`} · 약 ${hrText(a.p.hours)}${a.why.length ? ' · ' + esc(a.why.join(' · ')) : ''}</span></div>
        <button type="button" class="ghost small" data-act="rswap" data-v="${esc(p.id)}|${esc(a.p.id)}|${d.i}">바꾸기</button></li>`).join('')}</ul>` : '<p class="fine">근처에 대신 갈 실내 장소를 못 찾았어요.</p>'}
    </div>`; }).join('');
  return `${undo}<div class="rainbox"><h3>${head}</h3>${body}
    ${r && r.rainy ? '' : `<p class="fine">${r ? '예보로는 비 소식이 없어요. 미리 보기예요.' : '출발 16일 안이 되면 예보로 비 오는 날을 알려 줘요.'} <button type="button" class="link" data-act="ropen" data-v="${d.i}">닫기</button></p>`}
  </div>`;
}

// 교통패스 (일정 단계 아래): 지하철 낱개 표 vs Tokyo Subway Ticket
function transitBox(s, P){
  if(!P.days.some(d => d.full || d.items.length)) return '';
  const t = transitPlan(s, P); const pp = t.people; const open = s.sh && s.sh.tpass;
  const who = pp.guess ? '동행을 안 정해서 어른 1명 기준' : [`어른 ${pp.adults}`, pp.children ? `아이 ${pp.children}` : '', pp.free ? `무료 ${pp.free}` : ''].filter(Boolean).join(' · ');
  const passOf = i => t.blocks.find(b => b.pass && i >= b.from && i <= b.to);
  const segText = x => x.kind === 'subway' ? `지하철 ${tyen(x.fare)}` : `<span class="tout">패스 밖 ${esc(x.line)}${x.at ? `(${esc(x.at)}에서)` : ''}</span>`;
  const days = t.days.map(d => { const b = passOf(d.i);
    return `<div class="tday"><h3>${d.i + 1}일차 · ${esc(d.label)}</h3>
      <p class="fine">${d.legs.length ? (d.rides ? `지하철 ${d.rides}번 · 낱개 어른 ${tyen(d.fareA)}${pp.children ? ` · 아이 ${tyen(d.fareC)}` : ''}${b ? ` · ${esc(b.pass.label)}(${transitRange(b)})` : ''}` : '지하철은 안 타요.') : '일정이 비어 있어요.'}</p>
      ${d.legs.length ? `<ul class="tlegs">${d.legs.map(l => `<li>${esc(l.from.name)} → ${esc(l.to.name)} · ${l.segs.length ? `약 ${l.km.toFixed(1)}km · ${l.segs.map(segText).join(' + ')}` : '걸어서'}</li>`).join('')}</ul>` : ''}
    </div>`; }).join('');
  return `<div class="box" id="transitbox">
    <h2>🚇 교통패스<small>${esc(who)}</small></h2>
    <p class="pnote"><b>${esc(transitTip(t))}</b></p>
    <p class="pnote">${t.saving > 0 ? `패스를 쓰면 모두 약 ${tyen(t.best)}, 낱개로는 약 ${tyen(t.single)}이에요.` : `낱개로 모두 약 ${tyen(t.single)}이에요.`}</p>
    <p class="fine">대략값이에요. 거리는 직선거리로 어림했고(실제 경로 아님), 1km 안은 걸어서 간다고 봤어요. 공항 오가는 길과 패스 밖 노선(디즈니 가는 JR 게이요선, 오다이바 유리카모메 등) 요금은 빼고 셌어요.</p>
    <p class="fine">Tokyo Subway Ticket은 도쿄 메트로·도에이 지하철 전 노선, 처음 탄 때부터 시간을 세요. 외국인 여행자용이라 살 때 여권이 필요해요. 값: ${PASSES.map(p => `${p.label} ${tyen(p.adult)}(아이 ${tyen(p.child)})`).join(' · ')}. 요금 확인 ${FARE_CHECKED} (도쿄 메트로·도에이 공식 누리집)</p>
    <div><button type="button" class="link" data-act="tpass" aria-expanded="${!!open}">${open ? '날짜별 자세히 닫기' : '날짜별 자세히 보기'}</button></div>
    ${open ? days : ''}
  </div>`;
}

// 숙소 옮기는 날 짐 고르기 (js/bags.js). 고르면 그날 시간 정해진 일에 줄이 생김
function bagBox(s, d, now){
  if(!moveDay(d)) return '';
  const w = (s.bags || {})[d.key]; const C = bagChoices(d); const cur = C.find(c => c.k === w);
  if(now != null && now > 15 * 60 && !cur) return '';   // 오늘 화면: 이미 옮긴 뒤일 시각
  const chips = `<div class="chips">${C.map(c => `<button type="button" class="chip${c.k === w ? ' on' : ''}" data-act="bags" data-v="${esc(d.key)}|${c.k}" aria-pressed="${c.k === w}">${c.k === w ? '✓ ' : ''}${esc(c.label)}</button>`).join('')}</div>`;
  if(cur) return `<div class="bagbox" id="bagbox"><p><b>🧳 짐 옮기는 날</b> · ${esc(d.from.name)} → ${esc(d.to.name)} · <b>${esc(cur.label)}</b></p>
    <p class="fine">${esc(cur.text)}</p>
    <details class="more"><summary>다르게 하기</summary>${chips}</details></div>`;
  return `<div class="bagbox" id="bagbox"><p><b>🧳 짐 옮기는 날</b> · ${esc(d.from.name)} → ${esc(d.to.name)}</p>
    ${chips}
    <ul class="bagways">${C.map(c => `<li><b>${esc(c.label)}</b> ${esc(c.text)}</li>`).join('')}</ul>
  </div>`;
}

// 숙소 나서기 전 확인 (오는 날·숙소 옮기는 날, js/bags.js checkoutList). 체크는 이 폰에만
function checkoutBox(s, d, now){
  const L = checkoutList(s, d); if(!L.length) return '';
  if(now != null && now > (d.depart && d.depart.leave >= 0 ? d.depart.leave + 30 : 12 * 60)) return '';
  const n = L.filter(x => x.done).length;
  return `<div class="box ckout"><h2>🧳 숙소 나서기 전 확인<small>${L.length}개 중 ${n}개${n === L.length ? ' ✓' : ''}</small></h2>
    <div class="chips">${L.map(x => `<button type="button" class="chip${x.done ? ' on' : ''}" data-act="outck" data-v="${esc(d.key)}|${x.k}" aria-pressed="${x.done}">${x.done ? '✓' : '○'} ${esc(x.t)}</button>`).join('')}</div>
    <p class="fine">체크아웃하기 전에 하나씩 눌러 확인해요. 체크 표시는 이 폰에만 남아요.</p></div>`;
}
// 🌙 저녁에 내일 미리 보기 (js/tomorrow.js)
function tomorrowBox(s, P, i, today){
  const T = tomorrowOf(s, P, i, today, { wx:wxOf(s, P), ctx:moveCtx(s, P) }); if(!T) return '';
  const w = T.w; const wl = !w ? '' : w.kind === 'forecast' ? `${w.text || ''}${w.lo != null && w.hi != null ? ` ${w.lo}~${w.hi}°` : ''}${w.rain != null ? ` · 비 ${w.rain}%` : ''}` : w.lo != null && w.hi != null ? `이맘때 ${w.lo}~${w.hi}°` : '';
  const head = T.leave != null ? `✈️ <b>${koTime(T.leave)}에 숙소에서 공항으로</b> 나서요.` : T.first ? `첫 일: <b>${koTime(T.first.min)}</b> ${T.first.icon ? T.first.icon + ' ' : ''}${esc(T.first.text)}` : `${koTime(T.start)}쯤 숙소에서 나서요.`;
  return `<div class="box tmrw"><h2>🌙 내일 미리 보기<small>${T.d.i + 1}일차 · ${esc(T.d.label)}</small></h2>
    <p class="pnote">${head}${T.place && T.leave == null ? ` 첫 장소: <b>${esc(T.place.name)}</b>` : ''}</p>
    ${wl ? `<p class="fine">날씨 ${esc(wl.trim())}</p>` : ''}
    ${T.tips.length ? `<p class="fine">오늘 밤 해 둘 일</p><ul class="implist">${T.tips.map(x => `<li class="imp"><div class="sbody"><b>${x.icon} ${esc(x.t)}</b><span>${esc(x.d)}</span>${x.url ? `<a class="link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">온라인 체크인 ↗</a>` : ''}</div>${x.day != null ? `<button type="button" class="ghost small" data-act="tday" data-v="${x.day}">정하러 가기</button>` : x.go ? `<button type="button" class="ghost small" data-act="prepgo" data-v="${esc(x.go)}">보관함에 넣기</button>` : ''}</li>`).join('')}</ul>` : ''}
    <div><button type="button" class="ghost small" data-act="tday" data-v="${T.d.i}">내일 하루 전체 보기</button></div>
  </div>`;
}
// 🛂 국경을 넘는 어림 시각이 검문소 닫는 시각에 가까우면 (js/border.js lateCross)
//   맡겼다 찾기로 짐 찾고 넘는 날 · 여행 중 이동(시각을 넣은 국경 넘기) · 다른 도시에서 다니다 숙소로 돌아오는 날
function crossLate(s, d, info){
  if(!info || !d) return '';
  const T = s.pace && (d.items || []).length ? dayTimes(s, d) : []; const end = T.length ? T[T.length - 1].end : null; let when = null;
  const up = x => { if(x != null && Number.isFinite(x)) when = when == null ? x : Math.max(when, x); };
  if(d.cross && (s.bags || {})[d.key] === 'keep' && end != null) up(end + 60);   // 맡긴 짐 찾으러 숙소 → 국경
  movesOn(s, d.key).filter(m => m.k === 'etc' && moveCross(m.from, m.to, m.note)).forEach(m => up(toMin(m.time)));
  const last = T.length ? T[T.length - 1].p : null;
  if(last && d.to && ptCity(last) && ptCity(d.to) && ptCity(last) !== ptCity(d.to)) up(end + 45);
  const w = lateCross(when, info.at); if(!w) return '';
  const nm = c => `${CPS[c].ko}(${CPS[c].hours})`;
  return `<p class="warnline">🛂 국경을 <b>${koTime(when)}쯤</b> 넘게 돼요. ${w.cp ? `${esc(CPS[w.cp].ko)}는 ${koTime(w.close)}에 닫아요${w.past ? '. 이미 닫은 뒤예요' : ''}.` : `검문소마다 닫는 시각이 달라요(가장 일찍 닫는 곳 ${koTime(w.close)}).`} ${w.alt.length ? `늦어지면 ${esc(w.alt.map(nm).join(' · '))} 쪽으로 가거나 ` : ''}일찍 넘어가세요. 통관 시간은 대략이라 가기 전에 확인하세요.</p>`;
}

// 오는 날 빈 일정 문구: 아침에 바로 나서면 그렇게, 시간이 있으면 숙소 근처에서
const departLine = d => !d.depart || d.depart.leave < 0 ? '공항 가기 전 숙소 근처에서 가볍게 보내는 날이에요.'
  : d.cap > 0 ? `공항 가기 전 숙소 근처에서 가볍게 보내는 날이에요. ${koTime(d.depart.leave)}에 숙소에서 공항으로 나서요.`
  : `아침에 짐 챙겨 ${koTime(d.depart.leave)}에 숙소에서 바로 공항으로 나서는 날이에요.`;

/* ---------- 시간 정해진 일·다음에 할 일 (js/agenda.js) ---------- */
// 보관함 항공권 편명 → 운항 상태 바로가기 (dir 'out' 가는 편 / 'back' 오는 편)
function flightRowLinks(s, dir){
  const L = bookings(s.vault).filter(it => it.kind === 'flight' && normFno(it.fno) && flightDir(s, it) === dir)
    .flatMap(it => flightLinks(it.fno, (dir === 'back' ? it.from || retAp(s).code : (s.flight || {}).ap) || it.ap, dir));
  return L.length ? `<span class="mvtt">🛫 ${L.map(l => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</span>` : '';
}
function agendaBox(s, d, P, live){
  const list = dayAgenda(s, d, moveCtx(s, P)); if(!list.length) return '';
  const nu = nextUp(list, live ? (s.sh || {}).nowMin : null);
  const ck = clockView(null, REGION, (s.sh || {}).devOff, s.here); const atHome = !!ck.diff && (ck.where === 'home' || (!ck.where && (s.sh || {}).devOff === (s.sh || {}).homeOff));
  const tm = x => x.kind === 'ask' ? '먼저' : x.home && x.kst != null ? `${koTime(x.kst)}<small>한국 시각</small>` : x.min != null ? `${koTime(x.min)}${atHome ? `<small>한국 ${koTime((x.min - ck.diff + 1440) % 1440)}</small>` : ''}` : '';
  const extra = x => (x.kind === 'ask' ? `<span class="mvtt"><button type="button" class="link" data-act="${esc(x.act)}" data-v="${esc(x.v)}">걸리는 시간 넣기 →</button></span>` : '') + (x.m ? docBtns(s, docsOf(s, { move:x.m.id })) : x.kind === 'flight' ? docBtns(s, docsOf(s, { flight:x.dir })) : x.kind === 'book' ? docBtns(s, docsOf(s, { id:x.vid })) : '') + (x.m ? ttLinks(s, x.m) + parkTail(s, x.m) + busTail(s, x.m) : x.kind === 'flight' ? flightRowLinks(s, x.dir) : x.kind === 'itc' ? `<span class="mvtt"><a class="link" href="${esc(HK.ITC.url)}" target="_blank" rel="noopener">시내 체크인 공식 안내 ↗</a></span>` : '');
  const row = x => `<li><span class="mvt">${tm(x)}</span><div><span>${x.icon ? x.icon + ' ' : ''}${esc(x.text)}</span>${x.sub ? `<span class="fine">${esc(x.sub)}</span>` : ''}${extra(x)}</div></li>`;
  return `<div class="box agenda">
    <h2>⏰ ${live ? '다음에 할 일' : '이날 시간 정해진 일'}<small>${list.length}가지</small></h2>
    ${nu.next ? `<div class="agnext"><span class="mvt">${tm(nu.next)}</span><div><b>${nu.next.icon ? nu.next.icon + ' ' : ''}${esc(nu.next.text)}</b>${nu.next.sub ? `<span class="fine">${esc(nu.next.sub)}</span>` : ''}${extra(nu.next)}</div></div>` : '<p class="fine">오늘 시간 정해진 일은 다 지났어요.</p>'}
    ${nu.later.length ? `<ul class="mvlist">${nu.later.map(row).join('')}</ul>` : ''}
    ${d.arrive && d.arrive.early ? '<p class="warnline">예약한 차 시각이 입국·짐 찾기(약 1시간)보다 일러요. 비행기가 늦으면 기사님께 꼭 알려 주세요.</p>' : ''}
    ${d.depart && d.depart.late ? '<p class="warnline">이 시각에 나서면 출발 1시간 30분 전에도 공항에 못 닿을 수 있어요. 더 일찍 나서는 걸 알아보세요.</p>' : ''}
    ${nu.past.length ? `<details class="more"><summary>지난 일 ${nu.past.length}가지</summary><ul class="mvlist agpast">${nu.past.map(row).join('')}</ul></details>` : ''}
  </div>`;
}
// 마지막 날 카드: 홍콩 시내 체크인 (마지막 밤을 홍콩에서 잘 때)
function itcLine(s, d){
  if(s.city !== 'hksz' || !d.depart || (AREAS[d.from && (d.from.key || d.from.area)] || {}).city === 'sz') return '';
  const on = !!(s.flight || {}).itc;
  return `<div class="itcbox"><p class="fine">🧳 ${esc(HK.ITC.text)}${on ? ' 짐 찾으러 숙소에 들르는 30분을 빼고 짰어요.' : ''}</p>
    <div class="pfoot"><button type="button" class="${on ? 'primary' : 'ghost'} small" data-act="itc" aria-pressed="${on}">${on ? '✓ 시내 체크인 할게요' : '시내 체크인 할게요'}</button><a class="link" href="${esc(HK.ITC.url)}" target="_blank" rel="noopener">공식 안내 ↗</a></div></div>`;
}

/* ---------- 시차·내 위치 (js/clock.js) ---------- */
// 오늘 화면: 현지·한국 시각, 내 위치로 지금 어디인지 확인, 폰 시계가 다른 나라 시간이면 알림
function clockBox(s, ph){
  if(ph.phase === 'after') return '';
  const sh = s.sh || {}; const c = clockView(null, REGION, sh.devOff, s.here);
  const place = REGION.key === 'hksz' ? '홍콩·선전' : REGION.name || '현지';
  const whereLine = c.where === 'trip' ? `📍 지금 ${esc(place)}에 있어요. 일정·할 일은 현지 시각이에요.`
    : c.where === 'home' ? `📍 지금 한국에 있어요.${c.diff ? ' 현지 시각 옆에 한국 시각도 같이 보여 드려요.' : ''}`
    : c.where === 'other' ? '📍 한국도 여행지도 아닌 곳이에요(경유지 등). 일정은 현지 시각이에요.' : '';
  const fix = '설정 → 날짜 및 시간(아이폰: 설정 → 일반 → 날짜 및 시간)에서 \'자동으로 설정\'(자동 시간대)을 켜 주세요. 비행기 모드를 끄고 잠시 기다리면 바뀌어요.';
  const warn = c.phoneOff === 'home' ? `폰 시계가 아직 한국 시간이에요. ${fix}`
    : c.phoneOff === 'trip' ? `폰 시계가 여행지 시간이에요. 한국에 돌아왔으면 ${fix}` : c.phoneOff ? `폰 시계가 지금 있는 곳 시간과 달라요. ${fix}` : '';
  if(!c.diff && !warn && !whereLine && sh.geoAsk !== 'busy') return `<p class="fine">🕐 ${diffText(0)}. 일정은 현지 시각이에요.${'geolocation' in navigator ? ' <button type="button" class="link" data-act="whereami">내 위치로 폰 시계 확인</button>' : ''}</p>`;
  // 한 줄로: 여행 중 열 때마다 '다음 장소'가 첫 화면에 보이게. 설명·위치 확인은 누르면 펼침 (폰 시계가 틀렸을 때 경고만 밖에)
  return `<div class="clockline">
    <details class="more"${sh.geoAsk === 'busy' ? ' open' : ''}><summary>🕐 현지 <b>${koTime(c.trip.min)}</b> · 한국 <b>${koTime(c.home.min)}</b>${c.where === 'home' ? ' · 지금 한국' : c.where === 'other' ? ' · 경유지' : ''}</summary>
      <p class="fine">${diffText(c.diff)}. 일정·다음에 할 일·알림은 늘 현지 시각으로 계산해요(폰 캘린더 알림도 시차에 맞게 울려요).</p>
      ${whereLine ? `<p class="pnote">${whereLine}${c.fresh ? '' : ' <span class="fine">(조금 전 확인)</span>'}</p>` : ''}
      ${'geolocation' in navigator ? `<div><button type="button" class="ghost small" data-act="whereami"${sh.geoAsk === 'busy' ? ' disabled' : ''}>${sh.geoAsk === 'busy' ? '위치 확인 중…' : c.where ? '📍 다시 확인' : '📍 내 위치로 현지 시간 맞추기'}</button></div>
      <p class="fine">위치는 이 폰에서 한국인지 여행지인지만 보고 좌표는 남기지 않아요. 어디로도 보내지 않아요.</p>` : ''}
    </details>
    ${warn ? `<p class="warnline">⏰ ${warn}</p>` : ''}
  </div>`;
}

/* ---------- 출발 전 할 일 (js/prep.js) ---------- */
function prepBox(s, where){
  const today = (s.sh || {}).today || ''; if(!s.start || (today && today > s.start)) return '';
  const all = prepTasks(s); const now = prepNow(s, today);
  const list = where === 'today' ? now.late.concat(now.soon) : all; if(!list.length) return '';
  const dd = x => x.dday ? `D-${x.dday}` : 'D-day';
  const main = all.filter(x => !x.app), apps = all.filter(x => x.app);   // 앱 기능 미리 써 보기는 따로 (js/prep.js PREP_APP)
  const top = where === 'today' ? list : main.filter(x => !x.done).slice(0, 4); const rest = where === 'today' ? [] : main.filter(x => !top.includes(x));
  const li = x => `<li class="${x.done ? 'done' : ''}${!x.done && x.dday > now.left ? ' late' : ''}">
      <button type="button" class="tchk" data-act="prepchk" data-v="${esc(x.key)}" aria-pressed="${x.done}" aria-label="${esc(x.t)} 했어요">✓</button>
      <div class="sbody"><b>${dd(x)} · ${esc(x.t)}</b><span>${esc(x.why)}</span>${x.auto ? '<span class="pkby">앱에 해 둠</span>' : ''}${x.go ? `<span class="pkapp"><button type="button" class="link" data-act="prepgo" data-v="${esc(x.go)}">바로 하러 가기 →</button></span>` : ''}</div></li>`;
  return `<div class="box" id="prepbox">
    <h2>🗓 출발 전 할 일<small>${now.left > 0 ? `출발까지 ${now.left}일` : now.left === 0 ? '오늘 출발' : ''} · ${main.length}개 중 ${main.filter(x => x.done).length}개 함</small></h2>
    ${where === 'today' ? '<p class="fine">지금 할 때가 됐거나 지난 일이에요.</p>' : ''}
    ${top.length ? `<ul class="plist">${top.map(li).join('')}</ul>` : '<p class="fine">할 일을 다 했어요 👍</p>'}
    ${rest.length ? `<details class="more"><summary>나머지 할 일 ${rest.length}가지 보기</summary><ul class="plist">${rest.map(li).join('')}</ul></details>` : ''}
    ${where !== 'today' && apps.length ? `<details class="more"><summary>📱 앱에서 해 두면 좋은 것 ${apps.length}가지 (${apps.filter(x => x.done).length}개 함)</summary><ul class="plist">${apps.map(li).join('')}</ul></details>` : ''}
    <p class="fine">일정 단계에서 폰 캘린더에 넣으면 할 일 날 아침 9시에 알림이 울려요. 함께 짜는 가족과 체크를 같이 봐요.</p>
  </div>`;
}

/* ---------- 오가는 길 (js/moves.js) ---------- */
// 기본 이름: 도착 공항, 첫날 가는 숙소, 마지막 날 나서는 숙소
export function moveCtx(s, P){
  const ef = effFlight(s.flight); const on = !!(ef.arr || ef.dep); const ap = on ? airportOf(s.city, ef.ap) : null, ap2 = on ? retAirport(s) : null; const D = P.days;
  return { ap:ap ? ap.name : '', ap2:ap2 ? ap2.name : '', inHotel:D.length && D[0].to ? D[0].to.name : '', outHotel:D.length && D[D.length - 1].from ? D[D.length - 1].from.name : '' };
}
// 이동 한 줄: 시각 | 수단 · 출발 → 도착 · 걸리는 시간 · 예약함 (+ 작은 글씨)

// 일정 줄마다 그 일의 서류(보관함 예약) 바로가기 (js/docs.js). 누르면 서류 창(DOCSHEET)
// 예약번호 줄: 항공사(또는 숙소) 예약번호 + 여행사·예약 사이트 번호(마이리얼트립·트립닷컴처럼 중개 사이트로 예약하면 둘)
function codeRows(it){
  if(!it) return '';
  const row = (label, code, v) => `<div class="vcode"><span>${label}</span><b>${esc(code)}</b><button type="button" class="link" data-act="vcopy" data-v="${esc(v)}">복사</button></div>`;
  return (it.code ? row(it.code2 ? (it.kind === 'flight' ? '항공사 예약번호' : '예약번호') : '예약번호', it.code, it.id) : '')
    + (it.code2 ? row('예약 사이트 번호', it.code2, `${it.id}|2`) : '');
}
function docBtns(s, items){
  if(!items || !items.length) return '';
  return `<span class="docbtns">${items.map(it => `<button type="button" class="docbtn" data-act="vdoc" data-v="${esc(it.id)}">${kindOf(it.kind).icon} ${esc(docLabel(it))}${items.length > 1 ? ` · ${esc(it.title.slice(0, 14))}` : ''}${(it.files || []).length ? ' 보기' : ''}</button>`).join('')}</span>`;
}
export function DOCSHEET(s){
  const it = (s.vault || []).find(x => x.id === s.sh.vdoc);
  const head = `<div class="mshead"><b>${it ? `${kindOf(it.kind).icon} ${esc(docLabel(it))}` : '서류'}</b><button type="button" class="ghost small" data-act="vdocclose">닫기</button></div>`;
  const md = k => /^\d{4}-\d{2}-\d{2}$/.test(k || '') ? `${+k.slice(5, 7)}/${+k.slice(8, 10)}` : '';
  const body = !it ? '<p class="fine">이 예약을 찾지 못했어요. 보관함에서 지웠을 수 있어요.</p>'
    : `${md(it.date) ? `<p class="fine">${esc(md(it.date))}${it.kind === 'hotel' && md(it.date2) ? ` ~ ${esc(md(it.date2))}` : ''}${it.time ? ` · ${esc(it.time)}` : ''}</p>` : ''}${todayVaultCard(it, s)}
      ${it.memo ? `<p class="pnote">${esc(it.memo)}</p>` : ''}
      ${!(it.files || []).length && !it.code ? '<p class="fine">아직 첨부한 확인서가 없어요. 보관함에서 사진·PDF를 넣어 두면 여기서 바로 보여요.</p>' : ''}
      <div class="pfoot"><button type="button" class="ghost small" data-act="vdocedit" data-v="${esc(it.id)}">보관함에서 고치기</button></div>`;
  return `<div class="mapsheet sheet" role="dialog" aria-label="예약 서류">${head}<div class="shbody">${body}<p class="fine">보관함 서류는 이 기기에만 있어요. 함께 짜기로 공유되지 않아요.</p></div></div>`;
}
function mvLi(time, main, extra, home, tail){
  return `<li><span class="mvt">${time != null ? koTime(time) : ''}${home && time != null ? '<small>한국 시각</small>' : ''}</span><div><span>${main}</span>${extra ? `<span class="fine">${extra}</span>` : ''}${tail || ''}</div></li>`;
}
function moveLi(m, ctx, more, s){
  const tt = s ? ttLinks(s, m) + parkTail(s, m) + busTail(s, m) : '';
  return mvLi(toMin(m.time), `${esc(moveText(m, ctx, minText))}${m.booked ? ' <span class="mvok">예약함</span>' : ''}`, [esc(m.note || '')].concat(more || []).filter(Boolean).join(' · '), legOf(m.k).home, tt + (s ? docBtns(s, docsOf(s, { move:m.id })) : ''));
}
// 그날 운행 시간 확인 바로가기 (공식 누리집, 새 창). 여행 중 이동에 출발·도착을 적었으면 구글 지도 대중교통 경로도
function ttLinks(s, m){
  const L = timetableLinks(s, m).map(t => `<a class="link" href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.label)} ↗</a>`);
  if(m.k === 'etc' && (m.from || '').trim() && (m.to || '').trim() && ['rail', 'metro', 'bus', 'ferry'].includes(m.how))
    L.push(`<a class="link" href="${esc(`https://www.google.com/maps/dir/?${new URLSearchParams({ api:'1', origin:m.from.trim(), destination:m.to.trim(), travelmode:'transit' })}`)}" target="_blank" rel="noopener">구글 지도 대중교통 경로 ↗</a>`);
  return L.length ? `<span class="mvtt">⏱ ${L.join('')}</span>` : '';
}
// 🅿️ 자가용으로 집 → 공항: 그 공항 주차장 남은 자리 (parking.js, 누를 때만 불러옴, 결과는 화면 전용 s.sh.park)
const isParkMove = m => m && m.k === 'go' && m.how === 'car';
const kapOf = moveKap;   // 공항 → 집은 출발 이름으로 짐작
function parkResult(s, m){
  const pk = s.sh.park; if(!pk || pk.id !== m.id) return '';
  if(pk.busy) return '<p class="fine">주차 정보를 불러오고 있어요…</p>';
  const r = pk.res; const ap = krAirport(pk.kap);
  if(!r || !r.ok) return `<p class="warnline">${esc(PK_ERR[(r && r.err) || 'net'])}</p>`;
  const free = r.rows.reduce((a, x) => a + x.free, 0), total = r.rows.reduce((a, x) => a + x.total, 0);
  const rows = r.rows.slice().sort((a, b) => b.free - a.free);
  return `<div class="pkres"><p><b>${esc(ap ? ap.label : '')}</b> 남은 자리 약 <b>${free.toLocaleString('ko-KR')}</b>면 / 전체 ${total.toLocaleString('ko-KR')}면 <span class="fine">${r.at ? `${esc(r.at)} 기준` : ''} · ${esc(pk.when || '')}에 봄</span></p>
    <ul class="pklist">${rows.map(x => { const c = crowdOf(x); return `<li><span>${esc(x.name)}</span><span class="pk-${c.k}">${c.text}</span><span>${x.free.toLocaleString('ko-KR')} / ${x.total.toLocaleString('ko-KR')}</span></li>`; }).join('')}</ul></div>`;
}
// 날짜 카드·오늘 화면의 그 줄 끝: 남은 자리 보기 버튼 (키와 공항이 있을 때만)
function parkTail(s, m){
  if(!isParkMove(m) || !s.sh.pkOn) return '';
  const ap = krAirport(kapOf(m)); if(!ap) return '';
  return `<span class="mvtt"><button type="button" class="link" data-act="pkcheck" data-v="${esc(m.id)}">🅿️ ${esc(ap.label)} 주차장 남은 자리</button></span>${parkResult(s, m)}`;
}
// 공항 고르기 (주차·공항버스가 같이 씀, 이동의 kap)
const kapSelect = (kap, label) => `<label class="shlabel" for="mvkap">${label}<select id="mvkap" data-mv="kap"><option value="">공항 고르기</option>${KR_AIRPORTS.map(a => `<option value="${a.k}"${kap === a.k ? ' selected' : ''}>${a.label}</option>`).join('')}</select></label>`;
// 공공데이터포털 인증키 넣는 칸 (주차·공항버스 같은 키, 이 기기에만)
const keyForm = (pages, tip) => `<form id="pkform" class="pasteform"><label for="pkkey">공공데이터포털 인증키<input id="pkkey" type="text" autocomplete="off" spellcheck="false" placeholder="data.go.kr 일반 인증키 붙여 넣기"></label><div><button type="submit" class="ghost small">저장</button></div></form>
  <details class="more"><summary>인증키는 어떻게 받나요? (무료)</summary><ol class="howto">
    <li>data.go.kr에 로그인해요.</li>
    <li>아래 두 페이지에서 각각 '활용신청'을 눌러요. 바로 승인돼요. ${tip}</li>
    <li>마이페이지 → 데이터활용 → 개발계정에서 '일반 인증키'를 복사해 위에 붙여 넣어요.</li>
    <li>신청하고 1~2시간 지나야 키가 열려요. 주차·공항버스는 같은 키를 써요.</li></ol>
    <div class="chips">${pages.map(p => `<a class="chip" href="${p.url}" target="_blank" rel="noopener">${esc(p.label)} ↗</a>`).join('')}</div></details>`;

// 🚌 공항버스로 집 ↔ 공항 (airbus.js, 누를 때만 불러옴, 결과는 화면 전용 s.sh.bus, 고른 버스는 이동의 bus)
const isBusMove = m => m && (m.k === 'go' || m.k === 'back') && m.how === 'abus';
// 그 이동이 한국 날짜로 며칠인지 (밤 비행기로 자정 넘어 내리면 다음 날) → 평일/주말 시간표
function busDayKey(s, m){ const k = moveDate(s, m); if(!k) return ''; const ht = homeTime(s, m); return ht && ht.day ? addDay(k, ht.day) : k; }
function busCard(s, m, b, ap){
  const back = m.k === 'back'; const key = busDayKey(s, m); const we = isWeekend(key); const dayw = we ? '주말' : '평일';
  const times = ap.src === 'icn' ? (we ? b.we : b.wd) : []; const t = toMin(m.time); const gap = gapOf(times);
  const won = n => `${n.toLocaleString('ko-KR')}원`;
  const fare = b.fare ? `${won(b.fare)}${b.card && b.card !== b.fare ? ` (카드 ${won(b.card)})` : ''}` : '';
  let when;
  if(ap.src === 'icn' && !times.length) when = `${ap.label}에 서는 ${dayw} 시간표가 없어요.`;
  else if(ap.src === 'icn' && back){
    const nx = t != null ? nextTimes(times, t, 4) : [];
    when = t != null ? (nx.length ? `${koTime(t)} 뒤 탈 수 있는 차 (${dayw}): <b>${nx.map(hhmm).join(' · ')}</b>` : `${koTime(t)} 뒤로는 이 버스가 없어요 (${dayw} 막차 ${hhmm(times[times.length - 1])}).`)
      : `${ap.label} 출발 ${dayw} 첫차 ${hhmm(times[0])} · 막차 ${hhmm(times[times.length - 1])}${gap ? ` · 보통 ${gap}분마다` : ''}`;
  } else if(ap.src === 'icn') when = `공항에서 ${dayw} 하루 ${times.length}번${gap ? `, 보통 ${gap}분마다` : ''} 다녀요. 우리 동네 정류장에 서는 시각은 위 공식 검색이나 운수사 전화로 확인해 주세요.`;
  else when = `첫차 ${esc(b.first)} · 막차 ${esc(b.last)}`;
  const ride = b.ride && (back || ap.src !== 'icn') ? `<span class="fine">공항 ${back ? '타는' : '타고 내리는'} 곳: ${esc(b.ride)}</span>` : '';
  const all = times.length > 4 ? `<details class="more"><summary>${esc(ap.label)} 출발 ${dayw} 시간표 전체 (${times.length}번)</summary><p class="fine bustimes">${times.map(hhmm).join(' ')}</p></details>` : '';
  const pick = s.sh.mvEdit === m.id ? `<button type="button" class="${m.bus === b.no ? 'primary' : 'ghost'} small" data-act="buspick" data-v="${esc(b.no)}">${m.bus === b.no ? '✓ 정한 버스' : '이 버스로 정하기'}</button>` : '';
  return `<li><div class="busrow"><b>${esc(b.no)}</b>${b.cls ? `<span class="fine">${esc(b.cls)}</span>` : ''}${fare ? `<span>${fare}</span>` : ''}</div>
    ${b.hits && b.hits.length ? `<span class="fine">지나는 곳: ${esc(b.hits.slice(0, 3).join(', '))}</span>` : ''}
    <span>${when}</span>${ap.src !== 'icn' && b.etc ? `<span class="fine">안내: ${esc(b.etc.slice(0, 160))}</span>` : ''}${ride}${all}
    <div class="pfoot">${pick}${b.tel ? `<a class="link" href="tel:${esc(b.tel)}">📞 ${esc(b.co.slice(0, 30))}</a>` : ''}</div></li>`;
}
function busResult(s, m){
  const bs = s.sh.bus; if(!bs || bs.id !== m.id) return '';
  if(bs.busy) return '<p class="fine">공항버스 정보를 불러오고 있어요…</p>';
  if(bs.err) return `<p class="warnline">${esc(BUS_ERR[bs.err] || BUS_ERR.bad)}</p>`;
  const ap = krAirport(bs.kap); if(!ap) return '';
  const L = bs.list || []; const more = L.length > 12;
  return `<ul class="buslist">${L.slice(0, 12).map(b => busCard(s, m, b, ap)).join('')}</ul>
    ${more ? `<p class="fine">${L.length - 12}개 더 있어요. 역 이름처럼 더 좁혀 넣어 보세요.</p>` : ''}
    <p class="fine">${ap.src === 'icn' ? '공휴일은 주말 시간표와 다를 수 있어요. ' : '한국공항공사 자료에는 옛 안내가 섞여 있을 수 있어요. '}출발 전에 공식 검색으로 한 번 더 확인하세요.</p>`;
}
// 날짜 카드·오늘 화면의 그 줄 끝: 정해 둔 버스 시간 보기
function busTail(s, m){
  if(!isBusMove(m) || !m.bus || !s.sh.pkOn || s.sh.mvEdit === m.id) return '';
  const ap = krAirport(kapOf(m)); if(!ap) return '';
  return `<span class="mvtt"><button type="button" class="link" data-act="busfind" data-v="${esc(m.id)}">🚌 ${esc(m.bus)} ${m.k === 'back' ? `${esc(ap.label)} 출발 시간` : '버스 정보'} 보기</button></span>${busResult(s, m)}`;
}
// 고치는 칸: 공항·지역 고르기 + 동네·정류장·번호로 찾기 + 이 버스로 정하기
function busPanel(s, m){
  if(!isBusMove(m)) return '';
  const kap = kapOf(m); const ap = krAirport(kap); const bs = s.sh.bus && s.sh.bus.id === m.id ? s.sh.bus : null;
  const area = ap && ap.src === 'icn' ? `<label class="shlabel" for="mvbarea">어느 지역에서 타요?<select id="mvbarea" data-mv="barea"><option value="">지역 전체</option>${BUS_AREAS.map(a => `<option value="${a.k}"${m.barea === a.k ? ' selected' : ''}>${a.label}</option>`).join('')}</select></label>` : '';
  const body = !s.sh.pkOn ? keyForm(BUS_PAGES, '인천공항만 쓰면 첫 번째만 해도 돼요. 주차 정보 때 넣은 키가 있으면 그대로 써요.')
    : `<form id="busform" class="pasteform" data-v="${esc(m.id)}"><label for="busq">동네·정류장 이름이나 버스 번호<input id="busq" type="search" maxlength="30" value="${esc(bs ? bs.q || '' : '')}" placeholder="예: 노원역, 수원, 6003"></label><div><button type="submit" class="primary small"${ap ? '' : ' disabled'}>버스 찾기</button></div></form>
      ${m.bus ? `<p class="fine">정한 버스: <b>${esc(m.bus)}</b> <button type="button" class="link" data-act="buspick" data-v="">빼기</button></p>` : ''}${busResult(s, m)}`;
  return `<div class="mvttbox"><p class="fine"><b>🚌 공항버스 찾기</b> · ${m.k === 'back' ? '공항에서 나가는 시간표로 탈 수 있는 차를 골라 드려요.' : '우리 동네를 지나는 공항버스를 찾아 드려요.'}</p>${kapSelect(kap, m.k === 'back' ? '어느 공항(터미널)에 내려요?' : '어느 공항(터미널)으로 가요?')}${area}${body}
    <p class="fine">누르면 인증키${ap && ap.src === 'icn' ? '와 고른 지역' : '와 공항'}만 공공데이터포털로 보내요. 넣은 동네 이름은 이 기기 안에서만 찾아요.${m.k === 'back' ? ' 위 \'공항에서 출발 시각\'을 넣으면 그 뒤에 탈 수 있는 차를 보여 드려요.' : ''}</p></div>`;
}

// 고치는 칸: 공항 고르기 + 인증키 넣기 + 남은 자리 보기
function parkPanel(s, m){
  if(!isParkMove(m)) return '';
  const kap = kapOf(m);
  const sel = kapSelect(kap, '어느 공항에 세워요?');
  const key = s.sh.pkOn
    ? `<div class="pfoot"><button type="button" class="primary small" data-act="pkcheck" data-v="${esc(m.id)}"${kap ? '' : ' disabled'}>지금 남은 자리 보기</button><button type="button" class="link" data-act="pkforget">인증키 지우기</button></div>${parkResult(s, m)}`
    : keyForm(PK_PAGES, '인천공항만 쓰면 첫 번째만 해도 돼요.');
  return `<div class="mvttbox"><p class="fine"><b>🅿️ 공항 주차장 남은 자리</b> · 공항 실시간 자료를 출발 전에 볼 수 있어요.</p>${sel}${key}
    <p class="fine">누르면 인증키만 공공데이터포털로 보내요. 키는 이 기기에만 저장되고 함께 짜는 가족과 나누지 않아요. 남은 자리는 금방 바뀌니 출발 직전에 한 번 더 보세요.</p></div>`;
}
const guessMin = (m, info) => !moveMin(m) && info ? `약 ${fminText(info.transfer)} 걸린다고 봤어요` : '';
// 날짜 카드의 이동 줄. part 'start': 집→공항·도착 비행기·공항→숙소·여행 중 이동 / 'end': 숙소→공항·출발 비행기·공항→집
function dayMoves(s, d, ctx, part){
  const ms = movesOn(s, d.key).filter(m => !isEmptyMove(m)); const of = k => ms.filter(m => m.k === k); const rows = []; const warn = [];
  if(part === 'start'){
    { const go = of('go')[0]; const b = d.i === 0 ? beforeFlight(s.flight, go && go.min, go && go.time) : null;   // 가는 날 출발 전 (한국 시각)
      if(b && b.leave != null && !go) rows.push(mvLi(b.leave, '🏠 집에서 나서기', '', true));
      of('go').forEach(m => rows.push(moveLi(b && b.leave != null && toMin(m.time) == null ? Object.assign({}, m, { time:`${String(Math.floor(((b.leave % 1440) + 1440) % 1440 / 60)).padStart(2, '0')}:${String(((b.leave % 60) + 60) % 60).padStart(2, '0')}` }) : m, ctx, b && toMin(m.time) == null && b.leave != null ? ['비행기 시각에 맞춰 계산한 나서는 시각'] : [], s)));
      if(b){ rows.push(mvLi(b.at, '🛂 공항 도착 · 체크인·짐 부치기', `국제선 ${fminText(CHECKIN_BEFORE)} 전`, true));
        rows.push(mvLi(b.dep, '✈️ 출발', '탑승권·여권 꺼내 두기', true, flightRowLinks(s, 'out') + docBtns(s, docsOf(s, { flight:'out' })))); } }
    const a = d.arrive; const preRow = d.i === 0 && !!beforeFlight(s.flight);
    if(a){
      rows.push(mvLi(a.at, `✈️ ${esc(a.ap.name)} 도착`, `입국·짐 찾기 약 ${fminText(AFTER_LANDING)}`, false, preRow ? '' : flightRowLinks(s, 'out') + docBtns(s, docsOf(s, { flight:'out' }))));
      if(!of('in').length) rows.push(mvLi(a.at + AFTER_LANDING, `🧳 ${esc(a.ap.name)} → ${esc(ctx.inHotel || '숙소')} · 약 ${fminText(a.transfer)}`, '어림 · 위 \'오가는 길\'에서 어떻게 갈지 정할 수 있어요'));
      if(a.early) warn.push('예약한 차 시각이 입국·짐 찾기(약 1시간)보다 일러요. 비행기가 늦으면 기사님께 꼭 알려 주세요.');
    }
    of('in').forEach(m => rows.push(moveLi(m, ctx, [guessMin(m, a)], s)));
    of('etc').forEach(m => rows.push(moveLi(m, ctx, [], s)));
    bookingRows(bookings(s.vault), d.key, new Set((s.moves || []).map(m => m.id))).forEach(b => rows.push(mvLi(b.time, `${b.icon} ${esc(b.text)} <span class="mvok">예약</span>`, '', false, docBtns(s, docsOf(s, { id:b.id })))));
    if(a && a.cap > 0) rows.push(mvLi(null, `<b>${koTime(a.ready)}쯤부터 다녀요</b>`, '숙소에 짐 맡기는 30분 포함'));
  } else {
    const z = d.depart && d.depart.leave >= 0 ? d.depart : null;
    if(z && !of('out').length) rows.push(mvLi(z.leave, `🧳 <b>숙소에서 공항으로</b> · 약 ${fminText(z.transfer)}`, '짐 찾는 30분 포함해서 그 전까지만 짰어요'));
    of('out').forEach(m => rows.push(moveLi(m, ctx, [guessMin(m, z), z ? '짐 찾는 30분 포함해서 그 전까지만 짰어요' : ''], s)));
    if(z){ const T = departTimes(z);
      rows.push(mvLi(z.at, `✈️ ${esc(T.ap)} 출발${z.fno ? ` · ${esc(z.fno)}` : ''}`, `${koTime(T.rec)}까지 공항 도착 권장(${esc(T.recWhy)})${T.close != null ? ` · 체크인 마감 ${koTime(T.close)}(${esc(T.closeWhy)})` : ''}`, false, flightRowLinks(s, 'back') + docBtns(s, docsOf(s, { flight:'back' })))); }
    if(z && z.late) warn.push('이 시각에 나서면 출발 1시간 30분 전에도 공항에 못 닿을 수 있어요. 더 일찍 나서는 걸 알아보세요.');
    { const ra = z ? toMin(effFlight(s.flight).rarr) : null;   // 오는 편 한국 도착 (한국 시각)
      if(ra != null){ const seg = Object.values(s.fsegs || {}).find(x => x && x.dir === 'back' && x.to); rows.push(mvLi(ra, `🛬 ${esc(seg ? (APT_LIST.find(x => x.code === seg.to) || {}).name || seg.to : '한국')} 도착`, '입국·짐 찾기 뒤 집으로', true)); } }
    of('back').forEach(m => rows.push(moveLi(m, ctx, [], s)));
  }
  return (rows.length ? `<ul class="mvlist">${rows.join('')}</ul>` : '') + warn.map(w => `<p class="warnline">${w}</p>`).join('');
}
// 일정 단계 '오가는 길' 칸: 공항 오가는 네 구간 + 여행 중 이동. 고치는 칸은 누른 줄 아래에
function moveBox(s, P){
  const ctx = moveCtx(s, P); const mv = s.moves || []; const ed = (s.sh || {}).mvEdit;
  const dayOf = key => P.days.find(d => d.key === key);
  const row = (k, m) => { const L = legOf(k); const dd = k === 'etc' && m ? dayOf(m.date) : null; const open = !!m && m.id === ed; const set = !!m && !isEmptyMove(m);
    const sum = set ? `${toMin(m.time) != null ? `${koTime(toMin(m.time))}${L.home ? '(한국)' : ''} · ` : ''}${esc(moveText(m, ctx, minText))}${m.booked ? ' <span class="mvok">예약함</span>' : ''}` : '<span class="fine">아직 안 정했어요</span>';
    return `<li${open ? ' class="on"' : ''}><div><b>${L.icon} ${k === 'etc' ? (dd ? `${dd.i + 1}일차 · ${dd.label}` : '날짜 미정') : L.label}</b><span>${sum}</span></div>${open ? ''
      : `<button type="button" class="ghost small" data-act="${m ? 'mvedit' : 'mvset'}" data-v="${esc(m ? m.id : k)}">${set ? '고치기' : '정하기'}</button>`}</li>${open ? moveForm(s, m, P, ctx) : ''}`; };
  const etc = mv.filter(m => m.k === 'etc').sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.time || '99').localeCompare(String(b.time || '99')));
  return `<div class="box" id="movebox">
    <h2>🚐 오가는 길<small>예약한 차·기차도 일정에 같이</small></h2>
    <ul class="mvset">${STD_LEGS.map(k => row(k, mv.find(m => m.k === k))).join('')}${etc.map(m => row('etc', m)).join('')}</ul>
    <div><button type="button" class="ghost small" data-act="mvadd">＋ 여행 중 이동 더하기</button></div>
    <p class="fine">${REGION.key === 'hksz' ? '예: 홍콩 → 선전 국경 버스, 고속철, 마카오 배, 디즈니 가는 길. ' : '예: 디즈니 셔틀, 신칸센, 하코네 버스. '}넣은 이동은 날짜 카드·오늘 화면·폰 캘린더에 같이 보여요.</p>
    <p class="fine">예약번호·바우처는 여기 말고 보관함(🚆 교통)에 넣으세요. 여기 적은 건 함께 짜는 가족에게도 보여요.</p>
    <p class="fine">공항버스·기차·배를 고르면 그날 운행 시간을 보는 공식 누리집 바로가기가 붙어요(주소 확인 ${TT_CHECKED}). 구글 지도 경로를 누르면 적은 출발·도착 이름이 구글로 가요.</p>
  </div>`;
}
function moveForm(s, m, P, ctx){
  const L = legOf(m.k); const ph = moveEnds({ k:m.k }, ctx); const D = P.days; const last = D[D.length - 1];
  const defMin = m.k === 'in' && D[0] && D[0].arrive ? D[0].arrive.transfer : m.k === 'out' && last && last.depart ? last.depart.transfer : '';
  return `<li class="mvform">
    ${(L => L.length ? `<div class="ways"><p class="fine"><b>추천 방법</b> · 누르면 이걸로 정해요 (예약했으면 아래 '예약했어요'도)</p>
      <ul class="waylist">${L.map((x, i) => { const h = MOVE_HOW.find(y => y.k === x.how) || {}; const on = m.how === x.how;
        return `<li class="way${on ? ' on' : ''}"><div><b>${h.icon || ''} ${esc(x.title)}</b><span class="fine">${esc(x.text)}</span>${x.link ? `<a class="link" href="${esc(x.link)}" target="_blank" rel="noopener noreferrer">공식 안내 ↗</a>` : ''}</div><button type="button" class="${on ? 'primary' : 'ghost'} small" data-act="mvway" data-v="${i}">${on ? '✓ 고름' : '이걸로'}</button></li>`; }).join('')}</ul></div>` : '')(airportWays(m.k, wayWhere(s, P, m.k)))}
    ${(W => { const chips = `<div class="chips">${MOVE_HOW.map(h => chip('mvhow', h.k, `${h.icon} ${h.label}`, m.how === h.k)).join('')}</div>`;
      return W.length ? `<details class="more"${m.how && !W.some(x => x.how === m.how) ? ' open' : ''}><summary>다른 방법으로 가요 (버스·지하철·배 등)</summary>${chips}</details>` : `<p class="fine">어떻게 가요?</p>${chips}`; })(airportWays(m.k, wayWhere(s, P, m.k)))}
    ${(tt => tt ? `<div class="mvttbox"><p class="fine">${(d => d ? `${d.i + 1}일차 ${d.label}` : '그날')(D.find(d => d.key === moveDate(s, m)))} 운행 시간은 아래에서 날짜를 골라 확인하세요. 시간표는 바뀔 수 있으니 전날 한 번 더 보세요.</p>${tt}</div>` : '')(ttLinks(s, m))}
    ${parkPanel(s, m)}${busPanel(s, m)}
    ${m.k === 'etc' ? `<label class="shlabel" for="mvdate">날짜<select id="mvdate" data-mv="date">${D.map(d => `<option value="${d.key}"${m.date === d.key ? ' selected' : ''}>${d.i + 1}일차 · ${d.label}</option>`).join('')}</select></label>` : ''}
    <div class="dates">
      <label for="mvtime">${L.timeLabel}${L.home ? ' (한국 시각)' : ''}<input id="mvtime" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(m.time || '')}" data-mv="time"></label>
      <label for="mvmin">걸리는 시간(분)<input id="mvmin" type="number" inputmode="numeric" min="0" max="1440" step="5" value="${moveMin(m) || ''}" placeholder="${defMin ? `어림 ${defMin}` : '예: 60'}" data-mv="min"></label>
    </div>
    <div class="dates">
      <label for="mvfrom">출발<input id="mvfrom" type="text" maxlength="40" value="${esc(m.from || '')}" placeholder="${esc(ph.from)}" data-mv="from"></label>
      <label for="mvto">도착<input id="mvto" type="text" maxlength="40" value="${esc(m.to || '')}" placeholder="${esc(ph.to)}" data-mv="to"></label>
    </div>
    <label class="chk"><input type="checkbox" data-mv="booked"${m.booked ? ' checked' : ''}> 예약했어요</label>
    <label class="shlabel" for="mvnote">메모<input id="mvnote" type="text" maxlength="80" value="${esc(m.note || '')}" placeholder="${m.k === 'in' ? '예: 도착층 A출구 앞에서 기사님 대기' : '예: 타는 곳, 짐 개수'}" data-mv="note"></label>
    ${m.k === 'in' || m.k === 'out' ? `<p class="fine">${s.flight && (s.flight.arr || s.flight.dep) ? '시각·걸리는 시간을 넣으면 그날 다닐 시간을 이 값으로 다시 계산해요.' : '여행지 단계에서 비행기 시간도 넣으면 그날 다닐 시간을 이 값에 맞춰 줘요.'}</p>` : ''}
    <div class="pfoot"><button type="button" class="primary small" data-act="mvdone">완료</button>${m.booked ? `<button type="button" class="ghost small" data-act="mvvault" data-v="${esc(m.id)}">🎫 바우처 보관함에 넣기</button>` : ''}<button type="button" class="link" data-act="mvdel" data-v="${esc(m.id)}">지우기</button></div>
  </li>`;
}

/* Step 6 · 일정 */
// 두 곳 사이 수단별 이동 시간 (v0.97.0, js/pairtime.js): 그날 숙소·장소 + 다른 날 담은 곳 중 두 곳을 골라 걷기·지하철·택시 어림
function pairPts(s, P, d){
  const pts = []; const st = d.start || d.from; const ll = p => p && Number.isFinite(+p.lat) && Number.isFinite(+p.lng);
  if(ll(st)) pts.push({ v:'h:from', label:`🏨 ${d.start && d.start !== d.from ? '새 숙소' : '숙소'} · ${st.name || '숙소'}`, base:true, p:st });
  (d.full ? [d.full] : d.items).filter(ll).forEach((p, j) => pts.push({ v:p.id, label:`${d.full ? '' : `${j + 1}. `}${p.name}`, p }));
  if(ll(d.to) && st && d.to.name !== st.name) pts.push({ v:'h:to', label:`🏨 오늘 밤 숙소 · ${d.to.name}`, base:true, p:d.to });
  const here = new Set(pts.map(x => x.v));
  allPlaces(s).filter(p => s.picked[p.id] && !here.has(p.id) && ll(p)).forEach(p => pts.push({ v:p.id, label:p.name, group:'다른 날·담아 둔 곳', p }));
  return pts;
}
function pairBox(s, P, d){
  if(!((s.sh || {}).pairOpen || {})[d.key]) return '';
  const pts = pairPts(s, P, d); if(pts.length < 2) return '<div class="pairbox"><p class="fine">고를 곳이 두 곳 넘게 있어야 해요.</p></div>';
  const sel = pairDefaults(pts, ((s.sh || {}).pair || {})[d.key]); const A = pts.find(x => x.v === sel.a), B = pts.find(x => x.v === sel.b);
  return `<div class="pairbox"><p class="pairtitle">⏱ 두 곳 사이 이동 시간</p><div class="pairhead">${pairSelect('출발', `data-pair="${esc(d.key)}|a"`, pts, sel.a)}
    <button type="button" class="ghost small pairswap" data-act="pairswap" data-v="${esc(d.key)}|${esc(sel.a)}|${esc(sel.b)}" aria-label="출발과 도착 바꾸기">⇄</button>
    ${pairSelect('도착', `data-pair="${esc(d.key)}|b"`, pts, sel.b)}</div>${pairResult(s, A && A.p, B && B.p)}</div>`;
}
// 일정 카드의 시각 (v0.96.0): 정한 시각은 '⏰ 11:00 시작', 아니면 '09:40쯤'(어림). 늦으면 lateLine
const timeTag = x => !x ? '' : x.fixed != null ? `⏰ ${koTime(x.fixed)} 시작 · ` : `${koTime(x.start)}쯤 · `;
const lateLine = x => x && x.late ? `<p class="warnline">앞 일정 때문에 정한 시각(${koTime(x.fixed)})보다 약 ${minText(x.late)} 늦게 닿아요. 순서를 바꾸거나 앞 곳을 다른 날로 옮겨 보세요.</p>` : '';
// 순서·시각 정하기 (logic.js moveInDay·setPlaceTime): ▲▼, 시작 시각 칸, 지우기
function ordCtl(s, d, p, j){
  const n = d.full ? 1 : d.items.length; const v = (s.ptime || {})[p.id] || '';
  const mv = (dir, txt, off, lab) => `<button type="button" class="ghost small" data-act="pord" data-v="${esc(p.id)}|${d.i}|${dir}"${off ? ' disabled' : ''} aria-label="${esc(p.name)} ${lab}">${txt}</button>`;
  return `<div class="ordctl">${d.full ? '' : mv(-1, '▲', j === 0, '앞으로') + mv(1, '▼', j >= n - 1, '뒤로')}
    <label>시작 시각 <input type="time" data-ptime="${esc(p.id)}" value="${esc(v)}" step="300"></label>${v ? `<button type="button" class="link" data-act="ptimeclr" data-v="${esc(p.id)}">시각 지우기</button>` : ''}</div>`;
}
function moveSelect(p, days, cur){
  const opts = [`<option value="">자동</option>`]
    .concat(days.filter(d => !d.full && !d.locked).map(d => `<option value="${d.i}"${cur === d.i ? ' selected' : ''}>${d.i+1}일차로</option>`))
    .concat([`<option value="-1"${cur === -1 ? ' selected' : ''}>빼두기</option>`]);
  return `<select data-move="${esc(p.id)}" aria-label="${esc(p.name)} 날짜 옮기기">${opts.join('')}</select>`;
}

// 여행 기간에 열리는 행사 (지역 데이터 EVENTS 중 여행 날짜·도시와 겹치는 것, logic.js tripEvents)
function eventsBox(s, P, list){
  if(!list.length) return '';
  const when = x => x.whole ? '여행 내내' : x.days.map(i => P.days[i].label).join(', ');
  const two = tripCities(s).length > 1;
  return `<div class="box" id="evbox">
    <h2>🎄 여행 기간에 열리는 행사</h2>
    <ul class="stops evlist">${list.map(x => { const e = x.e; const p = e.place ? allPlaces(s).find(q => q.id === e.place) : null; const on = p && !!s.picked[p.id];
      return `<li><div class="sbody"><b>${esc(e.name)}</b>
        <span>${two && e.city ? CITY_KO[e.city] + ' · ' : ''}${esc(when(x))}${e.tbc ? ' · 날짜·시간은 발표 전이에요' : ''}${e.time ? ' · ' + esc(e.time) : ''}</span>
        ${e.where || p ? `<span>${esc(e.where || p.name)}${e.fee ? ' · ' + esc(e.fee) : ''}</span>` : e.fee ? `<span>${esc(e.fee)}</span>` : ''}
        ${e.note ? `<span>${esc(e.note)}</span>` : ''}
        ${p ? `<button type="button" class="link" data-act="pick" data-v="${esc(p.id)}" aria-pressed="${on}">${on ? '✓ ' + esc(p.name) + ' 담았어요' : esc(p.name) + ' 담기'}</button>` : ''}</div></li>`; }).join('')}</ul>
    <p class="fine">발표된 내용을 모았어요. 행사는 바뀌기 쉬우니 가기 전에 공식 누리집에서 한 번 더 확인하세요.</p>
  </div>`;
}

export function vPlan(s){
  const P = plan(s);
  if(!P.days.length) return `<section class="step">
    <p class="eyebrow">Step 6 · 일정</p>
    <h1>날짜별 일정 초안</h1>
    <div class="box tip"><p>여행 날짜를 먼저 정해 주세요. 날짜가 있어야 하루씩 나눠서 일정을 짤 수 있어요.</p><div><button type="button" class="ghost small" data-act="go" data-v="1">날짜 정하러 가기</button></div></div>
  </section>`;
  const anyItems = P.days.some(d => d.full || d.items.length); const split = isSplitStay(s, P.days); const mctx = moveCtx(s, P); const EV = tripEvents(s, P.days);
  return `<section class="step">
    <p class="eyebrow">Step 6 · 일정</p>
    <h1>날짜별 일정 초안</h1>
    <p class="lead">${split
      ? `밤마다 자는 곳을 기준으로, 가까운 곳끼리 같은 날에 묶었어요.${REGION.key === 'hksz' ? ' 국경을 오가지 않게 그날 자는 도시의 장소를 먼저 넣어요.' : ''}${buildDays(s).slice(0, -1).some(d => !(s.nights || {})[d.key] && autoNight(s, d.key)) ? ' 아직 정하지 않은 밤은 숙소 동네 단계의 나눠 자기 추천대로 계산했어요.' : ''}`
      : `${esc(P.hotel.name)}에 묵는 기준으로, 가까운 곳끼리 같은 날에 묶었어요.${s.hotelArea || P.hotel.cand ? '' : ' 숙소 동네를 아직 안 정해서 1순위 동네로 계산했어요.'}`}</p>
    ${infoNote(true)}
    ${(U => U.length ? `<p class="warnline">담은 곳 ${U.length}곳을 일정에 못 넣었어요: ${esc(U.slice(0, 3).map(u => u.p.name).join(', '))}${U.length > 3 ? ' …' : ''} · <button type="button" class="link" data-act="jump" data-v="unbox">보러 가기 ↓</button></p>` : '')(P.unassigned.filter(u => u.why !== '직접 빼둔 곳'))}
    <div><button type="button" class="ghost small" data-act="replan">손으로 옮긴 것 지우고 다시 짜기</button></div>
    ${whoBox(s, 'plan')}
    ${mapSVG('plan', s, P)}
    ${moveBox(s, P)}
    ${(sh => sh.total ? `<p class="fine">${sh.skip > 0 ? '하루 종일 가는 곳을 뺀 ' : '담은 곳 '}${sh.total}곳 중 실내는 ${sh.indoor}곳이에요. 날짜마다 '☔ 비 오면?'을 누르면 가까운 실내 장소로 바꿀 수 있어요.</p>` : '')(indoorShare(s))}
    ${P.days.map(d => { const col = DAY_COLORS[d.i % DAY_COLORS.length]; const pct = d.cap ? Math.min(100, d.used / d.cap * 100) : 0;
      const T = dayTrips(d, P.hotel); const ML = mealLabels(d); const mvMin = d.cross ? 0 : etcMinutes(s, d.key);   // 숙소 옮기며 국경 넘는 날은 이미 2시간 뺐음
      const tight = !d.full && (T.travelMin || mvMin) && d.used + (T.travelMin + mvMin) / 60 > d.cap + 1 + (d.cross && !d.start ? 2 : 0);   // 하루 끝은 다닐 시간 + 2시간 30분(js/flight.js dayEnd): 식사 1시간 30분을 빼면 이동 여유 1시간. 국경 넘는 날은 뺀 2시간이 이동 시간(국경 구간)에도 들어 있어 두 번 세지 않게
      const TM = s.pace && (d.full || d.items.length) ? new Map(dayTimes(s, d).map(x => [x.p.id, x])) : new Map();   // 어림 시각·정한 시각 (js/ics.js dayTimes)
      const ed = !!((s.sh || {}).ordEd || {})[d.key];   // '순서·시각 정하기'를 연 날
      const back = d.start && d.cross ? d.items.filter(p => { const c = placeCity(p); return c && c !== (AREAS[d.to && (d.to.key || d.to.area)] || {}).city; }) : [];   // 짐을 먼저 옮기는데 떠나온 도시 장소가 남아 있음
      const body = d.full
        ? `<div class="fullday${whoDim(s, d.full)}"><b>${esc(d.full.name)}</b>${whoTag(s, d.full)}<span>${(x => x && x.fixed != null ? `⏰ ${koTime(x.start)} 시작 · ` : '')(TM.get(d.full.id))}하루 종일 · ${esc(d.full.note || '')}</span>${ed ? ordCtl(s, d, d.full, 0) : ''}${goLink(s, d.from, d.full, `숙소에서 ${T.legs[0] ? `약 ${minText(T.legs[0].min)} · ${esc(T.legs[0].mode)} · ` : ''}길찾기`, 'link')}${docBtns(s, docsOf(s, { place:d.full.id }))}${closedOn(d.full, d) ? '<p class="warnline">이날은 쉬는 날이에요. 다른 날로 옮겨 주세요.</p>' : (d.wd === 0 || d.wd === 6) ? '<p class="warnline">주말이라 많이 붐벼요. 평일로 옮길 수 있으면 옮겨 보세요.</p>' : ''}</div>${mealsNear(s, d)}`
        : d.items.length
          ? `<ol class="stops">${d.items.map((p, j) => { const cl = closedOn(p, d);
              const prev = j ? d.items[j-1] : (d.start || d.from);
              return `<li${whoDim(s, p) ? ' class="whodim"' : ''}><span class="num">${j+1}</span><div class="sbody"><b>${d.main && d.main.id === p.id ? '🎯 ' : ''}${ML[p.id] ? '🍴 ' : ''}${esc(p.name)}</b><span>${timeTag(TM.get(p.id))}${ML[p.id] ? `${ML[p.id]} · ` : ''}${esc(AREAS[p.area].name)} · 약 ${hrText(p.hours)}${cl ? ` · <span class="closed">이날 휴무예요</span>` : ''}</span>${goLink(s, prev, p, `${j ? '앞 장소에서' : '숙소에서'} ${T.legs[j] ? `약 ${minText(T.legs[j].min)} · ${esc(T.legs[j].mode)} · ` : ''}길찾기`, 'link')}${lateLine(TM.get(p.id))}${ed ? ordCtl(s, d, p, j) : ''}${docBtns(s, docsOf(s, { place:p.id }))}${voteBar(s, p)}</div>${d.locked ? '' : moveSelect(p, P.days, s.assign[p.id])}</li>`; }).join('')}</ol>`
          : `<p class="empty">${d.kind === 'arrive' ? '도착해서 짐 풀고 숙소 근처를 가볍게 걷기 좋은 날이에요.' : d.kind === 'depart' ? departLine(d) : '아직 비어 있어요. 장소를 더 담거나 쉬는 날로 두세요.'}</p>`;
      return `<article class="day${d.locked ? ' locked' : ''}" style="--day:${col}">
        <header>${badge(d.i)}<div><h3>${d.i+1}일차 · ${d.label}${d.locked ? ' <span class="lockb">🔒 확정</span>' : ''}</h3><p>${d.full || d.cap > 0 || d.used > 0 || (!d.arrive && !d.depart) ? `${kindLabel(d.kind)} · ` : ''}${d.full ? '하루 종일' : d.cap > 0 || d.used > 0 ? `${hrText(d.used)} / 약 ${hrText(d.cap)}` : d.arrive ? '도착해서 쉬는 날' : d.depart ? '짐 싸고 공항 가는 날' : '쉬는 날'}${T.travelMin ? ` · 이동 약 ${minText(T.travelMin)}` : ''}${(r => r ? ` · 예보 ${esc(r.text || '')}${probText(r) ? `${r.psr ? ' · ' : ' '}${esc(probText(r))}` : ''}` : '')(dayRain(wxOf(s, P), ymdStr(d.date)))}</p></div></header>
        ${tight ? `<p class="warnline">이동까지 넣으면 약 ${minText(Math.round(d.used * 60 + T.travelMin + mvMin))}이라 하루가 빠듯해요. 한 곳을 다른 날로 옮겨 보세요.</p>` : ''}
        ${back.length ? `<p class="warnline">짐을 먼저 옮기는 날이라 새 숙소(${esc(d.to.name)}) 쪽에서 다녀요. 국경 건너편 장소: ${esc(back.slice(0, 2).map(p => p.name).join(', '))}${back.length > 2 ? ` 등 ${back.length}곳` : ''} — 다른 날로 옮기거나 짐 옮기는 방법을 바꿔 보세요.</p>` : ''}
        ${crowdWarn(s, d)}
        ${mainRow(s, d)}
        ${mainMapBox(s, P, d)}
        ${dayMoves(s, d, mctx, 'start')}
        ${(ci => borderBox(s, d.key, ci) + crossLate(s, d, ci))(crossInfo(s, d, T))}
        ${split ? `<p class="fine">🏨 ${d.from.name !== d.to.name ? `🧳 숙소 옮기는 날: ${esc(d.from.name)} → ${esc(d.to.name)}${d.cross ? ' · 짐 옮기고 국경 넘는 2시간을 빼고 짰어요' : ''}` : `${esc(d.to.name)}`}</p>` : ''}
        ${split ? bagBox(s, d) : ''}
        ${ed ? `<p class="fine ordhint">▲▼로 순서를 바꾸면 그 순서 그대로 오늘 하루·구글 지도·달력에 써요. 예약·입장 시각이 있는 곳은 시작 시각을 넣으세요. 바꾼 곳은 이날에 고정돼요.${d.manual ? ' <button type="button" class="link" data-act="pordreset" data-v="' + esc(d.key) + '">앱이 정한 순서로 되돌리기</button>' : ''}</p>` : d.manual ? '<p class="fine">↕ 손으로 정한 순서예요.</p>' : ''}
        ${body}
        ${d.main ? mainNear(s, P, d) : ''}
        ${dayEvents(s, d, EV).map(e => `<p class="fine">🎄 이날 행사: ${esc(e.name)}${e.time ? ' · ' + esc(e.time) : ''}</p>`).join('')}
        ${dayMoves(s, d, mctx, 'end')}
        ${itcLine(s, d)}
        ${rainBox(s, P, d)}
        <div class="tacts"><button type="button" class="link" data-act="tfood" data-v="${d.i}">🍜 이날 점심·저녁 식당 찾기</button>${d.full || d.items.length ? `<button type="button" class="link" data-act="gday" data-v="${d.i}">🌐 구글 지도로 보기</button><button type="button" class="link" data-act="ordedit" data-v="${esc(d.key)}" aria-expanded="${ed}">${ed ? '✓ 순서·시각 정하기 닫기' : '↕ 순서·시각 정하기'}</button>${(op => `<button type="button" class="link" data-act="pairopen" data-v="${esc(d.key)}" aria-expanded="${op}">${op ? '✓ 두 곳 사이 시간 닫기' : '⏱ 두 곳 사이 이동 시간'}</button>`)(!!((s.sh || {}).pairOpen || {})[d.key])}` : ''}${d.full || d.items.length ? (d.locked
          ? `<button type="button" class="link" data-act="dunlock" data-v="${d.i}">확정 풀기</button>` : `<button type="button" class="link" data-act="dlock" data-v="${d.i}">🔒 이날 확정</button>`) : ''}</div>
        ${pairBox(s, P, d)}
        ${d.locked ? `<p class="fine">확정한 날이에요. 다시 짜기·비 오는 날 바꾸기·다른 장소 자동 배치가 이날을 바꾸지 않아요.${s.shareId ? ' 함께 짜는 가족에게도 확정으로 보여요.' : ''}</p>` : ''}
        ${d.full ? '' : `<div class="meter${d.used > d.cap ? ' over' : ''}"><span style="width:${pct}%"></span></div>`}
      </article>`; }).join('')}
    ${eventsBox(s, P, EV)}
    ${REGION.key === 'tokyo' ? transitBox(s, P) : ''}
    ${gsaveBox(s, P)}
    <div class="box" id="sendbox">
      <h2>💬 가족에게 일정 보내기</h2>
      <p class="fine">날짜별 오가는 길·비행기·장소·숙소를 글 하나로 정리해서 단톡방 등에 보내요. 함께 짜기를 안 쓰는 가족(부모님 등)에게 좋아요. 예약번호는 안 넣어요.</p>
      <div class="pfoot"><button type="button" class="primary small" data-act="plansend">일정 글로 보내기</button></div>
    </div>
    ${anyItems ? `<div class="box" id="icsbox">
      <h2>📅 폰 캘린더에 넣기</h2>
      <p class="fine">날짜별 일정·비행기·보관함 예약을 폰 캘린더에 넣어요. 첫 장소 30분 전, 공항 가기 1시간 전 같은 <b>알림을 폰 캘린더가 울려 줘요</b>(인터넷 없어도 돼요). 시각은 어림이에요.</p>
      <div class="pfoot"><button type="button" class="primary small" data-act="icsshare">캘린더 앱으로 보내기</button><button type="button" class="ghost small" data-act="icsfile">파일로 받기</button></div>
      <details class="more"><summary>넣는 법·주의</summary><ul class="fine">
        <li>삼성 캘린더: '캘린더 앱으로 보내기'에서 캘린더를 고르거나, 받은 파일을 열고 저장을 누르세요.</li>
        <li>구글 캘린더: 폰 앱은 파일을 못 읽어요. PC에서 calendar.google.com → 설정 → 가져오기로 넣으세요.</li>
        <li>일정을 바꾼 뒤 다시 넣으면 겹쳐 보여요. 전에 넣은 '트립노선' 일정을 지우고 넣으세요.</li>
        <li>예약번호·QR은 넣지 않아요. 보관함에서 보세요.</li>
      </ul></details>
    </div>` : ''}
    ${P.unassigned.length ? `<div class="box" id="unbox"><h2>아직 일정에 못 넣은 곳</h2><ol class="stops">${P.unassigned.map(u => `<li><span class="num" style="--day:var(--muted)">·</span><div class="sbody"><b>${esc(u.p.name)}</b><span>${esc(u.why)}</span></div>${u.p.full ? '' : moveSelect(u.p, P.days, s.assign[u.p.id])}</li>`).join('')}</ol></div>` : ''}
    ${anyItems ? `<p class="fine">이동 시간은 직선거리로 어림한 값이에요(${REGION.key === 'tokyo' ? '구글은 일본 대중교통 경로를 다른 앱에 주지 않아요' : '국경을 넘는 구간은 출입국 시간을 더했어요'}). 정확한 시간·노선은 길찾기를 눌러 구글 지도에서 보세요.</p>` : '<p class="empty">담은 장소가 없어요. 장소 담기 단계에서 몇 곳을 담아 주세요.</p>'}
  </section>`;
}

/* 이날의 메인 (v0.91.0, js/daymain.js): 메인을 고르면 그 근처 담은 곳이 그날로 모이고, 근처 추천·가족 식당을 더 담을 수 있음 */
function mainRow(s, d){
  if(!d.full && !(d.cap > 0) && !d.items.length) return '';   // 도착·출발만 하는 날
  const cur = (s.dmain || {})[d.key] || ''; const list = mainChoices(s, d); if(!list.length && !cur) return '';
  const opts = `<option value="">메인 없이 (자동으로 묶기)</option>` + list.map(p => `<option value="${esc(p.id)}"${p.id === cur ? ' selected' : ''}>${s.must[p.id] ? '⭐ ' : ''}${esc(p.name)}${p.full ? ' (하루 종일)' : ''}</option>`).join('');
  return `<label class="mainrow"><span>🎯 이날의 메인</span><select data-dmain="${esc(d.key)}" aria-label="${d.i + 1}일차 메인">${opts}</select></label>
    ${cur && !d.main ? '<p class="fine">메인으로 고른 곳을 이날 넣지 못했어요(이날 하루 종일 쓰는 곳이 있거나 다른 날에 이미 메인으로 정해져 있어요).</p>'
      : d.main && !cur ? '' : d.main ? `<p class="fine">${esc(d.main.name)} ${d.full ? '근처에 담아 둔 먹을 곳을 이날 붙여 보여 드려요.' : `${NEAR_MAIN_TEXT} 안에 담아 둔 곳을 이날로 모았어요.`}</p>` : ''}
    ${d.main && hasLL(d.main) ? (o => `<div class="mmapbtn"><button type="button" class="ghost small" data-act="mmap" data-v="${esc(d.key)}" aria-expanded="${o}">🗺 메인 주변 지도 ${o ? '접기' : '보기'}</button></div>`)(!!((s.sh || {}).mmap || {})[d.key]) : ''}`;
}
const hasLL = p => p && p.lat != null && p.lng != null && Number.isFinite(+p.lat) && Number.isFinite(+p.lng);
/* 메인 주변 지도 (v0.94.0, js/map.js mainMapSVG): 메인을 가운데 두고 근처 동네까지 약도로. 점을 누르면 아래에 이름·거리와 '이날로'·'이날 담기'
   (하루 종일 메인 날이면 먹을 곳만 — nearMain과 같음). 구글 지도로 보는 일정은 gday(gmap.js 하루 보기) */
function mainMapBox(s, P, d){
  if(!d.main || !hasLL(d.main) || !((s.sh || {}).mmap || {})[d.key]) return '';
  const N = nearMain(s, P, d, MAIN_MAP_KM * 1.3, Infinity); if(!N) return '';
  const sel = ((s.sh || {}).mmSel || {})[d.key] || ''; const o = N.other.concat(N.recs).find(x => x.p.id === sel);
  const on = o && s.picked[o.p.id]; const area = o && AREAS[o.p.area];
  const info = o
    ? `<div class="mmsel"><div class="sbody"><b>${esc(o.p.name)}</b><span>${on ? (o.day != null ? `지금 ${o.day + 1}일차` : '아직 날짜 없음') : `${esc(kindName(o.p.kind || '장소'))} · 아직 안 담음`} · 메인에서 ${esc(distText(o.km))}${area ? ` · ${esc(area.name)}` : ''}</span></div>`
      + `<button type="button" class="ghost small" data-act="${on ? 'mainpull' : 'mainadd'}" data-v="${esc(o.p.id)}|${d.i}">${on ? '이날로' : '이날 담기'}</button></div>`
    : `<p class="fine">${N.other.length + N.recs.length ? `점을 누르면 이름이 보이고 바로 이날로 옮기거나 담을 수 있어요.${d.full ? ' 하루 종일 쓰는 날이라 먹을 곳만 보여요.' : ''}` : '이 근처에 더 담을 만한 곳이 없어요.'}</p>`;
  return `<div class="mmap">${mainMapSVG(s, d, N, o ? sel : '')}${info}<div class="pfoot"><button type="button" class="ghost small" data-act="gday" data-v="${d.i}">🌐 구글 지도에 겹쳐 보기</button></div></div>`;
}
const NEAR_MAIN_TEXT = '2.5km';
// 하루 종일 메인(디즈니 등) 날: 그 근처에 담아 둔 먹을 곳 (일정 시간에는 안 넣음)
function mealsNear(s, d){
  if(!d.meals || !d.meals.length) return '';
  return `<div class="mealsnear"><p class="fine">🍴 <b>${esc(d.full.name)}</b> 가는 날 먹을 곳 ${d.meals.length}곳 · 하루 종일 일정이라 시간에는 안 넣어요</p>
    <ul class="implist flist">${d.meals.map(p => `<li class="imp"><div class="sbody"><b>${esc(p.name)}</b><span>${esc(distText(dist(d.full, p)))}${grBit(p.id)}</span>
      <span class="lacts">${goLink(s, d.full, p, `${esc(d.full.name)}에서 길찾기`, 'link')}</span></div></li>`).join('')}</ul></div>`;
}
// 메인 근처 더 담기: 다른 날에 있는 근처 담은 곳 [이날로], 안 담은 근처 추천 [이날 담기], 근처 가족 식당, 근처 지도
function mainNear(s, P, d){
  const N = nearMain(s, P, d); if(!N) return '';
  const eats = eatsNear(EATS.filter(e => !N.other.some(o => o.p.id === e.id)), d.main, { km:1.5, limit:5 });   // 이미 담아 위 목록에 있는 식당은 빼고
  const what = d.full ? '먹을 곳' : '곳';
  const li = (o, act, label, sub) => `<li class="imp"><div class="sbody"><b>${esc(o.p.name)}</b><span>${sub} · ${esc(distText(o.km))}${grBit(o.p.id)}</span></div><button type="button" class="ghost small" data-act="${act}" data-v="${esc(o.p.id)}|${d.i}">${label}</button></li>`;
  const n = N.other.length + N.recs.length + eats.length;
  return `<details class="more mainnear" data-k="${esc(d.key)}"${((s.sh || {}).mainOpen || {})[d.key] ? ' open' : ''}><summary>🎯 ${esc(d.main.name)} 근처 ${NEAR_MAIN_TEXT} · 더 담기${n ? ` ${n}곳` : ''}</summary>
    ${N.other.length ? `<p class="fine"><b>다른 날에 담아 둔 근처 ${what}</b></p><ul class="implist">${N.other.map(o => li(o, 'mainpull', '이날로', o.day != null ? `지금 ${o.day + 1}일차` : '아직 날짜 없음')).join('')}</ul>` : ''}
    ${N.recs.length ? `<p class="fine"><b>근처 추천 ${what} (아직 안 담음)</b></p><ul class="implist">${N.recs.map(o => li(o, 'mainadd', '이날 담기', esc(kindName(o.p.kind)))).join('')}</ul>` : ''}
    ${eats.length ? `<p class="fine"><b>🍜 근처 가족 식당</b> · 이름을 누르면 메뉴·지도가 펼쳐져요. '이날 담기'를 누르면 ${d.full ? '이날 먹을 곳으로' : '이날 점심·저녁 자리에'} 넣어요</p><ul class="implist flist">${eats.map(e => eatRow(s, e, { d })).join('')}</ul>` : ''}
    ${n ? '' : `<p class="fine">메인 ${NEAR_MAIN_TEXT} 안에 더 담을 만한 곳이 없어요.</p>`}
    <div class="pfoot"><button type="button" class="ghost small" data-act="mapday" data-v="${d.i}">🗺 메인 근처 지도로 보기 (구글 평점도)</button></div>
  </details>`;
}

/* Step 7 · 준비물 (함께 짜기 여행이면 가족이 같이 체크) */
export function vPack(s){
  const sh = s.sh || {}; const shared = !!(s.shareId && sh.trip);
  const sugg = suggestPacking(s, s.wx); const miss = bulkSuggestions(s.pack, sugg); const appMiss = missingSuggestions(s.pack, sugg).filter(x => x.c === 'app');
  const whyOf = it => (it.src && (sugg.find(x => x.key === it.src) || {}).why) || '';
  const v = packView(s.pack, s.pfilter); const party = partyOf(s);
  const m = s.start ? +s.start.slice(5, 7) : null;
  const ctx = [m ? `${m}월` : '', CITY_NAME[s.city] || '', s.who ? partyText(s) : ''].filter(Boolean).join(' · ');
  const pct = v.total ? Math.round(v.done / v.total * 100) : 0;
  const filters = [['all', '전체'], ['left', '남은 것'], ['common', '공용']].concat(party.length > 1 ? party.map(p => [p.id, `${p.name} 짐`]) : []);
  const preview = PACK_CATS.map(c => ({ c, xs:miss.filter(x => x.c === c.key) })).filter(g => g.xs.length);
  return `<section class="step">
    <p class="eyebrow">Step 7 · 준비물</p>
    <h1>준비물 체크리스트</h1>
    <p class="lead">${ctx ? `${esc(ctx)}에 맞춰 골랐어요. ` : ''}누구 짐인지 나누고 챙긴 것을 체크해요.</p>
    ${prepBox(s, 'pack')}
    <div class="box tip"><p>${shared ? '함께 짜는 여행이라 <b>준비물도 참여자 모두와 공유</b>돼요. 누가 체크해도 모두의 화면에 바로 보여요.' : '지금은 <b>이 기기에만</b> 저장돼요. 가족과 같이 체크하려면 오른쪽 위 \'함께 짜기\'로 여행을 공유해 주세요.'}${s.wx && s.wx.climate ? '' : ' 여행지 단계에서 날씨를 받으면 옷차림 추천이 더 정확해져요.'}</p></div>
    ${!v.total ? `<div class="box">
      <h2>추천 준비물<small>${miss.length}개</small></h2>
      <ul class="pkprev">${preview.map(g => `<li><b>${g.c.icon} ${esc(g.c.label)}</b><span>${g.xs.map(x => esc(x.t)).join(' · ')}</span></li>`).join('')}</ul>
      <div class="pfoot"><button type="button" class="primary small" data-act="pkseed"${miss.length ? '' : ' disabled'}>추천 ${miss.length}개 한 번에 담기</button></div>
      <p class="fine">담은 뒤에 필요 없는 건 빼고, 빠진 건 아래에서 직접 더할 수 있어요.</p>
    </div>` : `<div class="box">
      <h2>챙긴 것<small>${v.done}/${v.total}</small></h2>
      <div class="meter"><span style="width:${pct}%"></span></div>
      <div class="chips" role="group" aria-label="준비물 거르기">${filters.map(([k, l]) => chip('pkfilter', k, esc(l), (s.pfilter || 'all') === k)).join('')}</div>
    </div>
    ${v.groups.length ? v.groups.map(g => `<h2 class="vday">${g.cat.icon} ${esc(g.cat.label)}<small>${g.items.length}개 중 ${g.items.filter(x => x.done).length}개 챙김</small></h2>
      <ul class="plist">${g.items.map(it => `<li class="${it.done ? 'done' : ''}">
        <button type="button" class="tchk" data-act="pkchk" data-v="${esc(it.id)}" aria-pressed="${!!it.done}" aria-label="${esc(it.t)} 챙김">✓</button>
        <div class="sbody"><b>${esc(it.t)}</b>${whyOf(it) ? `<span>${esc(whyOf(it))}</span>` : ''}${it.done && it.doneBy ? `<span class="pkby">${esc(it.doneBy)} 챙김</span>` : ''}${packApp(s, it.src)}
          <span class="pkrow"><select data-pkwho="${esc(it.id)}" aria-label="${esc(it.t)} 누구 짐">${[['', '공용']].concat(party.map(p => [p.id, p.name])).map(([k, l]) => `<option value="${esc(k)}"${(it.who || '') === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>
          <button type="button" class="link" data-act="pkdel" data-v="${esc(it.id)}">빼기</button></span></div>
      </li>`).join('')}</ul>`).join('') : '<p class="empty">이 조건에 맞는 준비물이 없어요.</p>'}`}
    <form class="box" id="packform" autocomplete="off">
      <h2>직접 더하기</h2>
      <div class="lline"><input id="pkin" type="text" maxlength="200" enterkeyhint="done" placeholder="예: 수영복, 머리끈 (쉼표로 여러 개)" aria-label="준비물 직접 더하기"><button type="submit" class="primary small">더하기</button></div>
      <p class="fine">이름을 보고 분류를 알아서 정해요.</p>
    </form>
    ${v.total && miss.length ? `<div class="box">
      <h2>더 챙길 만한 것<small>${miss.length}개</small></h2>
      <ul class="implist">${miss.map(x => `<li class="imp"><div class="sbody"><b>${packCatOf(x.c).icon} ${esc(x.t)}</b>${x.why ? `<span>${esc(x.why)}</span>` : ''}</div><button type="button" class="ghost small" data-act="pkone" data-v="${esc(x.key)}">담기</button></li>`).join('')}</ul>
      <div class="pfoot"><button type="button" class="ghost small" data-act="pkseed">모두 담기</button></div>
    </div>` : ''}
  </section>`;
}

// 앱 안에서 하는 준비물: 지금 상태 + 그 화면으로 가는 버튼 (js/packing.js PACK_GO)
function packApp(s, src){
  if(!src || !PACK_GO[src]) return '';
  const ids = idCopies(s.vault).reduce((a, x) => a + (x.files || []).length, 0); const bk = bookings(s.vault).length; const mv = (s.moves || []).filter(m => !isEmptyMove(m)).length;
  const st = { appid:ids ? `앱에 ${ids}장 있어요` : '', tickets:bk ? `보관함에 예약 ${bk}건` : '', appmove:mv ? `${mv}구간 정했어요` : '' }[src] || '';
  const go = { appid:'여권 사본 넣으러 가기', tickets:'보관함 열기', appmove:'오가는 길 정하기', appcal:'캘린더 넣으러 가기', appsos:'긴급 정보 열기' }[src];
  return `<span class="pkapp">${st ? `<span class="mvok">${esc(st)}</span>` : ''}<button type="button" class="link" data-act="pkgo" data-v="${esc(src)}">📱 ${go} →</button></span>`;
}

/* Step 8 · 보관함 (예약·티켓, 이 기기에만) */
function vaultDay(s, date){
  if(!date) return '날짜 없음';
  const d = parseDate(date); const i = buildDays(s).findIndex(x => x.date.getTime() === d.getTime());
  return `${d.getMonth()+1}/${d.getDate()} (${['일','월','화','수','목','금','토'][d.getDay()]})${i >= 0 ? ` · ${i+1}일차` : ''}`;
}

// 첨부 보기: 사람마다 나눠 넣었으면 사람별(이름 · 번호 복사 · 사진), 아니면 그대로 (js/pax.js)
function vthumb(it, f){
  return /^image\//.test(f.type)
    ? `<button type="button" class="vthumb" data-act="vview" data-v="${esc(it.id)}|${esc(f.fid)}" aria-label="${esc(f.name)} 크게 보기"><img data-fid="${esc(f.fid)}" alt=""></button>`
    : `<button type="button" class="vpdf" data-act="vview" data-v="${esc(it.id)}|${esc(f.fid)}">📄 ${esc(f.name)}</button>`;
}
// 보관함 카드의 첨부·사람별 번호는 접어 둠 (사용자 요청: 감추기). 펼친 카드는 기억해서 다시 그려도 펼친 채로(이 화면에서만)
const VOPEN = new Set();
if(typeof document !== 'undefined') document.addEventListener('toggle', e => { const d = e.target; if(d && d.classList && (d.classList.contains('vmore') || d.classList.contains('flman') || d.classList.contains('keepopen'))){ if(d.open) VOPEN.add(d.dataset.v); else VOPEN.delete(d.dataset.v); } }, true);
function vmoreHtml(s, it){
  const h = vfilesHtml(s, it); if(!h.trim()) return '';
  const n = (it.files || []).length; const P = PAX_KINDS.includes(it.kind) ? paxOf(s, it) : null; const k = P && P.used ? P.list.filter(x => x.code || x.files.length).length : 0;
  return `<details class="vmore" data-v="${esc(it.id)}"${VOPEN.has(it.id) ? ' open' : ''}><summary>${[n ? `📎 첨부 ${n}개` : '', k ? `👪 ${k}명 티켓` : ''].filter(Boolean).join(' · ')} <span class="vmore-o">보기</span><span class="vmore-c">감추기</span></summary>${h}</details>`;
}
function vfilesHtml(s, it){
  const files = it.files || []; const P = s && PAX_KINDS.includes(it.kind) ? paxOf(s, it) : null;
  if(!P || !P.used) return files.length ? `<div class="vfiles">${files.map(f => vthumb(it, f)).join('')}</div>` : '';
  return `${P.common.length ? `<div class="vfiles">${P.common.map(f => vthumb(it, f)).join('')}</div>` : ''}
    <div class="vpaxlist">${P.list.map(x => `<div class="vpaxrow"><div class="vpaxhd"><b>${esc(x.name)}</b>${x.code ? `<span class="vpcode">${esc(x.code)}</span><button type="button" class="link" data-act="vpcopy" data-v="${esc(it.id)}|${esc(x.key)}">복사</button>` : ''}${!x.code && !x.files.length ? '<span class="fine">아직 없어요</span>' : ''}</div>
      ${x.files.length ? `<div class="vfiles">${x.files.map(f => vthumb(it, f)).join('')}</div>` : ''}</div>`).join('')}</div>`;
}
const paxMissing = (s, it) => { const P = PAX_KINDS.includes(it.kind) ? paxOf(s, it) : null; return P && P.missing.length ? `<p class="warnline">아직 ${esc(P.missing.join(', '))} 것이 없어요.</p>` : ''; };
// 입력: 사람마다 번호·사진 (숙소 확인서 빼고)
function vPaxField(s, editing){
  const T = travellers(s); if(T.length < 2) return '';
  const P = editing ? paxOf(s, editing) : null;
  return `<details class="vpax"${P && P.used ? ' open' : ''}><summary>👪 인원별로 넣기 (${T.length}명)</summary>
      <p class="fine">탑승권·입장권처럼 사람마다 따로인 것은 여기에 넣어요. 일정의 서류 버튼을 누르면 사람별로 나눠 보여요.</p>
      ${T.map((t, i) => { const x = P ? P.list[i] : null; return `<div class="vpaxin"><b>${esc(t.name)}</b>
        <label for="vpc-${i}">번호 (선택)<input id="vpc-${i}" type="text" maxlength="40" spellcheck="false" value="${esc(x ? x.code : '')}" placeholder="티켓·좌석·탑승권 번호"></label>
        <label for="vpf-${i}">사진·PDF${x && x.files.length ? ` <small>· 이미 ${x.files.length}개</small>` : ''}<input id="vpf-${i}" type="file" accept="image/*,application/pdf" multiple></label></div>`; }).join('')}
    </details>`;
}

// 📄 확인서로 칸 채우기 (js/readdoc.js): 키가 있으면 앱 안에서 바로, 없으면 AI 앱으로 보내고 답 붙여 넣기
function vReadBox(s){
  const r = s.sh.vread || {}; let key = false; try{ key = !!askKeyNow(askKeys(localStorage)); }catch(e){}
  return `<div class="box vread" id="vread" data-dropread="vault">
      <h2>📄 확인서로 칸 채우기<small>항공권 e-티켓·숙소 바우처·입장권</small></h2>
      <label for="vreadfile">확인서 사진·PDF 고르기 <small>여러 장 한 번에 돼요 (일행 표 따로따로도)</small><input id="vreadfile" type="file" accept="image/*,application/pdf" multiple></label>
      ${r.busy ? `<p class="fine">‘${esc(r.name || '')}’ ${r.local ? `이 기기 안에서 읽는 중…${r.part ? ` ${r.part}` : ''}${r.prog ? ` ${r.prog}%` : ''} (처음 한 번은 읽기 도구를 받아요)` : 'AI로 읽는 중… (10~30초)'}</p>` : ''}
      ${r.err ? `<p class="warnline">${esc(r.err)}</p>` : ''}
      ${r.msg ? `<p class="pnote">${esc(r.msg)}</p>` : ''}
      ${r.back ? `<p class="pnote">${esc(r.back)}</p><div class="pfoot"><button type="button" class="primary small" data-act="vreadback">✈️ 여행지에서 비행기 시간 보기</button></div>` : ''}
      ${r.name && r.localFail && !r.busy && !r.msg ? `${key ? '<div class="pfoot"><button type="button" class="primary small" data-act="vreadai">AI로 읽기 (넣어 둔 구글·버텍스 키 · 확인서를 구글에 보내요)</button></div>' : ''}
      <p class="fine">또는 ‘${esc(r.name)}’을 쓰시는 AI 앱(제미나이·ChatGPT 등)으로 보내 읽고, 받은 답을 아래에 붙여 넣어도 돼요.</p>
      <div class="pfoot"><button type="button" class="${key ? 'ghost' : 'primary'} small" data-act="vreadsend">AI 앱으로 보내기</button></div>
      <label for="vreadpaste">AI 답 붙여 넣기<textarea id="vreadpaste" rows="3" placeholder='{"kind":"flight", …}'></textarea></label>
      <div class="pfoot"><button type="button" class="ghost small" data-act="vreadgo">답으로 칸 채우기</button></div>` : ''}
      <p class="fine">먼저 이 기기 안에서 읽어요 — 확인서는 밖으로 나가지 않아요. PDF는 바로 읽고, 사진은 글자 인식이라 덜 정확해요(처음 한 번 읽기 도구를 받아요: PDF 약 2MB, 사진 약 7MB). 날짜·시각·편명·공항·예약번호·탑승객을 아래 칸에 채우고 확인서 파일도 그 예약에 첨부해요. 저장 전에 꼭 확인해 주세요. 다 못 읽으면 그때 AI로 읽을지 고를 수 있어요.</p>
    </div>`;
}

// 확인서는 붙어 있는데 날짜(항공권은 편명도)가 비어 있는 예약 → 카드에 '첨부 확인서로 빈 칸 채우기'
const needFill = it => ['flight', 'hotel', 'ticket', 'transport'].includes(it.kind) && (it.files || []).some(f => f && (/^image\//.test(f.type || '') || f.type === 'application/pdf')) && (!it.date || (it.kind === 'flight' && (!it.fno || !it.time)));
function vaultCard(s, it){
  const k = kindOf(it.kind); const pn = it.placeId ? placeName(s, it.placeId) : '';
  const armed = s.sh && s.sh.vdel === it.id; const link = safeHttpsUrl(it.link);
  const linked = armed ? bookingSpendOf(s, it) : null;   // 이 예약 금액으로 만든 가계부 줄 → 같이 지울지 고르게
  return `<article class="vcard" id="v-${esc(it.id)}">
    <div class="vhead"><span class="vicon" aria-hidden="true">${k.icon}</span><div><h3>${esc(it.title)}</h3>
      <p class="meta">${esc(k.label)}${it.time ? ' · ' + esc(it.time) : ''}${pn && pn !== it.title ? ' · ' + esc(pn) : ''}${it.fno ? ' · ' + esc(normFno(it.fno) || it.fno) : ''}${it.amt > 0 ? ' · ' + lmoney(it.amt, it.cur || 'KRW') : ''}</p></div></div>
    ${it.kind === 'flight' && normFno(it.fno) ? airlineBox(it.fno, it.from, it.to, it.bag) : ''}
    ${it.kind === 'flight' && normFno(it.fno) ? `<span class="mvtt">🛫 ${flightLinks(it.fno, flightDir(s, it) === 'back' ? (it.from || it.ap || retAp(s).code) : (it.to || it.ap || (s.flight || {}).ap), flightDir(s, it)).map(l => `<a class="link" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}</span>` : ''}
    ${codeRows(it)}
    ${it.memo ? `<p class="pnote">${esc(it.memo)}</p>` : ''}
    ${vmoreHtml(s, it)}${paxMissing(s, it)}
    <div class="pfoot">
      ${link ? `<a class="link" href="${esc(link)}" target="_blank" rel="noopener noreferrer">예약 페이지 ↗</a>` : ''}
      ${needFill(it) ? `<button type="button" class="link" data-act="vfill" data-v="${esc(it.id)}">📄 첨부 확인서로 빈 칸 채우기</button>` : ''}
      <button type="button" class="link" data-act="vedit" data-v="${esc(it.id)}">고치기</button>
      <button type="button" class="link${armed && !linked ? ' warnlink' : ''}" data-act="vdel" data-v="${esc(it.id)}">${linked ? '취소' : armed ? '한 번 더 누르면 지워져요' : '지우기'}</button>
    </div>
    ${linked ? `<p class="warnline">가계부에도 이 예약 지출이 있어요 · ${lmoney(linked.e.amt, linked.e.cur || 'KRW')}${linked.edited ? ' (가계부에서 고친 적이 있어요)' : ''}. 같이 지울까요?</p>
    <div class="pfoot"><button type="button" class="link warnlink" data-act="vdel2" data-v="${esc(it.id)}|all">지출도 같이 지우기</button>
      <button type="button" class="link warnlink" data-act="vdel2" data-v="${esc(it.id)}|keep">예약만 지우기</button></div>` : ''}
  </article>`;
}

// 백업 · 되돌리기 (보관함 단계 맨 아래)
function backupBox(s){
  const sh = s.sh || {}; const r = sh.restore;
  const when = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleString('ko-KR', { month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit' }); };
  const bad = sh.bkmsg && /못|아니에요|알 수 없|새 버전/.test(sh.bkmsg);
  return `<div class="box" id="backupbox">
    <h2>백업 · 되돌리기<small>${s.lastBackup ? `마지막 백업 ${esc(s.lastBackup)}` : '아직 백업하지 않았어요'}</small></h2>
    <p class="fine">일정·숙소 후보·가져온 장소·가계부·보관함(첨부 사진·PDF 포함)을 파일 하나로 저장해요. 폰을 바꾸거나 데이터가 지워져도 이 파일로 되돌릴 수 있어요. 파일은 '파일' 앱이나 메일·카톡 '나에게 보내기'로 보관하세요.</p>
    ${idCopies(s.vault).some(x => (x.files || []).length) ? '<label class="chk"><input type="checkbox" id="bkid"> 여권 사본도 넣기 <span class="fine">(넣으면 파일을 남에게 보내지 마세요)</span></label>' : ''}
    ${s.rkOn ? '<label class="chk"><input type="checkbox" id="bkkeys"> 라쿠텐 키도 넣기 <span class="fine">(키가 든 파일은 남에게 보내지 마세요)</span></label>' : ''}
    <div class="pfoot"><button type="button" class="primary small" data-act="bkexport"${sh.bkbusy ? ' disabled' : ''}>${sh.bkbusy ? '만드는 중…' : '백업 파일 만들기'}</button>
      <label class="ghost small filebtn">백업 파일로 되돌리기<input type="file" accept=".json,application/json" data-bkimport hidden></label></div>
    ${sh.bkmsg ? `<p class="${bad ? 'warnline' : 'fine'}">${esc(sh.bkmsg)}</p>` : ''}
    ${r ? `<div class="box tip"><h2>이 백업으로 바꿀까요?</h2>
      <ul class="bklist">
        <li>만든 때: ${esc(when(r.sum.at))}</li>
        ${r.sum.dates ? `<li>여행 날짜: ${esc(r.sum.dates)}</li>` : ''}
        <li>담은 곳 ${r.sum.places}곳${r.sum.custom ? ` (직접 담은 곳 ${r.sum.custom}곳)` : ''} · 숙소 후보 ${r.sum.hotels}곳</li>
        <li>보관함 ${r.sum.vault}건 · 첨부 ${r.sum.files}개${r.sum.bytes ? ` (${sizeText(r.sum.bytes)})` : ''}${r.sum.spend ? ` · 가계부 ${r.sum.spend}건` : ''}${r.sum.pack ? ` · 준비물 ${r.sum.pack}개` : ''}</li>
        ${r.sum.shared ? '<li>공유 여행이 연결된 백업이에요. 일정은 공유 여행의 최신 내용으로 맞춰지고, 보관함 등 이 기기 것만 백업에서 돌아와요.</li>' : ''}
        ${r.sum.keys ? '<li>라쿠텐 키가 들어 있어요.</li>' : ''}
      </ul>
      <p class="fine">지금 이 기기의 일정과 보관함 목록이 이 백업으로 바뀌어요. 바꾸기 전 상태는 따로 보관해서 '되돌리기 취소'로 돌아갈 수 있어요.</p>
      <div class="pfoot"><button type="button" class="primary small" data-act="bkrestore"${sh.bkbusy ? ' disabled' : ''}>이 백업으로 바꾸기</button><button type="button" class="ghost small" data-act="bkcancel">취소</button></div>
    </div>` : ''}
    ${sh.hasRestoreUndo && !r ? '<p class="fine">백업으로 바꾸기 전 상태가 보관돼 있어요. <button type="button" class="link" data-act="bkundo">되돌리기 취소</button></p>' : ''}
  </div>`;
}

export function vVault(s){
  const items = bookings(s.vault); const miss = missingBookings(s, items);
  const editing = s.vedit ? items.find(x => x.id === s.vedit) : null;
  const d = editing || s.vdraft || {};
  const groups = groupVault(items);
  return `<section class="step">
    <p class="eyebrow">Step 8 · 보관함</p>
    <h1>예약과 티켓을 한곳에</h1>
    <p class="lead">항공권·숙소·입장권·${REGION.key === 'tokyo' ? '입국 QR을' : '입국카드를'} 모아 두면 공항·호텔·입구에서 인터넷 없이 바로 꺼내 보여 줄 수 있어요.</p>
    <div class="box tip"><p>보관함은 <b>이 기기에만</b> 저장돼요. 예약번호·QR은 민감한 정보라 함께 짜기로 공유하지 않아요. 가족에게 줄 티켓은 사진을 열어 '보내기'로 전해 주세요.${s.sh && s.sh.vusage ? ` 이 앱이 기기에서 쓰는 저장 공간은 약 ${sizeText(s.sh.vusage)}이에요.` : ''}</p></div>
    ${idBox(s, 'vault')}
    ${miss.length ? `<div class="box"><h2>아직 보관함에 없는 예약<small>${miss.filter(m => !m.other).length ? `${miss.filter(m => !m.other).length}가지` : '이 기기에만 없음'}</small></h2>
      <ul class="implist">${miss.map((m, i) => `<li class="imp${m.other ? ' other' : ''}"><div class="sbody"><b>${m.other ? '✅' : kindOf(m.kind).icon} ${esc(m.title)}</b><span>${esc(m.why)}</span></div>
        <button type="button" class="ghost small" data-act="vaddq" data-v="${i}">${m.other ? '이 기기에도 넣기' : '넣기'}</button></li>`).join('')}</ul></div>` : ''}
    ${items.some(it => it.kind === 'flight' || it.kind === 'hotel' || (PLACE_KINDS.includes(it.kind) && it.placeId)) ? `<div><button type="button" class="ghost small" data-act="vapply">↻ 보관함 예약을 일정에 다시 반영</button></div>` : ''}
    ${groups.length ? groups.map(g => `<h2 class="vday">${esc(vaultDay(s, g.date))}</h2><div class="list">${g.items.map(it => vaultCard(s, it)).join('')}</div>`).join('')
      : '<p class="empty">아직 넣은 예약이 없어요. 아래에서 첫 예약을 넣어 보세요.</p>'}
    ${editing ? '' : vReadBox(s)}
    <form class="box" id="vaultform" autocomplete="off" data-kind="${esc(d.kind || 'flight')}">
      <h2>${editing ? '예약 고치기' : '보관함에 넣기'}</h2>
      <div class="row2">
        <label for="vkind">종류<select id="vkind">${VAULT_KINDS.map(k => `<option value="${k.key}"${(d.kind || 'flight') === k.key ? ' selected' : ''}>${k.icon} ${k.label}</option>`).join('')}</select></label>
        <label for="vdate"><span class="vl-any">날짜</span><span class="vl-flight">출발 날짜</span><span class="vl-hotel">체크인 날짜</span><input id="vdate" type="date" value="${esc(d.date || '')}"></label>
      </div>
      <label for="vtitle" class="vt-title"><span class="vl-any">이름</span><span class="vl-hotel">숙소 이름</span><input id="vtitle" type="text" maxlength="60" value="${esc(d.title || '')}" placeholder="예: 디즈니랜드 1일권 · 공항 픽업"></label>
      <div class="row2">
        <label for="vtime"><span class="vl-any">시간</span><span class="vl-flight">출발 시각</span><span class="vl-hotel">체크인 시각</span><input id="vtime" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(d.time || '')}"></label>
        <label for="vcode"><span class="vl-any">예약번호</span><span class="vl-hotel">예약번호</span><span class="vl-flight">항공사 예약번호</span><input id="vcode" type="text" maxlength="40" value="${esc(d.code || '')}" spellcheck="false" placeholder="${(d.kind || 'flight') === 'flight' ? '체크인할 때 쓰는 번호 (예: ABC123)' : ''}"></label>
      </div>
      <label for="vcode2">예약 사이트 번호 (선택)<input id="vcode2" type="text" maxlength="40" value="${esc(d.code2 || '')}" spellcheck="false" placeholder="마이리얼트립·트립닷컴 등으로 예약했으면 그 사이트 번호 (바꾸기·취소할 때)"></label>
      <div class="row2">
        <label for="vamt">금액 (선택)<input id="vamt" type="number" inputmode="decimal" min="0" step="any" value="${d.amt > 0 ? esc(String(d.amt)) : ''}" placeholder="가계부 '여행 전'에"></label>
        <label for="vcur">통화<select id="vcur">${['KRW'].concat(REGION.curs || []).map(c => `<option value="${c}"${(d.cur || 'KRW') === c ? ' selected' : ''}>${esc(CURRENCY[c] ? CURRENCY[c].label : c)}</option>`).join('')}</select></label>
      </div>
      ${vaultExtras(s, d)}
      <label for="vlink">예약 페이지 주소 (선택)<input id="vlink" type="url" inputmode="url" value="${esc(d.link || '')}" placeholder="https://"></label>
      <label for="vmemo">메모 (선택)<textarea id="vmemo" rows="2" maxlength="300" placeholder="예: 체크인 15시 · 짐은 프런트에 맡기기">${esc(d.memo || '')}</textarea></label>
      <p class="pnote" id="vfillmsg" hidden></p>
      <label for="vfiles">티켓·QR 사진, PDF (선택, 여러 개)<input id="vfiles" type="file" accept="image/*,application/pdf" multiple></label>
      ${vPaxField(s, editing || (s.vdraft && s.vdraft.pcode ? s.vdraft : null))}

      ${editing && (editing.files || []).length ? `<p class="fine">이미 넣은 첨부 ${editing.files.length}개는 그대로 둬요. 새로 고른 파일은 더해져요.</p>` : ''}
      <div class="pfoot"><button type="submit" class="primary small">${editing ? '고친 내용 저장' : '보관함에 넣기'}</button>
        ${editing || s.vdraft ? '<button type="button" class="ghost small" data-act="vcancel">취소</button>' : ''}</div>
      <p class="fine">넣은 예약은 일정에 바로 반영돼요: 항공권 → 여행 날짜·비행기 시간, 숙소 → 숙소·밤별 숙소, 장소를 연결한 입장권 → 그날 일정. 숙소 이름·위치와 일정은 함께 짜는 가족에게도 보여요(예약번호·첨부는 이 기기에만).</p>
      <p class="fine">큰 사진은 줄여서 저장하고, QR 캡처는 선명하게 그대로 둬요. 아이폰은 홈 화면에 추가한 앱에서 써야 오래 안전하게 남아요. 원본은 메일·사진첩에도 꼭 남겨 두세요.</p>
    </form>
    ${backupBox(s)}
  </section>`;
}

// 여권·사진 사본 (js/vault.js idcopy): 보관함에서 넣고 지우기, 긴급 정보에서 바로 꺼내 보기.
//   어깨 너머로 보이지 않게 미리 보기 그림 없이 '보기' 버튼만
function idBox(s, where){
  const list = idCopies(s.vault); const sh = s.sh || {}; const sos = where === 'sos';
  if(sos && !list.length) return `<div class="box"><h2>🛂 여권 사본</h2><p class="fine">여권을 잃어버리면 여권 사진면 사본과 여권용 사진이 있어야 여행증명서를 빨리 받아요. <button type="button" class="link" data-act="go" data-v="${STEP('보관함')}">보관함에 여권 사본 넣기</button></p></div>`;
  const row = it => { const armed = sh.vdel === it.id;
    return `<li><div class="sbody"><b>🛂 ${esc(it.title)}</b><span>${it.files.length ? `사진 ${it.files.length}장` : '아직 사진 없음'}</span>
      <span class="idviews">${it.files.map((f, j) => `<button type="button" class="ghost small" data-act="vview" data-v="${esc(it.id)}|${esc(f.fid)}">${j + 1}번 보기</button>`).join('')}</span></div>
      ${sos ? '' : `<div class="idacts"><label class="ghost small filebtn">＋ 사진<input type="file" accept="image/*" multiple data-idadd="${esc(it.id)}" hidden></label>
        <button type="button" class="link${armed ? ' warnlink' : ''}" data-act="vdel" data-v="${esc(it.id)}">${armed ? '한 번 더 누르면 지워요' : '지우기'}</button></div>`}</li>`; };
  return `<div class="box idbox${idWipeDue(s, sh.today) && !sos ? ' warnbox' : ''}" id="idbox">
    <h2>🛂 여권·사진 사본<small>이 기기에만</small></h2>
    ${idWipeDue(s, sh.today) && !sos ? '<p class="warnline">여행이 끝났어요. 다 쓴 여권 사본은 지워 두세요.</p>' : ''}
    ${sos ? '<p class="fine">여권을 잃어버렸으면 경찰 분실 신고 뒤 영사관에 이 사본과 여권용 사진을 보여 주세요.</p>'
      : '<p class="fine">여권을 잃어버리면 영사관에서 여행증명서를 받을 때 <b>여권 사진면 사본과 여권용 사진</b>이 있으면 빨라요. 가족마다 찍어 넣어 두세요. 이 기기에만 저장되고 함께 짜기로 가지 않아요. 백업 파일에는 따로 고를 때만 들어가요.</p>'}
    ${list.length ? `<ul class="soslist idlist">${list.map(row).join('')}</ul>` : ''}
    ${sos ? '' : `<div class="idnew"><label class="shlabel" for="idwho">누구 것<input id="idwho" type="text" maxlength="30" placeholder="예: 아빠 여권"></label>
      <label class="primary small filebtn">📷 사진 넣기<input type="file" accept="image/*" multiple data-idnew hidden></label></div>
      <p class="fine">사진은 글자가 잘 보이게 그대로 저장해요(아주 큰 사진만 조금 줄여요). 원본은 사진첩에서 지우셔도 돼요.</p>
      ${list.length ? `<div class="pfoot"><button type="button" class="ghost small${sh.idwipe ? ' warnlink' : ''}" data-act="idwipe">${sh.idwipe ? '한 번 더 누르면 모두 지워요' : '여권 사본 모두 지우기'}</button></div>` : ''}`}
  </div>`;
}
// 여행이 끝났는데 여권 사본이 남아 있으면 화면 맨 위에 알림
export function idWipeCard(s){
  if(!idWipeDue(s, (s.sh || {}).today)) return '';
  const sh = s.sh || {}; const n = idCopies(s.vault).reduce((a, x) => a + (x.files || []).length, 0);
  return `<div class="box warnbox idwipe"><h2>🛂 여권 사본을 지울까요?</h2>
    <p class="fine">여행이 끝났어요. 이 기기에 여권·사진 사본 ${n}장이 남아 있어요. 잃어버리면 다른 사람이 볼 수 있으니 이제 지워 두세요.</p>
    <div class="pfoot"><button type="button" class="${sh.idwipe ? 'ghost warnlink' : 'primary'} small" data-act="idwipe">${sh.idwipe ? '한 번 더 누르면 모두 지워요' : '지금 모두 지우기'}</button><button type="button" class="ghost small" data-act="idlater">3일 뒤에 다시 알려 주기</button></div>
  </div>`;
}

// 종류마다 더 받는 칸 (보이고 숨기는 건 form의 data-kind, app.js가 종류를 바꿀 때 고침)
function vaultExtras(s, d){
  const aps = AIRPORTS[s.city] || []; const dir = d.kind === 'flight' && d.id ? flightDir(s, d) : (d.dir || '');
  const picked = pickedPlaces(s); const all = allPlaces(s); const cur = d.placeId && !picked.some(p => p.id === d.placeId) ? all.filter(p => p.id === d.placeId) : [];
  return `<div class="vx vx-flight">
      <div class="row2">
        <label for="vdir">가는 편·오는 편<select id="vdir">${[['', '공항·날짜로 알아서'], ['out', '가는 편'], ['back', '오는 편']].map(([k, l]) => `<option value="${k}"${(d.dir || '') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        <label for="vtime2">도착 시각 (도착지)<input id="vtime2" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(d.kind === 'flight' ? d.time2 || '' : '')}"></label>
      </div>
      <label for="vbag">위탁 수하물 (선택)<input id="vbag" type="text" maxlength="20" value="${esc(d.bag || '')}" placeholder="예: 1개 · 23kg (확인서·예약 화면에 적힌 대로)"></label>
      <label for="vfno">편명 (선택)<input id="vfno" type="text" maxlength="10" value="${esc(d.fno || '')}" placeholder="예: CX411 · 넣으면 지연·게이트 확인 바로가기" spellcheck="false" autocapitalize="characters"></label>
      ${(() => { const tm = /([A-Z]{3}) → ([A-Z]{3})/.exec(d.title || ''); const fr = d.from || (tm ? tm[1] : '') || (dir === 'back' ? d.ap : ''), to = d.to || (tm ? tm[2] : '') || (dir === 'out' ? d.ap || (s.flight || {}).ap : '');
        return `<div class="row2"><label for="vfrom">출발 공항<input id="vfrom" type="text" list="aptlist" maxlength="30" value="${esc(aptLabel(fr))}" placeholder="예: 인천 (ICN)"></label>
        <label for="vto">도착 공항<input id="vto" type="text" list="aptlist" maxlength="30" value="${esc(aptLabel(to))}" placeholder="예: 홍콩 (HKG)"></label></div>
        <datalist id="aptlist">${APT_LIST.map(a => `<option value="${esc(a.name)} (${a.code})"></option>`).join('')}</datalist>`; })()}
      <p class="fine">가는 편은 도착 날짜·도착 시각으로 첫날을, 오는 편은 출발 날짜·출발 시각으로 마지막 날을 맞춰요(현지 시각).${dir ? ` 지금은 ${dir === 'out' ? '가는 편' : '오는 편'}으로 봤어요.` : ''}</p>
    </div>
    <div class="vx vx-hotel">
      <div class="row2">
        <label for="vdate2">체크아웃 날짜<input id="vdate2" type="date" value="${esc(d.date2 || '')}"></label>
        <label for="vtime2h">체크아웃 시각<input id="vtime2h" type="text" inputmode="numeric" maxlength="5" placeholder="예: 1430" list="hhmm" data-hhmm autocomplete="off" spellcheck="false" value="${esc(d.kind === 'hotel' ? d.time2 || '' : '')}"></label>
      </div>
      <label for="vaddr">택시용 현지어 주소 (선택)<input id="vaddr" type="text" maxlength="120" value="${esc(d.addr || '')}" placeholder="${REGION.key === 'hksz' ? '예약 확인서의 중국어(한자) 주소 붙여 넣기' : '예약 확인서의 일본어 주소 붙여 넣기'}"></label>
      <label for="vtel">숙소 전화 (선택)<input id="vtel" type="tel" maxlength="30" value="${esc(d.tel || '')}" placeholder="${REGION.key === 'hksz' ? '예: +852-1234-5678' : '예: +81-3-1234-5678'}"></label>
      <label for="vmap">숙소 위치 · 구글 지도 주소 (선택)<input id="vmap" type="url" inputmode="url" value="" placeholder="구글 지도에서 숙소를 열고 공유 → 링크 복사"></label>
      <p class="fine">현지어 주소·전화를 넣으면 긴급 정보의 숙소 카드(택시 기사에게 보여 주기)가 그날 밤 숙소로 바뀌어요. 체크인부터 체크아웃 전날 밤까지 이 숙소에서 자는 걸로 일정을 짜요. 위치를 안 넣으면 숙소 이름으로 찾아봐요(이름이 OpenStreetMap 검색 서버로 가요).</p>
    </div>
    <div class="vx vx-place">
      <label for="vplace">일정에 넣을 장소 (선택)<select id="vplace"><option value="">연결 안 함</option>${picked.concat(cur).map(p => `<option value="${esc(p.id)}"${d.placeId === p.id ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}${all.filter(p => !picked.includes(p) && !cur.includes(p)).length ? `<optgroup label="아직 안 담은 곳">${all.filter(p => !picked.includes(p) && !cur.includes(p)).map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</optgroup>` : ''}</select></label>
      <p class="fine">장소를 고르면 그 장소를 예약한 날 일정에 넣어요.</p>
    </div>
    ${vMoveField(s, d)}`;
}

// 교통 예약 → 어느 이동인가요 (공항 픽업·샌딩 등). 고르면 그 이동이 '예약함'·예약 시각으로 바뀌고, 일정의 그 줄에 서류 버튼이 생김
function vMoveField(s, d){
  const cur = d.moveId ? (s.moves || []).find(m => m.id === d.moveId) : null;
  const sel = cur ? (STD_LEGS.includes(cur.k) ? 'k:' + cur.k : 'id:' + cur.id) : '';
  const etc = (s.moves || []).filter(m => m.k === 'etc' && !isEmptyMove(m));
  const opt = (v, label) => `<option value="${esc(v)}"${sel === v ? ' selected' : ''}>${esc(label)}</option>`;
  return `<div class="vx vx-move">
      <label for="vmove">어느 이동의 예약인가요? (선택)<select id="vmove"><option value="">연결 안 함</option>${STD_LEGS.map(k => opt('k:' + k, `${legOf(k).icon} ${legOf(k).label}`)).join('')}${etc.map(m => opt('id:' + m.id, `🧭 여행 중 이동 · ${[m.date ? `${+m.date.slice(5, 7)}/${+m.date.slice(8, 10)}` : '', (m.from || '').trim() && (m.to || '').trim() ? `${m.from.trim()} → ${m.to.trim()}` : ''].filter(Boolean).join(' · ') || '날짜 미정'}`)).join('')}</select></label>
      <p class="fine">공항 픽업·샌딩 차량이면 '공항 → 숙소'나 '숙소 → 공항'을 고르세요. 그 이동이 예약한 시각으로 바뀌고, 일정의 그 줄에서 확인서를 바로 열 수 있어요.</p>
    </div>`;
}

/* Step 9 · 가계부 (함께 짜기 여행이면 참여자 모두와 공유) */
const LEX_BY = { tokyo:['어제 택시 2800엔 카드', '아빠가 디즈니 입장권 4장 39600엔', '여행 전 유심 25000원'], hksz:['어제 택시 85 카드', '아빠가 디즈니 입장권 3장 2097홍콩달러', '밀크티 25위안'] };
const LEX_ONE = { tokyo:'라멘 1200엔', hksz:'딤섬 180' }; const LEX_EACH = { tokyo:'3그릇 980엔씩', hksz:'3그릇 45씩' };
const lexOf = () => LEX_BY[REGION.key] || LEX_BY.tokyo; const lexOne = () => LEX_ONE[REGION.key] || LEX_ONE.tokyo;

function ledgerRow(s, e, L, armed){
  const c = catOf(e.cat); const p = partyOf(s).find(x => x.id === e.by);
  const conv = e.cur !== L.base ? L.val(e) : null;
  const pay = e.pay ? (PAYS.find(x => x.key === e.pay) || {}).label : '';
  const sp = e.split && e.split.length ? (e.split.length === 1 && e.split[0] === e.by ? '혼자 부담' : `${e.split.map(id => (partyOf(s).find(x => x.id === id) || {}).name).filter(Boolean).join('·')} 몫`) : '';
  const pl = e.pl ? allPlaces(s).find(x => x.id === e.pl) : null; const rc = receiptOf(s.vault, e.id);
  const meta = [pl && pl.name !== e.what ? `📍${pl.name}` : '', p ? `${p.name} 냄` : '', pay, sp, e.src === 'triple' ? '트리플에서 가져옴' : ''].filter(Boolean).join(' · ');
  return `<li class="lrow">
    <span class="licon" aria-hidden="true">${c.icon}</span>
    <div class="sbody"><b>${esc(e.what || c.label)}</b><span>${esc(c.label)}${meta ? ' · ' + esc(meta) : ''}</span>
      ${rc && rc.files.length ? `<span class="vfiles">${rc.files.map(f => /^image\//.test(f.type)
        ? `<button type="button" class="vthumb rthumb" data-act="vview" data-v="${esc(rc.id)}|${esc(f.fid)}" aria-label="영수증 크게 보기"><img data-fid="${esc(f.fid)}" alt=""></button>`
        : `<button type="button" class="vpdf" data-act="vview" data-v="${esc(rc.id)}|${esc(f.fid)}">📄 ${esc(f.name)}</button>`).join('')}</span>` : ''}
      <span class="lacts"><button type="button" class="link" data-act="ledit" data-v="${esc(e.id)}">고치기</button>
      <label class="link rcadd">🧾 ${rc && rc.files.length ? '영수증 더' : '영수증 사진'}<input type="file" accept="image/*,application/pdf" data-rcpt="${esc(e.id)}" hidden></label>
      <button type="button" class="link${armed === e.id ? ' warnlink' : ''}" data-act="ldel" data-v="${esc(e.id)}">${armed === e.id ? '한 번 더 누르면 지워져요' : '지우기'}</button></span></div>
    <div class="lamt"><b>${lmoney(e.amt, e.cur)}</b>${conv != null ? `<span>≈ ${lmoney(conv, L.base)}</span>` : ''}</div>
  </li>`;
}

function ledgerDetail(s, editing, today){
  const party = partyOf(s); const ds = tripDates(s);
  const e = editing || { d:defaultDay(s, today, 'food'), amt:'', cur:mainCur(s), what:'', cat:'food', pay:'', by:defaultPayer(s), split:null };
  const dopts = [['before', '여행 전']].concat(ds.map(d => [d, dayLabel(s, d)]), [['after', '여행 후']]);
  if(e.d && !dopts.some(o => o[0] === e.d)) dopts.push([e.d, dayLabel(s, e.d)]);
  const split = e.split && e.split.length ? e.split : party.map(p => p.id);
  return `<form class="box" id="ledgerdetail" autocomplete="off">
    <h2>${editing ? '지출 고치기' : '자세히 적기'}</h2>
    <div class="row2">
      <label for="ldate">날짜<select id="ldate">${dopts.map(([v, l]) => `<option value="${esc(v)}"${e.d === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
      <label for="lcat">분류<select id="lcat">${CATS.map(c => `<option value="${c.key}"${e.cat === c.key ? ' selected' : ''}>${c.icon} ${c.label}</option>`).join('')}</select></label>
    </div>
    <div class="row2">
      <label for="lamt">금액<input id="lamt" type="number" inputmode="decimal" min="1" step="any" required value="${esc(String(e.amt))}"></label>
      <label for="lcur">통화<select id="lcur">${[...new Set(REGION.curs.concat(['KRW'], [e.cur]))].map(k => `<option value="${esc(k)}"${e.cur === k ? ' selected' : ''}>${esc((CURRENCY[k] || { label:k }).label)} (${esc(k)})</option>`).join('')}</select></label>
    </div>
    <label for="lwhat">내용<input id="lwhat" type="text" maxlength="40" value="${esc(e.what || '')}" placeholder="예: 라멘"></label>
    <div class="row2">
      <label for="lby">낸 사람<select id="lby">${party.map(p => `<option value="${esc(p.id)}"${e.by === p.id ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
      <label for="lpay">결제<select id="lpay">${PAYS.map(p => `<option value="${p.key}"${(e.pay || '') === p.key ? ' selected' : ''}>${p.label}</option>`).join('')}</select></label>
    </div>
    ${party.length > 1 ? `<fieldset class="lsplit"><legend>누구 몫인가요</legend>${party.map(p => `<label class="chk"><input type="checkbox" name="lsplit" value="${esc(p.id)}"${split.includes(p.id) ? ' checked' : ''}> ${esc(p.name)}</label>`).join('')}</fieldset>` : ''}
    <div class="pfoot"><button type="submit" class="primary small">${editing ? '고친 내용 저장' : '적기'}</button><button type="button" class="ghost small" data-act="lcancel">닫기</button></div>
  </form>`;
}

// 트리플 가계부 CSV 가져오기 (트리플은 2026-11-03 종료, 가계부는 CSV로만 남음)
function ledgerImportBox(s){
  const sh = s.sh || {}; const p = sh.limp;
  return `<div class="box" id="limpbox"><details class="more keepopen" data-v="limp"${VOPEN.has('limp') || p || sh.limpMsg ? ' open' : ''}><summary>트리플 가계부 가져오기 (CSV 파일)</summary>
    <p class="fine">트리플은 11월 3일에 끝나고 가계부는 CSV 파일로만 남아요. 트리플 가계부 화면 오른쪽 위 ··· → '가계부 내보내기(CSV)'로 만든 파일을 고르면, '1 일차'를 이 여행 날짜에 맞춰 넣고 낸 사람·나눠 낼 사람도 옮겨요. 파일은 이 기기에서만 읽어요.</p>
    <div><label class="ghost small filebtn">CSV 파일 고르기<input type="file" accept=".csv,text/csv" data-limport hidden></label></div>
    ${sh.limpMsg ? `<p class="${sh.limpBad ? 'warnline' : 'lmsg'}" role="status">${esc(sh.limpMsg)}</p>` : ''}
    ${p ? `<div class="box tip"><h2>이대로 가져올까요?</h2>
      <ul class="bklist">
        <li>${esc(sh.limpName || '')} · 지출 ${p.items.length}건${p.items.length ? ` (${[p.sum.JPY ? lmoney(p.sum.JPY, 'JPY') : '', p.sum.KRW ? lmoney(p.sum.KRW, 'KRW') : ''].filter(Boolean).join(' + ')})` : ''}</li>
        <li>트리플의 1 일차 = ${esc(dayLabel(s, p.firstDay))}</li>
        ${p.people.length ? `<li>사람: ${esc(p.people.join(', '))} — 이름은 가져온 뒤 정산 칸에서 고칠 수 있어요</li>` : ''}
        ${p.dup ? `<li>이미 가져온 ${p.dup}건은 건너뛰어요</li>` : ''}
        ${p.late ? `<li>이 여행보다 긴 일차의 ${p.late}건은 '여행 후'로 넣어요</li>` : ''}
        ${p.other ? `<li>엔·원이 아닌 통화 ${p.other}건은 트리플이 바꿔 둔 원화 금액으로 넣어요</li>` : ''}
      </ul>
      <div class="pfoot"><button type="button" class="primary small" data-act="limpok"${p.items.length ? '' : ' disabled'}>가져오기</button><button type="button" class="ghost small" data-act="limpcancel">취소</button></div>
    </div>` : ''}
  </details></div>`;
}

// 예산: 정하지 않았으면 칸만, 정했으면 쓴 돈·남은 돈·하루에 쓸 수 있는 돈 (넘어도 부드럽게)
const wonVal = v => v > 0 ? v.toLocaleString('ko-KR') : '';
function budgetBox(s, today){
  const sh = s.sh || {}; const b = budgetOf(s); const v = budgetView(s, today); const ln = budgetLines(v);
  const edit = !v.on || sh.lbedit; const catsOpen = sh.lbcats || Object.keys(b.cats).length;
  const bar = (pct, level) => `<span class="meter bmeter${level === 'over' ? ' bover' : ''}"><span style="width:${Math.min(100, Math.max(pct ? 3 : 0, pct))}%"></span></span>`;
  return `<div class="box" id="lbudget">
    <h2>예산<small>${v.on ? `${manwon(v.total)}${v.fromCats ? ' · 분류별 합' : ''}` : '원화로'}</small></h2>
    ${v.on ? `<p class="bnums"><b>${manwon(v.spent)}</b> 썼어요 <span class="fine">/ ${manwon(v.total)} · ${v.pct}%</span></p>
      ${bar(v.pct, v.level)}
      <p class="bnote${v.level === 'ok' ? '' : ' bsoft'}">${esc(ln.head)}${ln.day ? `<br><span class="fine">${esc(ln.day)}</span>` : ''}</p>
      ${v.missing ? `<p class="fine">환율을 아직 못 받아서 엔화 지출 ${v.missing}건은 예산에 넣지 못했어요. 아래 정산 칸에 환율을 넣어 주세요.</p>` : ''}
      ${v.cats.length ? `<ul class="lcats bcats">${v.cats.map(c => `<li><span>${c.icon} ${esc(c.label)}</span>${bar(c.pct, c.level)}<b${c.level === 'over' ? ' class="bsoftk"' : ''}>${esc(catLine(c))}</b></li>`).join('')}</ul>
        ${v.cats.some(c => c.level === 'over') ? `<p class="fine">${v.cats.filter(c => c.level === 'over').map(c => `${esc(c.label)} 예산보다 ${manwon(-c.left)} 더 썼어요`).join(' · ')}. 다른 분류에서 조금 아끼면 돼요.</p>` : ''}` : ''}
      ${edit ? '' : '<div class="pfoot"><button type="button" class="link" data-act="lbedit">예산 고치기</button></div>'}` : ''}
    ${edit ? `<label class="lrate" for="lbtotal">여행 전체 예산 (원)<input id="lbtotal" type="text" inputmode="numeric" data-bud="total" value="${esc(wonVal(b.total))}" placeholder="예: 2,000,000 또는 200만"></label>
      <p class="fine">항공권·숙소처럼 여행 전에 낸 돈도 같이 세요. 외국 돈으로 적은 지출은 정산 환율로 원화로 바꿔 계산해요.${s.shareId && sh.trip ? ' 예산도 함께 짜는 사람 모두에게 보여요.' : ''}</p>
      ${catsOpen ? `<fieldset class="bcatin"><legend>분류별 예산 (원, 비우면 안 정함)</legend>${CATS.map(c => `<label for="lb_${c.key}"><span>${c.icon} ${esc(c.label)}</span><input id="lb_${c.key}" type="text" inputmode="numeric" data-bud="${c.key}" value="${esc(wonVal(b.cats[c.key] || 0))}" placeholder="예: 50만"></label>`).join('')}</fieldset>
        ${v.catOver ? `<p class="fine">분류별 예산을 더하면 전체 예산보다 ${manwon(v.catOver)} 많아요.</p>` : ''}`
        : '<div><button type="button" class="link" data-act="lbcats">분류별로도 정하기</button></div>'}
      ${v.on ? '<div class="pfoot"><button type="button" class="ghost small" data-act="lbdone">다 정했어요</button></div>' : ''}` : ''}
  </div>`;
}

export function vLedger(s){
  const sh = s.sh || {}; const today = sh.today || ''; const L = ledgerSummary(s); const party = partyOf(s);
  const shared = !!(s.shareId && sh.trip);
  const editing = sh.ledit && (s.spend || {})[sh.ledit] ? Object.assign({ id:sh.ledit }, s.spend[sh.ledit]) : null;
  const name = id => esc((party.find(p => p.id === id) || {}).name || '?');
  const members = shared ? Object.values(sh.trip.members || {}).map(m => m.name).filter(n => n && !party.some(p => p.name === n)) : [];
  const mc = mainCur(s), unit = (CURRENCY[mc] || { label:'엔' }).label, r0 = rateOf(s);
  const other = REGION.curs.filter(c => c !== mc && ratesOf(s)[c] > 0).map(c => `1${CURRENCY[c].label} = ${ratesOf(s)[c].toFixed(2)}원`).join(', ');
  const fx = r0 > 0 ? `1${unit} = ${r0.toFixed(2)}원${other ? `, ${other}` : ''}${s.lrate > 0 ? ' (직접 넣은 환율)' : s.fx && s.fx.src ? ` (${esc(s.fx.src)} ${esc(s.fx.date || '')})` : ''}` : '';
  return `<section class="step">
    <p class="eyebrow">Step 9 · 가계부</p>
    <h1>함께 쓰는 가계부</h1>
    <p class="lead">쓴 돈을 한 줄로 적으면 원화로 바꿔 합치고, 누가 누구에게 얼마를 보내면 되는지 계산해요.</p>
    ${buildDays(s).length ? `<p class="fine">여행이 끝나면 <button type="button" class="link" data-act="recopen">📔 여행 기록 한 장</button>으로 날짜별 간 곳·쓴 돈·사진을 묶어 가족에게 보낼 수 있어요.</p>` : ''}
    <div class="box tip"><p>${shared ? '함께 짜는 여행이라 <b>가계부도 참여자 모두와 공유</b>돼요. 누가 적어도 모두의 화면에 바로 보여요.' : '지금은 <b>이 기기에만</b> 저장돼요. 가족과 같이 적으려면 오른쪽 위 \'함께 짜기\'로 여행을 공유해 주세요. 공유하면 가계부도 함께 보여요.'}</p></div>
    <form class="box" id="ledgerform" autocomplete="off">
      <h2>한 줄로 적기</h2>
      <div class="lline"><input id="lline" type="text" maxlength="120" enterkeyhint="done" placeholder="예: ${esc(lexOne())}" aria-label="지출을 한 줄로 적기" aria-describedby="lprev"><button type="submit" class="primary small">적기</button></div>
      <details class="more aipaste"><summary>🧾 AI 영수증 답 붙여 넣기</summary>
        <p class="fine">📷로 영수증을 AI에게 보낸 뒤, AI 답을 통째로 복사해 붙여 넣으세요. 가계부에 적을 한 줄을 찾아 위 칸에 채워 드려요.</p>
        <textarea id="aipaste" rows="4" placeholder="AI 답을 여기에 붙여 넣기"></textarea>
        <div><button type="button" class="ghost small" data-act="aipaste">가계부 줄 찾기</button></div>
      </details>
      <p id="lprev" class="fine" aria-live="polite">${esc(ledgerHint(s, { today, cur:mainCur(s) }))}</p>
      ${sh.lmsg ? `<p class="lmsg${sh.lerr ? ' bad' : ''}" role="status">${esc(sh.lmsg)}${sh.lundo && (s.spend || {})[sh.lundo] ? ' <button type="button" class="link" data-act="lundo">되돌리기</button>' : ''}</p>` : ''}
      <p class="fine lex">이렇게도 돼요: ${lexOf().map(x => `<button type="button" class="link" data-act="lex" data-v="${esc(x)}">${esc(x)}</button>`).join(' · ')}</p>
      <p class="fine">어제·그제, '2일차', '3/8', '여행 전', 사람 이름, 카드·현금, '따로'(혼자 부담), '${esc(LEX_EACH[REGION.key] || LEX_EACH.tokyo)}'을 알아들어요.${sh.lmore || editing ? '' : ' <button type="button" class="link" data-act="lmore">자세히 적기</button>'}</p>
    </form>
    ${sh.lmore || editing ? ledgerDetail(s, editing, today) : ''}
    ${budgetBox(s, today)}
    ${L.count ? `<div class="box">
      <h2>지금까지 쓴 돈<small>${L.count}건</small></h2>
      <p class="ltotal">${lmoney(L.total, L.base)}</p>
      <p class="fine">${Object.entries(L.byCur).filter(([, v]) => v).map(([c, v]) => lmoney(v, c)).join(' + ')}${party.length > 1 ? ` · ${party.length}명이면 1인당 ${lmoney(L.total / party.length, L.base)}` : ''}</p>
      ${L.missing ? `<p class="warnline">환율을 아직 못 받아서 외국 돈 지출 ${L.missing}건은 합계에 넣지 못했어요. 아래에 정산 환율을 넣어 주세요.</p>` : ''}
      <ul class="lcats">${L.byCat.map(c => `<li><span>${c.icon} ${esc(c.label)}</span><span class="meter"><span style="width:${Math.max(3, c.value / L.total * 100)}%"></span></span><b>${lmoney(c.value, L.base)}</b></li>`).join('')}</ul>
      ${L.byPay.cash || L.byPay.card || L.byPay.ic ? `<p class="fine">${[['cash', '현금'], ['card', '카드'], ['ic', '교통카드']].filter(([k]) => L.byPay[k]).map(([k, l]) => `${l} ${lmoney(L.byPay[k], L.base)}`).join(' · ')}</p>` : ''}
      <div class="pfoot"><button type="button" class="ghost small" data-act="lexport">엑셀로 내보내기</button></div>
      ${sh.lxmsg ? `<p class="lmsg${sh.lxbad ? ' bad' : ''}" role="status">${esc(sh.lxmsg)}</p>` : ''}
      <p class="fine">지출 목록을 엑셀에서 바로 열리는 CSV 파일로 만들어요. 폰에서는 보내기 창이 뜨고, 컴퓨터에서는 내려받아요.</p>
    </div>` : ''}
    <div class="box">
      <h2>정산<small>누가 누구에게</small></h2>
      <ul class="lppl">${L.people.map(p => `<li>
        <input type="text" maxlength="12" value="${esc(p.name)}" data-lname="${esc(p.id)}" aria-label="정산할 사람 이름">
        <span class="fine">낸 돈 ${lmoney(p.paid, L.base)} · 몫 ${lmoney(p.owe, L.base)}</span>
        ${party.length > 1 && !personUsed(s, p.id) ? `<button type="button" class="link" data-act="lpdel" data-v="${esc(p.id)}" aria-label="${esc(p.name)} 빼기">빼기</button>` : ''}
      </li>`).join('')}</ul>
      <div class="pfoot"><button type="button" class="ghost small" data-act="lpadd">사람 더하기</button>${members.length ? `<button type="button" class="ghost small" data-act="lpmembers">함께 짜는 사람 ${members.length}명 넣기</button>` : ''}</div>
      ${party.length < 2 ? '<p class="fine">두 명 이상이면 1인당 금액과 \'누가 누구에게 얼마\'를 계산해요. 아이처럼 돈을 안 내는 사람은 넣지 않아도 돼요.</p>'
        : L.transfers.length ? `<ul class="ltx">${L.transfers.map(t => `<li><b>${name(t.from)}</b> → <b>${name(t.to)}</b><span>${lmoney(t.amt, L.base)}</span></li>`).join('')}</ul>`
        : L.count ? '<p class="fine">모두 자기 몫만큼 냈어요. 보낼 돈이 없어요.</p>' : ''}
      <label class="lrate">정산 환율 (1${unit} = ?원)<input type="number" inputmode="decimal" min="0" step="0.01" data-lrate value="${s.lrate > 0 ? esc(String(s.lrate)) : ''}" placeholder="${r0 > 0 && !(s.lrate > 0) ? esc(r0.toFixed(2)) : (mc === 'JPY' ? '예: 9.35' : '예: 175')}"></label>
      <p class="fine">${fx ? `지금 ${fx}로 계산해요. ` : ''}실제로 환전한 환율로 나누려면 숫자를 넣고, 비우면 받아 온 환율을 써요.</p>
    </div>
    ${L.groups.length ? L.groups.map(g => `<h2 class="vday">${esc(g.d ? dayLabel(s, g.d) : '날짜 없음')}<small>${lmoney(g.total, L.base)}</small></h2>
      <ul class="llist">${g.items.map(e => ledgerRow(s, e, L, sh.ldel)).join('')}</ul>`).join('')
      : '<p class="empty">아직 적은 지출이 없어요. 위 칸에 "' + esc(lexOne()) + '"처럼 적어 보세요.</p>'}
    ${ledgerImportBox(s)}
  </section>`;
}

/* 앱이 고른 가족 식당 (js/eats.js, 자료는 지역 파일의 EATS). 담으면 장소처럼 일정의 점심·저녁 자리에 들어감(logic.js eatPlace·mealStop, v0.92.0).
   장소 담기 단계(eatsBox·검색), 이날의 메인 근처(mainNear), 끼니 자리 근처(foodSlot)에서 보여 줌. 이름을 누르면 펼쳐짐 */
//   opt.d: 그날 카드 안이면 '이날 담기'(그날 일정으로, app.js eatday), 아니면 담기 켜고 끄기
function eatPick(s, e, opt){
  const on = !!(s.picked && s.picked[e.id]); const d = opt && opt.d;
  if(d && (d.items.some(p => p.id === e.id) || (d.meals || []).some(p => p.id === e.id)))
    return `<button type="button" class="pickbtn" data-act="pick" data-v="${esc(e.id)}" aria-pressed="true" aria-label="${esc(e.name)} 빼기">이날 담음 ✓</button>`;
  if(d) return `<button type="button" class="pickbtn" data-act="eatday" data-v="${esc(e.id)}|${d.i}" aria-pressed="false">${on ? '이날로' : '이날 담기'}</button>`;
  return `<button type="button" class="pickbtn" data-act="pick" data-v="${esc(e.id)}" aria-pressed="${on}" aria-label="${esc(e.name)} ${on ? '빼기' : '담기'}">${on ? '담음 ✓' : '담기'}</button>`;
}
function eatRow(s, e, opt){
  const pr = priceText(e.price); const sz = cityOfArea(e.area) === 'sz';
  const away = e.km == null ? '' : e.walk <= 15 ? ` · 걸어서 ${e.walk}분` : ` · 약 ${e.km.toFixed(1)}km`;
  const link = (u, t) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
  const line = `${esc(e.kind)} · ${pr ? `1인 약 ${esc(pr)}` : '가격 정보 없음'}${pricey(e) ? ' · 💸 특별한 한 끼' : ''}${away}${e.off ? ' · <span class="closed">이날 쉬어요</span>' : ''}${grBit(e.id)}`;
  const more = `<p class="fine">⏳ ${esc(e.queue)}<br>🕘 ${esc(e.hours)}${e.closed && e.closed.length ? ` · ${esc(closedText(e))}` : ''}${e.note ? `<br>${esc(e.note)}` : ''}</p>
        <p class="fine">${e.book ? '출처 안내서 값이에요(공식 확인 전).' : `출처 ${e.src.map(u => link(u, esc(srcName(u)) + ' ↗')).join(' · ')} (${esc(e.checked)} 확인)`} 그 뒤에 바뀌었을 수 있으니 가기 전에 구글 지도에서 확인하세요.</p>`;
  const body = `<span>${esc(e.menu)}</span>
      ${e.addr ? `<span>📍 ${esc(e.addr)}</span>` : ''}
      <span>👨‍👩‍👧 ${esc(e.kid)}${e.spicy ? ' 매운 메뉴도 있어요.' : ''}</span>
      <span class="lacts">${link(eatMapUrl(e), '구글 지도 ↗')}${sz ? link(eatAmapUrl(e), '가오더 지도 ↗') : ''}</span>`;
  return `<li class="imp eat"><details class="eatc"><summary><b>${eatIcon(e)} ${esc(e.name)}</b><span>${line}</span></summary>
      <div class="sbody"><span>${esc(e.local)}</span>${body}${more}</div></details>${eatPick(s, e, opt)}</li>`;
}
function eatsBox(s, cities){
  if(!EATS.length) return '';
  const one = s.areaFilter !== 'all' && AREAS[s.areaFilter];
  const groups = eatsByArea(EATS, AREAS, { cities, area:s.areaFilter });
  const n = groups.reduce((x, g) => x + g.items.length, 0);
  if(!n) return one ? `<p class="fine">🍜 ${esc(one.name)}에는 앱이 고른 식당이 아직 없어요. 여행 중엔 '오늘 하루' 화면의 식당 찾기를 써 주세요.</p>` : '';
  return `<details class="box more eatbox"${(s.sh || {}).eatsOpen ? ' open' : ''}><summary>🍜 ${one ? esc(one.name) : '동네별'} 가족 식당 ${n}곳</summary>
    <p class="fine">아이와 함께 가기 좋은 곳을 미슐랭 가이드·현지 매체 등 출처 두 곳 이상으로 확인해 골랐어요(2026년 11월). <b>'담기'를 누르면 일정 단계에서 가까운 날의 점심·저녁 자리에 넣어 드려요</b>(하루 두 곳까지, 디저트·카페는 그냥 들르는 곳으로). 안 담아도 여행 중 '오늘 하루' 화면에서 점심·저녁 자리 근처 식당으로 다시 보여 드려요.</p>
    <p class="fine">가격은 대략값이에요. 그 뒤에 문을 닫거나 영업시간이 바뀌었을 수 있으니 가기 전에 구글 지도에서 한 번 확인하세요.</p>
    <div class="pfoot"><button type="button" class="primary small" data-act="mapeats">🗺 가족 식당 지도로 보기</button></div>
    <p class="fine">지도에서 위치를 보고 구글 평점(별점·매긴 사람 수)도 받아 볼 수 있어요. 받은 평점은 아래 목록에도 나와요.</p>
    ${groups.map(g => `<h3 class="vday">${cities.length > 1 ? CITY_FLAG[g.area.city] + ' ' : ''}${esc(g.area.name)}</h3><ul class="implist flist">${g.items.map(e => eatRow(s, e)).join('')}</ul>`).join('')}
  </details>`;
}

/* 동선 위 식당 찾기 (오늘 하루 화면): 점심·저녁 때 있을 곳 근처 식당을 구글에서 (평점·그 시간 영업·걸어서 몇 분) */
const foodOpenText = o => o === true ? '<span class="fopen">이 시간 영업</span>' : o === false ? '<span class="closed">이 시간엔 안 열어요</span>' : '<span>영업시간 정보 없음</span>';
function foodRow(d, k, r){
  return `<li class="imp"><div class="sbody"><b>${esc(r.name)}</b>
      <span>${esc(r.cuisine)}${r.rating ? ` · ★ ${r.rating.toFixed(1)}${r.ratingN ? ` (${r.ratingN.toLocaleString('ko-KR')})` : ''}` : ''} · 걸어서 ${walkMin(r.km)}분 · ${foodOpenText(r.open)}</span>
      ${r.mapsUrl ? `<span class="lacts"><a class="link" href="${esc(r.mapsUrl)}" target="_blank" rel="noopener">구글 지도 ↗</a></span>` : ''}</div>
    <button type="button" class="ghost small" data-act="fadd" data-v="${d.i}|${k}|${esc(r.id)}">일정에 넣기</button></li>`;
}
function foodSlot(s, d, m, k){
  const sh = s.sh || {};
  const st = (sh.food || {})[foodKey(m.at)]; const ml = m.meal === 'lunch' ? '점심' : '저녁';
  const list = st && st.items ? rankFood(st.items, d.wd, m.time, 8) : null;
  const near = eatsNear(EATS, m.at, { wd:d.wd, meal:true, cheap:m.meal === 'lunch' });   // 점심은 가벼운 곳 먼저
  const pl = m.planned;
  return `<div class="fslot"><p><b>${ml} ${m.time}</b> · ${esc(m.why)}</p>
    ${pl ? `<p class="pnote">🍴 ${ml}은 담아 둔 <b>${esc(pl.name)}</b>${pl.ja ? ` (${esc(pl.ja)})` : ''}에서 먹어요. <a class="link" href="${esc(gsaveUrl(pl))}" target="_blank" rel="noopener">구글 지도 ↗</a></p><p class="fine">아래는 다른 곳을 찾을 때 보세요.</p>` : ''}
    ${near.length ? `<p class="fine">앱이 고른 가족 식당 · 이름을 누르면 메뉴·주소·지도가 펼쳐져요 (가격은 대략값)</p><ul class="implist flist">${near.map(e => eatRow(s, e, { d })).join('')}</ul>` : ''}
    ${list ? (list.length ? `<ul class="implist flist">${list.map(r => foodRow(d, k, r)).join('')}</ul>` : '<p class="fine">이 근처 500m 안에서 식당을 못 찾았어요.</p>')
      : `<div class="pfoot"><button type="button" class="primary small" data-act="ffind" data-v="${d.i}|${k}"${st && st.busy ? ' disabled' : ''}>${st && st.busy ? '찾는 중…' : `근처 ${ml} 식당 찾기`}</button></div>`}
    ${st && st.err ? `<p class="warnline">${esc(st.err)}</p>` : ''}
    <a class="link" href="${esc(moreFoodUrl(m.at, m.meal))}" target="_blank" rel="noopener">구글 지도에서 더 보기 ↗</a>
  </div>`;
}
function foodBox(s, d, hotel){
  const slots = mealSlots(d, hotel, d.to); if(!slots.length) return '';
  return `<div class="box" id="foodbox"><h2>이날 식당<small>${slots.map(m => m.meal === 'lunch' ? '점심' : '저녁').join('·')}</small></h2>
    ${slots.map((m, k) => foodSlot(s, d, m, k)).join('')}
    <p class="fine">버튼을 누르면 그 장소 좌표를 구글로 보내 근처 식당을 찾아요.${EATS.length ? ' 앱이 고른 식당의 지도 링크는 누르면 식당 이름과 주소가 구글(선전은 가오더)로 가요.' : ''} ${REGION.key === 'tokyo' ? '일본은 정기휴무·예약제·현금만 받는 곳이 많으니' : '선전(중국 본토)은 알리페이·위챗페이로 내는 곳이 많고 구글 지도 정보가 늦을 수 있으니'} 가기 전에 한 번 더 확인하세요.</p>
  </div>`;
}

/* 안전·긴급 정보 한 장 (단계 밖, 위 '긴급' 버튼). 인터넷 없이 열림 */
// 홍콩·선전 미아 카드 (번체·간체 둘 다: 홍콩·선전 어디서 보여 줘도 읽히게)
function kidCardZh(phone, hotel){
  return ['我迷路了。請打電話給我的父母。', '我迷路了。请给我的父母打电话。', phone ? `☎ ${phone}` : '☎ (부모 연락처를 넣어 주세요)', hotel ? `🏨 ${hotel}` : ''].filter(Boolean).join('\n');
}
// 홍콩·선전 긴급 정보 (js/regions/hksz-guide.js, 공식 출처로 확인)
function vSafetyHKSZ(s){
  const sf = s.safety || {}; const hc = sosHotel(s);
  const kids = s.who === 'family' && (s.kids || []).length;
  const big = HK.CALLS.filter(c => c.big); const rest = HK.CALLS.filter(c => !c.big);
  const cityTag = c => c.city === 'hk' ? '홍콩' : c.city === 'sz' ? '선전' : '';
  const phr = (list, pre) => `<ul class="sosphr">${list.map((p, i) => `<li><button type="button" data-act="sbig" data-v="${pre}${i}"><b>${esc(p.local)}</b><span>${esc(p.ko)} · ${esc(p.read)}</span></button></li>`).join('')}</ul>`;
  return `<section class="step sos">
    <p class="eyebrow">긴급</p>
    <h1>안전·긴급 정보</h1>
    <p class="lead">인터넷이 없어도 열려요. 홍콩과 선전(중국 본토)은 긴급번호·공관·쓰는 글자가 달라요.</p>
    <div class="sosbig">${big.map(c => `<a class="sosbtn" href="${telHref(c.tel)}"><b>${esc(c.num)}</b><span>${c.label.includes(cityTag(c)) ? '' : esc(cityTag(c)) + ' '}${esc(c.label)}</span></a>`).join('')}</div>
    <p class="fine">${big.map(c => `<b>${esc(c.num)}</b>(${esc(cityTag(c))}) ${esc(c.when)}`).join('<br>')}</p>
    <div class="box"><h2>도움받을 곳</h2>
      <ul class="soslist">${rest.map(c => `<li><div class="sbody"><b>${esc(c.label)}</b><span>${esc(c.when)}</span></div><a class="link" href="${telHref(c.tel)}">${esc(c.num)}</a></li>`).join('')}</ul>
      <p class="fine">${esc(HK.CHECKED)}에 주홍콩·주광저우 총영사관, 외교부, 홍콩 정부·중국 공관 공식 누리집에서 확인한 내용이에요. 출발 전에 한 번 더 확인해 주세요.</p>
    </div>
    <div class="box" id="soshotel"><h2>숙소 주소 카드<small>택시·길 묻기</small></h2>
      <div class="soscard"><p class="sosja">請帶我去這個地址 / 请带我去这个地址</p><b>${esc(hc.name || '숙소 이름을 넣어 주세요')}</b>${hc.addr ? `<span>${esc(hc.addr)}</span>` : ''}${hc.tel ? `<span>TEL ${esc(hc.tel)}</span>` : ''}</div>
      ${addrWarn(s, hc)}<div class="pfoot"><button type="button" class="primary small" data-act="sbig" data-v="hotel">크게 보여 주기</button>${otherHotelCards(s, hc.id).map(h => `<button type="button" class="ghost small" data-act="sbig" data-v="hotel:${esc(h.id)}">🏨 ${esc(h.name)}</button>`).join('')}</div>
      <label for="sfname">숙소 이름 (중국어 이름이면 더 좋아요)<input id="sfname" type="text" maxlength="80" data-sf="hname" value="${esc(sf.hname || '')}" placeholder="${esc(hc.name || '예약 확인서의 숙소 이름')}"></label>
      <label for="sfaddr">주소 (예약 확인서의 중국어 주소를 붙여 넣기)<input id="sfaddr" type="text" maxlength="120" data-sf="addr" value="${esc(sf.addr || '')}"></label>
      <label for="sftel">숙소 전화<input id="sftel" type="tel" maxlength="30" data-sf="tel" value="${esc(sf.tel || '')}" placeholder="예: +852-1234-5678"></label>
      <p class="fine">홍콩·선전 숙소를 나눠 자면 그날 밤 숙소로 바꿔 넣어 주세요. 함께 짜는 여행이면 가족 모두의 화면에 같이 보여요.</p>
    </div>
    ${kids ? `<div class="box" id="soskid"><h2>아이를 잃어버렸을 때</h2>
      <p class="pnote">${esc(HK.LOST[HK.LOST.length - 1].d)}</p>
      <label for="sfmeet">만날 장소 (가족이 미리 정해 두기)<input id="sfmeet" type="text" maxlength="80" data-sf="meet" value="${esc(sf.meet || '')}" placeholder="예: 들어온 출입구 앞"></label>
      <label for="sfphone">부모 연락처 (이 기기에만 저장)<input id="sfphone" type="tel" maxlength="30" data-sphone value="${esc(s.sphone || '')}" placeholder="예: +82-10-1234-5678"></label>
      <div class="soscard"><p class="sosja">${esc(kidCardZh(s.sphone, hc.name)).replace(/\n/g, '<br>')}</p></div>
      <div class="pfoot"><button type="button" class="ghost small" data-act="sbig" data-v="kid">아이 카드 크게 보기</button></div>
      <p class="fine">국경 검사장처럼 사람이 많은 곳에서는 손을 꼭 잡고 다녀요. 아이 휴대폰 배경으로 이 카드를 캡처해 두세요.</p>
    </div>` : ''}
    <div class="box"><h2>보여 주는 광둥어 (홍콩)<small>누르면 크게</small></h2>${phr(HK.PHRASES.hk, 'h')}</div>
    <div class="box"><h2>보여 주는 중국어 (선전)<small>누르면 크게</small></h2>${phr(HK.PHRASES.sz, 'z')}</div>
    <div class="box"><h2>💬 더 많은 부탁·질문<small>식당·가게·택시</small></h2><p class="pnote">값 묻기, 여기서 세워 주세요, 영수증, 물건을 두고 내림처럼 자주 쓰는 말을 크게 보여 주고, 상대가 답을 누르거나 숫자를 쓰면 한국어로 보여 줘요. 인터넷이 없어도 돼요.</p><div><button type="button" class="ghost small" data-act="asktalkgo">문구 열기</button></div></div>
    <div class="box"><p class="pnote">🧭 입국·국경, 교통(옥토퍼스·지하철·공항 가는 길), 돈 내기 안내는 <b>도움 → 현지 안내</b>에 식당·현장 요령과 함께 모아 뒀어요. 여기엔 급할 때 쓰는 것만 남겼어요.</p><div><button type="button" class="ghost small" data-act="helpgo" data-v="localguide">🧭 현지 안내 열기</button></div></div>
    <div class="box"><h2>홍콩 태풍·폭우 경보 때</h2><ol class="sosq">${HK.WEATHER.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
    ${idBox(s, 'sos')}
    <div class="box"><h2>잃어버렸을 때</h2>
      <ul class="soslist">${HK.LOST.slice(0, -1).map(x => `<li><div class="sbody"><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></li>`).join('')}</ul>
    </div>
    ${HK.CONSULATES.map(c => `<div class="box"><h2>${esc(c.name)}</h2><p class="pnote">${esc(c.local)}<br>${esc(c.addr)}${c.hours ? `<br>${esc(c.hours)}` : ''}</p></div>`).join('')}
    ${sosBig(s)}
  </section>`;
}
// 크게 보여 줄 때 쓰는 말: 도쿄 일본어 · 홍콩 광둥어(번체) · 선전 보통화(간체). 숙소·아이 카드는 그날 밤 숙소가 있는 도시 말
// 숙소 카드 주소가 비었거나 한글이 섞이면 기사님이 못 읽음 → 미리 알림
function addrWarn(s, hc){
  const loc = s.city === 'hksz' ? '한자' : '일본어';
  if(!(hc.addr || '').trim()) return `<p class="warnline">주소를 아직 안 넣었어요. 예약 확인서의 ${loc} 주소를 붙여 넣어 두면 택시에서 이 화면만 보여 주면 돼요.</p>`;
  return /[가-힣]/.test(hc.addr) ? `<p class="warnline">주소에 한글이 섞여 있어요. 기사님이 읽을 수 있게 예약 확인서의 ${loc} 주소로 넣어 주세요.</p>` : '';
}
function sosCur(s, b, hc){
  if(s.city !== 'hksz' || b[0] === 'p') return 'JPY';
  if(b[0] === 'z') return 'CNY';
  if(b[0] === 'h' && !b.startsWith('hotel')) return 'HKD';
  const h = (s.hotels || []).find(x => x.id === hc.id);
  return h && cityOfArea(h.area) === 'sz' ? 'CNY' : 'HKD';
}
function sosBig(s){
  const b = (s.sh || {}).sbig; if(!b) return '';
  const isHotel = b === 'hotel' || b.startsWith('hotel:'); const hk = s.city === 'hksz';
  const hc = b.startsWith('hotel:') ? (otherHotelCards(s, '').find(x => x.id === b.slice(6)) || sosHotel(s)) : sosHotel(s);
  // 문장: 일본어 p0…, 홍콩(광둥어) h0…, 선전(보통화) z0…
  const ph = b[0] === 'p' ? PHRASES[+b.slice(1)] : (b[0] === 'h' && !isHotel) ? HK.PHRASES.hk[+b.slice(1)] : b[0] === 'z' ? HK.PHRASES.sz[+b.slice(1)] : null;
  const ja = isHotel ? [hk ? '請帶我去這個地址\n请带我去这个地址' : 'この住所に行きたいです', hc.name, hc.addr, hc.tel ? `TEL ${hc.tel}` : ''].filter(Boolean).join('\n')
    : b === 'kid' ? (hk ? kidCardZh(s.sphone, hc.name) : kidCardJa(s.sphone, hc.name)) : ph ? (ph.ja || ph.local) : '';
  const ko = isHotel ? '이 주소로 가고 싶어요' : b === 'kid' ? '길을 잃었어요. 이 번호로 전화해 주세요' : ph ? `${ph.ko} · ${ph.read}` : '';
  const cur = sosCur(s, b, hc), w = talkWords(cur);
  // 소리로 읽을 말: 홍콩·선전 숙소·아이 카드는 두 글자체 가운데 그 도시 것 한 줄만, 한글 안내 줄은 빼고
  const lines = ja.split('\n');
  const say = lines.filter((x, i) => !(hk && (isHotel || b === 'kid') && i === (cur === 'CNY' ? 0 : 1)) && !/[가-힣]/.test(x)).map(x => x.replace(/[☎🏨]/gu, '').trim()).filter(Boolean).join('。');
  const rp = (s.sh || {}).sreply ? REPLIES.find(x => x.key === s.sh.sreply) : null, nm = (s.sh || {}).snum ? numSay(s, s.sh.snum, cur) : '';
  const speak = globalThis.speechSynthesis ? '<button type="button" data-act="sbigspeak">🔊 소리로 들려주기</button>' : '';
  return `<div class="askbig sosover" role="dialog" aria-label="크게 보기" lang="${w.html}">
    <div class="askbigtop"><button type="button" class="askbigclose" data-act="sbig" data-v="">닫기</button>${speak}</div>
    ${rp ? `<p class="askbigmsg" role="status" lang="ko">👉 상대 답: ${esc(rp.ko)}</p>` : ''}${nm ? `<p class="askbigmsg" role="status" lang="ko">${esc(nm)}</p>` : ''}
    <p class="sosja" data-say="${esc(say)}">${esc(ja).replace(/\n/g, '<br>')}</p><p class="askbigko" lang="ko">${esc(ko)}</p>
    <p class="askbighead">${esc(w.reply)}</p><div class="askans">${REPLIES.map(x => `<button type="button" data-act="sreply" data-v="${x.key}">${esc(talkOf(x, cur))}</button>`).join('')}</div>${numBox(w, 'snum')}
  </div>`;
}


export function vSafety(s){
  if(s.city === 'hksz') return vSafetyHKSZ(s);
  const sf = s.safety || {}; const hc = sosHotel(s); const calls = callsFor(s);
  const kids = s.who === 'family' && (s.kids || []).length;
  const big = calls.filter(c => c.big), rest = calls.filter(c => !c.big);
  return `<section class="step sos">
    <p class="eyebrow">긴급</p>
    <h1>안전·긴급 정보</h1>
    <p class="lead">인터넷이 없어도 열려요. 출발 전에 한 번 읽어 보고, 숙소 주소를 넣어 두세요.</p>
    ${s.country !== 'jp' ? '<div class="box tip"><p>지금은 일본 정보만 준비했어요. 아래 외교부 영사안전콜센터는 어느 나라에서나 24시간 받아요.</p></div>' : ''}
    <div class="sosbig">${big.map(c => `<a class="sosbtn" href="${telHref(c.tel)}"><b>${esc(c.num)}</b><span>${esc(c.label)}</span></a>`).join('')}</div>
    <p class="fine">${big.map(c => `<b>${esc(c.num)}</b> ${esc(c.when)}`).join('<br>')}</p>
    <div class="box"><h2>도움받을 곳</h2>
      <ul class="soslist">${rest.map(c => `<li><div class="sbody"><b>${esc(c.label)}</b><span>${esc(c.when)}</span></div><a class="link" href="${telHref(c.tel)}">${esc(c.num)}</a></li>`).join('')}</ul>
      <p class="fine">${CHECKED}에 주일본 대한민국 대사관·외교부·일본정부관광국(JNTO)·도쿄도 공식 누리집에서 확인한 번호예요. 출발 전에 외교부 해외안전여행 누리집에서 한 번 더 확인해 주세요. 한국 휴대폰 로밍으로 걸면 국제전화 요금이 나와요.</p>
    </div>
    <div class="box" id="soshotel"><h2>숙소 일본어 카드<small>택시·길 묻기</small></h2>
      <div class="soscard"><p class="sosja">この住所に行きたいです</p><b>${esc(hc.name || '숙소 이름을 넣어 주세요')}</b>${hc.addr ? `<span>${esc(hc.addr)}</span>` : ''}${hc.tel ? `<span>TEL ${esc(hc.tel)}</span>` : ''}</div>
      ${addrWarn(s, hc)}<div class="pfoot"><button type="button" class="primary small" data-act="sbig" data-v="hotel">크게 보여 주기</button>${otherHotelCards(s, hc.id).map(h => `<button type="button" class="ghost small" data-act="sbig" data-v="hotel:${esc(h.id)}">🏨 ${esc(h.name)}</button>`).join('')}${hc.mapUrl ? `<a class="link" href="${esc(hc.mapUrl)}" target="_blank" rel="noopener">지도 ↗</a>` : ''}</div>
      <label for="sfname">숙소 이름 (일본어면 더 좋아요)<input id="sfname" type="text" maxlength="80" data-sf="hname" value="${esc(sf.hname || '')}" placeholder="${esc(hc.name || '예: ホテル○○新宿')}"></label>
      <label for="sfaddr">주소 (예약 확인서의 일본어 주소를 붙여 넣기)<input id="sfaddr" type="text" maxlength="120" data-sf="addr" value="${esc(sf.addr || '')}" placeholder="예: 東京都新宿区…"></label>
      <label for="sftel">숙소 전화<input id="sftel" type="tel" maxlength="30" data-sf="tel" value="${esc(sf.tel || '')}" placeholder="예: 03-1234-5678"></label>
      <p class="fine">함께 짜는 여행이면 가족 모두의 화면에 같이 보여요.</p>
    </div>
    ${kids ? `<div class="box" id="soskid"><h2>아이를 잃어버렸을 때</h2>
      <p class="pnote">${esc(LOST[LOST.length - 1].d)}</p>
      <label for="sfmeet">만날 장소 (가족이 미리 정해 두기)<input id="sfmeet" type="text" maxlength="80" data-sf="meet" value="${esc(sf.meet || '')}" placeholder="예: 신주쿠역 동쪽 출구 알타 앞"></label>
      <label for="sfphone">부모 연락처 (이 기기에만 저장)<input id="sfphone" type="tel" maxlength="30" data-sphone value="${esc(s.sphone || '')}" placeholder="예: +82-10-…"></label>
      <div class="soscard"><p class="sosja">${esc(kidCardJa(s.sphone, hc.name)).replace(/\n/g, '<br>')}</p></div>
      <div class="pfoot"><button type="button" class="ghost small" data-act="sbig" data-v="kid">아이 카드 크게 보기</button></div>
      <p class="fine">이 카드를 캡처해 아이 휴대폰 배경으로 두거나, 종이에 적어 아이 주머니에 넣어 주세요.</p>
    </div>` : ''}
    <div class="box"><h2>보여 주는 일본어<small>누르면 크게</small></h2>
      <ul class="sosphr">${PHRASES.map((p, i) => `<li><button type="button" data-act="sbig" data-v="p${i}"><b>${esc(p.ja)}</b><span>${esc(p.ko)} · ${esc(p.read)}</span></button></li>`).join('')}</ul>
    </div>
    <div class="box"><h2>💬 더 많은 부탁·질문<small>식당·가게·택시</small></h2><p class="pnote">값 묻기, 여기서 세워 주세요, 영수증, 물건을 두고 내림처럼 자주 쓰는 말을 크게 보여 주고, 상대가 답을 누르거나 숫자를 쓰면 한국어로 보여 줘요. 인터넷이 없어도 돼요.</p><div><button type="button" class="ghost small" data-act="asktalkgo">문구 열기</button></div></div>
    <div class="box"><h2>지진이 나면</h2>
      <ol class="sosq">${QUAKE.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <p class="fine">출발 전에 일본 관광청이 감수한 'Safety tips' 앱(한국어, 지진·쓰나미·기상 경보)을 설치해 두면 좋아요.</p>
    </div>
    ${idBox(s, 'sos')}
    <div class="box"><h2>잃어버렸을 때</h2>
      <ul class="soslist">${LOST.slice(0, -1).map(x => `<li><div class="sbody"><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></li>`).join('')}</ul>
    </div>
    <div class="box"><h2>${esc(EMBASSY.name)}</h2>
      <p class="pnote">${esc(EMBASSY.ja)}<br>〒${esc(EMBASSY.zip)} ${esc(EMBASSY.addr)}</p>
      <div class="pfoot"><a class="link" href="${esc(gmap(EMBASSY.addr))}" target="_blank" rel="noopener">지도 ↗</a></div>
    </div>
    ${sosBig(s)}
  </section>`;
}

/* 오늘 하루 (여행 중 앱을 열면 먼저 보이는 화면. 단계 밖) */
function todayVaultCard(it, s){
  const k = kindOf(it.kind); const link = safeHttpsUrl(it.link); const pn = s && it.placeId ? placeName(s, it.placeId) : '';
  // 오늘 꺼낼 예약: 만나는 시각(time)·연결한 일정 장소·메모(집합 장소 등)·현지어 주소도 같이 (2026-12-16, 보관함 카드와 같은 칸)
  return `<article class="vcard">
    <div class="vhead"><span class="vicon" aria-hidden="true">${k.icon}</span><div><h3>${esc(it.title)}</h3><p class="meta">${esc(k.label)}${it.time ? ' · ' + esc(it.time) : ''}${pn && pn !== it.title ? ' · 📍 ' + esc(pn) : ''}</p></div></div>
    ${it.memo ? `<p class="pnote">${esc(it.memo)}</p>` : ''}
    ${it.addr ? `<p class="fine">📍 ${esc(it.addr)} <button type="button" class="link" data-copy="${esc(it.addr)}" data-copymsg="주소를 복사했어요. 지도 앱이나 기사님께 보여 주세요.">복사</button></p>` : ''}
    ${codeRows(it)}
    ${vfilesHtml(s, it)}${s ? paxMissing(s, it) : ''}
    ${link ? `<a class="link" href="${esc(link)}" target="_blank" rel="noopener noreferrer">예약 페이지 ↗</a>` : ''}
  </article>`;
}

function todayWeatherLine(w, now){
  const n = now ? [now.temp != null ? `${Math.round(now.temp)}°` : '', now.hum != null ? `습도 ${Math.round(now.hum)}%` : '', now.text].filter(Boolean).join(' · ') : '';
  const nowLine = n ? `<span class="fine">지금 ${esc(n)} (홍콩 천문대${hkTime(now.at) ? ' ' + esc(hkTime(now.at)) : ''} 관측)</span>` : '';
  if(!w) return nowLine ? `<p class="twx">${nowLine}</p>` : '';
  const t = w.kind === 'forecast'
    ? [w.text, w.hi != null ? `낮 ${Math.round(w.hi)}° / 아침 ${Math.round(w.lo)}°` : '', w.psr ? `큰비 가능성 ${w.psr}` : w.rain != null ? `비 올 확률 ${w.rain}%` : ''].filter(Boolean).join(' · ')
    : [`이맘때 평균 낮 ${Math.round(w.hi)}° / 아침 ${Math.round(w.lo)}°`, w.rainPct != null ? `비 온 날 ${w.rainPct}%` : ''].filter(Boolean).join(' · ');
  return `<p class="twx">${w.kind === 'forecast' ? (w.src === 'hko' ? '천문대 예보' : '예보') : '평년'} · ${esc(t)}${nowLine}${w.kind === 'climate' && w.mean != null ? `<span class="fine">${esc(clothesTip(w.mean))}</span>` : ''}</p>`;
}

// 홍콩 천문대 경보 띠: 여행 중이고 오늘이 홍콩 날짜일 때, 받은 지 3시간 안의 경보만. 누르면 천문대 원문
function hkoWarnBand(s, ph, today, P){
  if(REGION.key !== 'hksz' || ph.phase !== 'during' || !hkDates(P, AREAS).has(today)) return '';
  const ws = freshWarns(s.hko, Date.now()); if(!ws || !ws.length) return '';
  return `<div class="hkow" role="status">${ws.map(w => `<a class="hkoline${w.level === 'high' ? ' high' : ''}" href="${HKO_LINK.warn}" target="_blank" rel="noopener noreferrer">
      <span>${esc(w.icon)} <b>${esc(w.name)}</b> — ${esc(w.tip)}</span>
      <span class="fine">홍콩 천문대${hkTime(w.at) ? ' ' + esc(hkTime(w.at)) : ''} 발표 · 원문 보기 ↗</span></a>`).join('')}</div>`;
}

// 가족 위치 (켜는 사람만, js/loc.js). 함께 짜기 여행에서만
function locBox(s, today){
  const sh = s.sh || {};
  if(!s.shareId) return s.start ? `<p class="fine">📍 가족끼리 서로 위치를 보려면 '함께 짜기'로 여행을 공유해 주세요. 켜는 사람만, 여행 마지막 날까지만 보여요.</p>` : '';
  const can = canShareLoc(s, today);
  const L = locList(sh.locs, { myUid:sh.user && sh.user.uid, today, now:Date.now(), me:sh.locMe });
  if(!can && !L.length) return '';
  const others = Object.entries((sh.trip && sh.trip.members) || {}).filter(([uid]) => !sh.user || uid !== sh.user.uid).map(([, m]) => m.name);
  const endTxt = s.end ? `${+s.end.slice(5, 7)}/${+s.end.slice(8, 10)}` : '';
  const row = l => `<li${l.stale ? ' class="stale"' : ''}><div class="sbody"><b>${l.mine ? '나' : esc(l.name)}</b>
      <span>${esc(l.ageText)}${l.stale ? ' · 오래된 위치' : ''}${l.km != null ? ` · 나와 ${kmText(l.km)}` : ''}${l.acc > 100 ? ` · 오차 약 ${l.acc}m` : ''}</span></div>
      <a class="link" href="${esc(locMapUrl(l))}" target="_blank" rel="noopener">지도에서 보기 ↗</a></li>`;
  let mine;
  if(!sh.user) mine = `<p class="fine">함께 짜기에 로그인하면 쓸 수 있어요.</p>`;
  else if(s.locOn) mine = `<p class="lat">내 위치를 보여 주는 중이에요 · ${esc(endTxt)}까지 <button type="button" class="link" data-act="locoff">끄기</button></p>
      <p class="fine">앱을 열어 둔 동안만 올라가요. 화면을 끄거나 앱을 닫으면 그 자리에서 멈춰요.</p>`;
  else if(!can) mine = '';
  else if(sh.locAsk) mine = `<div class="locask">
      <p><b>내 위치를 이렇게 보여 줘요</b></p>
      <ul>
        <li>보는 사람: 이 여행을 함께 짜는 ${others.length ? esc(others.join(', ')) : '사람(아직 나뿐이에요)'}만</li>
        <li>언제까지: 여행 마지막 날(${esc(endTxt)})까지. 지나면 저절로 꺼지고 서버에 있던 위치도 지워요</li>
        <li>언제 올라가나: 앱을 열어 둔 동안만, 움직이면 바로·아니면 2분마다. 화면을 끄면 멈춰요</li>
        <li>얼마나 자세히: 약 10m 단위. 끄면 바로 지워요</li>
      </ul>
      <div class="pfoot"><button type="button" class="primary small" data-act="locon">위치 보여 주기 켜기</button><button type="button" class="ghost small" data-act="loccancel">그만두기</button></div>
    </div>`;
  else mine = `<div><button type="button" class="ghost small" data-act="locask">📍 내 위치 보여 주기</button></div>`;
  return `<div class="box" id="locbox">
    <h2>📍 가족 위치<small>켜는 사람만</small></h2>
    ${L.length ? `<ul class="loclist">${L.map(row).join('')}</ul>` : '<p class="fine">아직 위치를 보여 주는 사람이 없어요.</p>'}
    ${sh.locMsg ? `<p class="lmsg" role="status">${esc(sh.locMsg)}</p>` : ''}
    ${mine}
  </div>`;
}

// 🚇 홍콩 MTR 다음 열차 (hktransit.js): 출발점(숙소·앞 장소)에서 가까운 역. 누를 때만 부르고 결과는 화면 전용(s.sh.mtr)
//   홍콩 쪽 출발점일 때만 (선전은 범위 밖). key는 그날·출발점이라 다음 장소로 넘어가면 고른 역·결과가 풀림
const ptCity = p => p.key && AREAS[p.key] ? cityOfArea(p.key) : placeCity(p);
function mtrBox(s, date, from){
  if(REGION.key !== 'hksz' || !from || ptCity(from) !== 'hk') return '';
  const near = nearStations(from, 5, 5); if(!near.length) return '';
  const key = `${date}:${from.id || from.hid || from.key || from.name || ''}`;
  const m = (s.sh || {}).mtr; const mine = m && m.key === key ? m : null;
  const sta = mine && MTR_STATIONS[mine.sta] ? mine.sta : near[0].code;
  const nearSet = new Set(near.map(x => x.code));
  const all = Object.values(MTR_STATIONS).filter(x => !nearSet.has(x.code)).sort((a, b) => a.ko.localeCompare(b.ko, 'ko'));
  const opt = (code, label) => `<option value="${code}"${code === sta ? ' selected' : ''}>${esc(label)}</option>`;
  const sel = `<select class="mtrsel" data-mtrsta="${esc(key)}" aria-label="MTR역 고르기">
      <optgroup label="가까운 역">${near.map(x => opt(x.code, `${stationKo(x.code)} · ${distText(x.km)}`)).join('')}</optgroup>
      <optgroup label="다른 역 (가나다순)">${all.map(x => opt(x.code, stationKo(x.code))).join('')}</optgroup></select>`;
  let res = '';
  if(mine && mine.sta === sta){
    if(mine.busy) res = '<p class="fine" role="status">열차 정보를 불러오고 있어요…</p>';
    else if(mine.res) res = `<div class="mtrres" role="status">${mine.res.map(r => {
      const L = MTR_LINES[r.line]; const name = `<b>${esc(L ? L.ko : r.line)}</b>`;
      if(!r.ok) return `<div class="mtrline"><p>${name} <span class="fine">${esc(MTR_ERR[r.err] || MTR_ERR.bad)}</span></p>${r.err === 'alert' ? `<p class="fine" lang="en">${esc(r.msg || '')}${r.url ? ` <a class="link" href="${esc(r.url)}" target="_blank" rel="noopener">MTR 안내 ↗</a>` : ''}</p>` : ''}</div>`;
      return `<div class="mtrline"><p>${name} <span class="fine">${esc(r.at)} 기준</span>${r.delay ? ' <span class="closed">지연 중</span>' : ''}</p>
        <ul class="mtrdirs">${r.dirs.map(d => `<li><span>${esc(dirText(d))}${d.plat ? ` · ${esc(d.plat)}번 승강장` : ''}</span><span class="mtrmins">${d.trains.map(t => `<b>${esc(waitText(t))}</b>${t.min > 0 ? ` <small>${esc(t.time)}</small>` : ''}${d.dests.length > 1 && MTR_STATIONS[t.dest] ? ` <small>${esc(MTR_STATIONS[t.dest].ko)}행</small>` : ''}${t.rac ? ' <small>경마장 경유</small>' : ''}${!d.plat && t.plat ? ` <small>${esc(t.plat)}번</small>` : ''}`).join(' · ')}</span></li>`).join('')}</ul></div>`;
    }).join('')}</div>`;
  }
  return `<div class="mtrbox">
      <div class="mtrrow">${sel}<button type="button" class="ghost small" data-act="mtrnext" data-v="${esc(sta)}|${esc(key)}">🚇 ${mine && mine.res && mine.sta === sta ? '다시 보기' : '가까운 MTR역 다음 열차'}</button></div>
      ${res}
      <p class="fine">누를 때만 고른 역 코드를 홍콩 정부 공개 자료(DATA.GOV.HK)로 보내요. 몇 초 늦을 수 있어요. 자료 MTR · <a class="link" href="${esc(MTR_SOURCE)}" target="_blank" rel="noopener">DATA.GOV.HK ↗</a></p>
    </div>`;
}

// 🛂 홍콩 ↔ 선전 국경 대기 시간 (border.js): 국경을 넘는 날만. 누를 때만 부르고 결과는 화면 전용(s.sh.border, 그날 key)
//   넘는 날: 그날 동선에 국경 구간이 있거나(dayTrips), 숙소를 옮기며 도시가 바뀌거나(d.cross), 여행 중 이동에 선전·국경을 적은 날
function crossInfo(s, d, T){
  if(REGION.key !== 'hksz' || !BORDER.length || !d) return null;
  const pairs = []; let at = '';
  (T || dayTrips(d, d.from)).legs.forEach(l => { const b = l.segs.find(x => x.kind === 'border'); if(!b) return;
    pairs.push([ptCity(l.from), ptCity(l.to)]); if(!at) at = (BORDER.find(x => x.name === b.at) || {}).key || ''; });
  if(d.cross && d.from && d.to) pairs.push([ptCity(d.from), ptCity(d.to)]);
  const mv = movesOn(s, d.key).filter(m => m.k === 'etc').map(m => moveCross(m.from, m.to, m.note)).filter(Boolean);
  if(!pairs.length && !d.cross && !mv.length) return null;
  const dirs = [crossDir(pairs)].concat(mv.map(x => x.dir)).filter(Boolean);
  const dir = dirs.includes('both') || (dirs.includes('out') && dirs.includes('in')) ? 'both' : dirs[0] || '';
  return { dir, at };
}
function chinaArrivalGuide(dir){
  if(dir !== 'out' && dir !== 'both') return '';
  const x = HK.CN_ARRIVAL;
  const official = (url, label) => `<a class="ghost small" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  return `<div data-cn-arrival-guide>
    <p class="fine"><b>중국 입국카드 · 준비 서류</b><br>홍콩 출국카드는 따로 쓰지 않아요. 선전 입국은 여권 원본과 중국 입국카드를 준비하세요.</p>
    <div>${official(x.form, '중국 입국카드 작성 (무료)')}</div>
    <details class="more"><summary>입국카드 쓰는 법 · 가족 QR · 준비 서류</summary>
      <p class="fine"><b>준비:</b> 가족 여권 원본, 선전 숙소 예약 확인서(주소·연락처), 귀국 항공권, 실제 검문소 이름.</p>
      <ol>${x.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      <p class="fine">${esc(x.fallback)}</p>
      <p class="fine">${esc(x.visaText)}</p>
      <p class="fine">작성과 제출은 공식 사이트에서 직접 해요. 이 안내 화면에는 여권번호나 QR을 입력하지 않아요.</p>
      <div>${official(x.guide, '공식 화면 예시')} ${official(x.visa, '무비자 안내')} ${official(x.hk, '홍콩 출입국 안내')}</div>
    </details>
  </div>`;
}
function borderBox(s, key, info){
  if(!info) return '';
  // 출입국관리처 자료(CPQueueTimeV.json)는 브라우저에서 바로 못 부름(CORS 머리 없음, 2026-11-03 PC에서 확인) →
  //   같은 자료를 보여 주는 홍콩 보안국 대기 시간 페이지로 연결하고, 검문소별 통관 시간·일정에서 지나는 곳만 앱에서 보여 줌
  const prefer = cpOfBorder(info.at);
  const main = Object.keys(CPS).filter(c => CPS[c].main).sort((a, b) => (b === prefer) - (a === prefer));
  const head = info.dir === 'out' ? '홍콩 → 선전 가는 날' : info.dir === 'in' ? '선전 → 홍콩 오는 날' : '국경 넘는 날';
  const url = info.dir === 'in' ? BORDER_ALT.replace('outbound', 'inbound') : BORDER_ALT;
  return `<div class="bdbox">
      <p class="fine"><b>🛂 ${head}</b>${prefer ? ` · 일정에서 지나는 곳 <b>${esc(CPS[prefer].ko)}</b>${CPS[prefer].hours ? ` (통관 ${esc(CPS[prefer].hours)}, 대략)` : ''}` : ''}</p>
      ${chinaArrivalGuide(info.dir)}
      <div><a class="ghost small" href="${esc(url)}" target="_blank" rel="noopener">🛂 지금 국경 대기 시간 (홍콩 보안국) ↗</a></div>
      <details class="more"><summary>검문소별 통관 시간 · 대기 시간 보는 법</summary>
        <ul class="bdlist">${main.map(c => `<li${c === prefer ? ' class="on"' : ''}><p><b>${esc(CPS[c].ko)}</b> <small lang="zh-Hant">${esc(CPS[c].zh)}</small>${c === prefer ? ' <span class="bdtag">일정에서 지나는 곳</span>' : ''}</p>${CPS[c].hours ? `<p class="fine">통관 시간 ${esc(CPS[c].hours)} (대략)</p>` : ''}</li>`).join('')}</ul>
        ${info.at === 'xrl' ? '<p class="fine">서구룡역 고속철은 대기 시간 자료에 없어요(역 안에서 두 나라 심사를 한 번에 받아요).</p>' : ''}
        <p class="fine">검문소마다 홍콩 쪽 심사 줄이 얼마나 붐비는지 보여 주는 홍콩 정부 페이지예요(영어). 'Normal'은 보통(30분 안쪽), 'Busy'는 붐빔(45분 안쪽), 'Very Busy'는 아주 붐빔(45분 넘음)이에요. 선전(중국) 쪽 심사 대기 시간은 공개 자료가 없어요. 링크는 주소만 열고 아무 정보도 보내지 않아요.</p>
      </details>
    </div>`;
}

// ❓ 도움: 이럴 땐 이렇게 (js/guide.js). 상황별로 기능을 모으고 '바로 가기'로 그 화면·칸에 데려감. 맨 아래 '처음부터'
// 홍콩 현지 안내: 식당·딤섬·현장 요령·하루 코스 (도움 화면, 홍콩·선전 여행만)
function hkLocal(){
  const list = (title, id, x) => `<div class="box"${id ? ` id="${id}"` : ''}><h2>${title}</h2><ul class="soslist">${x.map(i => `<li><div class="sbody"><b>${esc(i.title)}</b><span>${esc(i.text)}</span></div></li>`).join('')}</ul></div>`;
  const nameOf = id => (PLACES.find(p => p.id === id) || {}).name || '';
  // 입국·국경, 교통, 돈 내기 (v0.86에 긴급 화면에서 옮김: 급한 내용이 아니라 현지 안내라서)
  const money = `<div class="box"><h2>💳 돈 내기</h2>
      ${['hk', 'sz'].map(c => HK.MONEY[c] ? `<h3>${esc(HK.CITY_NAMES[c])} (${esc(HK.MONEY[c].cur)})</h3><ul class="sosq">${HK.MONEY[c].tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '').join('')}
    </div>`;
  return `${list('🛂 입국·국경', 'help-local', HK.ENTRY)}
    <details class="more keepopen box" data-v="hktransport"${VOPEN.has('hktransport') ? ' open' : ''}><summary>🚇 교통 ${HK.TRANSPORT.length}가지 (옥토퍼스·지하철·공항 가는 길·버스·국경 가는 길)</summary><ul class="soslist">${HK.TRANSPORT.map(i => `<li><div class="sbody"><b>${esc(i.title)}</b><span>${esc(i.text)}</span></div></li>`).join('')}</ul></details>
    ${money}
    ${list('🍽 식당에서', '', HK.DINING)}
    ${list('🥟 딤섬 먹는 법', '', HK.DIMSUM)}
    <div class="box"><h2>🥟 딤섬 이름 보여 주기</h2><ul class="soslist">${HK.DIMSUM_MENU.map(m => `<li><div class="sbody"><b>${esc(m.local)} · ${esc(m.ko)}</b><span>${esc(m.d)}</span></div></li>`).join('')}</ul></div>
    ${list('💡 현장 요령', '', HK.LOCAL_TIPS)}
    <div class="box"><h2>🗺 묶어서 다니기 좋은 하루</h2><ul class="soslist">${HK.COURSES.map(c => `<li><div class="sbody"><b>${esc(c.title)}</b><span>${esc(c.stops.map(nameOf).filter(Boolean).join(' → '))}</span><span>${esc(c.text)}</span></div></li>`).join('')}</ul></div>`;
}

export function vHelp(s){
  const G = guideFor(s);
  const local = s.city === 'hksz';
  return `<section class="step">
    <p class="eyebrow">도움</p>
    <h1>이럴 땐 이렇게</h1>
    <p class="lead">필요한 때를 고르면 그 기능이 있는 곳으로 바로 데려가 드려요.</p>
    <nav class="chips" aria-label="상황 고르기">${local ? `<button type="button" class="chip" data-act="helpjump" data-v="local">🧭 현지 안내 (입국·교통·결제·식당)</button>` : ''}${G.map(g => `<button type="button" class="chip" data-act="helpjump" data-v="${g.key}">${g.icon} ${esc(g.title)}</button>`).join('')}</nav>
    ${G.map(g => `<div class="box helpbox" id="help-${g.key}">
      <h2>${g.icon} ${esc(g.title)}</h2>
      <ul class="helplist">${g.items.map(x => `<li><div><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>${x.to ? `<button type="button" class="ghost small" data-act="helpgo" data-v="${esc(x.to)}">바로 가기</button>` : ''}</li>`).join('')}</ul>
    </div>`).join('')}
    ${local ? hkLocal() : ''}
    <div class="box">
      <h2>처음부터 다시</h2>
      <p class="fine">이 폰의 일정을 모두 지우고 처음부터 시작해요. 함께 짜기 여행이면 이 폰만 빠지고 공유 여행은 남아요. 보관함은 그대로예요.</p>
      <div><button type="button" class="ghost small" id="resetBtn" data-act="reset">처음부터</button></div>
    </div>
  </section>`;
}

export function vToday(s){
  const sh = s.sh || {}; const today = sh.today || '';
  const ph = phaseOf(s, today);
  if(ph.phase === 'none') return `<section class="step">
    <p class="eyebrow">오늘 하루</p><h1>오늘 하루</h1>
    <div class="box tip"><p>여행 날짜를 정하면 그날의 일정·다음 장소·꺼낼 예약·쓴 돈을 한 화면에 모아 보여 줘요. 여행 중에는 앱을 열면 이 화면이 먼저 떠요.</p><div><button type="button" class="ghost small" data-act="go" data-v="1">날짜 정하러 가기</button></div></div>
  </section>`;
  const P = plan(s); const n = P.days.length;
  const i = dayToShow(s, today, s.tday, n); const d = P.days[i]; const date = shownDate(s, today);
  const col = DAY_COLORS[i % DAY_COLORS.length]; const hotel = d.start || d.from, home = d.to;   // 나눠 자는 날은 출발·돌아갈 숙소가 다름. 짐을 먼저 옮긴 날(d.start)은 새 숙소에서 출발
  const stops = d.items; const nx = nextStopIndex(stops, date, s.tdone); const TML = mealLabels(d);
  const isDone = p => !!(s.tdone || {})[doneKey(date, p.id)];
  const vault = dayVault(bookings(s.vault), date, stops.map(p => p.id).concat(d.full ? [d.full.id] : []));
  const L = ledgerSummary(s); const g = L.groups.find(x => x.d === date);
  const closed = p => closedOn(p, d);
  const lp = sh.lplace ? allPlaces(s).find(p => p.id === sh.lplace) : null;   // '여기서 쓴 돈'을 누른 장소

  let next;
  if(d.full) next = `<div class="tnext" style="--day:${col}">
      <span class="fine">하루 종일</span><b>${esc(d.full.name)}</b>
      ${(d.wd === 0 || d.wd === 6) ? '<p class="warnline">주말이라 많이 붐벼요. 문 여는 시간보다 일찍 가면 좋아요.</p>' : ''}
      <span class="meta">🚶 숙소에서 ${esc(legText(hotel, d.full))} (어림)</span>
      ${goLink(s, hotel, d.full, '숙소에서 길찾기', 'primary tgo', true)}
      <span class="meta">${esc(d.full.note || '')}</span>
      ${mtrBox(s, date, hotel)}
      <button type="button" class="ghost small" data-act="tspend" data-v="${esc(d.full.id)}">💴 여기서 쓴 돈 적기</button>
    </div>`;
  else if(stops.length && nx >= 0){ const p = stops[nx];
    next = `<div class="tnext" style="--day:${col}">
      <span class="fine">다음 장소 · ${stops.length}곳 중 ${nx + 1}번째</span><b>${esc(p.name)}</b>
      <span class="meta">${esc(AREAS[p.area].name)} · 약 ${hrText(p.hours)}${closed(p) ? ' · <span class="closed">이날 휴무예요</span>' : ''}</span>
      ${lateOf(p) && LATE_AT[lateOf(p)] > (sh.nowMin || 0) && date === today ? `<p class="pnote">${lateOf(p) === 2 ? '🌙 저녁에 가는 곳이에요. 6시쯤부터 가면 좋아요.' : '🌇 해 질 녘(4시 반 뒤)에 가면 좋아요.'}</p>` : ''}
      ${d.start && !nx ? `<p class="pnote">🧳 먼저 새 숙소(${esc(d.to.name)})에 짐을 맡기고 가요 · ${goLink(s, d.from, d.to, '새 숙소까지 길찾기', 'link')}</p>` : ''}
      <span class="meta">🚶 ${nx ? '앞 장소에서' : d.start ? '새 숙소에서' : '숙소에서'} ${esc(legText(fromFor(stops, nx, hotel), p))} (어림)</span>
      ${goLink(s, fromFor(stops, nx, hotel), p, `${nx ? '앞 장소에서' : d.start ? '새 숙소에서' : '숙소에서'} 길찾기`, 'primary tgo', true)}
      ${p.note ? `<p class="pnote">${esc(p.note)}</p>` : ''}
      ${mtrBox(s, date, fromFor(stops, nx, hotel))}
      <button type="button" class="ghost small" data-act="tdone" data-v="${esc(p.id)}">다녀왔어요</button>
    </div>`; }
  else if(stops.length) next = `<div class="tnext" style="--day:${col}">
      <span class="fine">이날 일정 끝</span><b>숙소로 돌아가요</b><span class="meta">${esc(home.name)}</span>
      ${goLink(s, stops[stops.length - 1], home, '숙소로 길찾기', 'primary tgo', true)}
      ${mtrBox(s, date, stops[stops.length - 1])}
    </div>`;
  else next = `<p class="empty">${d.kind === 'arrive' ? '도착해서 짐 풀고 숙소 근처를 가볍게 걷기 좋은 날이에요.' : d.kind === 'depart' ? departLine(d) : '이날은 정한 곳이 없어요. 쉬어 가거나 일정 단계에서 장소를 옮겨 보세요.'}</p>`;

  return `<section class="step today">
    <p class="eyebrow">오늘 하루</p>
    <header class="thead">${badge(i)}<div><h1>${i + 1}일차 · ${esc(d.label)}</h1><p class="lead">${esc(phaseText(ph, i))}</p></div></header>
    ${hkoWarnBand(s, ph, today, P)}
    <div class="scroller" role="group" aria-label="날짜 고르기">${P.days.map(x => `<button type="button" class="chip" data-act="tday" data-v="${x.i}" aria-pressed="${x.i === i}">${x.i + 1}일차${x.i === ph.index ? ' · 오늘' : ''}</button>`).join('')}</div>
    ${todayWeatherLine(dayWeather(wxOf(s, P), date), REGION.key === 'hksz' && ph.phase === 'during' && date === today && hkDates(P, AREAS).has(today) ? freshNow(s.hko, Date.now()) : null)}
    ${clockBox(s, ph)}
    ${(ci => borderBox(s, date, ci) + crossLate(s, d, ci))(crossInfo(s, d))}
    ${(m => m && mealSlots(d, hotel, d.to).some(x => x.meal === m[0]) ? `<div class="pfoot"><button type="button" class="ghost small" data-act="jump" data-v="foodbox">🍜 ${m[1]}때예요 · 근처 식당 ↓</button></div>` : '')(ph.phase === 'during' && date === today ? (sh.nowMin >= 690 && sh.nowMin <= 810 ? ['lunch', '점심'] : sh.nowMin >= 1050 && sh.nowMin <= 1170 ? ['dinner', '저녁'] : null) : null)}
    ${ph.phase === 'before' ? (pv => pv.total ? `<p class="fine">준비물 ${pv.total}개 중 ${pv.done}개 챙김 · <button type="button" class="link" data-act="go" data-v="${STEP('준비물')}">준비물 보기</button></p>`
      : `<p class="fine">출발 전에 <button type="button" class="link" data-act="go" data-v="${STEP('준비물')}">준비물 체크리스트</button>를 만들어 두세요.</p>`)(packView(s.pack, 'all')) : ''}
    ${ph.phase === 'before' ? prepBox(s, 'today') : ''}
    ${d.depart && d.depart.leave >= 0 ? (T => `<p class="warnline">✈️ ${koTime(d.depart.at)}${nightTag(d.depart.at)} ${esc(T.ap)} 비행기 · <b>${koTime(d.depart.leave)}에 숙소에서 공항으로 출발</b>해야 해요. 공항 도착 권장 ${koTime(T.rec)}${T.close != null ? ` · 체크인 마감 ${koTime(T.close)}` : ''}. 짐 찾을 시간도 챙기세요.${T.unknown ? ' 출발 공항을 아직 몰라요 — 오는 편 항공권을 넣거나 여행지 단계 비행기 칸에서 골라 주세요.' : ''}</p>`)(departTimes(d.depart)) : ''}
    ${agendaBox(s, d, P, ph.phase === 'during' && date === today)}
    ${bagBox(s, d, ph.phase === 'during' && date === today ? sh.nowMin : null)}
    ${checkoutBox(s, d, ph.phase === 'during' && date === today ? sh.nowMin : null)}
    ${ph.phase === 'during' && date === today && (sh.nowMin || 0) >= EVE_FROM ? tomorrowBox(s, P, i, today) : ''}
    ${next}
    <div class="pfoot"><button type="button" class="ghost small" data-act="nearopen">📍 내 주변 가볼 만한 곳</button></div>
    ${ph.phase === 'during' && date === today ? catchBox(s, P, i, date) : ''}
    ${locBox(s, today)}
    ${rainBox(s, P, d)}
    ${stops.length ? `<div class="box" id="routebox"><h2>이날 동선<small>${stops.length}곳 중 ${stops.filter(isDone).length}곳 다녀옴</small></h2>
      <ol class="stops tstops" style="--day:${col}">
        <li><span class="num" aria-hidden="true">⌂</span><div class="sbody"><b>${d.start ? `${esc(d.from.name)} → ${esc(hotel.name)}` : esc(hotel.name)}</b><span>${d.start ? '짐을 새 숙소에 맡기고 출발' : `숙소에서 출발${hotel.name !== home.name ? ' · 🧳 짐 챙기기' : ''}`}</span>${d.start ? goLink(s, d.from, hotel, `${esc(legText(d.from, hotel))} · 새 숙소까지 길찾기`, 'link') : ''}</div></li>
        ${stops.map((p, j) => `<li class="${isDone(p) ? 'done' : ''}${j === nx ? ' nx' : ''}"><span class="num">${j + 1}</span>
          <div class="sbody"><b>${TML[p.id] ? '🍴 ' : ''}${esc(p.name)}</b><span>${TML[p.id] ? `${TML[p.id]} · ` : ''}약 ${hrText(p.hours)}${lateText(p) ? ` · ${lateOf(p) === 2 ? '🌙' : '🌇'} ${lateText(p)}` : ''}${closed(p) ? ' · <span class="closed">이날 휴무예요</span>' : ''}</span>
            <span class="tacts">${goLink(s, fromFor(stops, j, hotel), p, `${j ? '앞 장소에서' : '숙소에서'} ${esc(legText(fromFor(stops, j, hotel), p))} · 길찾기`, 'link')}<button type="button" class="link" data-act="tspend" data-v="${esc(p.id)}">💴 여기서 쓴 돈</button>${nx >= 0 && j > nx && !isDone(p) ? `<button type="button" class="link" data-act="tdoneupto" data-v="${esc(p.id)}">✓ 여기까지 다녀왔어요</button>` : ''}</span>${docBtns(s, docsOf(s, { place:p.id }))}</div>
          <button type="button" class="tchk" data-act="tdone" data-v="${esc(p.id)}" aria-pressed="${isDone(p)}" aria-label="${esc(p.name)} 다녀옴">✓</button></li>`).join('')}
        <li><span class="num" aria-hidden="true">⌂</span><div class="sbody"><b>${hotel.name !== home.name ? `새 숙소로 · ${esc(home.name)}` : '숙소로 돌아가기'}</b><span class="fine">${esc(legText(stops[stops.length - 1], home))}</span>${goLink(s, stops[stops.length - 1], home, '마지막 장소에서 길찾기', 'link')}</div></li>
      </ol>${infoNote(true)}${REGION.key === 'hksz' ? '<p class="fine">길찾기를 누르면 출발·도착 위치가 구글 지도(선전 안은 가오더 지도, 국경 넘는 구간은 도착지만)로 가요.</p>' : ''}</div>` : ''}
    ${foodBox(s, d, hotel)}
    ${vault.length ? `<h2 class="vday">이날 꺼낼 예약<small>${vault.length}건</small></h2><div class="list">${vault.map(it => todayVaultCard(it, s)).join('')}</div>`
      : `<p class="fine">이날 날짜로 넣은 예약이 없어요. 입장권·QR은 <button type="button" class="link" data-act="go" data-v="${STEP('보관함')}">보관함</button>에 날짜를 넣어 두면 여기에 떠요.</p>`}
    <form class="box" id="ledgerform" autocomplete="off">
      <h2>이날 쓴 돈<small>${g ? lmoney(g.total, L.base) : '아직 없음'}</small></h2>
      ${(bv => bv.on && bv.level !== 'over' && bv.phase === 'during' && date === today && bv.perDay > 0 ? `<p class="fine">${bv.todayLeft >= 0 ? `오늘 쓸 수 있는 돈 <b>${manwon(bv.todayLeft)}</b> 남았어요` : `오늘은 하루 몫보다 ${manwon(-bv.todayLeft)} 더 썼어요`} (하루 ${manwon(bv.perDay)})</p>` : '')(budgetView(s, today))}
      ${g ? `<ul class="tspend">${g.items.map(e => `<li><span>${catOf(e.cat).icon} ${esc(e.what || catOf(e.cat).label)}</span><b>${lmoney(e.amt, e.cur)}</b></li>`).join('')}</ul>` : ''}
      ${lp ? `<p class="lat">📍 <b>${esc(lp.name)}</b>에서 쓴 돈으로 적어요. 금액만 써도 돼요. <button type="button" class="link" data-act="lplacex">장소 빼기</button></p>` : ''}
      <div class="lline"><input id="lline" type="text" maxlength="120" enterkeyhint="done" placeholder="${lp ? (REGION.key === 'tokyo' ? '예: 3000엔 또는 기념품 1500엔' : '예: 120 또는 기념품 80') : `예: ${esc(lexOne())}`}" aria-label="이날 쓴 돈 한 줄로 적기" aria-describedby="lprev"><button type="submit" class="primary small">적기</button></div>
      <details class="more aipaste"><summary>🧾 AI 영수증 답 붙여 넣기</summary>
        <p class="fine">📷로 영수증을 AI에게 보낸 뒤, AI 답을 통째로 복사해 붙여 넣으세요. 가계부에 적을 한 줄을 찾아 위 칸에 채워 드려요.</p>
        <textarea id="aipaste" rows="4" placeholder="AI 답을 여기에 붙여 넣기"></textarea>
        <div><button type="button" class="ghost small" data-act="aipaste">가계부 줄 찾기</button></div>
      </details>
      <p id="lprev" class="fine" aria-live="polite">${esc(ledgerHint(s, { today:date, cur:mainCur(s) }))}</p>
      ${sh.lmsg ? `<p class="lmsg${sh.lerr ? ' bad' : ''}" role="status">${esc(sh.lmsg)}${sh.lundo && (s.spend || {})[sh.lundo] ? ' <button type="button" class="link" data-act="lundo">되돌리기</button>' : ''}</p>` : ''}
    </form>
    ${sizeChips(s)}
    <div class="pfoot"><button type="button" class="ghost small" data-act="go" data-v="${STEP('일정')}">전체 일정</button><button type="button" class="ghost small" data-act="go" data-v="${STEP('준비물')}">준비물</button><button type="button" class="ghost small" data-act="go" data-v="${STEP('보관함')}">보관함</button><button type="button" class="ghost small" data-act="go" data-v="${STEP('가계부')}">가계부·정산</button><button type="button" class="ghost small" data-act="sos">긴급 정보</button><button type="button" class="ghost small" data-act="recopen">📔 여행 기록</button></div>
  </section>`;
}

export const VIEWS = [vWho, vWhere, vMust, vPick, vStay, vPlan, vPack, vVault, vLedger];
