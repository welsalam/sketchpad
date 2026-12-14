const gridSize = 800;
let girdBaseCount = 16;
const gridElement = document.querySelector("#grid");
const gridSizeElement = document.querySelector("#gridSize");
const clearButtonElement = document.querySelector("#clearGrid");
let gridItems = [];
let mouseDown = false;
let rainbowShading = false;
let opacityValue = 0.1;

function reDrawGrid() {
  // Reset
  if (gridItems.length != 0) {
    for (let i = 0; i < gridItems.length; i++) {
      gridElement.removeChild(gridItems[i]);
    }
    gridItems = [];
  }

  // Create
  for (i = 0; i < girdBaseCount * girdBaseCount; i++) {
    const gridItem = document.createElement("div");
    gridItem.setAttribute("class", "grid_item");
    gridItem.style.padding = `${gridSize / girdBaseCount / 2 - 1}px`;
    gridItems.push(gridItem);
    gridElement.appendChild(gridItem);
  }
}

function addListeners() {
  const gridCheckBoxElement = document.querySelector("#gridCheckBox");
  gridCheckBoxElement.addEventListener("change", (event) => {
    toggleGrid(event);
  });

  const rainbowShadingCheckBoxElement =
    document.querySelector("#rainbowCheckBox");
  rainbowShadingCheckBoxElement.addEventListener(
    "change",
    (event) => (rainbowShading = !rainbowShading),
  );

  // Flag when mouse is down and up
  gridElement.addEventListener("mousedown", () => toggleMouseDown(true));
  gridElement.addEventListener("mouseup", () => toggleMouseDown(false));

  // Grid Size Slider Event
  gridSizeElement.addEventListener("change", (event) =>
    changeGridSize(event.target.value),
  );

  // Clear Button
  clearButtonElement.addEventListener("click", () => clearGrid());

  addGridItemsListeners();
}

function addGridItemsListeners() {
  // Capture hover event
  for (let i = 0; i < gridItems.length; i++) {
    gridItems[i].addEventListener("mouseover", () =>
      fillItemBackground(gridItems[i]),
    );
  }
}
function toggleGrid(event) {
  let borderStyle = "solid";
  if (event.target.checked) {
    borderStyle = "solid";
  } else {
    borderStyle = "none";
  }

  for (let i = 0; i < gridItems.length; i++) {
    gridItems[i].style.borderStyle = borderStyle;
  }
}

function toggleMouseDown(down) {
  mouseDown = down;
}

function toggleRainbowShading(event) {
  if (event.target.checked) {
    rainbowShading = true;
  } else {
    rainbowShading = false;
  }
}

function fillItemBackground(element) {
  if (mouseDown) {
    if (!element.style.opacityValue) {
      element.style.opacityValue = 0.1;
    }

    if (rainbowShading) {
      const redValue = Math.floor(Math.random() * 255) + 1;
      const greenValue = Math.floor(Math.random() * 255) + 1;
      const blueValue = Math.floor(Math.random() * 255) + 1;

      element.style.backgroundColor = `rgb(${redValue}, ${greenValue}, ${blueValue}, ${element.style.opacityValue})`;
    } else {
      element.style.backgroundColor = `rgb(255,255,255, ${element.style.opacityValue})`;
    }
    element.style.opacityValue = element.style.opacityValue + 0.1;
  }
}

function changeGridSize(size) {
  girdBaseCount = size;
  reDrawGrid();
  addGridItemsListeners();
}

function clearGrid() {
  for (let i = 0; i < gridItems.length; i++) {
    gridItems[i].style.backgroundColor = "black";
  }
}

reDrawGrid();
addListeners();
