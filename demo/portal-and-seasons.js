/* ==========================================================================
   Uge Appage SMP Launcher — Portal & Four Seasons Views
   Classic deferred script consuming window.UgeApp.
   ========================================================================== */
(function () {
  "use strict";

  var POSES = ["idle", "wave", "walk", "cheer", "dance"];

  var NATION_ORDER = ["aquaris", "stonfall", "ashland", "skyborn"];

  var NATION_ROMAN = {
    aquaris: "I",
    stonfall: "II",
    ashland: "III",
    skyborn: "IV"
  };

  var NATION_FALLBACKS = {
    aquaris: "linear-gradient(162deg, #104152 0%, #092630 48%, #041013 100%)",
    stonfall: "linear-gradient(162deg, #4b3d2b 0%, #272017 50%, #0a0d0b 100%)",
    ashland: "linear-gradient(162deg, #5a2618 0%, #2b120e 50%, #0a0707 100%)",
    skyborn: "linear-gradient(162deg, #2d4c5c 0%, #162a33 48%, #071215 100%)"
  };

  var NATION_SIGILS = {
    aquaris:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3.2c-3.2 4.3-6 7.5-6 10.6a6 6 0 0 0 12 0c0-3.1-2.8-6.3-6-10.6Z"/>' +
      '<path d="M9.2 14.2a3.1 3.1 0 0 0 2.8 2.6"/>' +
      "</svg>",
    stonfall:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 19 9.5 7l4.2 7.2 2.8-4.4L21 19H3Z"/>' +
      '<path d="M7.8 11.4 9.5 13l1.9-1.7"/>' +
      "</svg>",
    ashland:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12.4 2.8c.4 3.4 2.9 5.3 4.2 7.7a5.9 5.9 0 1 1-9.9 5.8c-.3-2.6 1.2-5 2.4-6.4.2 1.7 1 2.7 2 3.1-.4-2.9.2-6.2 1.3-10.2Z"/>' +
      "</svg>",
    skyborn:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3.5 9.5h11a2.5 2.5 0 1 0-2.5-2.5"/>' +
      '<path d="M3.5 13.5h14a2.5 2.5 0 1 1-2.5 2.5"/>' +
      '<path d="M5.5 17.5h6"/>' +
      "</svg>"
  };

  var ICONS = {
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="9" width="11" height="11" rx="1.5"/>' +
      '<path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"/>' +
      "</svg>",
    extArrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 17 17 7"/>' +
      '<path d="M8.5 7H17v8.5"/>' +
      "</svg>",
    play:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polygon points="7 5 19 12 7 19 7 5"/>' +
      "</svg>",
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12.5 9.5 17 19 7.5"/>' +
      "</svg>",
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 6l12 12"/>' +
      '<path d="M18 6 6 18"/>' +
      "</svg>",
    plus:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 5v14"/>' +
      '<path d="M5 12h14"/>' +
      "</svg>",
    archive:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="4" rx="1"/>' +
      '<path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/>' +
      '<path d="M10 12h4"/>' +
      "</svg>"
  };

  var DISPATCHES = [
    {
      date: "2027 · S4",
      title: "Season IV: Four Elemental Nations",
      note: "Nation selection, elemental bending, and shared Java/Bedrock world notes.",
      href: "https://ugeappagesmp.online/news"
    },
    {
      date: "CODEX",
      title: "Server Rules (English & Sinhala)",
      note: "Fair play, nation borders, raiding windows, and voice chat conduct.",
      href: "https://ugeappagesmp.online/rules"
    },
    {
      date: "PORTAL",
      title: "Whitelist Application Portal",
      note: "Verify your Java or Bedrock username and link Discord access.",
      href: "https://ugeappagesmp.online/apply"
    },
    {
      date: "ARCHIVE",
      title: "Events & Live Gatherings",
      note: "Blackstone Sanctum, Project Aether Spaceport, and seasonal schedules.",
      href: "https://ugeappagesmp.online/events"
    }
  ];

  var SEASON_ARCHIVE = {
    s1: {
      id: "s1",
      roman: "I",
      shortTitle: "Reborn",
      title: "Reborn",
      year: "2024",
      status: "Archived Era",
      loader: "Fabric",
      version: "1.20.1",
      archiveUrl: "https://ugeappagesmp.online/seasons",
      heroImage: "./demo/assets/world-settlement.webp",
      fallbackGradient: "linear-gradient(135deg, #132c22 0%, #0a1b17 48%, #222618 100%)",
      subtitle:
        "The founding survival world where Hiru X Gaming streams and the first Maha Gedara homesteads brought Sri Lankan players onto one shared map.",
      prose:
        "Season I began as a quiet community survival server built around late-night streams and shared timber farms. Without rigid faction borders or reserve currencies, players carved out Maha Gedara, cleared mountain roads by hand, and established the trust and ruleset that later seasons inherited.",
      specs: [
        { label: "Era Status", value: "Archived · Read-only world backup" },
        { label: "Version & Loader", value: "Minecraft 1.20.1 · Fabric", mono: true },
        { label: "Signature Capital", value: "Maha Gedara & Founding Valley" },
        { label: "Economy / Rules", value: "Barter trading · Stream-era commons" },
        { label: "Instance Preset", value: "Season 1 · Reborn Archive" }
      ],
      milestones: [
        { tag: "FOUND", title: "Maha Gedara Origins", desc: "First communal homestead built during early Hiru X Gaming broadcasts." },
        { tag: "ROADS", title: "First Community Settlements", desc: "Overland paths linking farms, nether portals, and starter cabins." },
        { tag: "CHARTER", title: "Community Rulebook", desc: "Drafting of the initial Sinhala and English survival agreements." }
      ],
      gallery: [
        {
          src: "./demo/assets/world-settlement.webp",
          title: "Founding Valley Settlement",
          note: "Timber halls and terraced farmland of Season I.",
          plate: "PLATE 01"
        }
      ]
    },
    s2: {
      id: "s2",
      roman: "II",
      shortTitle: "Frontier",
      title: "Frontier",
      year: "2025",
      status: "Archived Era",
      loader: "Fabric",
      version: "1.20.6",
      archiveUrl: "https://ugeappagesmp.online/seasons",
      heroImage: "./demo/assets/harbor-town.webp",
      fallbackGradient: "linear-gradient(135deg, #102a30 0%, #091b1e 50%, #1d2624 100%)",
      subtitle:
        "No Port City rose as the trading capital while factions mapped formal borders, negotiated alliances, and answered the Frontier Milestone Protocol.",
      prose:
        "Season II turned loose survival groups into chartered frontier towns. Coastal trade converged on No Port City, giving merchants a shared harbor and dockyard exchange. Diplomatic charters replaced informal truces, and server progression ran through the Frontier Milestone Protocol so builders and explorers advanced on a common clock.",
      specs: [
        { label: "Era Status", value: "Archived · Snapshot preserved" },
        { label: "Version & Loader", value: "Minecraft 1.20.6 · Fabric", mono: true },
        { label: "Signature Capital", value: "No Port City Harbor Exchange" },
        { label: "Economy / Rules", value: "Frontier Milestone Protocol · Border charters" },
        { label: "Instance Preset", value: "Season 2 · Frontier Archive" }
      ],
      milestones: [
        { tag: "HARBOR", title: "Rise of No Port City", desc: "Merchant piers and coastal warehouses anchored regional trade." },
        { tag: "BORDERS", title: "Faction Diplomacy", desc: "Formal treaties, neutral highways, and recognized territory markers." },
        { tag: "PHASE", title: "Frontier Milestone Protocol", desc: "Gated dimension openings and collective build objectives." }
      ],
      gallery: [
        {
          src: "./demo/assets/harbor-town.webp",
          title: "No Port City Waterfront",
          note: "Trading piers and lantern-lit docks during the Frontier era.",
          plate: "PLATE 02"
        }
      ]
    },
    s3: {
      id: "s3",
      roman: "III",
      shortTitle: "The Sovereign Civilization",
      title: "The Sovereign Civilization",
      year: "2026",
      status: "Archived Era",
      loader: "Fabric",
      version: "1.21.1",
      archiveUrl: "https://ugeappagesmp.online/seasons",
      heroImage: "./demo/assets/reserve-vault.webp",
      fallbackGradient: "linear-gradient(135deg, #2b2413 0%, #141712 46%, #071110 100%)",
      subtitle:
        "A 1 Billion LKR reserve economy, registered land deeds and industrial patents, the Halloween 2026 Blackstone Sanctum, and Project Aether Spaceport Sector 39A.",
      prose:
        "Season III scaled the SMP into a full civic economy. A central reserve vault backed the 1 Billion LKR currency, while land deeds and industrial patents formalized workshops and rail lines. Late-season gatherings moved from the Blackstone Sanctum during Halloween 2026 to the launch pad at Sector 39A, where Project Aether closed the chapter.",
      specs: [
        { label: "Era Status", value: "Archived · Finale completed" },
        { label: "Version & Loader", value: "Minecraft 1.21.1 · Fabric", mono: true },
        { label: "Signature Sites", value: "Reserve Vault · Blackstone Sanctum · Sector 39A" },
        { label: "Economy / Systems", value: "1 Billion LKR reserve · Land deeds & patents" },
        { label: "Instance Preset", value: "Season 3 · Sovereign Archive" }
      ],
      milestones: [
        { tag: "RESERVE", title: "1 Billion LKR Reserve Economy", desc: "Centralized bullion backing, land deeds, and industrial patents." },
        { tag: "OCT 26", title: "Halloween 2026 · Blackstone Sanctum", desc: "Nighttime citadel event recorded in 4K across the obsidian halls." },
        { tag: "FINALE", title: "Project Aether · Spaceport Sector 39A", desc: "Shared launch complex and rocket departure closing Season III." }
      ],
      gallery: [
        {
          src: "./demo/assets/halloween-22-37.webp",
          title: "Blackstone Sanctum",
          note: "Halloween 2026 gathering inside the obsidian halls.",
          plate: "PLATE 03A"
        },
        {
          src: "./demo/assets/aether-hub.webp",
          title: "Project Aether Launchpad Hub",
          note: "Overview of the Sector 39A staging complex.",
          plate: "PLATE 03B"
        },
        {
          src: "./demo/assets/aether-rocket.webp",
          title: "Sector 39A Launch Vehicle",
          note: "Close-up before the Season III finale ignition.",
          plate: "PLATE 03C"
        }
      ]
    },
    s4: {
      id: "s4",
      roman: "IV",
      shortTitle: "Four Elemental Nations",
      title: "Four Elemental Nations",
      year: "2027",
      status: "Live · Active Season",
      loader: "Fabric",
      version: "1.21.4",
      archiveUrl: "https://ugeappagesmp.online/news",
      heroImage: "./demo/assets/sky-kingdom.jpg",
      fallbackGradient: "linear-gradient(135deg, #16333c 0%, #0a1f1c 50%, #1b281c 100%)",
      live: true,
      subtitle:
        "Four nations share one living survival map with elemental bending, proximity voice chat, and cross-play support across Java (:25565) and Bedrock (:19132).",
      prose:
        "Season IV divides the horizon between Aquaris, Stonfall, Ashland, and Skyborn. Players pledge to a nation, train elemental bending kits tuned for survival and skirmishes, and speak directly in-world over Simple Voice Chat. Java and Bedrock editions join the same map at play.ugeappagesmp.online.",
      specs: [
        { label: "Era Status", value: "Live · Season IV open to whitelist" },
        { label: "Version & Loader", value: "Minecraft 1.21.4 · Fabric", mono: true },
        { label: "The Four Realms", value: "Aquaris · Stonfall · Ashland · Skyborn" },
        { label: "Endpoints", value: "Java :25565 · Bedrock :19132", mono: true },
        { label: "Voice & Cross-Play", value: "Simple Voice Chat · Geyser/Floodgate" }
      ],
      milestones: [
        { tag: "REALMS", title: "Four Elemental Nations", desc: "Water, Earth, Fire, and Air strongholds linked across one continent." },
        { tag: "COMBAT", title: "Elemental Bending Kits", desc: "Tidal, granite, volcanic, and wind techniques balanced for survival." },
        { tag: "COMMS", title: "Simple Voice Chat & Cross-Play", desc: "Proximity audio with shared Java and Bedrock server endpoints." }
      ],
      gallery: [
        {
          src: "./demo/assets/four-realms.jpg",
          title: "The Four Elemental Realms",
          note: "Panoramic view of Aquaris, Stonfall, Ashland, and Skyborn.",
          plate: "PLATE 04A"
        },
        {
          src: "./demo/assets/sky-kingdom.jpg",
          title: "Skyborn Citadel",
          note: "Upper wind terraces towering above the central map.",
          plate: "PLATE 04B"
        }
      ]
    }
  };

  var currentPose = "idle";
  var activeSeasonId = "s4";
  var voxelMounted = false;
  var voxelHandle = null;
  var lastSkinKey = "";
  var portalBound = false;
  var seasonsBound = false;
  var lightboxEl = null;

  function app() {
    return window.UgeApp;
  }

  function esc(str) {
    var api = app();
    return api && typeof api.escape === "function"
      ? api.escape(String(str == null ? "" : str))
      : String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function getNations() {
    var api = app();
    var src = (api && api.NATIONS) || {};
    return NATION_ORDER.map(function (id) {
      var n = src[id] || {};
      return {
        id: id,
        name: n.name || id.charAt(0).toUpperCase() + id.slice(1),
        element: n.element || "",
        hex: n.hex || "#77dfff",
        rgb: n.rgb || "119, 223, 255",
        tag: n.tag || "",
        quote: n.quote || "",
        slice: n.slice || "0%",
        preset: n.preset || ""
      };
    });
  }

  function getNationById(id) {
    var list = getNations();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function getCurrentPose() {
    var api = app();
    if (api && api.state && api.state.skinPose && POSES.indexOf(api.state.skinPose) !== -1) {
      return api.state.skinPose;
    }
    return currentPose;
  }

  function getSkinSignature() {
    var api = app();
    if (!api || !api.state) return "";
    var skin = typeof api.getWornSkin === "function" ? api.getWornSkin() : null;
    var layers = api.state.skinLayers ? JSON.stringify(api.state.skinLayers) : "";
    var url = skin && (skin.dataUrl || skin.url || skin.src) ? String(skin.dataUrl || skin.url || skin.src) : "";
    return [api.state.wornSkinId || "", getCurrentPose(), layers, url.slice(0, 64), url.length].join("|");
  }

  function getSeasonsList() {
    var api = app();
    var order = ["s1", "s2", "s3", "s4"];
    var fromCore = (api && Array.isArray(api.SEASONS)) ? api.SEASONS : [];
    var map = {};
    fromCore.forEach(function (s) {
      if (s && s.id) map[s.id] = s;
    });
    return order.map(function (id) {
      var base = SEASON_ARCHIVE[id];
      var core = map[id] || {};
      return {
        id: id,
        roman: core.roman || base.roman,
        shortTitle: core.name || core.shortTitle || base.shortTitle,
        title: core.name || core.title || base.title,
        year: core.year || base.year,
        status: core.status || base.status,
        loader: core.loader || base.loader,
        version: core.version || base.version,
        archiveUrl: core.archiveUrl || base.archiveUrl,
        heroImage: base.heroImage,
        fallbackGradient: base.fallbackGradient,
        live: Boolean(core.live || base.live),
        subtitle: core.summary || core.subtitle || base.subtitle,
        prose: base.prose,
        specs: base.specs,
        milestones: base.milestones,
        gallery: base.gallery
      };
    });
  }

  function buildPortalHTML() {
    var api = app();
    var state = (api && api.state) || {};
    var activeNationId = state.nation || "aquaris";
    var activeNation = getNationById(activeNationId);
    var voiceEnabled = !(state.settings && state.settings.voiceChat === false);
    var poseLabel = capitalize(getCurrentPose());

    var bannersHtml = getNations()
      .map(function (n) {
        var active = n.id === activeNationId;
        var roman = NATION_ROMAN[n.id] || "";
        var sigil = NATION_SIGILS[n.id] || "";
        var fallback = NATION_FALLBACKS[n.id] || "";
        return (
          '<div class="ps-banner' + (active ? " is-active" : "") + '" ' +
            'role="tab" tabindex="0" ' +
            'aria-selected="' + (active ? "true" : "false") + '" ' +
            'aria-expanded="' + (active ? "true" : "false") + '" ' +
            'data-nation-id="' + esc(n.id) + '" ' +
            'style="--n-color:' + esc(n.hex) + ";--n-rgb:" + esc(n.rgb) + ";--n-slice:" + esc(n.slice) + ";--n-fallback:" + fallback + ';">' +
            '<div class="ps-banner-art" aria-hidden="true"></div>' +
            '<div class="ps-banner-scrim" aria-hidden="true"></div>' +
            '<div class="ps-banner-top">' +
              '<span class="ps-banner-roman">' + esc(roman) + "</span>" +
              '<span class="ps-banner-state">' + (active ? "Active" : "Select") + "</span>" +
            "</div>" +
            '<div class="ps-banner-body">' +
              '<div class="ps-sigil">' + sigil + "</div>" +
              '<span class="ps-banner-el">' + esc(n.element) + "</span>" +
              '<h3 class="ps-banner-name">' + esc(n.name) + "</h3>" +
              '<div class="ps-banner-expand">' +
                '<div class="ps-banner-expand-inner">' +
                  '<p class="ps-banner-quote">' + esc(n.quote) + "</p>" +
                  '<button type="button" class="ps-attune-btn' + (active ? " is-attuned" : "") + '" data-attune-nation="' + esc(n.id) + '">' +
                    (active ? ICONS.check + "<span>Attuned Realm</span>" : "<span>Attune Nation</span>") +
                  "</button>" +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    var dispatchesHtml = DISPATCHES.map(function (d) {
      return (
        '<li><a class="ps-dispatch-row" href="' + esc(d.href) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="ps-dispatch-date">' + esc(d.date) + "</span>" +
          '<span class="ps-dispatch-main">' +
            '<span class="ps-dispatch-title">' + esc(d.title) + "</span>" +
            '<span class="ps-dispatch-note">' + esc(d.note) + "</span>" +
          "</span>" +
          '<span class="ps-dispatch-arrow">' + ICONS.extArrow + "</span>" +
        "</a></li>"
      );
    }).join("");

    return (
      '<div class="ps-portal-wrap">' +
        '<header class="ps-hero">' +
          '<div class="ps-hero-bg" aria-hidden="true"></div>' +
          '<div class="ps-hero-copy">' +
            '<span class="ps-inscription">SEASON IV &mdash; 2027</span>' +
            '<h1 class="ps-hero-title">Four nations. One world.</h1>' +
            '<p class="ps-hero-sub">Sri Lanka\'s elemental survival server on Java and Bedrock. Choose your nation, check voice chat, and step through.</p>' +
            '<div class="ps-hero-actions">' +
              '<button type="button" class="ps-btn-enter" id="ps-hero-launch">' +
                ICONS.play +
                "<span>Enter Season IV</span>" +
              "</button>" +
              '<button type="button" class="ps-btn-quiet" id="ps-hero-seasons">' +
                "<span>World Archive</span>" +
              "</button>" +
            "</div>" +
            '<div class="ps-telemetry" role="region" aria-label="Server telemetry">' +
              '<div class="ps-telem-item">' +
                '<span class="ps-telem-label">Java</span>' +
                '<button type="button" class="ps-telem-action" data-copy="play.ugeappagesmp.online" data-copy-label="Java address">' +
                  "<span>play.ugeappagesmp.online</span>" +
                  ICONS.copy +
                "</button>" +
              "</div>" +
              '<div class="ps-telem-item">' +
                '<span class="ps-telem-label">Bedrock</span>' +
                '<button type="button" class="ps-telem-action" data-copy="play.ugeappagesmp.online:19132" data-copy-label="Bedrock address">' +
                  "<span>play.ugeappagesmp.online:19132</span>" +
                  ICONS.copy +
                "</button>" +
              "</div>" +
              '<div class="ps-telem-item">' +
                '<span class="ps-telem-label">Voice Chat</span>' +
                '<span class="ps-telem-value is-text" id="ps-voice-status">' +
                  '<span class="ps-telem-dot' + (voiceEnabled ? "" : " is-muted") + '"></span>' +
                  '<span>' + (voiceEnabled ? "Ready" : "Muted") + "</span>" +
                "</span>" +
              "</div>" +
              '<div class="ps-telem-item">' +
                '<span class="ps-telem-label">Whitelist</span>' +
                '<a class="ps-telem-action" href="https://ugeappagesmp.online/apply" target="_blank" rel="noopener noreferrer">' +
                  "<span>Active</span>" +
                  ICONS.extArrow +
                "</a>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="ps-hero-stage" id="ps-hero-stage" title="Click to cycle pose · Double-click to open Wardrobe" role="button" tabindex="0" aria-label="Character preview stage. Click to cycle pose, double-click to open Wardrobe.">' +
            '<div class="ps-voxel-mount" id="ps-voxel-mount"></div>' +
            '<div class="ps-floor-ring" aria-hidden="true"></div>' +
            '<div class="ps-stage-caption">' +
              '<span id="ps-pose-label">Pose &middot; ' + esc(poseLabel) + "</span>" +
              '<span class="ps-sep">/</span>' +
              "<span>Wardrobe</span>" +
            "</div>" +
          "</div>" +
        "</header>" +

        '<section class="ps-nations-section" aria-label="The Four Elemental Nations">' +
          '<div class="ps-section-head">' +
            '<div class="ps-section-title-group">' +
              '<span class="ps-inscription ps-inscription-left ps-inscription-muted">Four Elemental Nations</span>' +
              '<h2 class="ps-section-title">Choose your nation</h2>' +
            "</div>" +
            '<div class="ps-section-meta" id="ps-nation-meta">' +
              "<span>Attuned</span>" +
              "<strong>" + esc(activeNation.name) + "</strong>" +
              "<span>&middot;</span>" +
              "<span>" + esc(activeNation.preset || activeNation.tag) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="ps-banners" id="ps-banners" role="tablist" aria-label="Elemental nations">' +
            bannersHtml +
          "</div>" +
        "</section>" +

        '<section class="ps-ledger-section">' +
          '<div class="ps-ledger-grid">' +
            '<div class="ps-ledger-col">' +
              '<div class="ps-col-head">' +
                '<h2 class="ps-col-title">Field Dispatches &amp; Rules</h2>' +
                '<a class="ps-col-link" href="https://ugeappagesmp.online/" target="_blank" rel="noopener noreferrer">' +
                  "<span>ugeappagesmp.online</span>" +
                  ICONS.extArrow +
                "</a>" +
              "</div>" +
              '<ul class="ps-dispatch-list">' +
                dispatchesHtml +
              "</ul>" +
            "</div>" +
            '<div class="ps-ledger-col">' +
              '<div class="ps-col-head">' +
                '<h2 class="ps-col-title">Saved Servers (servers.dat)</h2>' +
                '<span class="ps-col-meta" id="ps-server-count">0 entries</span>' +
              "</div>" +
              '<ul class="ps-server-list" id="ps-server-list"></ul>' +
              '<form class="ps-add-server-form" id="ps-add-server-form" autocomplete="off">' +
                '<div class="ps-inline-field">' +
                  '<label for="ps-srv-name">Label</label>' +
                  '<input id="ps-srv-name" class="ps-inline-input" type="text" placeholder="Season IV Test" maxlength="48" />' +
                "</div>" +
                '<div class="ps-inline-field">' +
                  '<label for="ps-srv-addr">Address</label>' +
                  '<input id="ps-srv-addr" class="ps-inline-input is-mono" type="text" placeholder="play.ugeappagesmp.online" maxlength="120" required />' +
                "</div>" +
                '<button type="submit" class="ps-add-server-btn">' +
                  ICONS.plus +
                  "<span>Add server</span>" +
                "</button>" +
              "</form>" +
            "</div>" +
          "</div>" +
        "</section>" +
      "</div>"
    );
  }

  function renderSavedServers() {
    var api = app();
    var listEl = document.getElementById("ps-server-list");
    var countEl = document.getElementById("ps-server-count");
    if (!listEl) return;

    var servers = (api && api.state && Array.isArray(api.state.savedServers))
      ? api.state.savedServers
      : [];

    if (countEl) {
      countEl.textContent = servers.length + (servers.length === 1 ? " entry" : " entries");
    }

    if (!servers.length) {
      listEl.innerHTML = '<li class="ps-server-empty">No saved servers recorded in servers.dat.</li>';
      return;
    }

    listEl.innerHTML = servers
      .map(function (srv, idx) {
        var name = srv && srv.name ? srv.name : "Minecraft Server";
        var addr = srv && (srv.address || srv.ip) ? (srv.address || srv.ip) : "";
        return (
          '<li class="ps-server-row">' +
            '<div class="ps-server-info">' +
              '<span class="ps-server-name">' + esc(name) + "</span>" +
              '<span class="ps-server-addr">' + esc(addr) + "</span>" +
            "</div>" +
            '<button type="button" class="ps-server-join" data-join-idx="' + idx + '">Join</button>' +
            '<button type="button" class="ps-server-del" data-del-idx="' + idx + '" title="Remove server" aria-label="Remove ' + esc(name) + '">' +
              ICONS.close +
            "</button>" +
          "</li>"
        );
      })
      .join("");
  }

  function syncNationUI(nationId) {
    var nation = getNationById(nationId);
    var banners = document.querySelectorAll("#ps-banners .ps-banner");
    for (var i = 0; i < banners.length; i++) {
      var b = banners[i];
      var id = b.getAttribute("data-nation-id");
      var isActive = id === nation.id;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", isActive ? "true" : "false");
      b.setAttribute("aria-expanded", isActive ? "true" : "false");
      var stateEl = b.querySelector(".ps-banner-state");
      if (stateEl) stateEl.textContent = isActive ? "Active" : "Select";
      var btnEl = b.querySelector(".ps-attune-btn");
      if (btnEl) {
        btnEl.classList.toggle("is-attuned", isActive);
        btnEl.innerHTML = isActive
          ? ICONS.check + "<span>Attuned Realm</span>"
          : "<span>Attune Nation</span>";
      }
    }

    var metaEl = document.getElementById("ps-nation-meta");
    if (metaEl) {
      metaEl.innerHTML =
        "<span>Attuned</span>" +
        "<strong>" + esc(nation.name) + "</strong>" +
        "<span>&middot;</span>" +
        "<span>" + esc(nation.preset || nation.tag) + "</span>";
    }
  }

  function syncVoiceStatus() {
    var api = app();
    var el = document.getElementById("ps-voice-status");
    if (!el || !api || !api.state) return;
    var enabled = !(api.state.settings && api.state.settings.voiceChat === false);
    el.innerHTML =
      '<span class="ps-telem-dot' + (enabled ? "" : " is-muted") + '"></span>' +
      "<span>" + (enabled ? "Ready" : "Muted") + "</span>";
  }

  function mountOrUpdateVoxelCharacter(force) {
    var api = app();
    var mountEl = document.getElementById("ps-voxel-mount");
    if (!mountEl || !api) return;

    var sig = getSkinSignature();
    var pose = getCurrentPose();
    var labelEl = document.getElementById("ps-pose-label");
    if (labelEl) {
      labelEl.innerHTML = "Pose &middot; " + esc(capitalize(pose));
    }

    if (!force && voxelMounted && sig === lastSkinKey) {
      return;
    }

    if (typeof api.renderVoxelCharacter !== "function") {
      if (!mountEl.querySelector(".ps-stage-fallback")) {
        mountEl.innerHTML = '<div class="ps-stage-fallback" aria-hidden="true"></div>';
      }
      return;
    }

    var skin = typeof api.getWornSkin === "function" ? api.getWornSkin() : null;
    var skinUrl = skin ? (skin.dataUrl || skin.url || skin.src || "") : "";
    var layers = (api.state && api.state.skinLayers) || {
      hat: true,
      jacket: true,
      sleeves: true,
      pants: true
    };

    // Prefer updating an existing handle to avoid DOM churn/flicker
    if (!force && voxelHandle && typeof voxelHandle.update === "function" && sig.split("|")[0] === lastSkinKey.split("|")[0]) {
      try {
        voxelHandle.update({ skinUrl: skinUrl, pose: pose, layers: layers });
        lastSkinKey = sig;
        return;
      } catch (_err) {
        // Fall back to full mount
      }
    }

    try {
      voxelHandle = api.renderVoxelCharacter(mountEl, {
        skinUrl: skinUrl,
        pose: pose,
        scale: 5.8,
        layers: layers
      });
      voxelMounted = true;
      lastSkinKey = sig;
    } catch (_err) {
      mountEl.innerHTML = '<div class="ps-stage-fallback" aria-hidden="true"></div>';
    }
  }

  function renderPortal() {
    var root = document.getElementById("view-portal");
    if (!root) return;

    voxelMounted = false;
    voxelHandle = null;
    lastSkinKey = "";

    root.innerHTML = buildPortalHTML();
    renderSavedServers();
    mountOrUpdateVoxelCharacter(true);

    if (!portalBound) {
      portalBound = true;
      root.addEventListener("click", handlePortalClick);
      root.addEventListener("dblclick", handlePortalDblClick);
      root.addEventListener("keydown", handlePortalKeydown);
      root.addEventListener("submit", handlePortalSubmit);
    }
  }

  function handlePortalClick(e) {
    var api = app();
    if (!api) return;

    var copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      var text = copyBtn.getAttribute("data-copy");
      var label = copyBtn.getAttribute("data-copy-label") || "Address";
      if (typeof api.copy === "function") {
        api.copy(text, label);
      }
      return;
    }

    if (e.target.closest("#ps-hero-launch")) {
      var instId = (api.state && api.state.defaultInstanceId) || undefined;
      if (typeof api.launch === "function") {
        api.launch(instId, "play.ugeappagesmp.online");
      }
      return;
    }

    if (e.target.closest("#ps-hero-seasons")) {
      if (typeof api.navigate === "function") {
        api.navigate("seasons");
      }
      return;
    }

    var stage = e.target.closest("#ps-hero-stage");
    if (stage) {
      cyclePose();
      return;
    }

    var attuneBtn = e.target.closest("[data-attune-nation]");
    if (attuneBtn) {
      e.stopPropagation();
      var targetNation = attuneBtn.getAttribute("data-attune-nation");
      if (typeof api.setNation === "function") {
        api.setNation(targetNation);
      }
      syncNationUI(targetNation);
      return;
    }

    var banner = e.target.closest(".ps-banner[data-nation-id]");
    if (banner) {
      var nId = banner.getAttribute("data-nation-id");
      if (typeof api.setNation === "function") {
        api.setNation(nId);
      }
      syncNationUI(nId);
      return;
    }

    var joinBtn = e.target.closest("[data-join-idx]");
    if (joinBtn) {
      var idx = parseInt(joinBtn.getAttribute("data-join-idx"), 10);
      var servers = (api.state && api.state.savedServers) || [];
      var srv = servers[idx];
      if (srv && typeof api.launch === "function") {
        api.launch(api.state.defaultInstanceId, srv.address || srv.ip);
      }
      return;
    }

    var delBtn = e.target.closest("[data-del-idx]");
    if (delBtn) {
      var dIdx = parseInt(delBtn.getAttribute("data-del-idx"), 10);
      if (!isNaN(dIdx) && typeof api.removeServer === "function") {
        api.removeServer(dIdx);
      }
      return;
    }
  }

  function handlePortalDblClick(e) {
    var api = app();
    if (!api) return;
    if (e.target.closest("#ps-hero-stage")) {
      if (typeof api.navigate === "function") {
        api.navigate("skins");
      }
    }
  }

  function handlePortalKeydown(e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var banner = e.target.closest(".ps-banner[data-nation-id]");
    if (banner && e.target === banner) {
      e.preventDefault();
      var nId = banner.getAttribute("data-nation-id");
      var api = app();
      if (api && typeof api.setNation === "function") {
        api.setNation(nId);
      }
      syncNationUI(nId);
      return;
    }
    var stage = e.target.closest("#ps-hero-stage");
    if (stage && e.target === stage) {
      e.preventDefault();
      cyclePose();
    }
  }

  function handlePortalSubmit(e) {
    var form = e.target.closest("#ps-add-server-form");
    if (!form) return;
    e.preventDefault();
    var api = app();
    if (!api || typeof api.addServer !== "function") return;
    var nameInput = document.getElementById("ps-srv-name");
    var addrInput = document.getElementById("ps-srv-addr");
    var addr = addrInput ? addrInput.value.trim() : "";
    var name = nameInput ? nameInput.value.trim() : "";
    if (!addr) {
      if (addrInput) addrInput.focus();
      return;
    }
    if (!name) {
      name = addr.split(":")[0];
    }
    api.addServer(name, addr);
    if (nameInput) nameInput.value = "";
    if (addrInput) addrInput.value = "";
  }

  function cyclePose() {
    var api = app();
    var now = getCurrentPose();
    var next = POSES[(POSES.indexOf(now) + 1) % POSES.length];
    currentPose = next;
    if (api && api.state) {
      api.state.skinPose = next;
    }
    if (api && typeof api.emit === "function") {
      api.emit("skin", { pose: next });
    }
    mountOrUpdateVoxelCharacter(false);
    if (api && typeof api.toast === "function") {
      api.toast("Character pose: " + capitalize(next));
    }
  }

  /* ========================================================================
     FOUR SEASONS — Editorial Monograph & Archive
     ======================================================================== */

  function buildSeasonsHTML(selectedId) {
    var seasons = getSeasonsList();
    var active = seasons[seasons.length - 1];
    for (var i = 0; i < seasons.length; i++) {
      if (seasons[i].id === selectedId) {
        active = seasons[i];
        break;
      }
    }

    var tabsHtml = seasons
      .map(function (s) {
        var isCurrent = s.id === active.id;
        return (
          '<button type="button" class="ps-chapter-tab' + (isCurrent ? " is-active" : "") + '" ' +
            'role="tab" aria-selected="' + (isCurrent ? "true" : "false") + '" ' +
            'data-season-id="' + esc(s.id) + '">' +
            '<span class="ps-ch-num">' + esc(s.roman) + "</span>" +
            '<span class="ps-ch-sep">&middot;</span>' +
            "<span>" + esc(s.shortTitle) + "</span>" +
            (s.live ? '<span class="ps-ch-live">Live</span>' : "") +
          "</button>"
        );
      })
      .join("");

    var actionsHtml = active.live
      ? '<button type="button" class="ps-btn-enter" data-season-action="enter-s4">' +
          ICONS.play +
          "<span>Enter Season IV Portal</span>" +
        "</button>" +
        '<a class="ps-btn-quiet" href="' + esc(active.archiveUrl) + '" target="_blank" rel="noopener noreferrer">' +
          "<span>Season IV Dispatch</span>" +
          ICONS.extArrow +
        "</a>"
      : '<button type="button" class="ps-btn-enter" data-season-action="mount-archive" data-mount-id="' + esc(active.id) + '">' +
          ICONS.archive +
          "<span>Mount Archive Instance</span>" +
        "</button>" +
        '<a class="ps-btn-quiet" href="' + esc(active.archiveUrl) + '" target="_blank" rel="noopener noreferrer">' +
          "<span>Read Web Archive</span>" +
          ICONS.extArrow +
        "</a>";

    var milestonesHtml = active.milestones
      .map(function (m) {
        return (
          '<li class="ps-milestone-row">' +
            '<span class="ps-milestone-tag">' + esc(m.tag) + "</span>" +
            "<div>" +
              '<span class="ps-milestone-title">' + esc(m.title) + "</span>" +
              '<span class="ps-milestone-desc">' + esc(m.desc) + "</span>" +
            "</div>" +
          "</li>"
        );
      })
      .join("");

    var specsHtml = active.specs
      .map(function (sp) {
        return (
          '<div class="ps-spec-row">' +
            "<dt>" + esc(sp.label) + "</dt>" +
            "<dd" + (sp.mono ? ' class="is-mono"' : "") + ">" + esc(sp.value) + "</dd>" +
          "</div>"
        );
      })
      .join("");

    var colsClass =
      active.gallery.length >= 3 ? "cols-3" : active.gallery.length === 2 ? "cols-2" : "cols-1";

    var galleryHtml = active.gallery
      .map(function (g) {
        return (
          '<figure class="ps-plate">' +
            '<button type="button" class="ps-plate-frame" data-lightbox-src="' + esc(g.src) + '" data-lightbox-title="' + esc(g.title + " — " + g.note) + '" aria-label="Open ' + esc(g.title) + '">' +
              '<img src="' + esc(g.src) + '" alt="' + esc(g.title) + '" loading="eager" decoding="async" />' +
            "</button>" +
            '<figcaption class="ps-plate-caption">' +
              "<span><strong>" + esc(g.title) + "</strong> &mdash; " + esc(g.note) + "</span>" +
              '<span class="ps-plate-index">' + esc(g.plate) + "</span>" +
            "</figcaption>" +
          "</figure>"
        );
      })
      .join("");

    var kickerText =
      "CHAPTER " + active.roman + " &mdash; " + (active.live ? "LIVE" : "ARCHIVE") + " &mdash; " + active.year;

    return (
      '<div class="ps-seasons-wrap">' +
        '<nav class="ps-chapter-nav" id="ps-chapter-nav" role="tablist" aria-label="Uge Appage SMP Four Seasons">' +
          tabsHtml +
          '<span class="ps-chapter-ink" id="ps-chapter-ink" aria-hidden="true"></span>' +
        "</nav>" +

        '<section class="ps-chapter-hero">' +
          '<div class="ps-chapter-bg" aria-hidden="true" style="background-image:url(\'' + esc(active.heroImage) + "'), " + active.fallbackGradient + ';"></div>' +
          '<div class="ps-chapter-scrim" aria-hidden="true"></div>' +
          '<div class="ps-chapter-hero-content">' +
            '<span class="ps-inscription">' + kickerText + "</span>" +
            '<h1 class="ps-chapter-title">' + esc(active.title) + "</h1>" +
            '<p class="ps-chapter-sub">' + esc(active.subtitle) + "</p>" +
            '<div class="ps-chapter-actions">' + actionsHtml + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="ps-chapter-body">' +
          "<div>" +
            '<span class="ps-inscription ps-inscription-left ps-inscription-muted">World Chronicle</span>' +
            '<p class="ps-chronicle-prose">' + esc(active.prose) + "</p>" +
            '<ul class="ps-milestone-list">' + milestonesHtml + "</ul>" +
          "</div>" +
          "<div>" +
            '<span class="ps-inscription ps-inscription-left ps-inscription-muted">Specification Ledger</span>' +
            '<dl class="ps-spec-list">' + specsHtml + "</dl>" +
          "</div>" +
        "</section>" +

        '<section class="ps-gallery-section">' +
          '<div class="ps-gallery-head">' +
            '<span class="ps-inscription ps-inscription-left ps-inscription-muted">Archival Plates</span>' +
            '<span class="ps-col-meta">' + active.gallery.length + (active.gallery.length === 1 ? " photograph" : " photographs") + "</span>" +
          "</div>" +
          '<div class="ps-gallery-grid ' + colsClass + '">' + galleryHtml + "</div>" +
        "</section>" +
      "</div>"
    );
  }

  function positionChapterInk(immediate) {
    var nav = document.getElementById("ps-chapter-nav");
    var ink = document.getElementById("ps-chapter-ink");
    if (!nav || !ink) return;
    var activeTab = nav.querySelector(".ps-chapter-tab.is-active");
    if (!activeTab) return;
    if (immediate) {
      ink.style.transition = "none";
    }
    ink.style.width = activeTab.offsetWidth + "px";
    ink.style.transform = "translateX(" + activeTab.offsetLeft + "px)";
    if (immediate) {
      void ink.offsetWidth;
      ink.style.transition = "";
    }
  }

  function bindPlateFallbacks(root) {
    var imgs = root.querySelectorAll(".ps-plate-frame img");
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        function replaceWithFallback() {
          var frame = img.parentElement;
          if (!frame || frame.classList.contains("is-fallback")) return;
          var plateCaption = frame.closest(".ps-plate");
          var indexText = plateCaption && plateCaption.querySelector(".ps-plate-index")
            ? plateCaption.querySelector(".ps-plate-index").textContent
            : "ARCHIVE PLATE";
          var titleText = img.getAttribute("alt") || "World Archive";
          frame.classList.add("is-fallback");
          frame.removeAttribute("data-lightbox-src");
          frame.removeChild(img);
          var label = document.createElement("span");
          label.className = "ps-plate-fallback-label";
          label.textContent = indexText + " · Offline Preview";
          var heading = document.createElement("span");
          heading.className = "ps-plate-fallback-title";
          heading.textContent = titleText;
          frame.appendChild(label);
          frame.appendChild(heading);
        }

        if (img.complete && img.naturalWidth === 0) {
          replaceWithFallback();
        } else {
          img.addEventListener("error", replaceWithFallback, { once: true });
        }
      })(imgs[i]);
    }
  }

  function renderSeasons(seasonId, immediateInk) {
    var root = document.getElementById("view-seasons");
    if (!root) return;
    activeSeasonId = SEASON_ARCHIVE[seasonId] ? seasonId : activeSeasonId;
    var api = app();
    if (api && api.state) {
      api.state.activeSeason = activeSeasonId;
    }

    root.innerHTML = buildSeasonsHTML(activeSeasonId);
    bindPlateFallbacks(root);
    requestAnimationFrame(function () {
      positionChapterInk(Boolean(immediateInk));
    });

    if (!seasonsBound) {
      seasonsBound = true;
      root.addEventListener("click", handleSeasonsClick);
      window.addEventListener("resize", function () {
        positionChapterInk(true);
      });
    }
  }

  function handleSeasonsClick(e) {
    var api = app();
    if (!api) return;

    var tab = e.target.closest(".ps-chapter-tab[data-season-id]");
    if (tab) {
      var sid = tab.getAttribute("data-season-id");
      if (sid && sid !== activeSeasonId) {
        activeSeasonId = sid;
        renderSeasons(sid, false);
      }
      return;
    }

    var enterBtn = e.target.closest('[data-season-action="enter-s4"]');
    if (enterBtn) {
      if (typeof api.navigate === "function") {
        api.navigate("portal");
      }
      if (typeof api.launch === "function") {
        api.launch(api.state && api.state.defaultInstanceId, "play.ugeappagesmp.online");
      }
      return;
    }

    var mountBtn = e.target.closest('[data-season-action="mount-archive"]');
    if (mountBtn) {
      var mId = mountBtn.getAttribute("data-mount-id");
      var season = SEASON_ARCHIVE[mId];
      if (season && typeof api.createInstance === "function") {
        api.createInstance({
          name: "Season " + season.roman + " · " + season.shortTitle + " Archive",
          loader: season.loader,
          version: season.version,
          notes: season.subtitle
        });
      }
      if (typeof api.navigate === "function") {
        api.navigate("library");
      }
      return;
    }

    var frame = e.target.closest(".ps-plate-frame[data-lightbox-src]");
    if (frame) {
      var src = frame.getAttribute("data-lightbox-src");
      var title = frame.getAttribute("data-lightbox-title") || "";
      if (src) openLightbox(src, title);
    }
  }

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "ps-lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Archival plate viewer");
    lightboxEl.innerHTML =
      '<div class="ps-lightbox-dialog">' +
        '<img class="ps-lightbox-img" id="ps-lightbox-img" alt="" />' +
        '<div class="ps-lightbox-bar">' +
          '<span class="ps-lightbox-title" id="ps-lightbox-title"></span>' +
          '<button type="button" class="ps-lightbox-close" id="ps-lightbox-close">Close</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(lightboxEl);

    lightboxEl.addEventListener("click", function (e) {
      if (e.target === lightboxEl || e.target.closest("#ps-lightbox-close")) {
        closeLightbox();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightboxEl.classList.contains("is-open")) {
        closeLightbox();
      }
    });
    return lightboxEl;
  }

  function openLightbox(src, title) {
    var box = ensureLightbox();
    var img = box.querySelector("#ps-lightbox-img");
    var cap = box.querySelector("#ps-lightbox-title");
    if (img) {
      img.src = src;
      img.alt = title;
    }
    if (cap) cap.textContent = title;
    box.classList.add("is-open");
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("is-open");
    var img = lightboxEl.querySelector("#ps-lightbox-img");
    if (img) img.removeAttribute("src");
  }

  function capitalize(s) {
    s = String(s || "");
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
  }

  function bindEvents() {
    var api = app();
    if (!api || typeof api.on !== "function") return;

    api.on("nation", function (detail) {
      var id = typeof detail === "string" ? detail : (detail && detail.id) || (api.state && api.state.nation);
      if (id) syncNationUI(id);
    });

    api.on("skin", function () {
      mountOrUpdateVoxelCharacter(false);
    });

    api.on("servers", function () {
      renderSavedServers();
    });

    api.on("settings", function () {
      syncVoiceStatus();
      mountOrUpdateVoxelCharacter(false);
    });

    api.on("navigate", function (viewId) {
      if (viewId === "seasons") {
        requestAnimationFrame(function () {
          positionChapterInk(true);
        });
      }
      if (viewId === "portal") {
        mountOrUpdateVoxelCharacter(false);
      }
    });
  }

  function init() {
    var api = app();
    if (!api) return;
    if (api.state && api.state.activeSeason && SEASON_ARCHIVE[api.state.activeSeason]) {
      activeSeasonId = api.state.activeSeason;
    }
    if (api.state && api.state.skinPose && POSES.indexOf(api.state.skinPose) !== -1) {
      currentPose = api.state.skinPose;
    }
    renderPortal();
    renderSeasons(activeSeasonId, true);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
