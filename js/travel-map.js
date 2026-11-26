// Renders the travel map from the lists in js/travels.js
(function () {
  const mapEl = document.getElementById("travel-map");
  if (!mapEl || typeof L === "undefined") return;

  const wanted = new Set(visitedCountries.map((c) => c.trim().toLowerCase()));

  const map = L.map(mapEl, {
    center: [30, 10],
    zoom: 2,
    minZoom: 1,
    maxZoom: 8,
    worldCopyJump: true,
    scrollWheelZoom: false, // don't hijack page scrolling
    attributionControl: false,
  });

  // Enable wheel zoom only after the user clicks into the map
  map.on("click", () => map.scrollWheelZoom.enable());
  mapEl.addEventListener("mouseleave", () => map.scrollWheelZoom.disable());

  fetch("assets/map/countries.geo.json")
    .then((r) => r.json())
    .then((geo) => {
      const found = [];

      L.geoJSON(geo, {
        style: (feature) => {
          const p = feature.properties.name.toLowerCase();
          const visited = wanted.has(p) || wanted.has(feature.id.toLowerCase());
          if (visited) found.push(feature.properties.name);
          return { className: visited ? "country visited" : "country", weight: 0.6 };
        },
        onEachFeature: (feature, layer) => {
          layer.bindTooltip(feature.properties.name, { sticky: true, className: "map-tooltip" });
        },
      }).addTo(map);

      // Warn about entries that didn't match any country on the map
      const matched = new Set();
      geo.features.forEach((f) => {
        matched.add(f.properties.name.toLowerCase());
        matched.add(f.id.toLowerCase());
      });
      visitedCountries
        .filter((c) => !matched.has(c.trim().toLowerCase()))
        .forEach((c) => console.warn(`travel map: country "${c}" not found – check spelling or add it as a place`));

      renderList(found.sort());
      drawPlaces();
    });

  function drawPlaces() {
    const icon = L.divIcon({ className: "place-pin", iconSize: [12, 12] });
    visitedPlaces.forEach((p) => {
      const marker = L.marker(p.coords, { icon, title: p.name }).addTo(map);
      marker.bindPopup(`<strong>${p.name}</strong>${p.note ? "<br>" + p.note : ""}`);
    });
  }

  function renderList(countries) {
    const count = document.getElementById("travel-count");
    const list = document.getElementById("travel-list");
    // Share of the world's 195 countries (193 UN members + Vatican + Palestine).
    // Counts every entry in travels.js, including small countries without a map shape.
    const WORLD_COUNTRIES = 195;
    const total = visitedCountries.length;
    const percent = ((total / WORLD_COUNTRIES) * 100).toLocaleString("en", { maximumFractionDigits: 1 });
    count.textContent = `${total} ${total === 1 ? "country" : "countries"}` +
      (visitedPlaces.length ? ` · ${visitedPlaces.length} ${visitedPlaces.length === 1 ? "place" : "places"}` : "") +
      ` · ${percent}% of the world`;
    list.innerHTML = "";
    countries.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  }
})();
