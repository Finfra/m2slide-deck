// 장면 ① — 4일 과정의 흐름 (원고 근거: 1일차 «1-0. 여는 절 — 4일 흐름과 시나리오 미리보기»)
var NAME = 'mg-00-flow', DUR = 14;
var TL = { n0: 0.9, nstep: 0.7, pkt: 4.2, bandA: 6.0, bandB: 8.0, stamp: 10.4, foot: 11.8 };
var NODES = [['REST', '소스 API'], ['Kafka', '메시지 전달'], ['S3', 'staging 파일'], ['Iceberg', '적재 테이블']];
var NX0 = 75, NSTEP = 340, NW = 270, NY = 215, NH = 150;
var BANDS = [
  { chip: '1~2일차', big: '왜 쓰는가', l1: '구조 · 저장 계층 · 이관 전략', l2: 'Kafka · CDC · Airflow 를 시연으로 익힘', y: 440 },
  { chip: '3~4일차', big: '구현과 에러 디버깅', l1: 'REST → Kafka → Iceberg 를 직접 완성', l2: '막히면 에러 문구부터 읽고 Claude 와 풂', y: 690 },
];
function nodeCx(i) { return NX0 + i * NSTEP + NW / 2; }
function drawNodes(ctx, T) {
  for (var i = 0; i < NODES.length; i++) {
    var a = TL.n0 + TL.nstep * i, p = es(T, a, a + 0.6);
    if (p <= 0) continue;
    var x = NX0 + i * NSTEP;
    ctx.save();
    ctx.globalAlpha = p;
    card(ctx, x, NY + (1 - p) * 20, NW, NH, { fill: C.paper });
    txt(ctx, NODES[i][0], x + NW / 2, NY + 62 + (1 - p) * 20, 56, 800, C.ink, 'center');
    txt(ctx, NODES[i][1], x + NW / 2, NY + 116 + (1 - p) * 20, 30, 500, C.sub, 'center');
    ctx.restore();
    if (i < NODES.length - 1) arrow(ctx, x + NW + 8, NY + NH / 2, x + NSTEP - 8, NY + NH / 2, es(T, a + 0.4, a + 1.0), C.brandInk, 5);
  }
}
function drawPacket(ctx, T) {
  var p = seg(T, TL.pkt, TL.pkt + 3.0);
  if (p <= 0) return;
  var x = lerp(nodeCx(0), nodeCx(3), p), y = NY + NH + 36;
  var a = 1 - es(T, TL.pkt + 3.0, TL.pkt + 3.6);
  ctx.save();
  ctx.globalAlpha = a;
  ctx.strokeStyle = C.brand; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(nodeCx(0), y); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = C.brandInk; ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawBand(ctx, T, b, a) {
  var p = es(T, a, a + 0.7);
  if (p <= 0) return;
  var dx = (1 - p) * -60, y = b.y, h = 220;
  ctx.save();
  ctx.globalAlpha = p;
  card(ctx, 70 + dx, y, 1300, h, { fill: C.paper });
  ctx.fillStyle = C.brand;
  rr(ctx, 100 + dx, y + 28, 200, 62, 31); ctx.fill();
  txt(ctx, b.chip, 200 + dx, y + 60, 34, 800, C.onBrand, 'center');
  txt(ctx, b.big, 100 + dx, y + 146, b.big.length > 6 ? 50 : 62, 800, C.ink, 'left');
  txt(ctx, b.l1, 560 + dx, y + 82, 33, 700, C.ink, 'left');
  txt(ctx, b.l2, 560 + dx, y + 140, 31, 500, C.sub, 'left');
  ctx.restore();
}
function draw(ctx, T) {
  backdrop(ctx);
  header(ctx, T, '4일 과정', '수집에서 적재까지', 0.2);
  drawNodes(ctx, T);
  drawPacket(ctx, T);
  drawBand(ctx, T, BANDS[0], TL.bandA);
  drawBand(ctx, T, BANDS[1], TL.bandB);
  stamp(ctx, 1326, BANDS[0].y + 110, 24, es(T, TL.stamp, TL.stamp + 0.4), C.green);
  stamp(ctx, 1326, BANDS[1].y + 110, 24, es(T, TL.stamp + 0.3, TL.stamp + 0.7), C.green);
  footer(ctx, T, '개념을 보고 직접 구현함', TL.foot);
}
