// scene.js — Data Engineering Path 교안 모션그래픽 03-day3 (3일차 시나리오 ① 초기 이관) — 생성 파일, 직접 고치지 않는다
// 원본: mg/_src/common.js + mg/_src/s03-day3.js · 합성: node mg/_src/compose.js
(function (root) {
// common.js — 5개 장면이 공유하는 그리기 도구 (compose.js 가 각 scene.js 에 전문을 싣는다)
// 결정론: Math.random·Date·performance.now 금지 — 모든 값은 시간 T 의 함수다. 글꼴은 시스템 글꼴만.

// 16:9 화면(1920×1080). 장면 본문은 4:3 좌표(1440 폭)로 짜여 있어 OX 만큼 옮겨 가운데에 둔다 — 머리·꼬리는 전체 폭
var W = 1920, H = 1080, BW = 1440, OX = (W - BW) / 2;
// 고객 지정 양식 색(2026.11.26) — 파랑 #3F63A1·#2B4A80 · 코랄 #E8604C · 연파랑 #DCE3F2 · 연코랄 #FCE3E0 (lec_blue 테마 값과 같게) · 바탕 #FAFAFA
// green 슬롯(완료·확인 표시)은 양식에 초록이 없어 남색 #232F4B 로 둔다 — 이름만 green
var C = {
  bg: '#FAFAFA', ink: '#1F2A44', sub: '#4A5368', muted: '#8A90A0', line: '#D5DCE8', paper: '#FFFFFF',
  brand: '#3F63A1', brandInk: '#2B4A80', tint: '#DCE3F2', onBrand: '#FFFFFF', coral: '#E8604C',
  blue: '#3F63A1', blueTint: '#DCE3F2', red: '#E8604C', redTint: '#FCE3E0', green: '#232F4B', greenTint: '#E1E6EF',
};
var KR = '"Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
var MONO = 'Menlo, "SF Mono", monospace';

// ── 수학 ──────────────────────────────────────────────────────────────────
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function seg(T, a, b) { return clamp((T - a) / (b - a), 0, 1); }
function ease(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
function es(T, a, b) { return ease(seg(T, a, b)); }
function lerp(a, b, p) { return a + (b - a) * p; }
function hex(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
function rgba(c, a) { var x = hex(c); return 'rgba(' + x[0] + ',' + x[1] + ',' + x[2] + ',' + a + ')'; }

// ── 도형 ──────────────────────────────────────────────────────────────────
function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
// 카드 — o: {fill, stroke, lw, r, alpha, shadow}
function card(ctx, x, y, w, h, o) {
  o = o || {};
  ctx.save();
  ctx.globalAlpha = (o.alpha == null ? 1 : o.alpha);
  if (o.shadow !== 0) {
    ctx.shadowColor = 'rgba(30,45,80,0.12)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 8;
  }
  ctx.fillStyle = o.fill || C.paper;
  rr(ctx, x, y, w, h, o.r == null ? 20 : o.r);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = o.stroke || C.line;
  ctx.lineWidth = o.lw || 2;
  ctx.stroke();
  ctx.restore();
}
// 글자 — size px, weight, color, align(left|center|right), 기준선 middle
function txt(ctx, s, x, y, size, weight, color, align, font) {
  ctx.font = weight + ' ' + size + 'px ' + (font || KR);
  ctx.fillStyle = color;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
function lines(ctx, arr, x, y, step, size, weight, color, align) {
  for (var i = 0; i < arr.length; i++) txt(ctx, arr[i], x, y + i * step, size, weight, color, align);
}
// 화살표 — 시작점에서 p(0~1) 만큼 그려진다
function arrow(ctx, x1, y1, x2, y2, p, color, lw) {
  if (p <= 0) return;
  var x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw || 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke();
  if (p > 0.85) {
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 22 * Math.cos(a - 0.45), y2 - 22 * Math.sin(a - 0.45));
    ctx.lineTo(x2 - 22 * Math.cos(a + 0.45), y2 - 22 * Math.sin(a + 0.45));
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// 검증 도장 — ✓ (색 원 + 체크)
function stamp(ctx, cx, cy, r, p, color) {
  if (p <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, p * 1.6);
  var s = lerp(1.5, 1, p);
  ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-r * 0.42, 0); ctx.lineTo(-r * 0.1, r * 0.34); ctx.lineTo(r * 0.45, -r * 0.34); ctx.stroke();
  ctx.restore();
}
function crossmark(ctx, cx, cy, r, p, color) {
  if (p <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, p * 1.6);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - r * 0.36, cy - r * 0.36); ctx.lineTo(cx + r * 0.36, cy + r * 0.36);
  ctx.moveTo(cx + r * 0.36, cy - r * 0.36); ctx.lineTo(cx - r * 0.36, cy + r * 0.36); ctx.stroke();
  ctx.restore();
}
// 문서 아이콘 — 접힌 모서리 + 본문 줄
function doc(ctx, x, y, w, h, o) {
  o = o || {};
  var f = Math.min(w, h) * 0.22;
  ctx.save();
  ctx.globalAlpha = (o.alpha == null ? 1 : o.alpha);
  ctx.shadowColor = 'rgba(30,45,80,0.12)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6;
  ctx.fillStyle = o.fill || C.paper;
  ctx.beginPath();
  ctx.moveTo(x + 10, y); ctx.lineTo(x + w - f, y); ctx.lineTo(x + w, y + f); ctx.lineTo(x + w, y + h - 10);
  ctx.arcTo(x + w, y + h, x + w - 10, y + h, 10); ctx.lineTo(x + 10, y + h); ctx.arcTo(x, y + h, x, y + h - 10, 10);
  ctx.lineTo(x, y + 10); ctx.arcTo(x, y, x + 10, y, 10); ctx.closePath(); ctx.fill();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.strokeStyle = o.stroke || C.line; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = C.line;
  ctx.beginPath(); ctx.moveTo(x + w - f, y); ctx.lineTo(x + w - f, y + f); ctx.lineTo(x + w, y + f); ctx.closePath(); ctx.fill();
  var n = o.rows == null ? 4 : o.rows;
  for (var i = 0; i < n; i++) ctx.fillRect(x + 18, y + f + 18 + i * 20, (w - 36) * (i === n - 1 ? 0.55 : 1), 7);
  ctx.restore();
}

// ── 공통 틀: 머리(일차 칩 + 제목) · 아래 한 줄 ───────────────────────────────
function header(ctx, T, chip, title, a) {
  var p = es(T, a, a + 0.6);
  if (p <= 0) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);   // 머리는 전체 폭 기준 — 양식의 «칩 + 코랄 세로 막대 + 파랑 제목»
  ctx.globalAlpha = p;
  ctx.fillStyle = C.brand;
  rr(ctx, 70, 62, 178, 62, 31);
  ctx.fill();
  txt(ctx, chip, 159, 93, 34, 800, C.onBrand, 'center');
  ctx.fillStyle = C.coral;
  ctx.fillRect(272, 60, 6, 66);
  txt(ctx, title, 300, 94 + (1 - p) * 10, 52, 800, C.brandInk, 'left');
  ctx.fillStyle = C.tint;
  ctx.fillRect(70, 150, (W - 140) * p, 3);
  ctx.restore();
}
function footer(ctx, T, s, a, color) {
  var p = es(T, a, a + 0.8);
  if (p <= 0) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = p;
  txt(ctx, s, W / 2, 1010 + (1 - p) * 12, 38, 700, color || C.brandInk, 'center');
  ctx.restore();
}
function backdrop(ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.setTransform(1, 0, 0, 1, OX, 0);   // 이후 장면 본문은 4:3 좌표 그대로 — 가운데로 옮김
}

// 장면 ④ — 3일차 시나리오 ① 초기 이관 (원고 근거: 3-0 시연 요약 · 3-3 «🧰 count(*) 가 소스의 두 배, 중복 id 가 전부 나옴» · 🙋 P3-3-2)
var NAME = 'mg-03-day3', DUR = 20;
// 첫 프레임(T=0)에 뼈대가 다 보이게 — 머리·틀 등장 시각을 0 이전으로 당김 (2026.11.26 피드백 «비었음»: 재생 전·인쇄·미리보기에서 빈 장으로 보였다)
var TL = { src: -0.8, s1: -1.2, p1: -0.6, s2: 6.4, p2: 7.0, s3: 14.2, p3: 14.8, stamp: 17.8, foot: 18.2 };
var STEPS = ['전량 발행', '적재', '건수 대조'];
var P = { x: 430, y: 380, w: 940, h: 540 };
function stepsBar(ctx, T) {
  var cur = T < TL.s2 ? 0 : T < TL.s3 ? 1 : 2;
  for (var i = 0; i < 3; i++) {
    var a = TL.s1 + 0.3 * i, p = es(T, a, a + 0.5), x = 430 + i * 320;
    if (p <= 0) continue;
    ctx.save(); ctx.globalAlpha = p;
    var on = (i === cur && T < TL.stamp) ? 1 : 0;
    card(ctx, x, 208, 300, 120, { fill: on ? C.tint : C.paper, stroke: on ? C.brand : C.line, lw: on ? 4 : 2, shadow: on ? 1 : 0 });
    ctx.fillStyle = on ? C.brand : C.line; ctx.beginPath(); ctx.arc(x + 44, 268, 24, 0, Math.PI * 2); ctx.fill();
    txt(ctx, String(i + 1), x + 44, 269, 30, 800, on ? C.onBrand : C.ink, 'center');
    txt(ctx, STEPS[i], x + 84, 268, 31, 700, C.ink, 'left');
    ctx.restore();
  }
}
function drawSource(ctx, T) {
  var p = es(T, TL.src, TL.src + 0.8);
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  doc(ctx, 80, 380, 270, 400, { rows: 9 });
  txt(ctx, 'REST 소스', 215, 830, 34, 700, C.ink, 'center');
  txt(ctx, 'N건', 215, 872, 32, 700, C.muted, 'center');
  ctx.restore();
  arrow(ctx, 370, 570, 420, 570, es(T, TL.p1, TL.p1 + 0.8), C.brandInk, 5);
}
// 어두운 터미널 — 글자 수를 시간의 함수로 드러낸다(타자 효과, 결정론)
function term(ctx, T, x, y, w, h, a0) {
  var p = es(T, a0, a0 + 0.5);
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = '#26261F'; rr(ctx, x, y, w, h, 16); ctx.fill();
  ctx.restore();
}
function typed(ctx, T, s, x, y, a, cps, color, size) {
  var n = Math.floor(clamp((T - a) * cps, 0, s.length));
  if (n > 0) txt(ctx, s.substr(0, n), x, y, size || 28, 600, color, 'left', MONO);
}
function panelPublish(ctx, T) {
  var a = es(T, TL.p1, TL.p1 + 0.6) * (1 - es(T, TL.s2 - 0.4, TL.s2 + 0.2));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  card(ctx, P.x, P.y, P.w, P.h, {});
  txt(ctx, 'producer 요약 — 숫자 네 개가 기준', P.x + 40, P.y + 48, 32, 700, C.brandInk, 'left');
  term(ctx, T, P.x + 30, P.y + 90, P.w - 60, 240, TL.p1 + 0.4);
  typed(ctx, T, '$ python producer.py --mode full', P.x + 56, P.y + 134, TL.p1 + 0.9, 28, '#9BD9A8', 28);
  typed(ctx, T, '{"rows": N, "delivered": N,', P.x + 56, P.y + 196, TL.p1 + 2.4, 22, '#F2F0E2', 30);
  typed(ctx, T, ' "failed": 0, "dlq": 0}', P.x + 56, P.y + 248, TL.p1 + 3.5, 22, '#F2F0E2', 30);
  var chips = [['rows = delivered', 4.2], ['failed · dlq 0', 4.8]];
  for (var i = 0; i < 2; i++) {
    var q = es(T, TL.p1 + chips[i][1], TL.p1 + chips[i][1] + 0.5);
    if (q <= 0) continue;
    ctx.globalAlpha = a * q;
    card(ctx, P.x + 40 + i * 420, P.y + 372, 380, 76, { fill: C.greenTint, stroke: C.green, shadow: 0, r: 16 });
    txt(ctx, chips[i][0], P.x + 40 + i * 420 + 190, P.y + 411, 32, 800, C.green, 'center');
  }
  ctx.globalAlpha = a * es(T, TL.p1 + 5.4, TL.p1 + 6.0);
  txt(ctx, '체크포인트 CP3-1', P.x + P.w / 2, P.y + P.h - 40, 32, 700, C.brandInk, 'center');
  ctx.restore();
}
function bar(ctx, x, base, w, h, fill) {
  if (h <= 0) return;
  ctx.fillStyle = fill; rr(ctx, x, base - h, w, h, 8); ctx.fill();
}
function panelDouble(ctx, T) {
  var a = es(T, TL.p2, TL.p2 + 0.6) * (1 - es(T, TL.s3 - 0.4, TL.s3 + 0.2));
  if (a <= 0) return;
  var base = P.y + 470, N = 130, t0 = TL.p2;
  ctx.save(); ctx.globalAlpha = a;
  card(ctx, P.x, P.y, P.w, P.h, {});
  txt(ctx, '비우지 않고 INSERT 만 다시 실행하면', P.x + 40, P.y + 48, 32, 700, C.brandInk, 'left');
  var l1 = es(T, t0 + 0.8, t0 + 1.4), l2 = es(T, t0 + 3.2, t0 + 3.8);
  ctx.globalAlpha = a * l1; txt(ctx, '① INSERT INTO …  (첫 적재)', P.x + 40, P.y + 100, 27, 600, C.sub, 'left', MONO);
  ctx.globalAlpha = a * l2; txt(ctx, '② INSERT INTO …  (DELETE FROM 없이 재실행)', P.x + 40, P.y + 142, 27, 700, C.red, 'left', MONO);
  ctx.globalAlpha = a;
  ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P.x + 40, base + 4); ctx.lineTo(P.x + 520, base + 4); ctx.stroke();
  bar(ctx, P.x + 100, base, 150, N * es(T, t0 + 0.4, t0 + 1.2), C.blue);
  bar(ctx, P.x + 330, base, 150, N * es(T, t0 + 1.4, t0 + 2.4), C.blue);
  bar(ctx, P.x + 330, base - N, 150, N * es(T, t0 + 3.8, t0 + 4.8), C.red);
  txt(ctx, '소스', P.x + 175, base + 40, 28, 700, C.sub, 'center');
  txt(ctx, '적재 테이블', P.x + 405, base + 40, 28, 700, C.sub, 'center');
  txt(ctx, 'N', P.x + 175, base - N - 28, 34, 800, C.blue, 'center');
  var two = es(T, t0 + 4.4, t0 + 5.0);
  txt(ctx, two > 0.5 ? '2N' : 'N', P.x + 405, base - N * (1 + es(T, t0 + 3.8, t0 + 4.8)) - 28, 34, 800, two > 0.5 ? C.red : C.blue, 'center');
  var r = es(T, t0 + 5.0, t0 + 5.6);
  if (r > 0) {
    ctx.globalAlpha = a * r;
    card(ctx, P.x + 550, P.y + 230, 360, 250, { fill: C.redTint, stroke: C.red, lw: 3, shadow: 0 });
    txt(ctx, '화면', P.x + 580, P.y + 266, 24, 800, C.red, 'left');
    txt(ctx, 'count(*) = 2N', P.x + 580, P.y + 318, 32, 800, C.ink, 'left', MONO);
    txt(ctx, '중복 id 가 전부 나옴', P.x + 580, P.y + 378, 30, 700, C.ink, 'left');
    txt(ctx, '→ 같은 적재가 두 번', P.x + 580, P.y + 430, 30, 800, C.red, 'left');
  }
  ctx.restore();
}
function panelFix(ctx, T) {
  var a = es(T, TL.p3, TL.p3 + 0.6);
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  card(ctx, P.x, P.y, P.w, P.h, {});
  txt(ctx, '첫 문장부터 다시 실행하면 원복됨', P.x + 40, P.y + 48, 32, 700, C.brandInk, 'left');
  term(ctx, T, P.x + 30, P.y + 90, P.w - 60, 150, TL.p3 + 0.2);
  typed(ctx, T, 'DELETE FROM iceberg.lake.readings;', P.x + 56, P.y + 134, TL.p3 + 0.7, 26, '#9BD9A8', 28);
  typed(ctx, T, 'INSERT INTO iceberg.lake.readings …', P.x + 56, P.y + 194, TL.p3 + 2.0, 26, '#F2F0E2', 28);
  var items = [['소스', 'N건', C.blue], ['적재 테이블', 'N건', C.green]];
  for (var i = 0; i < 2; i++) {
    var q = es(T, TL.p3 + 3.2 + 0.6 * i, TL.p3 + 3.8 + 0.6 * i), y = P.y + 330 + i * 80;
    if (q <= 0) continue;
    ctx.globalAlpha = a * q;
    txt(ctx, items[i][0], P.x + 60, y, 32, 700, C.ink, 'left');
    ctx.fillStyle = items[i][2]; rr(ctx, P.x + 330, y - 24, 300 * q, 48, 10); ctx.fill();
    txt(ctx, items[i][1], P.x + 330 + 300 * q + 20, y, 32, 800, items[i][2], 'left');
  }
  stamp(ctx, P.x + P.w - 110, P.y + 370, 38, es(T, TL.stamp - 1.2, TL.stamp - 0.6), C.green);
  ctx.globalAlpha = a * es(T, TL.p3 + 3.6, TL.p3 + 4.2);
  txt(ctx, 'CP3-3 · CP3-4 다시 일치', P.x + P.w / 2, P.y + P.h - 40, 32, 700, C.brandInk, 'center');
  ctx.restore();
}
function draw(ctx, T) {
  backdrop(ctx);
  header(ctx, T, '3일차', '초기 이관 — 두 배가 되는 고장', -0.6);
  drawSource(ctx, T);
  stepsBar(ctx, T);
  panelPublish(ctx, T); panelDouble(ctx, T); panelFix(ctx, T);
  footer(ctx, T, '증상 문구를 숫자와 함께 읽고 원인을 확정함', TL.foot);
}

root.MG = {
  NAME: NAME,
  W: W, H: H, FPS: 30, DUR: DUR,
  T: TL,
  renderFrame: function (ctx, t) { draw(ctx, clamp(t, 0, DUR)); },
  sfxEvents: function () { return []; },
};
})(typeof window !== 'undefined' ? window : globalThis);
