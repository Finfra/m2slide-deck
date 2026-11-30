// scene.js — Data Engineering Path 교안 모션그래픽 02-day2 (2일차 수집·오케스트레이션) — 생성 파일, 직접 고치지 않는다
// 원본: mg/_src/common.js + mg/_src/s02-day2.js · 합성: node mg/_src/compose.js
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

// 장면 ③ — 2일차 수집·오케스트레이션 (원고 근거: 2-2 Kafka · 2-4 «Dead-Letter Queue — 되돌릴 수 없는 메시지를 빼냄» · 2-5 Airflow)
var NAME = 'mg-02-day2', DUR = 17;
// 첫 프레임(T=0)에 뼈대가 다 보이게 — 머리·틀 등장 시각을 0 이전으로 당김 (2026.11.26 피드백 «비었음»: 재생 전·인쇄·미리보기에서 빈 장으로 보였다)
var TL = { cards: -1.6, tok0: 3.0, tstep: 0.9, dlq: 9.4, n1: 7.6, n2: 9.6, n3: 11.0, air: 12.6, foot: 14.6 };
var NTOK = 6, BAD = 2;
var LANE_Y = [412, 464, 516];
var PROD = { x: 70, y: 320, w: 280, h: 250 }, KAF = { x: 520, y: 320, w: 400, h: 250 }, CONS = { x: 1090, y: 320, w: 280, h: 250 };
var DLQ = { x: 1090, y: 650, w: 280, h: 230 };
function tokEmit(k) { return TL.tok0 + TL.tstep * k; }
function tokPos(k, T) {
  var e = tokEmit(k), ly = LANE_Y[k % 3], x, y;
  if (T < e) return null;
  if (T < e + 0.9) { var p = es(T, e, e + 0.9); x = lerp(390, 620, p); y = lerp(445, ly, p); }
  else if (T < e + 2.0) { var q = es(T, e + 0.9, e + 2.0); x = lerp(620, 830, q); y = ly; }
  else if (T < e + 2.9) { var r = es(T, e + 2.0, e + 2.9); x = lerp(830, 1140, r); y = lerp(ly, 445, r); }
  else if (k === BAD) {
    if (T < e + 3.2) { x = 1140; y = 445; }
    else { var s = es(T, e + 3.2, e + 4.3); x = lerp(1140, 1150, s); y = lerp(445, 735, s); }
  } else {
    var u = es(T, e + 2.9, e + 3.4); x = lerp(1140, 1230, u); y = 445;
    if (u >= 1) return null;
  }
  return { x: x, y: y };
}
function drawToken(ctx, k, T) {
  var pos = tokPos(k, T);
  if (!pos) return;
  var e = tokEmit(k), bad = (k === BAD && T >= e + 2.9), a = 1;
  if (k !== BAD && T > e + 2.9) a = 1 - es(T, e + 2.9, e + 3.4);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.fillStyle = bad ? C.redTint : C.blueTint;
  ctx.strokeStyle = bad ? C.red : C.blue; ctx.lineWidth = 3;
  rr(ctx, pos.x - 23, pos.y - 23, 46, 46, 10); ctx.fill(); ctx.stroke();
  if (bad) {
    ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(pos.x - 9, pos.y - 9); ctx.lineTo(pos.x + 9, pos.y + 9);
    ctx.moveTo(pos.x + 9, pos.y - 9); ctx.lineTo(pos.x - 9, pos.y + 9); ctx.stroke();
  } else txt(ctx, String(k + 1), pos.x, pos.y + 1, 26, 800, C.blue, 'center');
  ctx.restore();
}
function box(ctx, T, b, a, title, sub, fill, stroke) {
  var p = es(T, a, a + 0.6);
  if (p <= 0) return p;
  ctx.save(); ctx.globalAlpha = p;
  card(ctx, b.x, b.y + (1 - p) * 16, b.w, b.h, { fill: fill || C.paper, stroke: stroke || C.line, lw: stroke ? 3 : 2 });
  txt(ctx, title, b.x + b.w / 2, b.y + 50 + (1 - p) * 16, 40, 800, C.ink, 'center');
  txt(ctx, sub, b.x + b.w / 2, b.y + 96 + (1 - p) * 16, 27, 500, C.sub, 'center');
  ctx.restore();
  return p;
}
function drawLanes(ctx, T) {
  var p = es(T, TL.cards + 0.4, TL.cards + 1.0);
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  for (var i = 0; i < 3; i++) {
    ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(KAF.x + 70, LANE_Y[i]); ctx.lineTo(KAF.x + KAF.w - 24, LANE_Y[i]); ctx.stroke();
    ctx.setLineDash([]);
    txt(ctx, 'P' + i, KAF.x + 32, LANE_Y[i] + 1, 24, 700, C.muted, 'center');
  }
  ctx.restore();
}
function note(ctx, T, i, a, s, color) {
  var p = es(T, a, a + 0.6);
  if (p <= 0) return;
  var y = 650 + i * 78;
  ctx.save(); ctx.globalAlpha = p;
  card(ctx, 70 + (1 - p) * -40, y, 960, 66, { fill: C.paper, shadow: 0, r: 14 });
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(110 + (1 - p) * -40, y + 33, 22, 0, Math.PI * 2); ctx.fill();
  txt(ctx, String(i + 1), 110 + (1 - p) * -40, y + 34, 26, 800, '#FFFFFF', 'center');
  txt(ctx, s, 150 + (1 - p) * -40, y + 34, 32, 700, C.ink, 'left');
  ctx.restore();
}
function draw(ctx, T) {
  backdrop(ctx);
  header(ctx, T, '2일차', '깨진 한 건이 DLQ 로 빠짐', -0.6);
  // Airflow 틀 — 세 칸을 묶는다
  var w = es(T, TL.air, TL.air + 0.8);
  if (w > 0) {
    ctx.save(); ctx.globalAlpha = w;
    ctx.strokeStyle = C.blue; ctx.lineWidth = 4; ctx.setLineDash([16, 10]);
    rr(ctx, 48, 232, 1344, 372, 28); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = C.blueTint; rr(ctx, 380, 208, 680, 54, 27); ctx.fill();
    ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'Airflow — 순서 · 재시도 · 스케줄로 묶음', 720, 236, 30, 800, C.blue, 'center');
    ctx.restore();
  }
  box(ctx, T, PROD, TL.cards, '수집기', 'producer · 재시도');
  box(ctx, T, KAF, TL.cards + 0.3, 'Kafka 토픽', '');
  var cp = box(ctx, T, CONS, TL.cards + 0.6, '소비자', 'consumer');
  drawLanes(ctx, T);
  arrow(ctx, PROD.x + PROD.w + 8, 445, KAF.x - 8, 445, es(T, TL.cards + 0.5, TL.cards + 1.1), C.brandInk, 5);
  arrow(ctx, KAF.x + KAF.w + 8, 445, CONS.x - 8, 445, es(T, TL.cards + 0.8, TL.cards + 1.4), C.brandInk, 5);
  // 소비자 카드 안 — 읽은 건수
  if (cp > 0) {
    var n = 0, tk;
    for (tk = 0; tk < NTOK; tk++) if (tk !== BAD && T >= tokEmit(tk) + 3.4) n++;
    ctx.save(); ctx.globalAlpha = cp;
    txt(ctx, '읽음 ' + n + '건', CONS.x + CONS.w - 36, CONS.y + 176, 40, 800, n > 0 ? C.green : C.muted, 'right');
    ctx.restore();
  }
  // 소비자에서 깨진 메시지 판정
  var eb = tokEmit(BAD) + 2.9, f = es(T, eb, eb + 0.3) * (1 - es(T, eb + 1.4, eb + 1.9));
  if (f > 0) {
    ctx.save(); ctx.globalAlpha = f;
    txt(ctx, '해석 실패', CONS.x + CONS.w / 2, CONS.y + 230, 30, 800, C.red, 'center');
    ctx.restore();
  }
  // DLQ 토픽
  var dp = es(T, TL.dlq - 1.2, TL.dlq - 0.6);
  if (dp > 0) {
    ctx.save(); ctx.globalAlpha = dp;
    card(ctx, DLQ.x, DLQ.y, DLQ.w, DLQ.h, { fill: C.redTint, stroke: C.red, lw: 3 });
    txt(ctx, 'DLQ 토픽', DLQ.x + DLQ.w / 2, DLQ.y + 40, 34, 800, C.red, 'center');
    ctx.restore();
    var ld = es(T, TL.dlq + 0.2, TL.dlq + 0.9);
    if (ld > 0) {
      ctx.save(); ctx.globalAlpha = ld;
      txt(ctx, '사유 · 원래 오프셋', DLQ.x + DLQ.w / 2, DLQ.y + 160, 27, 700, C.ink, 'center');
      txt(ctx, '헤더에 남음', DLQ.x + DLQ.w / 2, DLQ.y + 198, 27, 700, C.ink, 'center');
      ctx.restore();
    }
  }
  for (var k = 0; k < NTOK; k++) drawToken(ctx, k, T);
  note(ctx, T, 0, TL.n1, '깨진 메시지 한 건을 만남', C.red);
  note(ctx, T, 1, TL.n2, 'DLQ 로 빼고 나머지는 계속 읽음', C.blue);
  note(ctx, T, 2, TL.n3, 'DLQ 전달이 확인된 뒤에 커밋함', C.green);
  footer(ctx, T, '한 건 때문에 흐름이 멈추지 않음', TL.foot);
}

root.MG = {
  NAME: NAME,
  W: W, H: H, FPS: 30, DUR: DUR,
  T: TL,
  renderFrame: function (ctx, t) { draw(ctx, clamp(t, 0, DUR)); },
  sfxEvents: function () { return []; },
};
})(typeof window !== 'undefined' ? window : globalThis);
