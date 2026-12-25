// Tính đường nét ruộng bậc thang cho cảnh đầu trang và chân trang.
const COLORS = ["--rice1", "--rice2", "--rice3", "--water", "--rice2", "--rice1", "--rice4", "--rice3", "--water", "--rice4"];

function hill({ cx, top, width, step, levels, phase }) {
  const y = (i, x) =>
    top + i * step * (1 + i * 0.05) +
    (150 * ((x - cx) / width) ** 2) / (1 + i * 0.16) +
    10 * Math.sin(x / 105 + i * 0.42 + phase) + 5 * Math.sin(x / 47 - i * 0.35);

  const bands = Array.from({ length: levels }, (_, i) => {
    const points = [];
    for (let x = -60; x <= 1500; x += 40) points.push([x, Math.round(y(i, x))]);
    let d = `M${points[0]}`;
    for (let n = 1; n < points.length - 1; n++) {
      const [x, py] = points[n];
      const [nx, ny] = points[n + 1];
      d += `Q${x} ${py} ${(x + nx) / 2} ${(py + ny) / 2}`;
    }
    return { d: d + "V840H-60z", fill: COLORS[(i + Math.round(phase)) % COLORS.length] };
  });
  return { bands, at: (i, x) => ({ x, y: Math.round(y(i, x)) }) };
}

const back = hill({ cx: 1060, top: 372, width: 330, step: 21, levels: 13, phase: 0 });
const front = hill({ cx: 120, top: 640, width: 520, step: 24, levels: 6, phase: 3 });

// Hoa dại ở tiền cảnh: vị trí cố định, không đổi giữa các lần build.
const PETALS = ["#ff6f91", "#ffb52e", "#ffffff", "#b07bea", "#ff8552", "#ff9ec4"];
const flowers = Array.from({ length: 64 }, (_, i) => {
  const x = Math.round(i * 23 + 14 * Math.sin(i * 2.7) - 10);
  const edge = Math.abs(x - 720) / 720;
  return {
    x,
    y: Math.round(792 - edge * 62 - 20 * Math.abs(Math.sin(i * 1.9))),
    s: +(0.55 + edge * 0.6 + 0.2 * Math.sin(i * 3.1)).toFixed(2),
    c: PETALS[(i * 5 + (i >> 2)) % PETALS.length],
  };
});

export default {
  flowers,
  farmers: [back.at(7, 890), back.at(7, 945), back.at(9, 1130)],
  huts: [back.at(6, 1120), back.at(6, 1180)],
  back: back.bands,
  front: front.bands,
  house: back.at(3, 985),
  trees: [
    { ...back.at(0, 1100), s: 1.15 }, { ...back.at(0, 1132), s: 0.85 }, { ...back.at(0, 1066), s: 0.8 },
    { ...back.at(3, 1062), s: 0.9 }, { ...back.at(3, 1090), s: 0.65 },
    { ...back.at(6, 1270), s: 1.1 }, { ...back.at(6, 1306), s: 0.8 },
  ],
  frontTrees: [{ ...front.at(1, 70), s: 1.5 }, { ...front.at(1, 116), s: 1.1 }, { ...front.at(2, 395), s: 1.1 }],
};
