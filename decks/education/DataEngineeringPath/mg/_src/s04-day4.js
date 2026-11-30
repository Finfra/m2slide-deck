// 장면 ⑤ — 4일차 시나리오 ② 증분 이관 (원고 근거: 4-0 «HWM 읽기 → 변경분 조회 → Kafka 발행 → staging 적재 → MERGE 반영» · 4-1 «발행이 모두 ack 된 뒤에만 HWM 을 옮김» · 4-3 Airflow)
var NAME = 'mg-04-day4', DUR = 19;
// 첫 프레임(T=0)에 뼈대가 다 보이게 — 머리·틀 등장 시각을 0 이전으로 당김 (2026.11.26 피드백 «비었음»: 재생 전·인쇄·미리보기에서 빈 장으로 보였다)
var TL = { rows: -1.6, hwm: 1.9, st0: 3.0, sstep: 2.0, slide: 8.5, res: 11.6, air: 13.6, fail: 15.6, foot: 17.0 };
var ROWS = [
  ['id 101', '적재됨', 0], ['id 102', '적재됨', 0], ['id 103', '적재됨', 0], ['id 104', '적재됨', 0], ['id 105', '적재됨', 0],
  ['id 106', '변경', 1], ['id 107', '신규', 1], ['id 108', '삭제 표시', 2],
];
var STEPS = [['HWM 읽기', '마지막 지점에서 이어감'], ['변경분 조회', '겹침 구간 포함'], ['Kafka 발행', '전부 ack 되면 저장'], ['staging 적재', '소비 후 파일로 모음'], ['MERGE 반영', '삽입 · 갱신 · 삭제']];
var LX = 70, LW = 600, RY0 = 270, RSTEP = 78, RH = 66;
var SX = 760, SW = 600, SY0 = 215, SSTEP = 104, SH = 96;
function rowY(i) { return RY0 + i * RSTEP; }
function stepAt(T) { return clamp(Math.floor((T - TL.st0) / TL.sstep), -1, 4); }
function drawSource(ctx, T) {
  var p0 = es(T, TL.rows - 0.3, TL.rows + 0.5);
  if (p0 <= 0) return;
  ctx.save(); ctx.globalAlpha = p0;
  card(ctx, LX, 190, LW, 780, {});
  txt(ctx, 'REST 소스 — 변경 순서', LX + 36, 236, 32, 700, C.brandInk, 'left');
  ctx.restore();
  var st = stepAt(T);
  for (var i = 0; i < ROWS.length; i++) {
    var p = es(T, TL.rows + 0.12 * i, TL.rows + 0.12 * i + 0.5);
    if (p <= 0) continue;
    var kind = ROWS[i][2], y = rowY(i);
    var fill = kind === 0 ? '#EEF1F6' : kind === 1 ? C.tint : C.redTint;
    var stroke = kind === 0 ? C.line : kind === 1 ? C.brand : C.red;
    ctx.save(); ctx.globalAlpha = p;
    ctx.fillStyle = fill; rr(ctx, LX + 28, y, LW - 56, RH, 14); ctx.fill();
    ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, ROWS[i][0], LX + 60, y + RH / 2 + 1, 30, 700, C.ink, 'left');
    txt(ctx, ROWS[i][1], LX + LW - 60, y + RH / 2 + 1, 30, 700, kind === 2 ? C.red : kind === 1 ? C.brandInk : C.muted, 'right');
    ctx.restore();
  }
  // 조회 단계(2) — 겹침 구간 + 변경분을 묶는 테두리
  var q = es(T, TL.st0 + TL.sstep, TL.st0 + TL.sstep + 0.6);
  if (q > 0 && st >= 1) {
    ctx.save(); ctx.globalAlpha = q;
    ctx.strokeStyle = C.blue; ctx.lineWidth = 5; ctx.setLineDash([14, 9]);
    rr(ctx, LX + 14, rowY(4) - 8, LW - 28, RSTEP * 4 + 4, 18); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    var o = es(T, TL.st0 + TL.sstep + 0.5, TL.st0 + TL.sstep + 1.1);
    ctx.save(); ctx.globalAlpha = o;
    txt(ctx, '겹침 300초 — 중복은 MERGE 가 흡수', LX + LW / 2, rowY(8) + 56, 28, 700, C.blue, 'center');
    ctx.restore();
  }
  // HWM 표지 — 처음엔 5번째 행 아래, ack 뒤에 맨 끝으로
  var hp = es(T, TL.hwm, TL.hwm + 0.6);
  if (hp > 0) {
    var slide = es(T, TL.slide, TL.slide + 0.9);
    var y2 = lerp(rowY(5) - 6, rowY(8) - 6, slide);
    var pulse = (st === 0) ? 0.5 + 0.5 * Math.sin((T - TL.st0) * 6) : 0;
    ctx.save(); ctx.globalAlpha = hp;
    ctx.fillStyle = C.green; ctx.fillRect(LX + 14, y2 - 3, LW - 28, 6);
    ctx.fillStyle = C.green; rr(ctx, LX + LW / 2 - 65, y2 - 20 - pulse * 4, 130, 40, 20); ctx.fill();
    txt(ctx, 'HWM', LX + LW / 2, y2 - pulse * 4 + 1, 26, 800, '#FFFFFF', 'center');
    ctx.restore();
  }
}
function drawSteps(ctx, T) {
  var st = stepAt(T);
  for (var i = 0; i < STEPS.length; i++) {
    var a = TL.rows + 0.2 + 0.2 * i, p = es(T, a, a + 0.5);
    if (p <= 0) continue;
    var y = SY0 + i * SSTEP, on = (i === st) ? 1 : 0, done = i < st;
    ctx.save(); ctx.globalAlpha = p;
    card(ctx, SX + (1 - p) * 40, y, SW, SH, { fill: on ? C.tint : C.paper, stroke: on ? C.brand : C.line, lw: on ? 4 : 2, shadow: on ? 1 : 0 });
    ctx.fillStyle = on ? C.brand : done ? C.green : C.line; ctx.beginPath(); ctx.arc(SX + 52 + (1 - p) * 40, y + SH / 2, 26, 0, Math.PI * 2); ctx.fill();
    txt(ctx, String(i + 1), SX + 52 + (1 - p) * 40, y + SH / 2 + 1, 30, 800, (done || on) ? C.onBrand : C.ink, 'center');
    txt(ctx, STEPS[i][0], SX + 100 + (1 - p) * 40, y + 33, 36, 800, C.ink, 'left');
    txt(ctx, STEPS[i][1], SX + 100 + (1 - p) * 40, y + 71, 28, 500, C.sub, 'left');
    ctx.restore();
    if (on) arrow(ctx, LX + LW + 8, y + SH / 2, SX - 8, y + SH / 2, es(T, TL.st0 + TL.sstep * i, TL.st0 + TL.sstep * i + 0.6), C.brandInk, 5);
  }
}
function drawResult(ctx, T) {
  var R = [['변경 1', C.brandInk, C.tint, C.brand], ['신규 1', C.brandInk, C.tint, C.brand], ['삭제 1', C.red, C.redTint, C.red]];
  for (var i = 0; i < 3; i++) {
    var p = es(T, TL.res + 0.4 * i, TL.res + 0.4 * i + 0.5);
    if (p <= 0) continue;
    ctx.save(); ctx.globalAlpha = p;
    card(ctx, SX + i * 180, 815 + (1 - p) * 14, 170, 70, { fill: R[i][2], stroke: R[i][3], shadow: 0, r: 16 });
    txt(ctx, R[i][0], SX + i * 180 + 85, 851 + (1 - p) * 14, 32, 800, R[i][1], 'center');
    ctx.restore();
  }
  stamp(ctx, SX + 560, 850, 22, es(T, TL.res + 1.4, TL.res + 1.8), C.green);
}
function draw(ctx, T) {
  backdrop(ctx);
  header(ctx, T, '4일차', '증분 — 변경분만 반영', -0.6);
  drawSource(ctx, T);
  drawSteps(ctx, T);
  drawResult(ctx, T);
  var w = es(T, TL.air, TL.air + 0.8);
  if (w > 0) {
    ctx.save(); ctx.globalAlpha = w;
    ctx.strokeStyle = C.blue; ctx.lineWidth = 4; ctx.setLineDash([16, 10]);
    rr(ctx, SX - 18, SY0 - 18, SW + 36, SSTEP * 4 + SH + 58, 26); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = C.blueTint; rr(ctx, SX + 20, SY0 + SSTEP * 4 + SH + 40 - 27, SW - 40, 54, 27); ctx.fill();
    ctx.strokeStyle = C.blue; ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'Airflow DAG — 스케줄 · 재시도 · 잠금', SX + SW / 2, SY0 + SSTEP * 4 + SH + 40, 27, 800, C.blue, 'center');
    ctx.restore();
  }
  var f = es(T, TL.fail, TL.fail + 0.7);
  if (f > 0) {
    ctx.save(); ctx.globalAlpha = f;
    card(ctx, SX, 898, SW, 72, { fill: C.redTint, stroke: C.red, lw: 3, shadow: 0, r: 16 });
    txt(ctx, '발행이 실패하면 HWM 은 그대로', SX + SW / 2, 935, 31, 800, C.red, 'center');
    ctx.restore();
  }
  footer(ctx, T, '다음 실행이 같은 구간을 다시 읽어도 결과가 같음', TL.foot);
}
