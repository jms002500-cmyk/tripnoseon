// 길찾기 링크 고르기 (2026-12-16 출발 전 점검). 순수 함수(테스트 대상) — 네트워크·DOM 없음
//   · 선전 안(출발·도착 모두 선전): 가오더 지도(高德地图, 본토에서 잘 맞음) 대중교통 + 확인된 중국어 이름·주소만 복사
//   · 홍콩·도쿄 안: 지금처럼 구글 지도 대중교통 (js/ui.js gdir)
//   · 홍콩 ↔ 선전(국경 넘는 구간): 한 링크로 잇지 않음. 국경 안내(오늘 화면 🛂, js/border.js)를 따로 보고,
//     넘은 뒤 '지금 위치에서' 도착지까지만 길찾기. 어느 검사장으로 넘을지·어디서 다시 탈지는 앱이 모르므로
//     검사장·다시 타는 곳 핀(출발지)은 만들지 않음 (transit.js의 검사장은 거리로 고른 어림이라 쓰지 않음)
// 확인된 중국어: 앱 자료의 장소·앱이 고른 식당(custom 아님)의 ja·addr, 숙소는 예약 확인서에서 넣은 주소(s.hotels[].addr)나
//   긴급 정보의 숙소 주소(s.safety, 정한 숙소일 때). 한자가 있을 때만. 구글에서 담은 곳(custom)은 확인 안 된 값이라 복사하지 않음
import { AREAS, cityOfArea } from './data.js';
import { placeCity } from './logic.js';
import { gdir, gdirPoint } from './ui.js';

const HAN = /[㐀-鿿]/;
const han = t => typeof t === 'string' && HAN.test(t) ? t.trim().slice(0, 120) : '';
const hasXY = p => !!p && Number.isFinite(+p.lat) && Number.isFinite(+p.lng) && !(+p.lat === 0 && +p.lng === 0);

// 점의 도시: 숙소 점(key)은 동네의 도시, 장소는 동네(area) 또는 가까운 동네의 도시. 도쿄는 ''
export const pointCity = p => !p ? '' : p.key && AREAS[p.key] ? cityOfArea(p.key) : p.area && AREAS[p.area] ? cityOfArea(p.area) : hasXY(p) ? placeCity(p) : '';
const isHotelPt = p => !!p && (p.cand || p.hid || (p.key && !p.id));

// 확인된 중국어 이름·주소 → { name, addr, src } (없으면 빈 글)
export function zhOf(s, p){
  if(!p) return { name:'', addr:'', src:'' };
  if(isHotelPt(p)){
    const h = p.hid ? ((s && s.hotels) || []).find(x => x && x.id === p.hid) : null; const sf = (s && s.safety) || {};
    const mine = !!h && h.id === (s && s.hotelPick);
    const addr = han(h && h.addr) || (mine ? han(sf.addr) : ''), name = han(h && h.name) || (mine ? han(sf.hname) : '');
    return { name, addr, src:addr || name ? '숙소 예약 확인서·긴급 정보에 넣은 값' : '' };
  }
  if(p.custom) return { name:'', addr:'', src:'' };
  const name = han(p.ja), addr = han(p.addr);
  return { name, addr, src:name || addr ? '앱 자료' : '' };
}

// 가오더 대중교통 길찾기. from이 없으면 가오더가 지금 위치에서 시작. 좌표는 WGS84(가오더가 바꿔 줌)
const amPt = (p, nm) => `${(+p.lng).toFixed(5)},${(+p.lat).toFixed(5)},${encodeURIComponent(nm || '')}`;
export function amapNav(s, from, to, mode = 'bus'){   // mode: bus | walk | car
  const q = [from && hasXY(from) ? `from=${amPt(from, zhOf(s, from).name || from.name)}` : '', `to=${amPt(to, zhOf(s, to).name || to.name)}`, `mode=${mode}`, 'coordinate=wgs84', 'src=tripnoseon'].filter(Boolean);
  return `https://uri.amap.com/navigation?${q.join('&')}`;
}
// 구글 지도, 출발지 없이(지금 위치에서) 도착지까지 대중교통
export function gdirHere(to){
  const q = new URLSearchParams({ api:'1', destination:to.gid ? to.name : gdirPoint(to), travelmode:'transit' });
  if(to.gid) q.set('destination_place_id', to.gid);
  return `https://www.google.com/maps/dir/?${q}`;
}

// 한 구간 길찾기 → { kind:'google'|'amap'|'cross', url, app:'구글 지도'|'가오더 지도', zh:{name,addr,src}|null, toCity }
//   cross: url은 '국경을 넘은 뒤 지금 위치에서' 도착지까지 (선전이면 가오더, 홍콩이면 구글)
export function legLink(s, from, to){
  if(!to) return null;
  const a = pointCity(from), b = pointCity(to);
  const zh = b === 'sz' ? zhOf(s, to) : null; const zhOk = zh && (zh.name || zh.addr) ? zh : null;
  if(a && b && a !== b) return { kind:'cross', url:b === 'sz' ? amapNav(s, null, to) : gdirHere(to), app:b === 'sz' ? '가오더 지도' : '구글 지도', zh:zhOk, toCity:b, fromCity:a };
  if(b === 'sz' && hasXY(to)) return { kind:'amap', url:amapNav(s, hasXY(from) ? from : null, to), app:'가오더 지도', zh:zhOk, toCity:b };
  return { kind:'google', url:from ? gdir(from, to) : gdirHere(to), app:'구글 지도', zh:null, toCity:b };
}
