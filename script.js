
const $ = id => document.getElementById(id);

const svg = d3.select("#worldMap");
const mapLayer = svg.append("g");

let countries = [];
let features = [];
let currentCountry = null;
let selectedCountry = null;
let notificationTimer;

const byCode = new Map();
const byName = new Map();
const featureCountries = new Map();
const mappedCodes = new Set();

const projection = d3.geoNaturalEarth1()
  .scale(210)
  .translate([600, 325]);

const path = d3.geoPath(projection);

const names = new Intl.DisplayNames(
  ["ru"], { type: "region" }
);

const number = new Intl.NumberFormat("ru-RU");

const normalize = value =>
  String(value || "").toLowerCase().trim();

function getName(country) {
  return country.translations?.rus?.common
    || country.name.common;
}

function flagURL(country) {
  return country.flags?.svg
    || `https://flagcdn.com/${country.cca2.toLowerCase()}.svg`;
}

function numericCode(code) {
  return String(code || "").padStart(3, "0");
}

const zoom = d3.zoom()
  .scaleExtent([1, 40])
  .on("zoom", event => {
    mapLayer.attr("transform", event.transform);
  });

svg.call(zoom)
  .on("dblclick.zoom", null);

$("zoomIn").onclick = () => {
  svg.transition().duration(350)
    .call(zoom.scaleBy, 1.6);
};

$("zoomOut").onclick = () => {
  svg.transition().duration(350)
    .call(zoom.scaleBy, 1 / 1.6);
};

$("resetZoom").onclick = () => {
  svg.transition().duration(650)
    .call(zoom.transform, d3.zoomIdentity);
};

// REST Countries v3.1 was retired; use a public archived country dataset.
async function loadCountries() {
  const sources = [
    'https://cdn.jsdelivr.net/gh/mariuspatru/restcountries@main/all-countries-v3.1.json',
    'https://raw.githubusercontent.com/mariuspatru/restcountries/main/all-countries-v3.1.json'
  ];
  for (const url of sources) {
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      const data = await response.json();
      if (Array.isArray(data) && data.length >= 190 && data[0].cca3) return data;
    } catch (error) { console.warn('Country data source unavailable', error); }
  }
  throw new Error('Не удалось загрузить данные стран');
}

async function loadWorld() {
  try {
    const [world, data] = await Promise.all([
      d3.json(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json"
      ),
      loadCountries()
    ]);

    countries = data;

    countries.forEach(country => {
      if (country.ccn3) {
        byCode.set(
          numericCode(country.ccn3),
          country
        );
      }

      [
        country.name.common,
        country.name.official,
        getName(country),
        country.cca2,
        country.cca3
      ].forEach(name => {
        byName.set(normalize(name), country);
      });
    });

    features = topojson.feature(
      world,
      world.objects.countries
    ).features;

    features.forEach(feature => {
      const country =
        byCode.get(numericCode(feature.id))
        || byName.get(normalize(feature.properties.name));

      if (country) {
        featureCountries.set(feature, country);
        mappedCodes.add(country.cca3);
      }
    });

    // Add geographic markers for territories missing from the map geometry.
    countries.forEach(country => {
      if (!mappedCodes.has(country.cca3) && !smallLocations[country.cca3] && Array.isArray(country.latlng) && country.latlng.length === 2) {
        smallLocations[country.cca3] = [country.latlng[1], country.latlng[0]];
      }
    });
    drawMap();
    drawSmallCountries();

    $("loading").classList.add("hidden");

    $("countryCount").textContent =
      `${countries.length} стран и территорий`;

    restoreProfile();

  } catch (error) {
    console.error(error);

    $("loading").textContent =
      "Не удалось загрузить карту. Проверь интернет и обнови страницу.";
  }
}

function drawMap() {
  mapLayer.append("path")
    .datum(d3.geoGraticule10())
    .attr("class", "graticule")
    .attr("d", path);

  mapLayer.selectAll(".country")
    .data(features)
    .join("path")
    .attr("class", "country")
    .attr("d", path)
    .attr("tabindex", 0)
    .attr("aria-label", feature => {
      const country = featureCountries.get(feature);
      return country
        ? getName(country)
        : feature.properties.name;
    })
    .on("mouseenter", (event, feature) => {
      const country = featureCountries.get(feature);

      showTooltip(
        event,
        country
          ? `${country.flag || ""} ${getName(country)}`
          : feature.properties.name
      );
    })
    .on("mousemove", moveTooltip)
    .on("mouseleave", hideTooltip)
    .on("click", (event, feature) => {
      event.stopPropagation();

      const country = featureCountries.get(feature);

      if (country) {
        openCountry(country);
      } else {
        notify("Для этой территории нет отдельных данных");
      }
    })
    .on("keydown", (event, feature) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        const country = featureCountries.get(feature);

        if (country) openCountry(country);
      }
    });
}

// Географические точки для микрогосударств
// и малых территорий, которые трудно увидеть.

const smallLocations = {
  VAT: [12.4534, 41.9029],
  MCO: [7.4246, 43.7384],
  SMR: [12.4578, 43.9424],
  LIE: [9.5554, 47.166],
  AND: [1.5218, 42.5063],
  MLT: [14.3754, 35.9375],
  SGP: [103.8198, 1.3521],
  MDV: [73.22, 3.2],
  BHR: [50.55, 26.05],
  NRU: [166.93, -0.52],
  TUV: [179.19, -8.52],
  MHL: [171.18, 7.09],
  PLW: [134.58, 7.5],
  FSM: [158.2, 6.9],
  KIR: [173, 1.87],
  ATG: [-61.8, 17.1],
  KNA: [-62.78, 17.35],
  DMA: [-61.37, 15.42],
  LCA: [-60.98, 13.91],
  VCT: [-61.2, 13.25],
  GRD: [-61.68, 12.12],
  BRB: [-59.54, 13.19],
  SYC: [55.45, -4.62],
  MUS: [57.55, -20.28],
  COM: [43.33, -11.65],
  STP: [6.61, 0.18],
  CPV: [-24, 16],
  TON: [-175.2, -21.18],
  WSM: [-172.1, -13.76],
  COK: [-159.78, -21.23],
  NIU: [-169.87, -19.05],
  TKL: [-171.85, -9.2],
  GIB: [-5.35, 36.14],
  HKG: [114.17, 22.32],
  MAC: [113.54, 22.2],
  JEY: [-2.13, 49.21],
  GGY: [-2.58, 49.46],
  IMN: [-4.55, 54.23],
  AIA: [-63.06, 18.22],
  MSR: [-62.19, 16.74],
  BLM: [-62.83, 17.9],
  MAF: [-63.05, 18.08],
  SXM: [-63.06, 18.04],
  BES: [-68.26, 12.18],
  CUW: [-68.99, 12.17],
  ABW: [-69.97, 12.52],
  BMU: [-64.75, 32.3],
  CYM: [-81.25, 19.3],
  VGB: [-64.62, 18.42],
  VIR: [-64.9, 18.34],
  NFK: [167.95, -29.03],
  PCN: [-130.1, -25.07],
  CCK: [96.83, -12.17],
  CXR: [105.63, -10.49],
  WLF: [-176.2, -13.3],
  SPM: [-56.18, 46.78],
  SHN: [-5.72, -15.95]
};

function drawSmallCountries() {
  const small = countries.filter(country =>
    smallLocations[country.cca3]
  );

  mapLayer.selectAll(".country-marker")
    .data(small)
    .join("circle")
    .attr("class", "country-marker")
    .attr("cx", country =>
      projection(smallLocations[country.cca3])[0]
    )
    .attr("cy", country =>
      projection(smallLocations[country.cca3])[1]
    )
    .attr("r", 2.3)
    .attr("tabindex", 0)
    .attr("aria-label", getName)
    .on("mouseenter", (event, country) => {
      showTooltip(event, getName(country));
    })
    .on("mousemove", moveTooltip)
    .on("mouseleave", hideTooltip)
    .on("click", (event, country) => {
      event.stopPropagation();
      openCountry(country);
    })
    .on("keydown", (event, country) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCountry(country);
      }
    });
}

function showTooltip(event, name) {
  $("tooltip").textContent = name;
  $("tooltip").style.display = "block";
  moveTooltip(event);
}

function moveTooltip(event) {
  const rect = document
    .querySelector(".map-container")
    .getBoundingClientRect();

  const tooltip = $("tooltip");

  tooltip.style.left = Math.max(
    0,
    Math.min(
      event.clientX - rect.left + 12,
      rect.width - tooltip.offsetWidth - 8
    )
  ) + "px";

  tooltip.style.top =
    event.clientY - rect.top + 15 + "px";
}

function hideTooltip() {
  $("tooltip").style.display = "none";
}

const regionNames = {
  Europe: "Европа",
  Asia: "Азия",
  Africa: "Африка",
  Americas: "Америка",
  Oceania: "Океания",
  Antarctic: "Антарктика"
};

function openCountry(country) {
  currentCountry = country;

  $("countryName").textContent = getName(country);
  $("countryFlag").src = flagURL(country);
  $("countryFlag").alt = `Флаг: ${getName(country)}`;

  $("capital").textContent =
    country.capital?.join(", ") || "Нет данных";

  $("population").textContent =
    country.population != null
      ? number.format(country.population)
      : "Нет данных";

  $("region").textContent =
    regionNames[country.region]
    || country.region
    || "Нет данных";

  $("area").textContent =
    country.area != null
      ? number.format(country.area) + " км²"
      : "Нет данных";

  $("selectCountry").textContent =
    selectedCountry?.cca3 === country.cca3
      ? "Это твоя страна ✓"
      : "Выбрать эту страну";

  $("countryPanel").classList.remove("hidden");

  hideTooltip();
  updateMapColors();

  $("countryPanel").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

function updateMapColors() {
  mapLayer.selectAll(".country")
    .classed("selected", feature =>
      !!selectedCountry &&
      featureCountries.get(feature)?.cca3
        === selectedCountry.cca3
    )
    .classed("active", feature =>
      !!currentCountry &&
      featureCountries.get(feature)?.cca3
        === currentCountry.cca3
    );

  mapLayer.selectAll(".country-marker")
    .classed("selected", country =>
      country.cca3 === selectedCountry?.cca3
    )
    .classed("active", country =>
      country.cca3 === currentCountry?.cca3
    );
}

$("selectCountry").onclick = () => {
  if (!currentCountry) return;

  selectedCountry = currentCountry;

  try {
    localStorage.setItem(
      "worldIdentityCountry",
      selectedCountry.cca3
    );
  } catch (error) {
    console.warn("Сохранение недоступно", error);
  }

  updateProfile();
  updateMapColors();

  $("countryPanel").classList.add("hidden");

  notify(
    `🌍 Твоя страна — ${getName(selectedCountry)}!`
  );

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

function updateProfile() {
  if (!selectedCountry) return;

  $("playerProfile").classList.remove("hidden");

  $("playerFlag").src = flagURL(selectedCountry);

  $("playerCountry").textContent =
    getName(selectedCountry);

  $("instruction").textContent =
    `Твоя история начинается здесь: ${getName(selectedCountry)}.`;
}

function restoreProfile() {
  try {
    const saved = localStorage.getItem(
      "worldIdentityCountry"
    );

    selectedCountry = countries.find(
      country => country.cca3 === saved
    ) || null;

    updateProfile();
    updateMapColors();

  } catch (error) {
    console.warn(error);
  }
}

$("changeCountry").onclick = () => {
  currentCountry = null;

  $("instruction").textContent =
    "Выбери новую страну на карте мира.";

  $("countryPanel").classList.add("hidden");

  updateMapColors();

  $("map").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  notify("Выбери новую страну");
};

$("closePanel").onclick = () => {
  currentCountry = null;

  $("countryPanel").classList.add("hidden");

  updateMapColors();
};

function focusCountry(country) {
  const feature = features.find(
    feature =>
      featureCountries.get(feature)?.cca3
        === country.cca3
  );

  let center;
  let scale = 8;

  if (smallLocations[country.cca3]) {
    center = projection(smallLocations[country.cca3]);
    scale = 18;

  } else if (feature) {
    const bounds = path.bounds(feature);

    center = [
      (bounds[0][0] + bounds[1][0]) / 2,
      (bounds[0][1] + bounds[1][1]) / 2
    ];

    const width = bounds[1][0] - bounds[0][0];
    const height = bounds[1][1] - bounds[0][1];

    scale = Math.max(
      1,
      Math.min(
        20,
        0.65 / Math.max(width / 1200, height / 650)
      )
    );
  }

  if (center) {
    svg.transition().duration(850)
      .call(
        zoom.transform,
        d3.zoomIdentity
          .translate(600, 325)
          .scale(scale)
          .translate(-center[0], -center[1])
      );
  }

  openCountry(country);
}

$("search").addEventListener("input", event => {
  const query = normalize(event.target.value);
  const results = $("searchResults");

  results.replaceChildren();

  if (!query) return;

  const matches = countries.filter(country =>
    [
      getName(country),
      country.name.common,
      country.cca2,
      country.cca3
    ].some(value =>
      normalize(value).includes(query)
    )
  ).slice(0, 12);

  if (!matches.length) {
    results.textContent = "Страна не найдена";
    return;
  }

  matches.forEach(country => {
    const button = document.createElement("button");

    button.className = "search-result";
    button.textContent = getName(country);

    button.onclick = () => {
      $("search").value = "";
      results.replaceChildren();
      focusCountry(country);
    };

    results.appendChild(button);
  });
});

function notify(message) {
  clearTimeout(notificationTimer);

  $("notification").textContent = message;
  $("notification").classList.add("show");

  notificationTimer = setTimeout(() => {
    $("notification").classList.remove("show");
  }, 3500);
}

loadWorld();
