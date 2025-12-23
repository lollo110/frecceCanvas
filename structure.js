let canva = document.querySelector("canvas");
let context = canva.getContext("2d");
let activated = 0;
let activatedSimple = false;
let connections = [];
let lignes = [];

function resizeCanvas() {
  canva.width = window.innerWidth;
  canva.height = window.innerHeight;
}

class Ligne {
  constructor(x1, y1, x2, y2, direction = 1) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;

    this.progress = 0;
    this.speed = 0.045;

    const dx = x2 - x1;
    const dy = y2 - y1;

    // direction: 1 = destra, -1 = sinistra
    this.cx = (x1 + x2) / 2 + dy * direction;
    this.cy = (y1 + y2) / 2 - dx * direction;
  }

  getPoint(t) {
    const x =
      (1 - t) * (1 - t) * this.x1 + 2 * (1 - t) * t * this.cx + t * t * this.x2;

    const y =
      (1 - t) * (1 - t) * this.y1 + 2 * (1 - t) * t * this.cy + t * t * this.y2;

    return { x, y };
  }

  draw() {
    context.beginPath();
    const steps = 60;
    const maxT = Math.min(this.progress, 1);

    for (let i = 0; i <= steps * maxT; i++) {
      const t = i / steps;
      const p = this.getPoint(t);
      if (i === 0) context.moveTo(p.x, p.y);
      else context.lineTo(p.x, p.y);
    }

    context.stroke();

    // 👉 disegna la freccia solo a fine animazione
    if (this.progress >= 1) this.drawArrow();
  }

  drawArrow() {
    const p1 = this.getPoint(0.98);
    const p2 = this.getPoint(1);

    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const size = 10;

    context.beginPath();
    context.moveTo(p2.x, p2.y);
    context.lineTo(
      p2.x - size * Math.cos(angle - Math.PI / 6),
      p2.y - size * Math.sin(angle - Math.PI / 6)
    );
    context.lineTo(
      p2.x - size * Math.cos(angle + Math.PI / 6),
      p2.y - size * Math.sin(angle + Math.PI / 6)
    );
    context.closePath();
    context.fill();
  }

  update() {
    if (this.progress < 1) this.progress += this.speed;
  }
}

function buildLine(config) {
  const {
    sources = [],
    targets = [],
    side = "bottom",
    targetSide = "top",
    curveStrength = 0.3,
  } = config;

  sources.forEach((source, sIndex) => {
    const src = source.getBoundingClientRect();
    let startX, startY;

    switch (side) {
      case "top":
        startX = src.left + src.width / 2;
        startY = src.top + window.scrollY;
        break;
      case "left":
        startX = src.left;
        startY = src.top + src.height / 2 + window.scrollY;
        break;
      case "right":
        startX = src.right;
        startY = src.top + src.height / 2 + window.scrollY;
        break;
      default: // bottom
        startX = src.left + src.width / 2;
        startY = src.bottom + window.scrollY;
    }

    targets.forEach((target, index) => {
      const trg = target.getBoundingClientRect();
      let endX, endY;

      switch (targetSide) {
        case "right":
          endX = trg.right;
          endY = trg.top + trg.height / 2 + window.scrollY;
          break;
        case "left":
          endX = trg.left;
          endY = trg.top + trg.height / 2 + window.scrollY;
          break;
        case "top":
          endX = trg.left + trg.width / 2;
          endY = trg.top + window.scrollY;
          break;
        default:
          endX = trg.left + trg.width / 2;
          endY = trg.bottom + window.scrollY;
      }

      const direction = (sIndex + index) % 2 === 0 ? 1 : -1;
      lignes.push(
        new Ligne(startX, startY, endX, endY, direction * curveStrength)
      );
      target.style.opacity = 1;
    });
  });
}
function rebuildLines() {
  lignes = [];
  connections.forEach(buildLine); // ne repousse pas dans connections
}

function init(config) {
  if (!connections.includes(config)) connections.push(config);
  buildLine(config);
}

function animate() {
  context.clearRect(0, 0, canva.width, canva.height);

  lignes.forEach((l) => {
    l.draw();
    l.update();
  });

  requestAnimationFrame(animate);
}

// EXAPMLE SUR LES CLICK ---------------------------------------------

// if (div) {
//   div.addEventListener("click", function (e) {
//     if (activatedSimple) return;

//     activatedSimple = true;

//     init({
//       source: div,
//       targets: [div2, div3],
//       side: "bottom",
//       curveStrength: 0.4,
//     });
//     animate();
//   });
// }

// if (div4) {
//   div4.addEventListener("click", function (e) {
//     if (activatedSimple) return;

//     activatedSimple = true;

//     init({
//       source: div4,
//       targets: [div6, div5],
//       side: "right",
//       targetSide: "left",
//       curveStrength: 0.4,
//     });
//     animate();
//   });
// }

// if (uno){
//    uno.addEventListener("click", () => {
//   if (activated !== 0) return;
//   activated = 1;

//   init({
//     source: uno,
//     targets: [due],
//     side: "bottom",
//     targetSide: "left",
//     curveStrength: 0.4,
//   });
// });
// }

// if(due){
//     due.addEventListener("click", () => {
//   if (activated !== 1) return;
//   activated = 2;

//   init({
//     source: due,
//     targets: [tre],
//     side: "top",
//     targetSide: "left",
//     curveStrength: 0.4,
//   });
// });
// }

// if(due)
// {due.addEventListener("click", function () {
//   if (activated !== 1) return;

//   activated = 2;

//   init({
//     source: due,
//     targets: [tre],
//     side: "top",
//     targetSide: "left",
//     curveStrength: 0.4,
//   });
//   animate();
// });
// }

const div = document.getElementById("uno");
const div2 = document.getElementById("due");
const div3 = document.getElementById("tre");

const div4 = document.getElementById("quattro");
const div5 = document.getElementById("cinque");
const div6 = document.getElementById("sei");
const div7 = document.getElementById("sette");

const uno = document.getElementById("primo");
const due = document.getElementById("secondo");
const tre = document.getElementById("terzo");

resizeCanvas();
window.addEventListener("resize", () => {
  resizeCanvas();

  lignes = []; // supprime les anciennes flèches
  rebuildLines(); // les recrée avec les nouvelles positions
});

if (uno && due && tre) {
  const steps = [
    () =>
      init({ sources: [uno], targets: [due], side: "right", targetSide: "left" }),
    () =>
      init({ sources: [due], targets: [tre], side: "top", targetSide: "left" }),
  ];

  let step = 0;

  function playNext() {
    if (step >= steps.length) return;
    steps[step++]();
    setTimeout(playNext, 1200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    resizeCanvas();
    animate();
    playNext();
  });
}

if (div4 && div5 && div6 && div7) {
  const steps2 = [
    () =>
      init({
        sources: [div4],
        targets: [div6],
        side: "right",
        targetSide: "left",
      }),
    () =>
      init({
        sources: [div4],
        targets: [div5],
        side: "right",
        targetSide: "left",
        curveStrength: -0.3,
      }), // avec le negatif change la courbe

    () =>
      init({
        sources: [div6,div5],
        targets: [div7],
        side: "right",
        targetSide: "left",
      }),
  ];

  let step2 = 0;

  function playNext2() {
    if (step2 >= steps2.length) return;
    steps2[step2++]();
    setTimeout(playNext2, 1200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    resizeCanvas();
    animate();
    playNext2();
  });
}
if (div && div2 && div3) {
  const steps3 = [
    () =>
      init({
        source: div,
        targets: [div2],
        side: "bottom",
        targetSide: "top",
      }),
    () =>
      init({
        source: div,
        targets: [div3],
        side: "bottom",
        targetSide: "top",
        curveStrength: -0.3,
      }), // avec le negatif change la courbe
  ];

  let step3 = 0;

  function playNext3() {
    if (step3 >= steps3.length) return;
    steps3[step3++]();
    setTimeout(playNext3, 1200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    context.clearRect(0, 0, canva.width, canva.height);
    resizeCanvas();
    animate();
    playNext3();
  });
}
