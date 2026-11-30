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
