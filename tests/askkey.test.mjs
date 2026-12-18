// 메뉴판 읽기 키: 구글 무료 키와 버텍스 키를 같은 높이에서 고름 (v0.97.1, 2026-12-18 사용자 요청). 키 값은 지어낸 것만 씀
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/data.js';
import { clone } from '../js/logic.js';
import { geminiError, freeKeyBlocked, keyFromFile, askKeyInfo, ASK_KEY, ASK_VKEY, ASK_USE } from '../js/askai.js';

const mem = init => { const m = new Map(Object.entries(init || {})); return { getItem:k => m.has(k) ? m.get(k) : null, setItem:(k, v) => m.set(k, String(v)), removeItem:k => m.delete(k) }; };
const sheet = async (region, store, tab) => {
  const V = await import('../js/views.js');
  await D.loadRegion(region); globalThis.localStorage = mem(store);
  try{ const s = clone(D.DEFAULT); s.city = region; s.sh = { ask:{ kind:'menu' }, ...(tab ? { askKeyTab:tab } : {}) }; return V.ASKSHEET(s, null); }
  finally{ delete globalThis.localStorage; await D.loadRegion('tokyo'); }
};
const pos = (h, x) => h.indexOf(x);

test('지역: 홍콩·선전은 구글 무료 키를 쓸 수 있는 곳이 아님, 위치 오류는 버텍스로 안내', () => {
  assert.equal(freeKeyBlocked('hksz'), true); assert.equal(freeKeyBlocked('tokyo'), false);
  assert.match(geminiError(400, { error:{ message:'User location is not supported for the API use.', status:'FAILED_PRECONDITION' } }), /버텍스 키/);
  assert.match(geminiError(400, { error:{ message:'Invalid image' } }), /읽지 못했어요/);
});

test('키가 없을 때 홍콩·선전: 버텍스 칸이 바로 보이고 먼저, 안내 문구, 접힌 칸 안에 또 숨기지 않음', async () => {
  const h = await sheet('hksz', {});
  assert.ok(h.includes('id="askvkey"') && !h.includes('id="askkey"'), '처음 칸은 버텍스');
  assert.ok(pos(h, 'data-act="askkeytab" data-v="v"') < pos(h, 'data-act="askkeytab" data-v="g"'), '버텍스 칩이 먼저');
  assert.match(h, /Claude·ChatGPT도, 구글 무료 키도 쓸 수 없어요/); assert.ok(!h.includes('홍콩·중국 본토는 구글 무료 키를'), '빨간 안내는 한 번만');
  assert.ok(!h.includes('버텍스 키가 있으면'), '예전처럼 한 번 더 접지 않음');
  assert.ok(h.includes('console.cloud.google.com/apis/credentials'));
  const g = await sheet('hksz', {}, 'g'); assert.ok(g.includes('id="askkey"') && !g.includes('id="askvkey"'), '칩으로 구글 무료 키 칸으로 바꿈');
});

test('키가 없을 때 도쿄: 구글 무료 키가 먼저, 버텍스도 칩 하나로 바로', async () => {
  const h = await sheet('tokyo', {});
  assert.ok(h.includes('id="askkey"') && !h.includes('id="askvkey"'));
  assert.ok(pos(h, 'data-act="askkeytab" data-v="g"') < pos(h, 'data-act="askkeytab" data-v="v"'));
  assert.ok(!h.includes('홍콩·중국 본토는'));
  assert.ok((await sheet('tokyo', {}, 'v')).includes('id="askvkey"'));
});

test('저장한 뒤: 버텍스만 있으면 버텍스로 묻고 안내는 사라짐, 구글 무료 키만 있는 홍콩·선전은 버텍스 칸을 펼쳐 둠', async () => {
  const v = await sheet('hksz', { [ASK_VKEY]:'AQ.fake-vertex-key-for-test' });
  assert.match(v, /버텍스 키 저장됨/); assert.match(v, /바로 받기 켜짐 · 버텍스 키/); assert.ok(!v.includes('홍콩·중국 본토는'));
  assert.ok(v.includes('구글 무료 키도 넣기 (선택)'));
  const g = await sheet('hksz', { [ASK_KEY]:'AQ.fake-free-key-for-test' });
  assert.ok(g.includes('id="askvkey"') && !g.includes('버텍스 키도 넣기'), '버텍스 칸이 접히지 않고 보임');
  assert.match(g, /홍콩·중국 본토는/);
  const both = await sheet('hksz', { [ASK_KEY]:'AQ.fake-free', [ASK_VKEY]:'AQ.fake-vertex', [ASK_USE]:'v' });
  assert.ok(both.includes('data-act="askkeyuse" data-v="v"') && both.includes('data-act="askkeyuse" data-v="g"'));
  assert.ok(!both.includes('id="askkey"') && !both.includes('id="askvkey"'));
});

test('출발 전 할 일: 홍콩·선전은 버텍스 키를 넣으라고 안내', async () => {
  const { prepTasks } = await import('../js/prep.js');
  await D.loadRegion('hksz');
  try{
    const s = clone(D.DEFAULT); Object.assign(s, { city:'hksz', start:'2027-03-06', end:'2027-03-10' });
    const card = JSON.stringify(prepTasks(s));
    assert.ok(/버텍스 키를 한 번 넣어 두세요/.test(card), card.slice(0, 200));
  } finally { await D.loadRegion('tokyo'); }
});

test('AI 묻기 (v0.97.2): 키가 있으면 이 화면에서 바로 답한다고, 홍콩·선전은 Claude·ChatGPT로 안 보냄', async () => {
  const none = await sheet('hksz', {});
  assert.match(none, /홍콩·중국에서는 Claude·ChatGPT도, 구글 무료 키도 쓸 수 없어요/);
  assert.ok(pos(none, 'id="askvkey"') < pos(none, '무슨 사진인가요?'), '키가 없으면 버텍스 칸이 사진 고르기보다 위');
  assert.ok(!none.includes('claude.ai/new') && !none.includes('chatgpt.com'), 'Claude·ChatGPT 열기 링크 없음');
  assert.ok(none.includes('제미나이 (홍콩에서만) 열기'));
  const v = await sheet('hksz', { [ASK_VKEY]:'AQ.fake-vertex-key-for-test' });
  assert.match(v, /넣어 둔 <b>버텍스 키<\/b>로 이 화면에서 바로 답해요/);
  assert.ok(pos(v, '무슨 사진인가요?') < pos(v, 'askkeybox'), '키가 있으면 키 칸은 아래로');
  const tk = await sheet('tokyo', {});
  assert.ok(tk.includes('claude.ai/new') && tk.includes('chatgpt.com') && tk.includes('내 폰의 AI 앱'), '도쿄는 그대로');
});

test('키 파일 (v0.97.3): 서비스 계정 JSON 파일은 통째로, 텍스트 파일은 키 한 줄, 설명이 섞여도 키만, 못 찾으면 빈 글자', () => {
  const sa = JSON.stringify({ type:'service_account', project_id:'fake-proj', client_email:'bot@fake-proj.iam.gserviceaccount.com', private_key:'-----BEGIN PRIVATE KEY-----\nZmFrZQ==\n-----END PRIVATE KEY-----\n' }, null, 2);
  const got = keyFromFile('\uFEFF' + sa + '\n', true); assert.equal(got, sa); assert.equal(askKeyInfo(got, true).kind, 'sa');
  assert.equal(keyFromFile(sa, false), '', '구글 무료 키 칸에는 JSON을 받지 않음');
  assert.equal(keyFromFile('{"type":"other"}', true), '');
  assert.equal(keyFromFile('AQ.fake-vertex-key-0123456789abcdef\r\n', true), 'AQ.fake-vertex-key-0123456789abcdef');
  assert.equal(keyFromFile('버텍스 키:\nAQ.fake-vertex-key-0123456789abcdef\n2026-12-18 만듦', true), 'AQ.fake-vertex-key-0123456789abcdef');
  assert.equal(keyFromFile('key = "AQ.fake-vertex-key-0123456789abcdef"', true), 'AQ.fake-vertex-key-0123456789abcdef');
  assert.equal(keyFromFile('그냥 메모 파일이에요\n키는 없어요', true), '');
  assert.equal(keyFromFile('', true), '');
});

test('키 파일 고르기 버튼: 버텍스 칸에 있고, 파일은 폰 안에서만 읽는다고 알림', async () => {
  const h = await sheet('hksz', {});
  assert.ok(h.includes('data-askkeyfile="v"') && h.includes('키 파일 고르기'));
  assert.match(h, /이 폰 안에서만 읽고 어디에도 보내지 않아요/);
  assert.ok(pos(h, 'data-askkeyfile="v"') < pos(h, 'id="askvkey"'), '파일 고르기가 붙여 넣기보다 먼저');
});
