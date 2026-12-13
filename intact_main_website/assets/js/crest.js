function createCrest(home, reduced) {
  let x = 0,
    y = 0;
  home.onpointermove = (e) => {
    if (!reduced) {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    }
  };
  const canvas = home.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  let w,
    h,
    angle = 0,
    tilt = 0;
  function size() {
    w = canvas.width = home.clientWidth;
    h = canvas.height = home.clientHeight;
  }
  size();
  addEventListener("resize", () => {
    size();
    draw(0);
  });
  const shape = [
    [-0.6, -1],
    [0.6, -1],
    [0.6, 0.42],
    [0, 1],
    [-0.6, 0.42],
  ];
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    angle += (x * 0.95 + Math.sin(t / 2400) * 0.18 - angle) * 0.055;
    tilt += (y * 0.65 - tilt) * 0.055;
    const scale = Math.min(w * 0.5, h * 0.37);
    function project([a, b], z) {
      let depth = z * Math.cos(angle) - a * Math.sin(angle),
        k = (scale * 5) / (5 - depth * Math.cos(tilt) - b * Math.sin(tilt));
      return [
        w * (w > 760 ? 0.745 : 0.5) +
          k * (a * Math.cos(angle) + z * Math.sin(angle)),
        h * 0.51 + k * (b * Math.cos(tilt) - depth * Math.sin(tilt)),
      ];
    }
    let gold = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, h);
    gold.addColorStop(0, "#bb8737");
    gold.addColorStop(0.5 + angle * 0.4, "#fff4c5");
    gold.addColorStop(1, "#b77c22");
    function face(points, opacity) {
      ctx.beginPath();
      points.forEach((p) => ctx.lineTo(...p));
      ctx.closePath();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = gold;
      ctx.fill();
      ctx.globalAlpha = 0.22;
      ctx.strokeStyle = gold;
      ctx.stroke();
    }
    let front = shape.map((p) => project(p, 0.09)),
      back = shape.map((p) => project(p, -0.09));
    front.forEach((p, i) => {
      let j = (i + 1) % 5;
      let a = front[j],
        b = back[i];
      if ((a[0] - p[0]) * (b[1] - p[1]) < (a[1] - p[1]) * (b[0] - p[0]))
        face([p, a, back[j], b], 0.18);
    });
    face(front, 0.082);
    for (let rect of [
      [-0.04, -0.7, 0.04, 0.26],
      [-0.3, 0.36, 0.3, 0.43],
    ]) {
      let [a, b, c, d] = rect;
      face(
        [
          [a, b],
          [c, b],
          [c, d],
          [a, d],
        ].map((p) => project(p, 0.1)),
        0.15,
      );
    }
    ctx.globalAlpha = 1;
  }
  draw(0);
  return draw;
}
