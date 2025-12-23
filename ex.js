// Un pour plusieurs
function buildLine(config) {
    const {source, targets, side = "bottom", targetSide = "top", curveStrength = 0.3} = config;

    const src = source.getBoundingClientRect();
    let startX, startY;

    switch(side) {
        case "top":
            startX = src.left + src.width/2;
            startY = src.top + window.scrollY;
            break;
        case "left":
            startX = src.left;
            startY = src.top + src.height/2 + window.scrollY;
            break;
        case "right":
            startX = src.right;
            startY = src.top + src.height/2 + window.scrollY;
            break;
        default: // bottom
            startX = src.left + src.width/2;
            startY = src.bottom + window.scrollY;
    }

    targets.forEach((target, index) => {
        const trg = target.getBoundingClientRect();
        let endX, endY;

        switch(targetSide){
            case "right":
                endX = trg.right;
                endY = trg.top + trg.height/2 + window.scrollY;
                break;
            case "left":
                endX = trg.left;
                endY = trg.top + trg.height/2 + window.scrollY;
                break;
            case "top":
                endX = trg.left + trg.width/2;
                endY = trg.top + window.scrollY;
                break;
            default:
                endX = trg.left + trg.width/2;
                endY = trg.bottom + window.scrollY;
        }

        const direction = index % 2 === 0 ? 1 : -1;
        lignes.push(new Ligne(startX, startY, endX, endY, direction*curveStrength));
        target.style.opacity = 1;
    });
}
function rebuildLines() {
    lignes = [];
    connections.forEach(buildLine); // ne repousse pas dans connections
}

function init(config){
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

// Plusieurs a plusieurs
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

function init(config){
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