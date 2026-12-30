/* Store configuration: Southwood Landscape & Garden Center (concept demo, Tulsa, OK).
   Everything specific to one garden center lives in this file; the app reads it.
   SAMPLE MAP: zones, flags and directions are placeholders until the store's real layout is confirmed. */
window.FX_STORE = {
  STORE: { name: "Southwood Landscape & Garden Center", address: "9025 S Lewis Ave, Tulsa, OK 74137", phone: "(918) 299-9409" },
  BRAND: {"name": "Southwood Landscape & Garden Center", "url": "https://southwoodgardencenter.com", "title": "Plant Finder", "location": "Tulsa, OK", "accent": "#a7c98a", "pageTitle": "Plant Finder · Southwood Landscape & Garden Center", "logoHtml": "<img src=\"https://southwoodgardencenter.com/wp-content/uploads/2026/03/southwood-descriptor-logo-revise.png\" alt=\"Southwood Landscape &amp; Garden Center\" style=\"height:46px;width:auto;max-width:190px;display:block\">", "hero": {"titleHtml": "Find your next<br>favorite <span class=\"fx-plant\">plant<span class=\"fx-ending\">(<span class=\"fx-s\">s</span>).</span></span>", "lead": "Search any perennial, shrub or tree. We&rsquo;ll show you what we carry and where to find it, or send you to the Solution Center.", "placeholder": "Try hydrangea, redbud, coneflower or hosta", "browseLabel": "Browse all plants", "image": "https://southwoodgardencenter.com/wp-content/uploads/2026/02/southwood-design-studio-home-banner-2026.jpg", "imageAlt": "Landscape design by Southwood Landscape &amp; Garden Center", "caption": "Southwood Landscape & Garden Center · Tulsa, OK", "badge": "Concept demo for Southwood Landscape & Garden Center · Sample catalog and sample map", "es": {"titleHtml": "Encuentra tu próxima<br><span class=\"fx-plant\">planta<span class=\"fx-ending\">(<span class=\"fx-s\">s</span>)</span></span> favorita."}}, "palette": {"dark": {"bg": "#101510", "bg-elev": "#141a14", "bg-soft": "#212a20", "panel": "#171e17", "text": "#eef1e6", "text-muted": "#a5b09a", "border": "#2d382b", "accent": "#9cc27a", "accent-2": "#b8d59a", "accent-rgb": "156, 194, 122", "moss": "#9cc27a", "brass": "#c9b37e", "chip-bg": "#1d251c", "chip-text": "#eef1e6", "input-bg": "#182017", "card-bg": "#161d16", "map-bg": "#141a14", "map-line": "#5c6a54", "map-text": "#eef1e6", "map-zone": "#212a20", "map-zone-active": "#6f9a4f", "map-divider": "rgba(238,241,230,.14)"}, "light": {"bg": "#eef1e7", "bg-elev": "#fafcf5", "bg-soft": "#e1e7d6", "panel": "#e7ecdd", "text": "#1d2a1b", "text-muted": "#58664f", "border": "#cfd8c2", "accent": "#4f7d3c", "accent-2": "#679552", "accent-rgb": "79, 125, 60", "moss": "#4f7d3c", "brass": "#8c6f35", "chip-bg": "#e4eadb", "chip-text": "#1d2a1b", "input-bg": "#fafcf5", "card-bg": "#fafcf5", "map-bg": "#f3f6ec", "map-line": "#8a9a7c", "map-text": "#1d2a1b", "map-zone": "#e4eadb", "map-zone-active": "#a9c78c", "map-divider": "rgba(29,42,27,.14)"}, "extraCss": "html.fx-branded[data-theme=\"light\"] #fxListFab{color:#fff}\n", "common": {"c-1a160f": "#141a14", "c-2a2418": "#212a20", "c-3b3326": "#2d382b", "c-2b2218": "#1d2a1b", "c-241a12": "#1a2219", "c-15100a": "#111611", "c-100c07": "#0d110d", "c-0b0805": "#090c09", "c-2a1c0c": "#1c2a17", "c-3a2410": "#26381f", "c-ddd0b8": "#cfd8c2", "c-efe7d4": "#e7ecdd", "c-f0e9da": "#eef1e6", "c-f0e9d8": "#eef1e7", "c-f6efe1": "#f3f6ec", "c-ece2cf": "#e4eadb", "c-b8ab90": "#a9b59c", "c-c9bca2": "#bcc7ae", "c-d3c6ae": "#c6d0b8", "c-f7f2e8": "#f5f8ef", "c-ece4d3": "#e5eadb", "c-e2d8c4": "#d9e0cc", "c-e0944a": "#9cc27a", "c-c79348": "#7fa865", "c-ecc89a": "#cfe3b8", "c-ecd4a4": "#d6e6c2", "c-b9701f": "#4f7d3c", "c-59-51-38": "45, 56, 43", "c-26-22-15": "20, 26, 20", "c-42-36-24": "33, 42, 32", "c-169-157-134": "165, 176, 154", "c-107-95-72": "92, 106, 84"}}},
  LIST_KEY: "southwood",
  HIDE_EMPTY_FLAG: true,
  FLAG_INDEX: true,
  JUMP_TO_MAP: true,
  TIER: "plus",
  CHECKOUT: null,
  KIOSK_MODE: true,
  PLANT_HELPER: true,
  LIST_DEC_REMOVES: true,
  TRACK_SEARCH: true,
  LOCAL_CONDITIONS: { zip: "74137", worker: "https://api.foxfield.studio", monthlyRain: true, openByDefault: "alerts" },
  ZIP: "741",
  FROST: {"last": "Apr 5", "first": "Oct 30", "place": "Tulsa Intl AP", "source": "NOAA 1991-2020 normals"},
  I18N: {"es": {"Perennial Yard": "Patio de Perennes", "Shade House": "Casa de Sombra", "Shrub Yard": "Patio de Arbustos", "Tree Lot": "Lote de Árboles", "Greenhouse": "Invernadero", "Sun perennials": "Perennes de sol", "Shade perennials": "Perennes de sombra", "Flowering shrubs": "Arbustos de flor", "Shade & ornamental trees": "Árboles de sombra y ornamentales", "Japanese Maples": "Arces Japoneses", "Solution Center": "Centro de Soluciones", "Ask our experts": "Pregunta a nuestros expertos", "Hydrangeas & flowering shrubs": "Hortensias y arbustos de flor", "Japanese maples": "Arces japoneses", "Step out behind checkout: the Perennial Yard starts right there.": "Sal detrás de la caja: ahí mismo empieza el Patio de Perennes.", "From checkout, head right past the perennials to the Shade House.": "Desde la caja, ve a la derecha pasando las perennes hasta la Casa de Sombra.", "The Solution Center is just past checkout on the right. Bring your question, a photo or a sample.": "El Centro de Soluciones está justo después de la caja, a la derecha. Trae tu pregunta, una foto o una muestra.", "Walk straight back through the Perennial Yard. Hydrangeas and flowering shrubs fill the Shrub Yard; look for the orange flag.": "Sigue derecho por el Patio de Perennes. Las hortensias y arbustos de flor están en el Patio de Arbustos; busca la bandera naranja.", "Walk back toward the shrubs and head right. Japanese maples have their own section; look for the purple flag.": "Camina hacia los arbustos y ve a la derecha. Los arces japoneses tienen su propia sección; busca la bandera morada.", "Head all the way to the back, past the shrubs. The Tree Lot runs across the back; look for the brown flag.": "Ve hasta el fondo, pasando los arbustos. El Lote de Árboles está al fondo; busca la bandera café."}, "esRules": []},
  TEAM_NAME: "Southwood",
  SHOW_PRICE: true,
  PRODUCT_LINK: {"label": "View on southwoodgardencenter.com", "demo": false},
  CONTACT: {"name": "Southwood Landscape & Garden Center · Tulsa, OK", "address": "9025 S Lewis Ave, Tulsa, OK 74137", "phone": "(918) 299-9409", "phoneHref": "+19182999409", "hours": "Call for current hours", "infoUrl": "https://southwoodgardencenter.com", "infoLabel": "southwoodgardencenter.com", "note": "Powered by Foxfield Studio"},
  TAG_SCAN: null,
  FLAG_TYPES: {},
  LOCATION_ORDER: ["Perennial Yard", "Shade House", "Shrub Yard", "Japanese Maples", "Tree Lot", "Solution Center"],
  NURSERY_MAPS_LINK: "https://www.google.com/maps/search/?api=1&query=Southwood+Landscape+Garden+Center+Tulsa",
  NURSERY_SATELLITE_BROWSER_LINK: "https://www.google.com/maps/search/?api=1&query=Southwood+Landscape+Garden+Center+Tulsa",
  OWNER_LOGO: "/images/foxfield-studio-mark.png",
  FLAG_COLORS: {
    black: "#1d2430", brown: "#7b5131", pink: "#d14f92", purple: "#7f4fc8", yellow: "#d8b13b",
    green: "#3e9c5b", blue: "#4b7fd7", red: "#d74a4a", orange: "#eb7a3a", magenta: "#b93a83",
    teal: "#2f9f87", gray: "#7d8794", charcoal: "#565f6c", white: "#ffffff"
  },
  FINDER_TRAITS: ["shade", "deer-resistant", "pollinator-friendly", "drought-tolerant"],
  DEFINITIONS: [{"title": "Solution Center", "text": "Southwood's in-store advice desk. Bring a question, a photo or a sample."}, {"title": "Sun requirements", "text": "Full sun means about 6+ hours of direct light. Part sun or part shade means roughly 3–6 hours. Shade means bright light with little direct sun."}, {"title": "Container sizes", "text": "#1 is about a gallon; #3, #7, #15 and #25 are larger shrub and tree containers."}],
  BROCHURE_TRAITS: {},
  MAP_ZONES: [{"id": "tree-lot", "title": "Tree Lot", "subtitle": "Shade & ornamental trees", "shape": "rect", "x": 60, "y": 40, "w": 880, "h": 170, "centerX": 500, "centerY": 125}, {"id": "shrub-yard", "title": "Shrub Yard", "subtitle": "Hydrangeas & flowering shrubs", "shape": "rect", "x": 60, "y": 240, "w": 580, "h": 170, "centerX": 350, "centerY": 325}, {"id": "maples", "title": "Japanese Maples", "subtitle": "Japanese maples", "shape": "rect", "x": 670, "y": 240, "w": 270, "h": 170, "centerX": 805, "centerY": 325}, {"id": "perennial-yard", "title": "Perennial Yard", "subtitle": "Sun perennials", "shape": "rect", "x": 310, "y": 440, "w": 340, "h": 210, "centerX": 480, "centerY": 545}, {"id": "shade-house", "title": "Shade House", "subtitle": "Shade perennials", "shape": "rect", "x": 690, "y": 440, "w": 250, "h": 90, "centerX": 815, "centerY": 485}, {"id": "solution-center", "title": "Solution Center", "subtitle": "Ask our experts", "shape": "rect", "x": 690, "y": 560, "w": 250, "h": 90, "centerX": 815, "centerY": 605}],
  MAP_FLAG_MARKERS: [{"id": "flag-tree-brown", "color": "brown", "x": 200, "y": 180, "note": "Trees"}, {"id": "flag-shrub-orange", "color": "orange", "x": 200, "y": 380, "note": "Shrubs"}, {"id": "flag-maple-purple", "color": "purple", "x": 900, "y": 380, "note": "Japanese maples"}, {"id": "flag-per-teal", "color": "teal", "x": 340, "y": 470, "note": "Perennials"}, {"id": "flag-shade-blue", "color": "blue", "x": 910, "y": 485, "note": "Shade House"}],
  ZONE_PRIMARY_FLAG_IDS: {"tree-lot": "flag-tree-brown", "shrub-yard": "flag-shrub-orange", "maples": "flag-maple-purple", "perennial-yard": "flag-per-teal", "shade-house": "flag-shade-blue"},
  NURSERY_BASE: [{"name": "Solution Center", "category": "Other", "zoneIds": ["solution-center"], "locationLabel": "Solution Center", "area": "Ask our experts", "flagColor": "", "aliases": ["help", "advice", "plant problem", "solution center"]}, {"name": "Hydrangeas", "category": "Shrub", "zoneIds": ["shrub-yard"], "locationLabel": "Shrub Yard", "area": "Hydrangeas & flowering shrubs", "flagColor": "orange", "flagId": "flag-shrub-orange"}, {"name": "Redbuds", "category": "Tree", "zoneIds": ["tree-lot"], "locationLabel": "Tree Lot", "area": "Shade & ornamental trees", "flagColor": "brown", "flagId": "flag-tree-brown"}, {"name": "Japanese Maples", "category": "Tree", "zoneIds": ["maples"], "locationLabel": "Japanese Maples", "area": "Japanese maples", "flagColor": "purple", "flagId": "flag-maple-purple"}, {"name": "Shade Perennials", "category": "Plant", "zoneIds": ["shade-house"], "locationLabel": "Shade House", "area": "Shade perennials", "flagColor": "blue", "flagId": "flag-shade-blue", "aliases": ["hosta", "fern"]}, {"name": "Sun Perennials", "category": "Plant", "zoneIds": ["perennial-yard"], "locationLabel": "Perennial Yard", "area": "Sun perennials", "flagColor": "teal", "flagId": "flag-per-teal"}],
  FINDER_BETA_MAP_IMAGE: "",
  BETA_ZONE_RECT_OVERRIDES: {},
  FX_BETA_OVERVIEW_HTML: ""
};

/* Store-specific behaviour (placement, directions, categories, map framing). */

function kioskZoneMetaForPlant(plant) {
  const p = plant && plant.place;
  if (p && Array.isArray(p.zoneIds) && p.zoneIds.length) return { ...p };
  return { zoneIds: ["perennial-yard"], locationLabel: "Perennial Yard", area: "Ask a team member", flagColor: "teal", flagId: "flag-per-teal", topCategory: "Plant" };
}

function getZoneZoomBox(zoneId) {
  const zone = FX_STORE.MAP_ZONES.find(z => z.id === zoneId);
  if (!zone) return clampZoomBox({ x: 40, y: 380, w: 940, h: 460 });
  return clampZoomBox({ x: zone.x - 50, y: zone.y - 50, w: zone.w + 100, h: zone.h + 100 });
}

function directionFromZone(item) {
  const z = item.zoneIds || [];
  if (z.includes("perennial-yard")) return "Step out behind checkout: the Perennial Yard starts right there.";
  if (z.includes("shade-house")) return "From checkout, head right past the perennials to the Shade House.";
  if (z.includes("solution-center")) return "The Solution Center is just past checkout on the right. Bring your question, a photo or a sample.";
  if (z.includes("shrub-yard")) return "Walk straight back through the Perennial Yard. Hydrangeas and flowering shrubs fill the Shrub Yard; look for the orange flag.";
  if (z.includes("maples")) return "Walk back toward the shrubs and head right. Japanese maples have their own section; look for the purple flag.";
  if (z.includes("tree-lot")) return "Head all the way to the back, past the shrubs. The Tree Lot runs across the back; look for the brown flag.";
  return "Use the highlighted zone on the map; start from checkout.";
}

function getFinderCategoryMeta(category) {
  const cat = normalizeCategoryKey(category || "");
  if (!cat) return null;
  const meta = {
    "perennials": { title: "Perennials", zoneIds: ["perennial-yard", "shade-house"], description: "Sun perennials behind checkout; shade perennials in the Shade House.", locationOnly: false },
    "hydrangeas": { title: "Hydrangeas", zoneIds: ["shrub-yard"], description: "Hydrangeas are in the Shrub Yard.", locationOnly: false },
    "trees": { title: "Trees", zoneIds: ["tree-lot", "maples"], description: "Trees are at the back of the lot; Japanese maples have their own section.", locationOnly: false }
  };
  return meta[cat] || null;
}

function finderCategoryMatch(item, category) {
  const cat = normalizeCategoryKey(category || "");
  if (!cat) return true;
  const blob = String(item.searchBlob || "").toLowerCase();
  const group = normalizeText(item.browserGroup || "");
  const top = normalizeText(item.category || "");
  const zones = Array.isArray(item.zoneIds) ? item.zoneIds : [];
  const has = z => zones.includes(z);
  if (cat === "trees") return top === "tree";
  if (cat === "shrubs") return top === "shrub";
  if (cat === "hydrangeas") return blob.includes("hydrangea");
  if (cat === "japanese maples") return has("maples");
  if (cat === "perennials") return has("perennial-yard") || has("shade-house");
  if (cat === "perennials sun") return has("perennial-yard");
  if (cat === "perennials shade") return has("shade-house");
  return true;
}

function betaZoneLabel(zoneId) {
  const zone = FX_STORE.MAP_ZONES.find(z => z.id === zoneId);
  return zone ? zone.title : zoneId;
}

function renderBetaHouseGuide() { return ""; }

function jumpMapFocus(target) {
  if (!els.mapPanShell) return;
  const shell = els.mapPanShell;
  const maxLeft = Math.max(0, shell.scrollWidth - shell.clientWidth);
  const points = { left: 0, center: Math.round(maxLeft * 0.45), houses: Math.round(maxLeft * 0.92), perennials: Math.round(maxLeft * 0.4) };
  shell.scrollTo({ left: points[target] ?? 0, behavior: "smooth" });
}

FX_STORE.MAP_STATIC_TEXT = `
  <text class="map-static" x="487" y="770" text-anchor="middle">Garden Center / Checkout</text>
  <text class="map-static small subtle" x="510" y="898" text-anchor="middle">Parking</text>
  <text class="map-static small subtle" x="900" y="30" text-anchor="end">SAMPLE LAYOUT</text>
`;

FX_STORE.MAP_BACKGROUND = `
  <rect x="0" y="0" width="1020" height="950" fill="var(--map-bg)"></rect>
  <rect class="map-top-field" x="30" y="12" width="960" height="824" rx="22"></rect>
  <path class="map-road" d="M44 224H976"></path>
  <path class="map-road" d="M44 424H976"></path>
  <path class="map-road" d="M290 424V830"></path>
  <path class="map-road" d="M670 424V830"></path>
  <path class="map-road" d="M44 832H976"></path>
  <rect class="map-soft-block" x="320" y="670" width="330" height="142" rx="10"></rect>
  <rect class="map-soft-block" x="110" y="852" width="800" height="78" rx="12"></rect>
`;

FX_STORE.MAP_YOU_ARE_HERE = `
  <g aria-label="You are here marker">
    <line class="map-you-line" x1="487" y1="690" x2="487" y2="716"></line>
    <circle class="map-you-ring" cx="487" cy="690" r="24"></circle>
    <circle class="map-you-dot" cx="487" cy="690" r="12"></circle>
    <rect class="map-you-badge" x="399" y="716" width="176" height="34" rx="14" ry="14"></rect>
    <text class="map-you-text" x="487" y="739" text-anchor="middle">YOU ARE HERE</text>
  </g>
`;

FX_STORE.SLOTS = {
  categoryOptions: `
    <option value="">All nursery categories</option>
    <option value="trees">Trees</option>
    <option value="japanese-maples">Japanese Maples</option>
    <option value="shrubs">Shrubs</option>
    <option value="hydrangeas">Hydrangeas</option>
    <option value="perennials-sun">Perennials - Sun</option>
    <option value="perennials-shade">Perennials - Shade</option>`,
  lookupLead: "Tap a result to highlight its location on the map and show directions from checkout.",
  mobileMapTools: `
    <button type="button" class="location-btn" data-map-focus="left">Left</button>
    <button type="button" class="location-btn" data-map-focus="center">Center</button>
    <button type="button" class="location-btn" data-map-focus="houses">Right</button>`,
  swipeNote: "Swipe the map horizontally on mobile.",
  zoneJumps: `
    <button type="button" class="location-btn" data-zone-jump="perennial-yard">Perennials</button>
    <button type="button" class="location-btn" data-zone-jump="shrub-yard">Hydrangeas</button>
    <button type="button" class="location-btn" data-zone-jump="maples">Japanese Maples</button>
    <button type="button" class="location-btn" data-zone-jump="solution-center">Solution Center</button>`,
  youAreHereHelp: "You are here: customers start at <strong>checkout</strong>. Perennials are right behind it, the Shade House and Solution Center are to the right, and shrubs and trees are toward the back. <em>Sample layout.</em>",
  kioskStartHere: "<strong>Start here:</strong> customers begin at <strong>checkout</strong>. The red marker stays visible so the route makes sense at a glance.",
  footerMeta: "Plant discovery + retail guidance · Concept demo for Southwood · Sample map · Plant photos and prices from southwoodgardencenter.com",
  fastPrompts: `
    <span class="note-badge">“Hydrangeas are in the Shrub Yard.”</span>
    <span class="note-badge">“Not sure what you need? Ask at the Solution Center.”</span>
    <span class="note-badge">“Redbuds are in the Tree Lot.”</span>
    <span class="note-badge">“Shade plants are in the Shade House.”</span>`
};

FX_STORE.PLACEHOLDERS = {
  finderSearch: "Try hydrangea, redbud, coneflower or hosta",
  kioskSearch: "Try hydrangea, redbud, coneflower or hosta"
};
;window.FX_TIER={"tier": "plus", "features": {"aerialMap": false, "localConditions": true, "plantAdvisor": true, "checkout": false}};
