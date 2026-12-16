// 여행 지역 약도(SVG). 도쿄는 야마노테선·게이요선, 다른 지역은 데이터의 LINES를 그림. 실제 지도 타일 없이 위경도를 단순 투영해서 위치 관계만 보여줌.
// 구글 지도 JS API를 붙이면 이 파일을 교체하면 됨.
import { AREAS, YAMANOTE, KEIYO, DAY_COLORS, REGION, LINES } from './data.js';
import { allPlaces, pickedPlaces, rankAreas, buildDays, nightHotel, onlyCity, NEAR_MAIN_KM } from './logic.js';
import { esc } from './ui.js';
import { MTR_STATIONS, MTR_LINES, mtrPaths } from './hktransit.js';

// 지역마다 약도 범위가 다름 (data.js REGIONS의 bounds). mapSVG가 그릴 때마다 지금 지역으로 맞춤
//   보여 줄 곳(pts)을 주면 그곳들이 다 들어오게 확대 (종류별로 거른 곳끼리 가까운지 보이게)
let B, MH, KMW;   // KMW: 약도 가로 폭이 몇 km인지 (거리 눈금용)
export const MW = 1000;
function setBounds(pts){ applyBox(pts && pts.length ? fitBounds(pts) : REGION.bounds); }
function applyBox(box){
  B = box; const kx = Math.cos((B.minLat + B.maxLat) / 2 * Math.PI / 180);
  MH = Math.round(MW * (B.maxLat - B.minLat) / ((B.maxLng - B.minLng) * kx));
  KMW = (B.maxLng - B.minLng) * 111.32 * kx;
}
// 점들을 감싸는 범위 + 여백. 너무 좁으면 최소 2km, 세로:가로는 0.6~1 사이로 (휴대폰에서 너무 길거나 납작하지 않게)
function fitBounds(pts){
  const lats = pts.map(p => p.lat), lngs = pts.map(p => p.lng);
  let minLat = Math.min(...lats), maxLat = Math.max(...lats), minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const kx = Math.cos((minLat + maxLat) / 2 * Math.PI / 180);
  let h = (maxLat - minLat) * 111.32, w = (maxLng - minLng) * 111.32 * kx;   // km
  w = Math.max(w * 1.3, 2); h = Math.max(h * 1.3 + 0.6, 1.2);   // 여백 (위쪽 동네 이름·숫자가 잘리지 않게 세로는 조금 더)
  if(h < w * 0.6) h = w * 0.6; if(h > w) w = h;
  const cLat = (minLat + maxLat) / 2, cLng = (minLng + maxLng) / 2, dLat = h / 111.32 / 2, dLng = w / (111.32 * kx) / 2;
  return { minLat:cLat - dLat, maxLat:cLat + dLat, minLng:cLng - dLng, maxLng:cLng + dLng };
}
const inB = o => o.lat >= B.minLat && o.lat <= B.maxLat && o.lng >= B.minLng && o.lng <= B.maxLng;
// 거리 눈금 (왼쪽 아래): 약도 폭의 1/6쯤 되는 딱 떨어지는 거리
function scaleBar(){
  const km = [0.2, 0.5, 1, 2, 5, 10, 20].find(k => k / KMW * MW >= 110) || 20; const w = km / KMW * MW; const y = MH - 26;
  return `<path d="M30 ${y-10} V${y} H${30 + w} V${y-10}" class="m-scale"/><text x="${30 + w / 2}" y="${y-16}" text-anchor="middle" class="m-cap">${km < 1 ? km * 1000 + 'm' : km + 'km'}</text>`;
}
setBounds();
export const mapHeight = () => MH;

export function px(o){
  return [ +((o.lng - B.minLng) / (B.maxLng - B.minLng) * MW).toFixed(1), +((B.maxLat - o.lat) / (B.maxLat - B.minLat) * MH).toFixed(1) ];
}
function pathOf(pts, close){
  return pts.map((p, i) => { const [x, y] = px({ lat:p[0], lng:p[1] }); return (i ? 'L' : 'M') + x + ' ' + y; }).join(' ') + (close ? ' Z' : '');
}

// 바탕: 노선(도쿄 야마노테·게이요, 지역 데이터 LINES, 홍콩 MTR과 역)과 동네 이름. 지금 범위(B)에 맞춰 그림
function baseLayers(){
  let g = '';
  if(REGION.key === 'tokyo'){
    g += `<path d="${pathOf(YAMANOTE, true)}" class="m-loop"/>`;
    g += `<path d="${pathOf(KEIYO, false)}" class="m-keiyo"/>`;
    { const [x, y] = px({ lat:35.7395, lng:139.7290 }); g += `<text x="${x}" y="${y-14}" text-anchor="middle" class="m-cap">야마노테선</text>`; }
    { const [x, y] = px({ lat:35.6560, lng:139.8330 }); g += `<text x="${x}" y="${y-14}" text-anchor="middle" class="m-cap">게이요선 → 디즈니</text>`; }
  }
  LINES.forEach(l => { if(l.pts && l.pts.length > 1) g += `<path d="${pathOf(l.pts, false)}" fill="none" stroke="${esc(l.color || '#888')}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`; });
  // 홍콩 MTR: 공개 자료의 역 좌표를 노선 순서대로 이어 굵게(흰 테두리), 역은 흰 점(갈아타는 역은 크게). 확대했을 때만 역 이름
  const mtr = REGION.key === 'hksz';
  if(mtr){
    const paths = mtrPaths();
    paths.forEach(l => { g += `<path d="${pathOf(l.pts, false)}" class="m-mtr-case"/>`; });
    paths.forEach(l => { g += `<path d="${pathOf(l.pts, false)}" class="m-mtr" stroke="${esc(l.color)}"/>`; });
    const named = KMW <= 14;
    Object.values(MTR_STATIONS).forEach(st => { if(!inB(st)) return; const [x, y] = px(st); const hub = st.lines.length > 1;
      g += `<circle cx="${x}" cy="${y}" r="${hub ? 6 : 4}" class="m-sta${hub ? ' hub' : ''}"/>`;
      if(named) g += `<text x="${x}" y="${y - 13}" text-anchor="middle" class="m-staname">${esc(st.ko)}</text>`; });
  }
  Object.values(AREAS).forEach(a => { if(!inB(a)) return; const [x, y] = px(a); g += `<text x="${x + a.lx}" y="${y + a.ly}" text-anchor="${a.anchor}" class="m-area">${esc(a.name)}</text>`; });
  return { g, mtr };
}
const mtrLegend = () => `<span class="lg"><i class="lg-mtr" style="background:linear-gradient(90deg,${['TWL', 'ISL', 'KTL', 'TML'].map((k, i) => `${MTR_LINES[k].color} ${i * 25}% ${i * 25 + 25}%`).join(',')})"></i>MTR 지하철 · 흰 점 = 역</span>`;

// mode: 'pick'(장소 담기) | 'must'(꼭 갈 곳) | 'stay'(숙소 동네) | 'plan'(일정, P = plan() 결과)
//   focus: 'pick'·'must'에서 지금 목록에 보이는 곳들. 주면 그곳만 번호를 달아 그리고 그곳에 맞춰 확대
export function mapSVG(mode, s, P, focus){
  // 한 도시만 가면 그 도시 동네에 맞춰 확대 (홍콩만이면 선전은 안 보이게)
  const oc = onlyCity(s);
  setBounds(focus && focus.length ? focus : oc ? Object.values(AREAS).filter(a => a.city === oc).concat(pickedPlaces(s)) : null);
  const base = baseLayers(); let g = base.g; let legend = ''; const mtr = base.mtr;

  if(focus && (mode === 'pick' || mode === 'must')){
    // 목록 순서대로 번호 (카드의 번호와 같음). 담은 곳·꼭 갈 곳은 채워서. 번호를 누르면 그 카드로 (app.js mapgo, 카드 id pc-장소id)
    focus.forEach((p, i) => {
      const [x, y] = px(p); const on = mode === 'must' ? !!s.must[p.id] : !!s.picked[p.id];
      g += `<g class="m-go" id="mk-${esc(p.id)}" data-act="mapgo" data-v="${esc(p.id)}" role="button" tabindex="0" aria-label="${i+1}번 ${esc(p.name)} 설명 보기"><circle cx="${x}" cy="${y}" r="28" class="m-hit"/>`
        + `<circle cx="${x}" cy="${y}" r="17" class="${on ? 'm-must' : 'm-num-off'}"/><text x="${x}" y="${y+6}" text-anchor="middle" class="${on ? 'm-num' : 'm-num dark'}">${i+1}</text></g>`;
    });
    legend = `<span class="lg"><i style="background:var(--accent)"></i>${mode === 'must' ? '꼭 갈 곳' : '담은 곳'}</span><span class="lg"><i style="background:var(--surface);border:2px solid var(--accent)"></i>번호 = 아래 목록 순서 · 누르면 설명으로</span>`;
  } else if(mode === 'pick'){
    allPlaces(s).forEach(p => {
      const [x, y] = px(p); const on = !!s.picked[p.id]; const must = !!s.must[p.id];
      g += `<circle cx="${x}" cy="${y}" r="${on ? (must ? 16 : 12) : 8}" class="${on ? (must ? 'm-must' : 'm-on') : 'm-off'}"/>`;
    });
    legend = `<span class="lg"><i style="background:var(--accent)"></i>담은 곳</span><span class="lg"><i style="background:var(--surface);border:2px solid var(--muted)"></i>아직 안 담은 곳</span>`;
  }

  if(mode === 'stay'){
    const ranked = rankAreas(s); const chosen = s.hotelArea;
    // 밤마다 자는 동네 (나눠 자면 여러 곳을 강조)
    const sleep = new Set(buildDays(s).slice(0, -1).map(d => nightHotel(s, d.key).key)); const multi = sleep.size > 1;
    pickedPlaces(s).forEach(p => { const [x, y] = px(p); g += `<circle cx="${x}" cy="${y}" r="11" class="m-on"/>`; });
    ranked.forEach((r, i) => {
      const [x, y] = px(r.a); const hi = chosen ? r.key === chosen : multi ? sleep.has(r.key) : i === 0;
      g += `<rect x="${x-19}" y="${y-19}" width="38" height="38" rx="8" class="m-hotel${hi ? ' best' : ''}"/><text x="${x}" y="${y+8}" text-anchor="middle" class="m-htext${hi ? ' best' : ''}">${i+1}</text>`;
    });
    // 숙소 후보: 마름모. 정한 숙소는 채워서 크게
    const cands = (s.hotels || []).filter(h => h.lat != null);
    cands.forEach(h => {
      const [x, y] = px(h); const on = s.hotelPick === h.id; const r = on ? 15 : 11;
      g += `<path d="M${x} ${y-r} L${x+r} ${y} L${x} ${y+r} L${x-r} ${y} Z" class="m-cand${on ? ' on' : ''}"/>`;
    });
    legend = `<span class="lg"><i style="background:var(--accent)"></i>담은 곳</span><span class="lg"><i style="background:var(--ink);border-radius:3px"></i>숙소 동네 순위</span>`
      + (cands.length ? `<span class="lg"><i class="lg-cand"></i>숙소 후보</span>` : '');
  }

  if(mode === 'plan' && P){
    // 날마다 그날 출발 숙소(d.from)에서 선을 그음 (나눠 자면 숙소가 여러 곳)
    const homes = new Map(); P.days.forEach(d => [d.from, d.to].forEach(h => { if(h) homes.set(h.lat + ',' + h.lng, h); }));
    if(!homes.size) homes.set('h', P.hotel);
    P.days.forEach(d => {
      const col = DAY_COLORS[d.i % DAY_COLORS.length]; const [hx, hy] = px(d.from || P.hotel);
      if(d.full){
        const [x, y] = px(d.full);
        g += `<path d="M${hx} ${hy} L${x} ${y}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>`;
        g += `<circle cx="${x}" cy="${y}" r="15" fill="${col}" stroke="#FFFFFF" stroke-width="3"/>`;
        return;
      }
      if(!d.items.length) return;
      const pts = [[hx, hy]].concat(d.items.map(p => px(p)));
      g += `<path d="${pts.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`;
    });
    P.days.forEach(d => {
      const col = DAY_COLORS[d.i % DAY_COLORS.length];
      d.items.forEach((p, j) => {
        const [x, y] = px(p);
        g += `<circle cx="${x}" cy="${y}" r="15" fill="${col}" stroke="#FFFFFF" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" class="m-num">${j+1}</text>`;
      });
    });
    homes.forEach(h => { const [hx, hy] = px(h);
      g += `<rect x="${hx-20}" y="${hy-20}" width="40" height="40" rx="8" class="m-hotel best"/><text x="${hx}" y="${hy+8}" text-anchor="middle" class="m-htext best">숙</text>`; });   // 그날 숙소(숙소 후보를 정했으면 그 호텔 위치)
    legend = P.days.map(d => `<span class="lg"><i style="background:${DAY_COLORS[d.i % DAY_COLORS.length]}"></i>${d.i+1}일차</span>`).join('')
      + `<span class="lg"><i style="background:var(--ink);border-radius:3px"></i>숙소</span>`;
  }

  if(mtr) legend += mtrLegend();
  g += scaleBar();
  return `<figure class="map"><svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${esc(REGION.name)} 약도">${g}</svg><figcaption>${legend}<span class="lg">위치 관계만 보여주는 약도예요</span></figcaption></figure>`;
}

// 이날의 메인 주변 약도 (v0.94.0, 2026-12-17 사용자 요청: "일정 입력에서 메인을 기준으로 인근 지역까지 지도로"):
//   메인을 가운데 두고 가로 약 7km(MAIN_MAP_KM의 두 배). 바탕(동네 이름·MTR 역) + 메인에서 2.5km 점선 원
//   + 이날 순서(번호·선, 그날 색) + 다른 날에 담은 근처 곳(그곳이 들어간 날 색) + 아직 안 담은 근처 곳(빈 점).
//   다른 날 곳·안 담은 곳은 누를 수 있음(data-act mmsel → views.js mainMapBox가 아래에 이름과 '이날로'·'이날 담기')
//   N: daymain.js nearMain(…, Infinity) 결과, sel: 고른 장소 id. 바깥으로 보내는 것 없음
export const MAIN_MAP_KM = 3.5;
export function mainMapSVG(s, d, N, sel){
  const m = d.main; const lat = +m.lat, lng = +m.lng;
  const kx = Math.cos(lat * Math.PI / 180), dLat = MAIN_MAP_KM * 0.8 / 111.32, dLng = MAIN_MAP_KM / (111.32 * kx);
  applyBox({ minLat:lat - dLat, maxLat:lat + dLat, minLng:lng - dLng, maxLng:lng + dLng });
  const base = baseLayers(); let g = base.g;
  const col = DAY_COLORS[d.i % DAY_COLORS.length]; const [mx, my] = px({ lat, lng });
  const ring = NEAR_MAIN_KM / KMW * MW;
  g += `<circle cx="${mx}" cy="${my}" r="${ring.toFixed(1)}" class="m-ring"/><text x="${mx}" y="${(my - ring - 10).toFixed(1)}" text-anchor="middle" class="m-cap">메인에서 ${NEAR_MAIN_KM}km</text>`;
  // 이날 동선: 출발 숙소(먼저 옮기는 날은 새 숙소)에서 순서대로. 하루 종일 메인이면 숙소 → 메인 점선
  const start = d.start || d.from;
  if(d.full && start){ const [hx, hy] = px(start); g += `<path d="M${hx} ${hy} L${mx} ${my}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>`; }
  else if(d.items.length){
    const pts = (start ? [start] : []).concat(d.items).map(p => px(p));
    g += `<path d="${pts.map((q, i) => (i ? 'L' : 'M') + q[0] + ' ' + q[1]).join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>`;
  }
  const homes = new Map(); [d.from, d.to].forEach(h => { if(h && h.lat != null) homes.set(h.lat + ',' + h.lng, h); });
  homes.forEach(h => { if(!inB(h)) return; const [hx, hy] = px(h);
    g += `<rect x="${hx-20}" y="${hy-20}" width="40" height="40" rx="8" class="m-hotel best"/><text x="${hx}" y="${hy+8}" text-anchor="middle" class="m-htext best">숙</text>`; });
  // 누를 수 있는 근처 곳: 안 담은 곳(빈 점) 먼저 그리고 담은 곳을 위에
  const tap = (o, dot, label) => { const [x, y] = px(o.p); const on = o.p.id === sel;
    return `<g class="m-go" data-act="mmsel" data-v="${esc(o.p.id)}|${esc(d.key)}" role="button" tabindex="0" aria-label="${esc(label)}"><circle cx="${x}" cy="${y}" r="26" class="m-hit"/>${on ? `<circle cx="${x}" cy="${y}" r="22" class="m-selring"/>` : ''}${dot(x, y)}</g>`; };
  N.recs.forEach(o => { if(!inB(o.p)) return; g += tap(o, (x, y) => `<circle cx="${x}" cy="${y}" r="10" class="m-off"/>`, `${o.p.name} · 아직 안 담음 · 누르면 이날 담기`); });
  N.other.forEach(o => { if(!inB(o.p)) return; const c = o.day != null ? DAY_COLORS[o.day % DAY_COLORS.length] : 'var(--muted)';
    g += tap(o, (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}" class="m-other"/>`, `${o.p.name} · ${o.day != null ? `지금 ${o.day + 1}일차` : '날짜 없음'} · 누르면 이날로`); });
  d.items.forEach((p, j) => { if(p.id === m.id) return; const [x, y] = px(p);
    g += `<circle cx="${x}" cy="${y}" r="15" fill="${col}" stroke="#FFFFFF" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" class="m-num">${j+1}</text>`; });
  // 메인: 별 + 이름 (이날 순서 번호도 같이)
  const star = Array.from({ length:10 }, (_, i) => { const r = i % 2 ? 12 : 28, a = Math.PI / 5 * i - Math.PI / 2; return `${(mx + r * Math.cos(a)).toFixed(1)} ${(my + r * Math.sin(a)).toFixed(1)}`; }).join(' L');
  const mj = d.items.findIndex(p => p.id === m.id);
  g += `<path d="M${star} Z" class="m-star"/><text x="${mx}" y="${my - 38}" text-anchor="middle" class="m-mname">${mj >= 0 ? `${mj + 1}. ` : ''}${esc(m.name)}</text>`;
  g += scaleBar();
  const legend = `<span class="lg"><i class="lg-star"></i>메인</span><span class="lg"><i style="background:${col}"></i>이날 순서</span>`
    + (N.other.length ? `<span class="lg"><i style="background:var(--muted)"></i>다른 날에 담은 곳 (점 색 = 그날)</span>` : '')
    + (N.recs.length ? `<span class="lg"><i style="background:var(--surface);border:2px solid var(--muted)"></i>아직 안 담은 곳</span>` : '')
    + `<span class="lg">점선 원 = 메인에서 ${NEAR_MAIN_KM}km</span>` + (base.mtr ? mtrLegend() : '');
  return `<figure class="map mmapfig"><svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${esc(m.name)} 주변 약도">${g}</svg><figcaption>${legend}<span class="lg">위치 관계만 보여주는 약도예요</span></figcaption></figure>`;
}
