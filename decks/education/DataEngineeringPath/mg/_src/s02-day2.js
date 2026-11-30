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
