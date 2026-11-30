// scene.js — Data Engineering Path 교안 모션그래픽 01-day1 (1일차 아키텍처·저장·이관 전략) — 생성 파일, 직접 고치지 않는다
// 원본: mg/_src/common.js + mg/_src/s01-day1.js · 합성: node mg/_src/compose.js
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

// 장면 ② — 1일차 아키텍처·저장·이관 전략 (원고 근거: 1-1 «해법이 새 문제를 낳음 — DW 에서 Lakehouse 까지»)
var NAME = 'mg-01-day1', DUR = 16;
var TL = { r0: 1.0, rstep: 2.6, foot: 12.6 };
var CH = [
  { era: '1990년대', name: 'DW', sol: '적재 전에 정제함', prob: ['ETL 서버 부담', '새 자료 넣기 어려움'] },
  { era: '2010', name: 'Data Lake', sol: '원본을 통째로 쌓음', prob: ['정리 기준이 없어', '늪(swamp)이 됨'] },
  { era: '2015 무렵', name: '2-tier', sol: '저장소 위에 DW 를 얹음', prob: ['이중 저장 · 정합 비용', '도착 지연'] },
  { era: '2021 무렵', name: 'Lakehouse', sol: '열린 포맷 + 트랜잭션 층', prob: ['메타데이터 관리가', '새 일이 됨'] },
];
var RY0 = 200, RSTEP = 195, RH = 150, LX = 70, LW = 600, PX = 790, PW = 580;
function drawRow(ctx, T, i) {
  var a = TL.r0 + TL.rstep * i, p = es(T, a, a + 0.7);
  if (p <= 0) return;
  var y = RY0 + i * RSTEP, c = CH[i], dx = (1 - p) * -50;
  ctx.save();
  ctx.globalAlpha = p;
  card(ctx, LX + dx, y, LW, RH, { fill: C.paper });
  ctx.fillStyle = C.brand; rr(ctx, LX + 24 + dx, y + 22, 170, 52, 26); ctx.fill();
  txt(ctx, c.era, LX + 109 + dx, y + 48, 28, 800, C.onBrand, 'center');
  txt(ctx, c.name, LX + 216 + dx, y + 48, 44, 800, C.ink, 'left');
  txt(ctx, c.sol, LX + 28 + dx, y + 112, 33, 600, C.sub, 'left');
  ctx.restore();
  // 해법 → 새 문제 화살표와 문제 카드
  var q = es(T, a + 0.9, a + 1.5);
  arrow(ctx, LX + LW + 10, y + RH / 2, PX - 14, y + RH / 2, q, C.red, 5);
  var r = es(T, a + 1.3, a + 1.9);
  if (r > 0) {
    ctx.save();
    ctx.globalAlpha = r;
    card(ctx, PX + (1 - r) * 30, y, PW, RH, { fill: C.redTint, stroke: C.red, lw: 3 });
    txt(ctx, '새 문제', PX + 30 + (1 - r) * 30, y + 38, 26, 800, C.red, 'left');
    txt(ctx, c.prob[0], PX + 30 + (1 - r) * 30, y + 82, 34, 700, C.ink, 'left');
    txt(ctx, c.prob[1], PX + 30 + (1 - r) * 30, y + 124, 34, 700, C.ink, 'left');
    ctx.restore();
  }
  // 다음 해법으로 이어지는 세로 화살표 — 그 문제를 풀려고 다음 세대가 나옴
  if (i < CH.length - 1) {
    var v = es(T, a + 2.0, a + 2.5);
    arrow(ctx, LX + LW / 2, y + RH + 6, LX + LW / 2, y + RSTEP - 8, v, C.brandInk, 5);
  }
}
function draw(ctx, T) {
  backdrop(ctx);
  header(ctx, T, '1일차', '해법이 새 문제를 낳음', 0.2);
  for (var i = 0; i < CH.length; i++) drawRow(ctx, T, i);
  var f = es(T, TL.foot - 0.4, TL.foot + 0.4);
  if (f > 0) {
    ctx.save(); ctx.globalAlpha = f;
    ctx.strokeStyle = C.green; ctx.lineWidth = 5;
    rr(ctx, LX - 8, RY0 + 3 * RSTEP - 8, LW + 16, RH + 16, 26); ctx.stroke();
    ctx.restore();
  }
  footer(ctx, T, '이 과정은 S3 + Iceberg 위에서 이관함', TL.foot);
}

root.MG = {
  NAME: NAME,
  W: W, H: H, FPS: 30, DUR: DUR,
  T: TL,
  renderFrame: function (ctx, t) { draw(ctx, clamp(t, 0, DUR)); },
  sfxEvents: function () { return []; },
};
})(typeof window !== 'undefined' ? window : globalThis);
