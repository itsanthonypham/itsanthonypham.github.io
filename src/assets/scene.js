// Cảnh đầu trang dịch nhẹ theo con trỏ chuột.
const hero = document.querySelector(".hero");
const layers = hero.querySelectorAll("[data-depth]");
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const x = event.clientX / innerWidth - 0.5;
    for (const layer of layers) layer.style.transform = `translateX(${x * layer.dataset.depth * 4}px)`;
  });
}

// Bốn nút đổi cảnh: bình minh, ban ngày, hoàng hôn, đêm.
const root = document.documentElement;
const times = document.querySelector(".times");
const show = (time) => {
  root.dataset.time = time;
  for (const button of times.children) button.setAttribute("aria-pressed", button.dataset.set === time);
};
times.addEventListener("click", (event) => {
  const time = event.target.dataset.set;
  if (!time) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !calm) document.startViewTransition(() => show(time));
  else show(time);
  try { localStorage.setItem("time", time); } catch {}
});
show(root.dataset.time);
times.hidden = false;
