// 두 곳 사이 수단별 이동 시간 (v0.97.0, 2026-12-17 사용자 요청: "1지점과 2지점을 내가 선택했을 때 1지점과 2지점 사이에
//   이동 수단별 예상 시간을 확인할 수 있게"). 화면 글만 만드는 함수 — 일정 카드(views.js)와 구글 지도로 보는 일정(gmap.js)이 같이 씀.
//   시간은 js/transit.js modeTimes(거리로 어림한 대략값), 실제 시간·요금은 지도 앱 링크(누르면 출발·도착지가 그 지도 앱으로 감)
import { esc, gdir } from './ui.js';
import { modeTimes, minText } from './transit.js';
import { pointCity, amapNav } from './golink.js';

const AMAP = { walking:'walk', transit:'bus', driving:'car' };

// 고르기 칸: pts [{ v, label, group? }], attr: 'data-pair="키|a"' 같은 속성 글, cur: 고른 v
export function pairSelect(title, attr, pts, cur){
  const opt = x => `<option value="${esc(x.v)}"${x.v === cur ? ' selected' : ''}>${esc(x.label)}</option>`;
  const main = pts.filter(x => !x.group), groups = [...new Set(pts.filter(x => x.group).map(x => x.group))];
  return `<label class="pairsel"><span>${esc(title)}</span><select ${attr}>${main.map(opt).join('')}${groups.map(g => `<optgroup label="${esc(g)}">${pts.filter(x => x.group === g).map(opt).join('')}</optgroup>`).join('')}</select></label>`;
}

// 기본으로 고를 두 곳: 1번·2번 (한 곳뿐이면 숙소 → 그곳)
export function pairDefaults(pts, cur){
  const has = v => v && pts.some(x => x.v === v); const own = pts.filter(x => !x.group);
  const stops = own.filter(x => !x.base); const a0 = stops.length > 1 ? stops[0] : own[0], b0 = stops.length > 1 ? stops[1] : stops[0] || own[1];
  return { a:has(cur && cur.a) ? cur.a : (a0 || {}).v || '', b:has(cur && cur.b) ? cur.b : (b0 || {}).v || '' };
}

// 결과: 걷기·지하철·택시 줄 + 지도 앱 링크
export function pairResult(s, a, b){
  if(!a || !b) return '';
  if(a === b) return '<p class="fine">출발과 도착을 다르게 골라 주세요.</p>';
  const R = modeTimes(a, b); if(!R) return '<p class="fine">위치를 모르는 곳이라 시간을 어림할 수 없어요.</p>';
  const ca = pointCity(a), cb = pointCity(b); const cross = !!(ca && cb && ca !== cb); const sz = ca === 'sz' && cb === 'sz';
  const link = mode => cross ? '' : `<a class="link" href="${esc(sz ? amapNav(s, a, b, AMAP[mode]) : gdir(a, b, mode))}" target="_blank" rel="noopener">${sz ? '가오더 지도' : '구글 지도'} ↗</a>`;
  const fast = k => R.best === k ? '<em class="pairbest">가장 빠름</em>' : '';
  const row = (icon, name, k, body, mode) => `<li class="pairrow"><span class="pairic" aria-hidden="true">${icon}</span><span class="pairbody"><b>${name}${fast(k)}</b><span>${body}</span></span>${mode ? link(mode) : ''}</li>`;
  const W = R.walk, T = R.transit, C = R.car;
  return `<ul class="pairlist">
    ${row('🚶', '걷기', 'walk', W ? `약 ${minText(W.min)} · ${W.km}km${W.min > 40 ? ' · 걷기엔 멀어요' : ''}` : '국경을 넘는 구간이라 걸어서는 안 맞아요', W ? 'walking' : '')}
    ${row('🚇', '지하철·전철', 'transit', T ? `약 ${minText(T.min)} · ${esc(T.mode)}${T.border ? ' · 출입국 시간 포함' : ''}${T.near ? ' · 가까워서 걷는 게 나아요' : ''}` : '가까워서 걸어가면 돼요', T ? 'transit' : '')}
    ${row('🚕', '택시·차', 'car', `약 ${minText(C.min)} · 도로 약 ${C.km}km${C.border ? ' · 국경을 넘는 차는 미리 예약해야 해요(일반 택시는 못 넘어요)' : ' · 막히면 더 걸려요'}`, 'driving')}
  </ul>
  <p class="fine">앱이 거리로 어림한 대략값이에요(직선 약 ${R.km}km). 실제 시간·요금은 지도 앱에서 확인하세요.${cross ? ' 국경을 넘는 구간은 한 번에 길찾기를 열지 않아요. 넘는 곳·방법은 국경 안내(🛂)를 보세요.' : ''}</p>`;
}
