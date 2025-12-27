/* ================= FILTER CONFIG ================= */
let filters = {
  Brightness: { value: 100, min: 0, max: 200, unit: "%" },
  Contrast: { value: 100, min: 0, max: 200, unit: "%" },
  Saturation: { value: 100, min: 0, max: 200, unit: "%" },
  HueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
  Blur: { value: 0, min: 0, max: 20, unit: "px" },
  Grayscale: { value: 0, min: 0, max: 100, unit: "%" },
  Sepia: { value: 0, min: 0, max: 100, unit: "%" },
  Opacity: { value: 100, min: 0, max: 100, unit: "%" },
  Invert: { value: 0, min: 0, max: 100, unit: "%" },
};

/* ================= CSS FILTER MAP ================= */
const filterMap = {
  Brightness: "brightness",
  Contrast: "contrast",
  Saturation: "saturate",
  HueRotation: "hue-rotate",
  Blur: "blur",
  Grayscale: "grayscale",
  Sepia: "sepia",
  Opacity: "opacity",
  Invert: "invert",
};

/* ================= DOM ELEMENTS ================= */
const imageCanvas = document.getElementById("image-canvas");
const imageInput = document.getElementById("image-input");
const filtersContainer = document.querySelector(".filters");
const placeholder = document.querySelector(".placeholder-image");
const resetButton = document.getElementById("reset-btn");
const downloadButton = document.getElementById("download-btn");
const presetsContainer = document.querySelector(".presets");

const canvasContext = imageCanvas.getContext("2d");

let image = null;

/* ================= CREATE FILTER SLIDERS ================= */
function createFilter(name, value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const label = document.createElement("p");
  label.textContent = name;

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;

  input.addEventListener("input", () => {
    filters[name].value = input.value;
    applyFilters();
  });

  div.appendChild(label);
  div.appendChild(input);
  return div;
}

Object.keys(filters).forEach((key) => {
  filtersContainer.appendChild(
    createFilter(key, filters[key].value, filters[key].min, filters[key].max)
  );
});

/* ================= IMAGE UPLOAD ================= */
imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      image = img;
      imageCanvas.width = img.width;
      imageCanvas.height = img.height;

      if (placeholder) placeholder.style.display = "none";

      applyFilters();
    };
    img.src = reader.result;
  };

  reader.readAsDataURL(file);
});

/* ================= APPLY FILTERS ================= */
function applyFilters() {
  if (!image) return;

  let filterString = "";
  Object.keys(filters).forEach((key) => {
    const filter = filters[key];
    filterString += `${filterMap[key]}(${filter.value}${filter.unit}) `;
  });

  canvasContext.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
  canvasContext.filter = filterString.trim();
  canvasContext.drawImage(image, 0, 0);
}

/* ================= RESET FILTERS ================= */
resetButton.addEventListener("click", () => {
  if (!image) return;

  Object.keys(filters).forEach((key) => {
    if (["Brightness", "Contrast", "Saturation", "Opacity"].includes(key)) {
      filters[key].value = 100;
    } else {
      filters[key].value = 0;
    }
  });

  document.querySelectorAll(".filter").forEach((filterDiv) => {
    const name = filterDiv.querySelector("p").textContent;
    const input = filterDiv.querySelector("input");
    input.value = filters[name].value;
  });

  applyFilters();
});

/* ================= DOWNLOAD IMAGE ================= */
downloadButton.addEventListener("click", () => {
  if (!image) return;
  const link = document.createElement("a");
  link.download = "AS_edited-image.png";
  link.href = imageCanvas.toDataURL();
  link.click();
});

/* ================= PRESETS ================= */
const presets = {
  Normal: { Brightness: 100, Contrast: 100, Saturation: 100, HueRotation: 0, Blur: 0, Grayscale: 0, Sepia: 0, Opacity: 100, Invert: 0 },
  BlackAndWhite: { Brightness: 110, Contrast: 130, Saturation: 0, HueRotation: 0, Blur: 0, Grayscale: 100, Sepia: 0, Opacity: 100, Invert: 0 },
  Vintage: { Brightness: 105, Contrast: 90, Saturation: 80, HueRotation: 0, Blur: 0, Grayscale: 0, Sepia: 30, Opacity: 100, Invert: 0 },
  OldSchool: { Brightness: 95, Contrast: 120, Saturation: 70, HueRotation: 0, Blur: 1, Grayscale: 10, Sepia: 40, Opacity: 100, Invert: 0 },
  Cool: { Brightness: 100, Contrast: 110, Saturation: 120, HueRotation: 200, Blur: 0, Grayscale: 0, Sepia: 0, Opacity: 100, Invert: 0 },
  Warm: { Brightness: 105, Contrast: 110, Saturation: 130, HueRotation: 20, Blur: 0, Grayscale: 0, Sepia: 15, Opacity: 100, Invert: 0 },
  Cyberpunk: { Brightness: 110, Contrast: 150, Saturation: 160, HueRotation: 280, Blur: 0, Grayscale: 0, Sepia: 0, Opacity: 100, Invert: 0 },
  SoftGlow: { Brightness: 110, Contrast: 90, Saturation: 110, HueRotation: 0, Blur: 2, Grayscale: 0, Sepia: 0, Opacity: 100, Invert: 0 },
  Noir: { Brightness: 90, Contrast: 160, Saturation: 0, HueRotation: 0, Blur: 0, Grayscale: 100, Sepia: 0, Opacity: 100, Invert: 0 },
  Faded: { Brightness: 105, Contrast: 80, Saturation: 70, HueRotation: 0, Blur: 0, Grayscale: 10, Sepia: 10, Opacity: 100, Invert: 0 },
  RetroPop: { Brightness: 115, Contrast: 140, Saturation: 160, HueRotation: 10, Blur: 0, Grayscale: 0, Sepia: 0, Opacity: 100, Invert: 0 },
};

Object.keys(presets).forEach((presetName) => {
  const button = document.createElement("button");
  button.textContent = presetName;
  button.classList.add("preset-btn");

  button.addEventListener("click", () => {
    if (!image) return;

    const preset = presets[presetName];
    Object.keys(preset).forEach((key) => {
      filters[key].value = preset[key];
    });
    document.querySelectorAll(".filter").forEach((filterDiv) => {
      const name = filterDiv.querySelector("p").textContent;
      const input = filterDiv.querySelector("input");
      input.value = filters[name].value;
    });

    applyFilters();
  });

  presetsContainer.appendChild(button);
});
/* ================= END OF SCRIPT ================= */