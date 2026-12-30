/* Store configuration: Grimm's Gardens (concept demo, Hiawatha location).
   Everything specific to one garden center lives in this file; the app reads it.
   Map zones, flags and directions are approximate, drawn from satellite imagery: confirm with the store. */
window.FX_STORE = {
  STORE: { name: "Grimm's Gardens", address: "2991 Goldfinch Rd, Hiawatha, KS 66434", phone: "(785) 459-2586" },
  BRAND: {"name": "Grimm's Gardens", "url": "https://www.grimmsgardens.com", "title": "Plant Finder", "location": "Hiawatha, KS", "accent": "#79a869", "pageTitle": "Plant Finder · Grimm's Gardens", "logoHtml": "<img src=\"grimms-logo.jpg\" alt=\"Grimm's Gardens\" style=\"height:64px;width:auto;display:block;border-radius:8px\">", "hero": {"titleHtml": "Find your next<br>favorite <span class=\"fx-plant\">plant<span class=\"fx-ending\">(<span class=\"fx-s\">s</span>).</span></span>", "lead": "Search any perennial or tree. We&rsquo;ll show you what we carry and where to find it on the property.", "placeholder": "Try coneflower, redbud or Russian sage", "browseLabel": "Browse all plants", "image": "https://www.grimmsgardens.com/web/image/37991-ea0eff6e/IMG_5412.webp", "imageAlt": "Display benches and greenhouse at Grimm&rsquo;s Gardens", "caption": "Grimm's Gardens · Hiawatha, KS", "badge": "Concept demo for Grimm's Gardens · Sample of 28 plants", "es": {"titleHtml": "Encuentra tu próxima<br><span class=\"fx-plant\">planta<span class=\"fx-ending\">(<span class=\"fx-s\">s</span>)</span></span> favorita."}}, "palette": {"dark": {"bg": "#11160f", "bg-elev": "#161c13", "bg-soft": "#212a20", "panel": "#1b2217", "text": "#e9e7d9", "text-muted": "#9b977f", "border": "#2d382b", "accent": "#9ccb7e", "accent-2": "#86bb6a", "accent-rgb": "156, 203, 126", "moss": "#9cc27a", "brass": "#c9b37e", "chip-bg": "#1d251c", "chip-text": "#eef1e6", "input-bg": "#182017", "card-bg": "#1b2217", "map-bg": "#141a14", "map-line": "#5c6a54", "map-text": "#eef1e6", "map-zone": "#212a20", "map-zone-active": "#6f9a4f", "map-divider": "rgba(238,241,230,.14)"}, "light": {"bg": "#f4efe2", "bg-elev": "#fbf9f2", "bg-soft": "#ebe4d2", "panel": "#efe8d8", "text": "#22311f", "text-muted": "#6d6953", "border": "#ddd5c1", "accent": "#2f5135", "accent-2": "#3f6b46", "accent-rgb": "47, 81, 53", "moss": "#79a869", "brass": "#8c6f35", "chip-bg": "#e4eadb", "chip-text": "#1d2a1b", "input-bg": "#fbf9f2", "card-bg": "#fbf9f2", "map-bg": "#f7f2e6", "map-line": "#8a9a7c", "map-text": "#1d2a1b", "map-zone": "#e7efdf", "map-zone-active": "#a9c78c", "map-divider": "rgba(29,42,27,.14)"}, "extraCss": "html.fx-branded[data-theme=\"light\"] #fxListFab{color:#fff}\n", "common": {"c-1a160f": "#141a14", "c-2a2418": "#212a20", "c-3b3326": "#2d382b", "c-2b2218": "#1d2a1b", "c-241a12": "#1a2219", "c-15100a": "#111611", "c-100c07": "#0d110d", "c-0b0805": "#090c09", "c-2a1c0c": "#1c2a17", "c-3a2410": "#26381f", "c-ddd0b8": "#cfd8c2", "c-efe7d4": "#e7ecdd", "c-f0e9da": "#eef1e6", "c-f0e9d8": "#eef1e7", "c-f6efe1": "#f3f6ec", "c-ece2cf": "#e4eadb", "c-b8ab90": "#a9b59c", "c-c9bca2": "#bcc7ae", "c-d3c6ae": "#c6d0b8", "c-f7f2e8": "#f5f8ef", "c-ece4d3": "#e5eadb", "c-e2d8c4": "#d9e0cc", "c-e0944a": "#9cc27a", "c-c79348": "#7fa865", "c-ecc89a": "#cfe3b8", "c-ecd4a4": "#d6e6c2", "c-b9701f": "#4f7d3c", "c-59-51-38": "45, 56, 43", "c-26-22-15": "20, 26, 20", "c-42-36-24": "33, 42, 32", "c-169-157-134": "165, 176, 154", "c-107-95-72": "92, 106, 84"}}},
  LIST_KEY: "grimms",
  HIDE_EMPTY_FLAG: true,
  FLAG_INDEX: true,
  JUMP_TO_MAP: true,
  TIER: "plus",
  CHECKOUT: null,
  KIOSK_MODE: true,
  PLANT_HELPER: true,
  LIST_DEC_REMOVES: true,
  TRACK_SEARCH: true,
  LOCAL_CONDITIONS: { zip: "66434", worker: "https://api.foxfield.studio", monthlyRain: true, openByDefault: "alerts" },
  ZIP: "664",
  FROST: { last: "Apr 20", first: "Oct 16", place: "Hiawatha 1 S", source: "NOAA 1991-2020 normals" },
  I18N: {"es": {"Grimm's Gardens · Hiawatha, KS": "Grimm's Gardens · Hiawatha, KS", "Perennial Yard": "Patio de Perennes", "Shade House": "Casa de Sombra", "Greenhouses": "Invernaderos", "Supply Yard": "Patio de Materiales", "Display Beds": "Jardines de Exhibición", "Tree & Shrub Fields": "Campos de Árboles y Arbustos", "Arboretum Loop": "Circuito del Arboreto", "U-Pick & Orchard": "Huerto y Cosecha Propia", "Sun perennials": "Perennes de sol", "Shade perennials": "Perennes de sombra", "Display beds": "Jardines de exhibición", "Specimen trees": "Árboles de colección", "Shade trees": "Árboles de sombra", "Ornamental & flowering trees": "Árboles ornamentales y de flor", "Evergreen trees": "Árboles siempreverdes", "sun-loving": "de sol", "hosta · fern": "hostas · helechos", "annuals & starts": "anuales y plántulas", "mulch & stone": "mantillo y piedra", "see them grown": "véalas ya crecidas", "200+ field-grown": "más de 200 cultivados en campo", "specimen trees": "árboles de colección", "blueberries · fruit": "arándanos · frutales", "Step out the back of the garden center: the Perennial Yard is right behind checkout.": "Sal por la parte de atrás del centro de jardinería: el Patio de Perennes está justo detrás de la caja.", "From checkout, head left past the Perennial Yard. The Shade House sits just in front of the greenhouses.": "Desde la caja, ve a la izquierda pasando el Patio de Perennes. La Casa de Sombra está justo frente a los invernaderos.", "From checkout, walk left to the long greenhouse on the west side of the lot.": "Desde la caja, camina a la izquierda hasta el invernadero largo del lado oeste.", "The Supply Yard is on the west side of the lot by the drive. Ask a team member for loading help.": "El Patio de Materiales está en el lado oeste, junto a la entrada. Pide ayuda al personal para cargar.", "Walk past the Perennial Yard and around the pond. The Display Beds are just beyond it, on the east side.": "Pasa el Patio de Perennes y rodea el estanque. Los Jardines de Exhibición están justo después, del lado este.", "Follow the path south past the pond and the Display Beds to the U-Pick rows.": "Sigue el camino hacia el sur, pasando el estanque y los Jardines de Exhibición, hasta las hileras de cosecha propia.", "The Tree & Shrub Fields are south of the pond, toward the back of the property. Brown flags mark shade trees, pink flowering trees, black evergreens.": "Los Campos de Árboles y Arbustos están al sur del estanque, hacia el fondo de la propiedad. Banderas cafés para árboles de sombra, rosas para árboles de flor y negras para siempreverdes.", "The Arboretum Loop is at the far south end of the property, past the tree fields. Follow the loop path.": "El Circuito del Arboreto está en el extremo sur de la propiedad, pasando los campos de árboles. Sigue el sendero del circuito.", "Ask the Grimm's team, or try a different plant name or clear a filter.": "Pregunta al personal de Grimm's, o prueba otro nombre o quita un filtro.", "Ask the Grimm's team; it may still be on the property.": "Pregunta al personal de Grimm's; puede que sí esté en la propiedad.", "at the garden center. The Perennial Yard is right behind it, the greenhouses and Shade House are to the left, and the pond, display beds, tree fields and arboretum run toward the back.": "en el centro de jardinería. El Patio de Perennes está justo detrás, los invernaderos y la Casa de Sombra a la izquierda, y el estanque, los jardines de exhibición, los campos de árboles y el arboreto hacia el fondo.", "at the garden center. The red marker stays visible so the route makes sense at a glance.": "en el centro de jardinería. El marcador rojo siempre se ve para que la ruta se entienda de un vistazo."}, "esRules": []},
  TEAM_NAME: "Grimm's",
  SHOW_PRICE: true,
  PRODUCT_LINK: { label: "View product", demo: true },
  CONTACT: { name: "Grimm's Gardens · Hiawatha, KS", address: "2991 Goldfinch Rd, Hiawatha, KS 66434", phone: "(785) 459-2586", phoneHref: "+17854592586", hours: "Call for current hours", infoUrl: "https://www.grimmsgardens.com", infoLabel: "grimmsgardens.com", note: "Powered by Foxfield Studio" },
  TAG_SCAN: null,
  FLAG_TYPES: {},
  LOCATION_ORDER: ["Perennial Yard", "Shade House", "Greenhouses", "Display Beds", "Tree & Shrub Fields", "Arboretum Loop", "U-Pick & Orchard", "Supply Yard"],
  NURSERY_MAPS_LINK: "https://www.google.com/maps/search/?api=1&query=Grimm%27s+Gardens+Hiawatha+KS",
  NURSERY_SATELLITE_BROWSER_LINK: "https://www.google.com/maps/search/?api=1&query=Grimm%27s+Gardens+Hiawatha+KS",
  OWNER_LOGO: "/images/foxfield-studio-mark.png",
  FLAG_COLORS: {
    black: "#1d2430", brown: "#7b5131", pink: "#d14f92", purple: "#7f4fc8", yellow: "#d8b13b",
    green: "#3e9c5b", blue: "#4b7fd7", red: "#d74a4a", orange: "#eb7a3a", magenta: "#b93a83",
    teal: "#2f9f87", gray: "#7d8794", charcoal: "#565f6c", white: "#ffffff"
  },
  FINDER_TRAITS: ["shade", "native"],
  DEFINITIONS: [{"title": "Tree & Shrub Fields", "text": "Field-grown trees and shrubs toward the back of the property. Brown flags mark shade trees, pink flowering trees, black evergreens."}, {"title": "Arboretum Loop", "text": "Mature specimen trees along a walking loop at the far end of the property, so you can see how a tree grows up."}, {"title": "Display Beds", "text": "Planted beds that show perennials and vines grown in, not just in pots."}, {"title": "Shade House", "text": "The covered house by the greenhouses. Hostas, ferns, astilbe and other shade plants live here."}, {"title": "Sun requirements", "text": "Full sun means about 6+ hours of direct light. Part sun or part shade means roughly 3–6 hours. Shade means bright light with little direct sun."}, {"title": "Water requirements", "text": "Most new plantings want about 1 inch of water per week. One deep soak usually beats several light waterings."}],
  BROCHURE_TRAITS: {},
  MAP_ZONES: [{"id": "arboretum", "title": "Arboretum Loop", "subtitle": "specimen trees", "shape": "rect", "x": 60, "y": 40, "w": 880, "h": 130, "centerX": 500, "centerY": 105}, {"id": "tree-field", "title": "Tree & Shrub Fields", "subtitle": "200+ field-grown", "shape": "rect", "x": 60, "y": 200, "w": 590, "h": 180, "centerX": 355, "centerY": 290}, {"id": "upick", "title": "U-Pick & Orchard", "subtitle": "blueberries · fruit", "shape": "rect", "x": 680, "y": 200, "w": 260, "h": 160, "centerX": 810, "centerY": 280}, {"id": "display-beds", "title": "Display Beds", "subtitle": "see them grown", "shape": "rect", "x": 680, "y": 390, "w": 260, "h": 170, "centerX": 810, "centerY": 475}, {"id": "shade-house", "title": "Shade House", "subtitle": "hosta · fern", "shape": "pill", "x": 60, "y": 596, "w": 230, "h": 42, "centerX": 175, "centerY": 617}, {"id": "greenhouses", "title": "Greenhouses", "subtitle": "annuals & starts", "shape": "rect", "x": 60, "y": 650, "w": 230, "h": 90, "centerX": 175, "centerY": 695}, {"id": "perennial-yard", "title": "Perennial Yard", "subtitle": "sun-loving", "shape": "rect", "x": 310, "y": 520, "w": 250, "h": 140, "centerX": 435, "centerY": 590}, {"id": "supply-yard", "title": "Supply Yard", "subtitle": "mulch & stone", "shape": "rect", "x": 60, "y": 758, "w": 230, "h": 66, "centerX": 175, "centerY": 791}],
  MAP_FLAG_MARKERS: [{"id": "flag-tree-brown", "color": "brown", "x": 160, "y": 330, "note": "Shade trees"}, {"id": "flag-tree-pink", "color": "pink", "x": 360, "y": 340, "note": "Ornamental & flowering trees"}, {"id": "flag-tree-black", "color": "black", "x": 560, "y": 330, "note": "Evergreen trees"}, {"id": "flag-per-teal", "color": "teal", "x": 340, "y": 550, "note": "Perennial Yard"}, {"id": "flag-shade-blue", "color": "blue", "x": 310, "y": 612, "note": "Shade House"}],
  ZONE_PRIMARY_FLAG_IDS: {"tree-field": "flag-tree-brown", "perennial-yard": "flag-per-teal", "shade-house": "flag-shade-blue"},
  NURSERY_BASE: [{"name": "Mulch & Landscape Stone", "category": "Other", "zoneIds": ["supply-yard"], "locationLabel": "Supply Yard", "area": "Supply Yard", "flagColor": "", "aliases": ["mulch", "rock", "stone", "gravel"]}, {"name": "Annuals & Vegetable Starts", "category": "Plant", "zoneIds": ["greenhouses"], "locationLabel": "Greenhouses", "area": "Annuals & starts", "flagColor": "", "aliases": ["annuals", "vegetables", "starts", "hanging baskets"]}, {"name": "U-Pick Blueberries & Fruit", "category": "Other", "zoneIds": ["upick"], "locationLabel": "U-Pick & Orchard", "area": "U-Pick & Orchard", "flagColor": "", "aliases": ["u-pick", "blueberries", "peaches", "raspberries", "fruit"]}, {"name": "Arboretum Loop", "category": "Tree", "zoneIds": ["arboretum"], "locationLabel": "Arboretum Loop", "area": "Specimen trees", "flagColor": "", "aliases": ["arboretum", "walking loop"]}, {"name": "Display Beds", "category": "Plant", "zoneIds": ["display-beds"], "locationLabel": "Display Beds", "area": "Display beds", "flagColor": "", "aliases": ["display gardens"]}, {"name": "Shade Trees", "category": "Tree", "zoneIds": ["tree-field"], "locationLabel": "Tree & Shrub Fields", "area": "Shade trees", "flagColor": "brown", "flagId": "flag-tree-brown", "aliases": ["maple", "oak"]}, {"name": "Ornamental & Flowering Trees", "category": "Tree", "zoneIds": ["tree-field"], "locationLabel": "Tree & Shrub Fields", "area": "Ornamental & flowering trees", "flagColor": "pink", "flagId": "flag-tree-pink", "aliases": ["redbud", "dogwood", "magnolia", "serviceberry"]}, {"name": "Evergreen Trees", "category": "Tree", "zoneIds": ["tree-field"], "locationLabel": "Tree & Shrub Fields", "area": "Evergreen trees", "flagColor": "black", "flagId": "flag-tree-black", "aliases": ["spruce", "pine", "conifer"]}, {"name": "Shade Perennials", "category": "Plant", "zoneIds": ["shade-house"], "locationLabel": "Shade House", "area": "Shade perennials", "flagColor": "blue", "flagId": "flag-shade-blue", "aliases": ["hosta", "fern", "astilbe"]}, {"name": "Sun Perennials", "category": "Plant", "zoneIds": ["perennial-yard"], "locationLabel": "Perennial Yard", "area": "Sun perennials", "flagColor": "teal", "flagId": "flag-per-teal"}],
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
  if (z.includes("perennial-yard")) return "Step out the back of the garden center: the Perennial Yard is right behind checkout.";
  if (z.includes("shade-house")) return "From checkout, head left past the Perennial Yard. The Shade House sits just in front of the greenhouses.";
  if (z.includes("greenhouses")) return "From checkout, walk left to the long greenhouse on the west side of the lot.";
  if (z.includes("supply-yard")) return "The Supply Yard is on the west side of the lot by the drive. Ask a team member for loading help.";
  if (z.includes("display-beds")) return "Walk past the Perennial Yard and around the pond. The Display Beds are just beyond it, on the east side.";
  if (z.includes("upick")) return "Follow the path south past the pond and the Display Beds to the U-Pick rows.";
  if (z.includes("tree-field")) return "The Tree & Shrub Fields are south of the pond, toward the back of the property. Brown flags mark shade trees, pink flowering trees, black evergreens.";
  if (z.includes("arboretum")) return "The Arboretum Loop is at the far south end of the property, past the tree fields. Follow the loop path.";
  return "Use the highlighted zone on the map; start from checkout at the garden center.";
}

function getFinderCategoryMeta(category) {
  const cat = normalizeCategoryKey(category || "");
  if (!cat) return null;
  const meta = {
    "perennials": { title: "Perennials", zoneIds: ["perennial-yard", "shade-house", "display-beds"], description: "Sun perennials are in the Perennial Yard behind checkout; shade perennials are in the Shade House.", locationOnly: false },
    "perennials sun": { title: "Perennials - Sun", zoneIds: ["perennial-yard"], description: "Sun perennials fill the Perennial Yard right behind checkout.", locationOnly: false },
    "perennials shade": { title: "Perennials - Shade", zoneIds: ["shade-house"], description: "Shade perennials are in the Shade House by the greenhouses.", locationOnly: false },
    "arboretum": { title: "Arboretum Loop", zoneIds: ["arboretum"], description: "Mature specimen trees along the walking loop at the far end of the property.", locationOnly: false },
    "supply yard": { title: "Supply Yard", zoneIds: ["supply-yard"], description: "Mulch and landscape stone on the west side of the lot.", locationOnly: false }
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
  if (cat === "evergreens") return group.includes("evergreen") || blob.includes("evergreen");
  if (cat === "shade trees") return group === "shade trees" || blob.includes("shade trees");
  if (cat === "ornamental trees") return group === "ornamental trees" || blob.includes("ornamental & flowering");
  if (cat === "perennials") return has("perennial-yard") || has("shade-house") || has("display-beds");
  if (cat === "perennials sun") return has("perennial-yard");
  if (cat === "perennials shade") return has("shade-house");
  if (cat === "arboretum") return has("arboretum");
  if (cat === "supply yard") return has("supply-yard");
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
  <text class="map-static small subtle" x="510" y="898" text-anchor="middle">Parking · Goldfinch Rd entrance</text>
  <text class="map-static small subtle" x="600" y="465" text-anchor="middle">Pond</text>
  <text class="map-static small subtle" x="900" y="30" text-anchor="end">APPROXIMATE LAYOUT</text>
`;

FX_STORE.MAP_BACKGROUND = `
  <rect x="0" y="0" width="1020" height="950" fill="var(--map-bg)"></rect>
  <rect class="map-top-field" x="30" y="12" width="960" height="824" rx="22"></rect>
  <ellipse cx="600" cy="460" rx="62" ry="42" fill="rgba(90,140,190,.25)" stroke="rgba(90,140,190,.45)"></ellipse>
  <path class="map-road" d="M44 186H976"></path>
  <path class="map-road" d="M44 392H660"></path>
  <path class="map-road" d="M665 186V830"></path>
  <path class="map-road" d="M300 392V830"></path>
  <path class="map-road" d="M44 832H976"></path>
  <rect class="map-soft-block" x="320" y="680" width="340" height="132" rx="10"></rect>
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
    <option value="shade-trees">Shade Trees</option>
    <option value="ornamental-trees">Ornamental & Flowering Trees</option>
    <option value="evergreens">Evergreens</option>
    <option value="perennials-sun">Perennials - Sun</option>
    <option value="perennials-shade">Perennials - Shade</option>
    <option value="arboretum">Arboretum Loop</option>
    <option value="supply-yard">Supply Yard</option>`,
  lookupLead: "Tap a result to highlight its location on the map and show directions from checkout.",
  mobileMapTools: `
    <button type="button" class="location-btn" data-map-focus="left">Greenhouses</button>
    <button type="button" class="location-btn" data-map-focus="perennials">Perennials</button>
    <button type="button" class="location-btn" data-map-focus="center">Center</button>
    <button type="button" class="location-btn" data-map-focus="houses">Display beds</button>`,
  swipeNote: "Swipe the map horizontally on mobile. Use the quick jump buttons to move straight to the perennials or display beds.",
  zoneJumps: `
    <button type="button" class="location-btn" data-zone-jump="perennial-yard">Perennial Yard</button>
    <button type="button" class="location-btn" data-zone-jump="shade-house">Shade House</button>
    <button type="button" class="location-btn" data-zone-jump="tree-field">Tree Fields</button>
    <button type="button" class="location-btn" data-zone-jump="arboretum">Arboretum</button>`,
  youAreHereHelp: "You are here: customers start at <strong>checkout</strong> at the garden center. The Perennial Yard is right behind it, the greenhouses and Shade House are to the left, and the pond, display beds, tree fields and arboretum run toward the back.",
  kioskStartHere: "<strong>Start here:</strong> customers begin at <strong>checkout</strong> at the garden center. The red marker stays visible so the route makes sense at a glance.",
  footerMeta: 'Plant discovery + retail guidance · Concept demo for Grimm&rsquo;s Gardens · Plant photos courtesy of grimmsgardens.com',
  fastPrompts: `
    <span class="note-badge">“Shade plants are in the Shade House by the greenhouses.”</span>
    <span class="note-badge">“Brown flags mark shade trees in the fields.”</span>
    <span class="note-badge">“Walk the Arboretum Loop to see trees full-grown.”</span>
    <span class="note-badge">“Sun perennials are right behind checkout.”</span>`
};

FX_STORE.PLACEHOLDERS = {
  finderSearch: "Try Russian sage, phlox, redbud, astilbe...",
  kioskSearch: "Search perennials, trees, shade plants..."
};
;window.FX_TIER={"tier": "plus", "features": {"aerialMap": false, "localConditions": true, "plantAdvisor": true, "checkout": false}};
