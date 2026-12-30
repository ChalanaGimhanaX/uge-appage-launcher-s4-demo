/* ==========================================================================
   Uge Appage Launcher — Core Store, Procedural Skins, 3D Rig & Shell
   Exposes synchronous window.UgeApp contract for deferred view scripts.
   ========================================================================== */

(function () {
  "use strict";

  var NATIONS = {
    aquaris: {
      id: "aquaris",
      name: "Aquaris",
      element: "Water",
      hex: "#77dfff",
      rgb: "119, 223, 255",
      tag: "Tides and waterways",
      quote: "A city rises from the sea, its towers reflected in the water below. Follow the tide to Aquaris.",
      slice: "0%",
      preset: "Tidal Reflections · Water Bending"
    },
    stonfall: {
      id: "stonfall",
      name: "Stonefall",
      element: "Earth",
      hex: "#e7bd80",
      rgb: "231, 189, 128",
      tag: "Cliffs and stone",
      quote: "Steep cliffs shelter a fortress cut into the rock. Climb the stone paths of Stonefall.",
      slice: "33.333%",
      preset: "Granite Bastion · Earth Bending"
    },
    ashland: {
      id: "ashland",
      name: "Ashland",
      element: "Fire",
      hex: "#ff9a61",
      rgb: "255, 154, 97",
      tag: "Lava and obsidian",
      quote: "Lava flows between the dark walls of the obsidian citadel. Cross the glowing rivers of Ashland.",
      slice: "66.667%",
      preset: "Obsidian Ember · Fire Bending"
    },
    skyborn: {
      id: "skyborn",
      name: "Skyborn",
      element: "Air",
      hex: "#e5f5ff",
      rgb: "229, 245, 255",
      tag: "Clouds and spires",
      quote: "Above the clouds, floating spires mark the way to Skyborn. Look for the bridges in the mist.",
      slice: "100%",
      preset: "High Mist · Air Bending"
    }
  };

  var NATION_ORDER = ["aquaris", "stonfall", "ashland", "skyborn"];

  var SEASONS = [
    {
      id: "s1",
      roman: "I",
      name: "Reborn",
      era: "Archive · 2024–2025",
      status: "Archived",
      version: "1.20.4",
      loader: "Fabric",
      capital: "Maha Gedara",
      economy: "Vanilla barter & founding guild claims",
      heroImage: "./demo/assets/world-settlement.webp",
      gallery: [],
      archiveUrl: "https://ugeappagesmp.online/seasons",
      summary: "The founding survival world streamed on Hiru X Gaming. Small timber settlements grew around Maha Gedara as Sri Lanka's first long-form SMP circle laid down roads, docks, and community rules.",
      landmarks: [
        "Maha Gedara founding hall and central notice board",
        "First river harbor and shared nether ice-boat network",
        "Early whitelist charter and Sinhala/English survival guide"
      ],
      metrics: [
        { label: "Era", value: "2024–2025" },
        { label: "Runtime", value: "Fabric 1.20.4" },
        { label: "Core Hub", value: "Maha Gedara" }
      ],
      instanceTemplate: {
        name: "Season 1 · Reborn Archive",
        loader: "fabric",
        version: "1.20.4",
        notes: "Local archive snapshot of Season 1 Reborn settlements."
      }
    },
    {
      id: "s2",
      roman: "II",
      name: "Frontier",
      era: "Archive · 2025",
      status: "Archived",
      version: "1.20.6",
      loader: "Fabric",
      capital: "No Port City",
      economy: "Frontier Milestone Protocol & maritime trade routes",
      heroImage: "./demo/assets/harbor-town.webp",
      gallery: [],
      archiveUrl: "https://ugeappagesmp.online/seasons",
      summary: "Expansion pushed past the inner valley toward the outer coast. No Port City emerged as the server's trading capital while neighboring factions negotiated borders under the Frontier Milestone Protocol.",
      landmarks: [
        "No Port City dockyards, customs gate, and market quay",
        "Cross-faction border posts and diplomatic treaty halls",
        "Frontier Milestone Protocol charter and seasonal world border"
      ],
      metrics: [
        { label: "Era", value: "2025" },
        { label: "Runtime", value: "Fabric 1.20.6" },
        { label: "Capital", value: "No Port City" }
      ],
      instanceTemplate: {
        name: "Season 2 · Frontier Archive",
        loader: "fabric",
        version: "1.20.6",
        notes: "Archive build preserving No Port City and Frontier borders."
      }
    },
    {
      id: "s3",
      roman: "III",
      name: "The Sovereign Civilization",
      era: "Archive · 2025–2026",
      status: "Finale Complete",
      version: "1.21.1",
      loader: "Fabric",
      capital: "Reserve Vault & Sector 39A",
      economy: "1 Billion LKR reserve, land deeds & industrial patents",
      heroImage: "./demo/assets/reserve-vault.webp",
      gallery: [
        {
          url: "./demo/assets/halloween-22-37.webp",
          caption: "Blackstone Sanctum · Halloween 2026"
        },
        {
          url: "./demo/assets/aether-hub.webp",
          caption: "Launchpad Hub · Project Aether"
        },
        {
          url: "./demo/assets/aether-rocket.webp",
          caption: "Spaceport Sector 39A · Finale Rocket"
        }
      ],
      archiveUrl: "https://ugeappagesmp.online/events",
      summary: "Civilization turned institutional: a 1 Billion LKR central reserve backed registered land deeds and industrial patents. The era closed with the Haunted Ocean Realm event and the Project Aether orbital launch from Sector 39A.",
      landmarks: [
        "Central Reserve Vault and municipal land registry",
        "Halloween 2026 Blackstone Sanctum & Haunted Ocean Realm",
        "Project Aether Spaceport Sector 39A finale mission"
      ],
      metrics: [
        { label: "Reserve", value: "1B LKR" },
        { label: "Runtime", value: "Fabric 1.21.1" },
        { label: "Finale", value: "Sector 39A" }
      ],
      instanceTemplate: {
        name: "Season 3 · Project Aether",
        loader: "fabric",
        version: "1.21.1",
        notes: "Sovereign Civilization client pack with Project Aether event assets."
      }
    },
    {
      id: "s4",
      roman: "IV",
      name: "Four Elemental Nations",
      era: "Live · 2027",
      status: "Live Now",
      version: "1.21.4",
      loader: "Fabric",
      capital: "Aquaris · Stonfall · Ashland · Skyborn",
      economy: "Nation charters, shared Java/Bedrock world & voice trade",
      heroImage: "./demo/assets/sky-kingdom.jpg",
      secondaryImage: "./demo/assets/four-realms.jpg",
      gallery: [
        {
          url: "./demo/assets/four-realms.jpg",
          caption: "The Four Elemental Realms"
        },
        {
          url: "./demo/assets/season-four-key-art.jpg",
          caption: "Season IV Key Artwork"
        },
        {
          url: "./demo/assets/sky-kingdom.jpg",
          caption: "Skyborn High Spires"
        }
      ],
      archiveUrl: "https://ugeappagesmp.online/news",
      summary: "Four elemental nations share one survival world across Java (:25565) and Bedrock (:19132). Pledge to Aquaris, Stonfall, Ashland, or Skyborn with proximity voice chat and custom bending disciplines built into the Season IV client pack.",
      landmarks: [
        "Aquaris sea towers and tidal waterways",
        "Stonfall cliffside bastion and quarry steps",
        "Ashland obsidian citadel and lava bridges",
        "Skyborn cloud spires and mist bridges"
      ],
      metrics: [
        { label: "Cross-Play", value: "Java + Bedrock" },
        { label: "Runtime", value: "Fabric 1.21.4" },
        { label: "Voice Chat", value: "Simple VC Ready" }
      ],
      instanceTemplate: {
        name: "Season 4 · Elemental Pack",
        loader: "fabric",
        version: "1.21.4",
        notes: "Official Season IV client pack with Simple Voice Chat and CustomSkinLoader."
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Utility helpers
     ------------------------------------------------------------------------ */

  var listeners = {};

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function nowTimeStr() {
    var d = new Date();
    function pad(n) { return n < 10 ? "0" + n : String(n); }
    return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  function uid(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8);
  }

  function on(event, fn) {
    if (typeof fn !== "function") return function () {};
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(fn);
    return function off() {
      listeners[event] = (listeners[event] || []).filter(function (item) {
        return item !== fn;
      });
    };
  }

  function emit(event, detail) {
    var list = listeners[event];
    if (!list || !list.length) return;
    list.slice().forEach(function (fn) {
      try {
        fn(detail);
      } catch (err) {
        console.error("[UgeApp listener error:" + event + "]", err);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Procedural 64x64 Minecraft Skin Generator (Zero External CORS Issues)
     ------------------------------------------------------------------------ */

  function shadeHex(hex, factor) {
    var h = hex.replace("#", "");
    var r = Math.min(255, Math.max(0, Math.round(parseInt(h.slice(0, 2), 16) * factor)));
    var g = Math.min(255, Math.max(0, Math.round(parseInt(h.slice(2, 4), 16) * factor)));
    var b = Math.min(255, Math.max(0, Math.round(parseInt(h.slice(4, 6), 16) * factor)));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function fillBoxNet(ctx, ox, oy, w, h, d, colorFn) {
    // Top
    fillFace(ctx, ox + d, oy, w, d, "top", colorFn);
    // Bottom
    fillFace(ctx, ox + d + w, oy, w, d, "bottom", colorFn);
    // Right
    fillFace(ctx, ox, oy + d, d, h, "right", colorFn);
    // Front
    fillFace(ctx, ox + d, oy + d, w, h, "front", colorFn);
    // Left
    fillFace(ctx, ox + d + w, oy + d, d, h, "left", colorFn);
    // Back
    fillFace(ctx, ox + d + w + d, oy + d, w, h, "back", colorFn);
  }

  function fillFace(ctx, fx, fy, fw, fh, side, colorFn) {
    for (var y = 0; y < fh; y++) {
      for (var x = 0; x < fw; x++) {
        var c = colorFn(x, y, fw, fh, side);
        if (!c) continue;
        ctx.fillStyle = c;
        ctx.fillRect(fx + x, fy + y, 1, 1);
      }
    }
  }

  function buildNationSkinDataUrl(cfg) {
    var c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    var ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = false;

    function texNoise(x, y, seed) {
      var v = Math.sin((x + 11) * 12.9898 + (y + 7) * 78.233 + seed * 31.7) * 43758.5453;
      return v - Math.floor(v);
    }

    // HEAD base (8x8x8)
    fillBoxNet(ctx, 0, 0, 8, 8, 8, function (x, y, fw, fh, side) {
      var n = texNoise(x, y, 1);
      if (side === "top") {
        return shadeHex(cfg.hair, 0.92 + n * 0.16);
      }
      if (side === "back") {
        return y < 6 ? shadeHex(cfg.hair, 0.85 + n * 0.18) : shadeHex(cfg.skin, 0.9);
      }
      if (side === "right" || side === "left") {
        if (y <= 2) return shadeHex(cfg.hair, 0.88 + n * 0.16);
        if (y === 3 && (side === "right" ? x < 4 : x > 3)) return shadeHex(cfg.hair, 0.9);
        return shadeHex(cfg.skin, 0.94 + n * 0.06);
      }
      if (side === "bottom") return shadeHex(cfg.skin, 0.82);
      // front face
      if (y === 0 || (y === 1 && (x < 2 || x > 5 || x === 3))) return shadeHex(cfg.hair, 0.9 + n * 0.14);
      if (y === 4 && (x === 1 || x === 2 || x === 5 || x === 6)) {
        return (x === 2 || x === 5) ? cfg.eye : "#eef4f1";
      }
      if (y === 5 && (x === 3 || x === 4)) return shadeHex(cfg.skin, 0.88);
      if (y === 6 && (x === 3 || x === 4)) return shadeHex(cfg.skin, 0.78);
      return shadeHex(cfg.skin, 0.96 + n * 0.05);
    });

    // HAT outer layer (headband / hood crown / crest)
    fillBoxNet(ctx, 32, 0, 8, 8, 8, function (x, y, fw, fh, side) {
      var n = texNoise(x, y, 9);
      if (cfg.hatStyle === "circlet") {
        if (side === "front" && y === 2) return (x === 3 || x === 4) ? cfg.accent : cfg.trim;
        if ((side === "right" || side === "left" || side === "back") && y === 2) return shadeHex(cfg.trim, 0.9 + n * 0.12);
        if (side === "top" && (x === 0 || x === 7 || y === 0 || y === 7)) return cfg.accent;
        return null;
      }
      if (cfg.hatStyle === "hood") {
        if (side === "top") return shadeHex(cfg.tunicDark, 0.95 + n * 0.12);
        if (side === "back" && y < 7) return shadeHex(cfg.tunicDark, 0.9 + n * 0.15);
        if ((side === "right" || side === "left") && y < 6) {
          if (y === 1) return cfg.trim;
          return shadeHex(cfg.tunicDark, 0.92 + n * 0.12);
        }
        if (side === "front" && (y === 0 || (y === 1 && (x === 0 || x === 7 || x === 3 || x === 4)))) {
          return (x === 3 || x === 4) && y === 1 ? cfg.accent : cfg.trim;
        }
        return null;
      }
      // visor / crest
      if (side === "front" && y === 1) return (x === 3 || x === 4) ? cfg.accent : cfg.tunic;
      if (side === "front" && y === 2 && (x === 0 || x === 7)) return cfg.trim;
      if ((side === "right" || side === "left" || side === "back") && y === 1) return shadeHex(cfg.tunic, 0.92 + n * 0.1);
      if (side === "back" && y === 2 && (x === 3 || x === 4)) return cfg.trim;
      return null;
    });

    // TORSO base (8x12x4)
    fillBoxNet(ctx, 16, 16, 8, 12, 4, function (x, y, fw, fh, side) {
      var n = texNoise(x, y, 2);
      if (y === 7 || y === 8) return shadeHex(cfg.belt, 0.92 + n * 0.12);
      if (side === "front" && y === 7 && (x === 3 || x === 4)) return cfg.trim;
      if (side === "front" && y < 3 && x >= 2 && x <= 5) {
        if (y === 2 && (x === 3 || x === 4)) return cfg.accent;
        return shadeHex(cfg.tunicDark, 0.92);
      }
      if (side === "front" && y >= 3 && y <= 6 && (x === 3 || x === 4)) {
        return cfg.accent;
      }
      if (y === 11) return cfg.trim;
      return shadeHex(cfg.tunic, 0.9 + n * 0.14);
    });

    // JACKET outer layer (mantle / sash)
    fillBoxNet(ctx, 16, 32, 8, 12, 4, function (x, y, fw, fh, side) {
      if (side === "front") {
        if (y === 0 && (x <= 1 || x >= 6)) return cfg.trim;
        if (y === 1 && (x === 0 || x === 1 || x === 6 || x === 7)) return shadeHex(cfg.tunicDark, 1.04);
        if (y === 2 && (x === 0 || x === 7)) return shadeHex(cfg.tunicDark, 0.96);
        if (y === 9 && (x <= 2 || x >= 5)) return shadeHex(cfg.tunicDark, 0.95);
        if (y === 10 && (x <= 1 || x >= 6)) return cfg.trim;
        if (y === 7 && (x === 2 || x === 5)) return cfg.trim;
        return null;
      }
      if (side === "back") {
        if (y <= 1) return shadeHex(cfg.tunicDark, 0.98);
        if (y >= 2 && y <= 8 && x >= 2 && x <= 5) {
          return (x === 3 || x === 4) && (y === 4 || y === 5) ? cfg.accent : shadeHex(cfg.tunicDark, 0.9);
        }
        if (y === 9 && x >= 1 && x <= 6) return cfg.trim;
        return null;
      }
      if ((side === "right" || side === "left") && y <= 1) return cfg.trim;
      return null;
    });

    function drawArm(ox, oy, sleeveOx, sleeveOy, isRight) {
      fillBoxNet(ctx, ox, oy, 4, 12, 4, function (x, y, fw, fh, side) {
        var n = texNoise(x, y, isRight ? 3 : 4);
        if (y >= 9) return shadeHex(cfg.skin, 0.93 + n * 0.06);
        if (y === 8) return cfg.trim;
        if (y >= 5) return shadeHex(cfg.tunicDark, 0.9 + n * 0.12);
        return shadeHex(cfg.tunic, 0.92 + n * 0.12);
      });
      fillBoxNet(ctx, sleeveOx, sleeveOy, 4, 12, 4, function (x, y) {
        if (y === 0 || y === 1) return shadeHex(cfg.tunicDark, 1.05);
        if (y === 2) return cfg.trim;
        if (y === 7) return cfg.accent;
        return null;
      });
    }

    drawArm(40, 16, 40, 32, true);
    drawArm(32, 48, 48, 48, false);

    function drawLeg(ox, oy, pantsOx, pantsOy, seed) {
      fillBoxNet(ctx, ox, oy, 4, 12, 4, function (x, y) {
        var n = texNoise(x, y, seed);
        if (y >= 9) return shadeHex(cfg.boots, 0.92 + n * 0.12);
        if (y === 8) return cfg.trim;
        return shadeHex(cfg.pants, 0.9 + n * 0.14);
      });
      fillBoxNet(ctx, pantsOx, pantsOy, 4, 12, 4, function (x, y) {
        if (y === 9) return shadeHex(cfg.boots, 1.12);
        if (y === 0) return cfg.tunicDark;
        return null;
      });
    }

    drawLeg(0, 16, 0, 32, 5);
    drawLeg(16, 48, 0, 48, 6);

    return c.toDataURL("image/png");
  }

  function createNationSkins() {
    return [
      {
        id: "skin-aquaris",
        name: "Aquaris Tidebinder",
        nation: "aquaris",
        arms: "classic",
        preset: true,
        dataUrl: buildNationSkinDataUrl({
          hair: "#1a3b4c",
          skin: "#c99672",
          eye: "#77dfff",
          tunic: "#165068",
          tunicDark: "#0e3242",
          accent: "#77dfff",
          trim: "#d8c48d",
          belt: "#271d18",
          pants: "#132934",
          boots: "#0b1a22",
          hatStyle: "circlet"
        })
      },
      {
        id: "skin-stonfall",
        name: "Stonefall Warden",
        nation: "stonfall",
        arms: "classic",
        preset: true,
        dataUrl: buildNationSkinDataUrl({
          hair: "#2d251d",
          skin: "#b98460",
          eye: "#e7bd80",
          tunic: "#4c5942",
          tunicDark: "#313b2b",
          accent: "#e7bd80",
          trim: "#b8965e",
          belt: "#2b2117",
          pants: "#3a352c",
          boots: "#221d17",
          hatStyle: "crest"
        })
      },
      {
        id: "skin-ashland",
        name: "Ashland Pyromancer",
        nation: "ashland",
        arms: "classic",
        preset: true,
        dataUrl: buildNationSkinDataUrl({
          hair: "#1f181a",
          skin: "#c6906d",
          eye: "#ff9a61",
          tunic: "#59221d",
          tunicDark: "#2d1314",
          accent: "#ff9a61",
          trim: "#d48d46",
          belt: "#1c1312",
          pants: "#231a1c",
          boots: "#161012",
          hatStyle: "hood"
        })
      },
      {
        id: "skin-skyborn",
        name: "Skyborn Windrunner",
        nation: "skyborn",
        arms: "slim",
        preset: true,
        dataUrl: buildNationSkinDataUrl({
          hair: "#c6d3dc",
          skin: "#d2a280",
          eye: "#b8e7ff",
          tunic: "#3a566b",
          tunicDark: "#25394a",
          accent: "#e5f5ff",
          trim: "#d9b974",
          belt: "#2b2724",
          pants: "#e1e8ed",
          boots: "#2b3844",
          hatStyle: "circlet"
        })
      }
    ];
  }

  /* ------------------------------------------------------------------------
     Pre-Seeded Application State
     ------------------------------------------------------------------------ */

  var initialSkins = createNationSkins();

  var state = {
    view: "portal",
    nation: "aquaris",
    activeSeason: "s4",
    defaultInstanceId: "inst-s4",
    selectedInstanceId: "inst-s4",
    activeAccount: "acc-ms",
    accounts: [
      {
        id: "acc-ms",
        username: "ChalanaLK",
        mode: "microsoft",
        modeLabel: "Microsoft Account",
        uuid: "8f3c2d10-4b1e-4d5a-9b72-12a4e8c90f31",
        status: "Verified session"
      },
      {
        id: "acc-tl",
        username: "HiruCraft",
        mode: "tlauncher",
        modeLabel: "TLauncher Ely.by",
        uuid: "5a1d9e44-2c08-4a33-8e1f-6f4b2d9a1c08",
        status: "Skin server linked"
      },
      {
        id: "acc-off",
        username: "LocalBuilder",
        mode: "offline",
        modeLabel: "Offline Profile",
        uuid: "00000000-0000-3000-8000-localbuilder",
        status: "LAN / testing only"
      }
    ],
    instances: [
      {
        id: "inst-s4",
        name: "Season 4 · Elemental Pack",
        loader: "fabric",
        version: "1.21.4",
        lastPlayed: "Today, 12:14",
        playtimeHrs: 42.6,
        memoryMb: 6144,
        notes: "Official Season IV Four Elemental Nations pack with proximity voice and skin sync.",
        mods: [
          { name: "Fabric API", file: "fabric-api-0.114.2+1.21.4.jar", author: "modmuss50", version: "0.114.2", enabled: true, category: "Mods", official: true, required: true },
          { name: "Simple Voice Chat", file: "voicechat-fabric-1.21.4-2.5.26.jar", author: "henkelmax", version: "2.5.26", enabled: true, category: "Mods", official: true, required: true },
          { name: "Sodium", file: "sodium-fabric-0.6.5+mc1.21.4.jar", author: "jellysquid3", version: "0.6.5", enabled: true, category: "Mods", official: true },
          { name: "Iris Shaders", file: "iris-fabric-1.8.1+mc1.21.4.jar", author: "coderbot", version: "1.8.1", enabled: true, category: "Mods", official: true },
          { name: "CustomSkinLoader", file: "CustomSkinLoader_Fabric-14.22.jar", author: "xfl03", version: "14.22", enabled: true, category: "Mods", official: true, required: true },
          { name: "Lithium", file: "lithium-fabric-0.14.6+mc1.21.4.jar", author: "jellysquid3", version: "0.14.6", enabled: true, category: "Mods", official: true },
          { name: "Distant Horizons", file: "DistantHorizons-2.2.1-a-1.21.4.jar", author: "James_Seibel", version: "2.2.1", enabled: false, category: "Mods" },
          { name: "Uge Nations UI", file: "uge-nations-hud-1.4.0.zip", author: "Uge Appage", version: "1.4.0", enabled: true, category: "Resource Packs", official: true },
          { name: "Faithful 32x", file: "Faithful-32x-1.21.4.zip", author: "FaithfulTeam", version: "1.21.4", enabled: false, category: "Resource Packs" },
          { name: "Complementary Unbound", file: "ComplementaryUnbound_r5.4.zip", author: "EminGT", version: "r5.4", enabled: true, category: "Shaders" },
          { name: "BSL Shaders", file: "BSL_v8.4.zip", author: "CaptTatsu", version: "8.4", enabled: false, category: "Shaders" },
          { name: "Nation Waystones", file: "nation-waystones-s4.zip", author: "Uge Appage", version: "4.0", enabled: true, category: "Data Packs", official: true }
        ],
        worlds: [
          { name: "Elemental Testbench", mode: "Creative", size: "48.2 MB", modified: "2 days ago" },
          { name: "Aquaris Harbor Draft", mode: "Survival", size: "112.6 MB", modified: "5 days ago" }
        ],
        screenshots: [
          { url: "./demo/assets/halloween-22-44.webp", title: "Blackstone Courtyard", date: "Nov 01, 2026" },
          { url: "./demo/assets/halloween-23-04.webp", title: "Haunted Ocean Lanterns", date: "Nov 01, 2026" },
          { url: "./demo/assets/aether-bay.webp", title: "Sector 39A Briefing Bay", date: "Oct 19, 2026" },
          { url: "./demo/assets/harbor-town.webp", title: "No Port City Quay", date: "Sep 04, 2025" }
        ]
      },
      {
        id: "inst-s3",
        name: "Season 3 · Project Aether",
        loader: "fabric",
        version: "1.21.1",
        lastPlayed: "Oct 24, 2026",
        playtimeHrs: 184.3,
        memoryMb: 6144,
        notes: "The Sovereign Civilization finale pack with Project Aether HD assets.",
        mods: [
          { name: "Fabric API", file: "fabric-api-0.105.0+1.21.1.jar", author: "modmuss50", version: "0.105.0", enabled: true, category: "Mods" },
          { name: "Project Aether Assets", file: "aether-hd-assets-1.2.jar", author: "Uge Appage", version: "1.2", enabled: true, category: "Mods" },
          { name: "Simple Voice Chat", file: "voicechat-fabric-1.21.1-2.5.21.jar", author: "henkelmax", version: "2.5.21", enabled: true, category: "Mods" },
          { name: "Sodium", file: "sodium-fabric-0.5.11+mc1.21.1.jar", author: "jellysquid3", version: "0.5.11", enabled: true, category: "Mods" }
        ],
        worlds: [
          { name: "Sector 39A Backup", mode: "Survival", size: "1.4 GB", modified: "Oct 24, 2026" }
        ],
        screenshots: [
          { url: "./demo/assets/aether-hub.webp", title: "Launchpad Hub Overview", date: "Oct 21, 2026" },
          { url: "./demo/assets/aether-rocket.webp", title: "Orbital Launch Vehicle", date: "Oct 24, 2026" }
        ]
      },
      {
        id: "inst-s2",
        name: "Season 2 · Frontier Archive",
        loader: "fabric",
        version: "1.20.6",
        lastPlayed: "Dec 12, 2025",
        playtimeHrs: 91.0,
        memoryMb: 4096,
        notes: "Read-only archive build for exploring No Port City and Frontier borders.",
        mods: [
          { name: "Fabric API", file: "fabric-api-0.100.4+1.20.6.jar", author: "modmuss50", version: "0.100.4", enabled: true, category: "Mods" },
          { name: "Sodium", file: "sodium-fabric-0.5.8+mc1.20.6.jar", author: "jellysquid3", version: "0.5.8", enabled: true, category: "Mods" }
        ],
        worlds: [
          { name: "No Port City Archive", mode: "Adventure", size: "624 MB", modified: "Dec 12, 2025" }
        ],
        screenshots: [
          { url: "./demo/assets/harbor-town.webp", title: "No Port City Harbor", date: "Nov 18, 2025" }
        ]
      },
      {
        id: "inst-vanilla",
        name: "Vanilla Survival",
        loader: "vanilla",
        version: "1.21.4",
        lastPlayed: "3 days ago",
        playtimeHrs: 18.2,
        memoryMb: 4096,
        notes: "Clean unmodified Minecraft 1.21.4 profile for snapshots and testing.",
        mods: [],
        worlds: [
          { name: "Hardcore Seed 4481", mode: "Hardcore", size: "96.4 MB", modified: "3 days ago" }
        ],
        screenshots: []
      }
    ],
    savedServers: [
      { name: "Uge Appage SMP · Season IV", address: "play.ugeappagesmp.online", edition: "Java :25565" },
      { name: "Uge Appage Bedrock Bridge", address: "play.ugeappagesmp.online:19132", edition: "Bedrock :19132" },
      { name: "Local Staging Node", address: "127.0.0.1:25565", edition: "Testing" }
    ],
    downloads: [],
    logs: [
      { time: nowTimeStr(), level: "INFO", msg: "Uge Appage Launcher v0.7.0 initialized (win32-x64, WebView2)." },
      { time: nowTimeStr(), level: "AUTH", msg: "Active session restored for ChalanaLK (Microsoft Account)." },
      { time: nowTimeStr(), level: "SYNC", msg: "Loaded 4 local instances and 4 elemental skin presets." },
      { time: nowTimeStr(), level: "PORTAL", msg: "Target realm configured: play.ugeappagesmp.online (Season IV)." }
    ],
    settings: {
      gameDir: "C:\\Users\\Chalana\\AppData\\Roaming\\UgeAppageLauncher",
      voiceChatEnabled: true,
      homePose: "idle",
      discordRpc: true,
      advancedMode: false,
      autoCheckUpdates: true,
      closeOnLaunch: false
    },
    serverStatus: {
      online: false,
      players: 0,
      max: 100,
      version: "1.21.4",
      latency: null,
      checked: false,
      label: "Checking status"
    },
    wornSkinId: initialSkins[0].id,
    skins: initialSkins,
    skinLayers: {
      hat: true,
      jacket: true,
      sleeves: true,
      pants: true
    },
    skinPose: "idle"
  };

  /* ------------------------------------------------------------------------
     Core Actions
     ------------------------------------------------------------------------ */

  function log(level, msg) {
    var entry = {
      time: nowTimeStr(),
      level: String(level || "INFO").toUpperCase(),
      msg: String(msg || "")
    };
    state.logs.push(entry);
    if (state.logs.length > 400) {
      state.logs.splice(0, state.logs.length - 400);
    }
    updateRailCounts();
    emit("logs", { entry: entry, logs: state.logs });
  }

  function toast(msg) {
    var host = document.getElementById("toast-host");
    if (!host) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = String(msg || "");
    host.appendChild(el);
    while (host.children.length > 3) {
      host.removeChild(host.firstChild);
    }
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
  }

  function copy(text, label) {
    var value = String(text || "");
    var done = function () {
      toast((label ? label + " copied" : "Copied") + " — " + value);
      log("INFO", "Copied to clipboard: " + value);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(value).then(done).catch(function () {
        fallbackCopy(value, done);
      });
    } else {
      fallbackCopy(value, done);
    }
  }

  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (err) {
      toast("Copy failed — select manually");
    }
  }

  function applyNationTheme(nationId) {
    var n = NATIONS[nationId] || NATIONS.aquaris;
    document.documentElement.style.setProperty("--element", n.hex);
    document.documentElement.style.setProperty("--element-rgb", n.rgb);
    var shell = document.getElementById("app-shell");
    if (shell) shell.setAttribute("data-nation", n.id);
  }

  function setNation(nationId) {
    if (!NATIONS[nationId]) return;
    if (state.nation === nationId) {
      toast(NATIONS[nationId].name + " is already attuned");
      return;
    }
    state.nation = nationId;
    applyNationTheme(nationId);
    // Sync worn skin to the chosen nation preset unless wearing a custom imported PNG
    var worn = getWornSkin();
    if (!worn || worn.preset !== false) {
      var targetSkinId = "skin-" + nationId;
      for (var i = 0; i < state.skins.length; i++) {
        if (state.skins[i].id === targetSkinId) {
          state.wornSkinId = targetSkinId;
          renderDockAvatar();
          emit("skin", state.skins[i]);
          break;
        }
      }
    }
    log("PORTAL", "Attuned launcher accent to " + NATIONS[nationId].name + " (" + NATIONS[nationId].element + ").");
    toast("Attuned to " + NATIONS[nationId].name);
    emit("nation", NATIONS[nationId]);
  }

  function navigate(viewId) {
    var target = document.getElementById("view-" + viewId);
    if (!target) return;
    state.view = viewId;

    var views = document.querySelectorAll(".app-view");
    for (var i = 0; i < views.length; i++) {
      views[i].classList.toggle("is-active", views[i].id === "view-" + viewId);
    }

    var navBtns = document.querySelectorAll(".rail-item[data-nav]");
    for (var j = 0; j < navBtns.length; j++) {
      navBtns[j].classList.toggle("is-active", navBtns[j].getAttribute("data-nav") === viewId);
    }

    var main = document.getElementById("app-main");
    if (main) main.scrollTop = 0;

    emit("view", viewId);
  }

  function getActiveAccount() {
    for (var i = 0; i < state.accounts.length; i++) {
      if (state.accounts[i].id === state.activeAccount) return state.accounts[i];
    }
    return state.accounts[0] || null;
  }

  function getInstance(id) {
    for (var i = 0; i < state.instances.length; i++) {
      if (state.instances[i].id === id) return state.instances[i];
    }
    return state.instances[0] || null;
  }

  function getWornSkin() {
    for (var i = 0; i < state.skins.length; i++) {
      if (state.skins[i].id === state.wornSkinId) return state.skins[i];
    }
    return state.skins[0] || null;
  }

  function setWornSkin(id) {
    var found = null;
    for (var i = 0; i < state.skins.length; i++) {
      if (state.skins[i].id === id) {
        found = state.skins[i];
        break;
      }
    }
    if (!found) return;
    state.wornSkinId = found.id;
    renderDockAvatar();
    log("SYNC", "Equipped skin: " + found.name + " (" + found.arms + ").");
    emit("skin", found);
  }

  function normalizeSkinDataUrl(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      if (img.width === 64 && img.height === 64) {
        cb(dataUrl);
        return;
      }
      if (img.width === 64 && img.height === 32) {
        // Legacy 64x32 -> 64x64 upgrade (mirror right arm/leg to left arm/leg)
        var c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        var ctx = c.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0);

        function copyFlip(sx, sy, sw, sh, dx, dy) {
          ctx.save();
          ctx.translate(dx + sw, dy);
          ctx.scale(-1, 1);
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
          ctx.restore();
        }

        // Right Leg -> Left Leg
        copyFlip(4, 16, 4, 4, 20, 48);
        copyFlip(8, 16, 4, 4, 24, 48);
        copyFlip(0, 20, 4, 12, 24, 52);
        copyFlip(4, 20, 4, 12, 20, 52);
        copyFlip(8, 20, 4, 12, 16, 52);
        copyFlip(12, 20, 4, 12, 28, 52);

        // Right Arm -> Left Arm
        copyFlip(44, 16, 4, 4, 36, 48);
        copyFlip(48, 16, 4, 4, 40, 48);
        copyFlip(40, 20, 4, 12, 40, 52);
        copyFlip(44, 20, 4, 12, 36, 52);
        copyFlip(48, 20, 4, 12, 32, 52);
        copyFlip(52, 20, 4, 12, 44, 52);

        cb(c.toDataURL("image/png"));
        return;
      }
      // Fallback scale onto 64x64 canvas
      var sc = document.createElement("canvas");
      sc.width = 64;
      sc.height = 64;
      var sctx = sc.getContext("2d");
      sctx.imageSmoothingEnabled = false;
      sctx.drawImage(img, 0, 0, 64, 64);
      cb(sc.toDataURL("image/png"));
    };
    img.onerror = function () {
      cb(dataUrl);
    };
    img.src = dataUrl;
  }

  function addCustomSkin(name, dataUrl, arms) {
    var cleanName = String(name || "Custom Skin").trim() || "Custom Skin";
    var armModel = arms === "slim" ? "slim" : "classic";
    var skinId = uid("skin");
    var entry = {
      id: skinId,
      name: cleanName,
      nation: state.nation,
      arms: armModel,
      preset: false,
      dataUrl: dataUrl
    };
    state.skins.push(entry);
    state.wornSkinId = skinId;
    updateRailCounts();
    renderDockAvatar();
    log("SYNC", "Imported custom skin '" + cleanName + "' (" + armModel + ").");
    toast("Skin equipped: " + cleanName);
    emit("skin", entry);

    normalizeSkinDataUrl(dataUrl, function (normalized) {
      if (normalized !== entry.dataUrl) {
        entry.dataUrl = normalized;
        renderDockAvatar();
        log("SYNC", "Upgraded legacy skin '" + cleanName + "' from 64x32 to 64x64.");
        emit("skin", entry);
      }
    });
    return entry;
  }

  function createInstance(opts) {
    opts = opts || {};
    var inst = {
      id: uid("inst"),
      name: String(opts.name || "Untitled Instance").trim() || "Untitled Instance",
      loader: String(opts.loader || "fabric").toLowerCase(),
      version: String(opts.version || "1.21.4").trim() || "1.21.4",
      lastPlayed: "Never",
      playtimeHrs: 0,
      memoryMb: 4096,
      notes: String(opts.notes || "").trim(),
      mods: [],
      worlds: [],
      screenshots: []
    };
    state.instances.unshift(inst);
    state.selectedInstanceId = inst.id;
    updateRailCounts();
    syncDockInstances();
    log("SYNC", "Created instance '" + inst.name + "' (" + inst.loader + " " + inst.version + ").");
    toast("Created instance: " + inst.name);
    emit("instances", state.instances);
    return inst;
  }

  function setDefaultInstance(id) {
    var inst = getInstance(id);
    if (!inst) return;
    state.defaultInstanceId = inst.id;
    syncDockInstances();
    log("INFO", "Default launch instance set to '" + inst.name + "'.");
    toast("Default instance: " + inst.name);
    emit("instances", state.instances);
  }

  function selectInstance(id) {
    var inst = getInstance(id);
    if (!inst) return;
    state.selectedInstanceId = inst.id;
    emit("instances", state.instances);
  }

  function addMod(instanceId, modObj) {
    var inst = getInstance(instanceId || state.defaultInstanceId);
    if (!inst || !modObj) return null;
    if (!Array.isArray(inst.mods)) inst.mods = [];
    var entry = {
      name: String(modObj.name || "Custom Mod").trim() || "Custom Mod",
      file: String(modObj.file || (String(modObj.name || "mod").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jar")),
      author: String(modObj.author || "Community"),
      version: String(modObj.version || "1.21.4"),
      enabled: modObj.enabled !== false,
      category: String(modObj.category || "Mods"),
      official: !!modObj.official,
      required: !!modObj.required
    };
    inst.mods.push(entry);
    updateRailCounts();
    log("SYNC", "Added " + entry.file + " to '" + inst.name + "'.");
    toast("Added " + entry.name);
    emit("instances", state.instances);
    return entry;
  }

  function removeMod(instanceId, modIndex) {
    var inst = getInstance(instanceId || state.defaultInstanceId);
    if (!inst || !inst.mods || !inst.mods[modIndex]) return false;
    var mod = inst.mods[modIndex];
    if (mod.required) {
      toast(mod.name + " is required for Season IV");
      return false;
    }
    inst.mods.splice(modIndex, 1);
    updateRailCounts();
    log("SYNC", "Removed " + mod.file + " from '" + inst.name + "'.");
    toast("Removed " + mod.name);
    emit("instances", state.instances);
    return true;
  }

  function toggleMod(instanceId, modIndex) {
    var inst = getInstance(instanceId);
    if (!inst || !inst.mods || !inst.mods[modIndex]) return;
    var mod = inst.mods[modIndex];
    mod.enabled = !mod.enabled;
    updateRailCounts();
    log("SYNC", (mod.enabled ? "Enabled " : "Disabled ") + mod.file + " in '" + inst.name + "'.");
    emit("instances", state.instances);
  }

  function addServer(name, address) {
    var addr = String(address || "").trim();
    if (!addr) return false;
    var cleanName = String(name || addr).trim() || addr;
    state.savedServers.push({
      name: cleanName,
      address: addr,
      edition: addr.indexOf(":19132") !== -1 ? "Bedrock :19132" : "Java"
    });
    log("PORTAL", "Added saved server '" + cleanName + "' (" + addr + ").");
    toast("Saved server: " + cleanName);
    emit("servers", state.savedServers);
    return true;
  }

  function removeServer(index) {
    if (index < 0 || index >= state.savedServers.length) return;
    var removed = state.savedServers.splice(index, 1)[0];
    log("PORTAL", "Removed saved server '" + removed.name + "'.");
    toast("Removed " + removed.name);
    emit("servers", state.savedServers);
  }

  function updateSetting(key, val) {
    state.settings[key] = val;
    if (key === "homePose") {
      state.skinPose = val;
    }
    if (key === "advancedMode") {
      syncAdvancedMode();
    }
    log("INFO", "Setting updated: " + key + " = " + String(val));
    emit("settings", { key: key, value: val, settings: state.settings });
  }

  function syncAdvancedMode() {
    var enabled = !!state.settings.advancedMode;
    var advGroup = document.getElementById("rail-advanced-group");
    if (advGroup) advGroup.hidden = !enabled;
    var packBtn = document.getElementById("dock-pack-btn");
    if (packBtn) {
      packBtn.classList.add("is-clickable");
      packBtn.title = "Open Mod Manager";
    }
    if (!enabled && state.view === "logs") {
      navigate("settings");
    }
  }

  var launchTimer = null;
  function launch(instanceId, serverAddr) {
    var inst = getInstance(instanceId || state.defaultInstanceId);
    var acc = getActiveAccount();
    var target = serverAddr || "play.ugeappagesmp.online";
    var btn = document.getElementById("dock-launch-btn");
    var lbl = document.getElementById("dock-launch-label");

    if (!inst) return;
    if (launchTimer) {
      toast("Launch already in progress");
      return;
    }

    if (btn) btn.classList.add("is-launching");
    if (lbl) lbl.textContent = "VERIFYING…";
    log("PORTAL", "Preparing launch: " + inst.name + " (" + inst.loader + " " + inst.version + ") as " + (acc ? acc.username : "Player") + ".");
    toast("Launching " + inst.name + " → " + target);

    var step = 0;
    var steps = [
      { label: "SYNCING SKIN…", level: "SYNC", msg: "Synced CustomSkinLoader profile (" + (getWornSkin() ? getWornSkin().name : "Default") + ")." },
      { label: "STARTING JVM…", level: "INFO", msg: "Allocated " + inst.memoryMb + " MB RAM. Joining " + target + "." },
      { label: "LAUNCHED", level: "PORTAL", msg: "Game process active for " + inst.name + " (simulated demo)." }
    ];

    launchTimer = window.setInterval(function () {
      var cur = steps[step];
      if (!cur) {
        window.clearInterval(launchTimer);
        launchTimer = null;
        if (btn) btn.classList.remove("is-launching");
        if (lbl) lbl.textContent = "PLAY SEASON IV";
        return;
      }
      if (lbl) lbl.textContent = cur.label;
      log(cur.level, cur.msg);
      step += 1;
    }, 650);
  }

  /* ------------------------------------------------------------------------
     Transfer Queue / Downloads
     ------------------------------------------------------------------------ */

  var dlInterval = null;
  function enqueueDownload(title, sizeMb, onDone) {
    var size = Math.max(0.1, Number(sizeMb) || 2.4);
    var item = {
      id: uid("dl"),
      title: String(title || "Package"),
      sizeMb: size,
      progress: 0,
      status: "downloading",
      onDone: typeof onDone === "function" ? onDone : null
    };
    state.downloads.unshift(item);
    log("SYNC", "Queued transfer: " + item.title + " (" + size.toFixed(1) + " MB).");
    toast("Downloading " + item.title);
    renderDownloadDrawer();
    updateDockQueue();
    emit("downloads", state.downloads);

    if (!dlInterval) {
      dlInterval = window.setInterval(tickDownloads, 160);
    }
    return item.id;
  }

  function tickDownloads() {
    var active = 0;
    for (var i = 0; i < state.downloads.length; i++) {
      var d = state.downloads[i];
      if (d.status !== "downloading") continue;
      active += 1;
      var step = Math.max(4, Math.min(18, 28 / Math.sqrt(d.sizeMb)));
      d.progress = Math.min(100, d.progress + step + Math.random() * 5);
      if (d.progress >= 100) {
        d.progress = 100;
        d.status = "done";
        log("SYNC", "Completed transfer: " + d.title + ".");
        toast("Installed " + d.title);
        if (d.onDone) {
          try { d.onDone(d); } catch (err) { console.error(err); }
          d.onDone = null;
        }
      }
    }
    renderDownloadDrawer();
    updateDockQueue();
    if (active === 0 && dlInterval) {
      window.clearInterval(dlInterval);
      dlInterval = null;
    }
  }

  function updateDockQueue() {
    var btn = document.getElementById("dock-queue-btn");
    var lbl = document.getElementById("dock-queue-label");
    var fill = document.getElementById("dock-queue-fill");
    if (!lbl || !fill) return;
    var active = state.downloads.filter(function (d) { return d.status === "downloading"; });
    if (btn) btn.classList.toggle("is-busy", active.length > 0);
    if (active.length === 0) {
      var doneCount = state.downloads.length;
      lbl.textContent = doneCount > 0 ? doneCount + " done" : "Idle";
      fill.style.width = doneCount > 0 ? "100%" : "0%";
      return;
    }
    var avg = active.reduce(function (acc, item) { return acc + item.progress; }, 0) / active.length;
    lbl.textContent = active.length + " active · " + Math.round(avg) + "%";
    fill.style.width = avg.toFixed(1) + "%";
  }

  function renderDownloadDrawer() {
    var body = document.getElementById("download-drawer-body");
    if (!body) return;
    if (!state.downloads.length) {
      body.innerHTML = '<div class="dd-empty">No active or recent transfers.</div>';
      return;
    }
    var html = "";
    for (var i = 0; i < state.downloads.length; i++) {
      var d = state.downloads[i];
      var pct = Math.round(d.progress);
      html += '<div class="dd-row">'
        + '<div class="dd-row-top">'
        + '<span class="dd-row-name">' + escapeHtml(d.title) + '</span>'
        + '<span class="dd-row-pct mono tabular">' + pct + '%</span>'
        + '</div>'
        + '<div class="dd-bar"><div class="dd-bar-fill' + (d.status === "done" ? " is-done" : "") + '" style="width:' + pct + '%"></div></div>'
        + '<div class="dd-row-meta mono tabular">'
        + '<span>' + (d.status === "done" ? "Completed" : "Fetching archive") + '</span>'
        + '<span>' + ((d.sizeMb * d.progress) / 100).toFixed(1) + ' / ' + d.sizeMb.toFixed(1) + ' MB</span>'
        + '</div>'
        + '</div>';
    }
    body.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     Airtight 6-Face CSS-3D Voxel Character Renderer
     ------------------------------------------------------------------------ */

  var skinImgCache = {};
  function loadSkinImage(url, cb) {
    if (skinImgCache[url] && skinImgCache[url].complete && skinImgCache[url].naturalWidth > 0) {
      cb(skinImgCache[url]);
      return;
    }
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      skinImgCache[url] = img;
      cb(img);
    };
    img.onerror = function () {
      var fallback = state.skins[0] && state.skins[0].dataUrl;
      if (fallback && fallback !== url) {
        loadSkinImage(fallback, cb);
      }
    };
    img.src = url;
  }

  function makeFaceCanvas(face, fw, fh) {
    var cv = document.createElement("canvas");
    cv.width = fw;
    cv.height = fh;
    cv.className = "sk-face " + face;
    cv.dataset.face = face;
    return cv;
  }

  function paintPartFaces(img, partEl, uvMap) {
    var isLegacy = img.height === 32;
    var canvases = partEl.querySelectorAll("canvas[data-uv]");
    for (var i = 0; i < canvases.length; i++) {
      var cv = canvases[i];
      var key = cv.dataset.uv;
      var spec = uvMap[key];
      if (!spec) continue;
      var ctx = cv.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (spec.outer && isLegacy && spec.layer !== "hat") {
        continue;
      }
      ctx.drawImage(img, spec.x, spec.y, spec.w, spec.h, 0, 0, cv.width, cv.height);
    }
  }

  function buildUvSpecs(arms) {
    var aw = arms === "slim" ? 3 : 4;
    function box(prefix, ox, oy, w, h, d, outer, layer) {
      var m = {};
      m[prefix + "-front"]  = { x: ox + d,             y: oy + d, w: w, h: h, outer: outer, layer: layer };
      m[prefix + "-back"]   = { x: ox + d + w + d,     y: oy + d, w: w, h: h, outer: outer, layer: layer };
      m[prefix + "-right"]  = { x: ox,                 y: oy + d, w: d, h: h, outer: outer, layer: layer };
      m[prefix + "-left"]   = { x: ox + d + w,         y: oy + d, w: d, h: h, outer: outer, layer: layer };
      m[prefix + "-top"]    = { x: ox + d,             y: oy,     w: w, h: d, outer: outer, layer: layer };
      m[prefix + "-bottom"] = { x: ox + d + w,         y: oy,     w: w, h: d, outer: outer, layer: layer };
      return m;
    }

    var map = {};
    var groups = [
      box("head",      0,  0, 8,  8, 8, false, null),
      box("hat",      32,  0, 8,  8, 8, true,  "hat"),
      box("torso",    16, 16, 8, 12, 4, false, null),
      box("jacket",   16, 32, 8, 12, 4, true,  "jacket"),
      box("rarm",     40, 16, aw, 12, 4, false, null),
      box("rsleeve",  40, 32, aw, 12, 4, true,  "sleeves"),
      box("larm",     32, 48, aw, 12, 4, false, null),
      box("lsleeve",  48, 48, aw, 12, 4, true,  "sleeves"),
      box("rleg",      0, 16, 4, 12, 4, false, null),
      box("rpants",    0, 32, 4, 12, 4, true,  "pants"),
      box("lleg",     16, 48, 4, 12, 4, false, null),
      box("lpants",    0, 48, 4, 12, 4, true,  "pants")
    ];
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      for (var k in g) {
        if (Object.prototype.hasOwnProperty.call(g, k)) map[k] = g[k];
      }
    }
    return map;
  }

  function createCube(prefix, w, h, d, grow, layerName) {
    var cube = document.createElement("div");
    cube.className = "sk-cube" + (layerName ? " sk-outer" : "");
    var effW = layerName ? w + grow * 2 : w;
    var effH = layerName ? h + grow * 2 : h;
    var effD = layerName ? d + grow * 2 : d;
    cube.style.setProperty("--w", String(effW));
    cube.style.setProperty("--h", String(effH));
    cube.style.setProperty("--d", String(effD));
    if (layerName) {
      cube.style.setProperty("--grow", String(grow));
      cube.setAttribute("data-layer", layerName);
    }

    var faces = [
      ["front", w, h],
      ["back", w, h],
      ["right", d, h],
      ["left", d, h],
      ["top", w, d],
      ["bottom", w, d]
    ];
    for (var i = 0; i < faces.length; i++) {
      var f = makeFaceCanvas(faces[i][0], faces[i][1], faces[i][2]);
      f.dataset.uv = prefix + "-" + faces[i][0];
      cube.appendChild(f);
    }
    return cube;
  }

  function renderVoxelCharacter(mountEl, options) {
    if (!mountEl) return null;
    options = options || {};
    var worn = getWornSkin();
    var skinUrl = options.skinUrl || (worn && worn.dataUrl) || "";
    var pose = options.pose || state.skinPose || "idle";
    var scale = Number(options.scale) || 6;
    var arms = options.arms || (worn && worn.arms) || "classic";
    var aw = arms === "slim" ? 3 : 4;
    var layers = Object.assign({ hat: true, jacket: true, sleeves: true, pants: true }, state.skinLayers, options.layers || {});
    var yaw = typeof options.yaw === "number" ? options.yaw : -24;
    var pitch = typeof options.pitch === "number" ? options.pitch : -6;
    var zoom = typeof options.zoom === "number" ? options.zoom : 1;

    mountEl.innerHTML = "";
    var viewport = document.createElement("div");
    viewport.className = "sk-viewport";

    var rig = document.createElement("div");
    rig.className = "sk-rig";
    rig.setAttribute("data-pose", pose);
    rig.style.setProperty("--s", scale + "px");
    rig.style.setProperty("--arm-w", String(aw));
    rig.style.setProperty("--yaw", yaw + "deg");
    rig.style.setProperty("--pitch", pitch + "deg");
    rig.style.setProperty("--zoom", String(zoom));

    var pivot = document.createElement("div");
    pivot.className = "sk-body-pivot";

    function addPart(cls, baseArgs, outerArgs) {
      var p = document.createElement("div");
      p.className = "sk-part " + cls;
      p.appendChild(createCube(baseArgs[0], baseArgs[1], baseArgs[2], baseArgs[3], 0, null));
      var outer = createCube(outerArgs[0], outerArgs[1], outerArgs[2], outerArgs[3], outerArgs[4], outerArgs[5]);
      if (!layers[outerArgs[5]]) outer.classList.add("is-hidden");
      p.appendChild(outer);
      pivot.appendChild(p);
    }

    addPart("sk-head",  ["head",  8,  8, 8], ["hat",     8,  8, 8, 0.35, "hat"]);
    addPart("sk-torso", ["torso", 8, 12, 4], ["jacket",  8, 12, 4, 0.25, "jacket"]);
    addPart("sk-arm-r", ["rarm",  aw, 12, 4], ["rsleeve", aw, 12, 4, 0.25, "sleeves"]);
    addPart("sk-arm-l", ["larm",  aw, 12, 4], ["lsleeve", aw, 12, 4, 0.25, "sleeves"]);
    addPart("sk-leg-r", ["rleg",  4, 12, 4], ["rpants",  4, 12, 4, 0.25, "pants"]);
    addPart("sk-leg-l", ["lleg",  4, 12, 4], ["lpants",  4, 12, 4, 0.25, "pants"]);

    rig.appendChild(pivot);
    viewport.appendChild(rig);
    mountEl.appendChild(viewport);

    var currentArms = arms;
    var currentUrl = skinUrl;
    if (currentUrl) {
      loadSkinImage(currentUrl, function (img) {
        paintPartFaces(img, rig, buildUvSpecs(currentArms));
      });
    }

    return {
      rig: rig,
      setRotation: function (nextYaw, nextPitch, smooth) {
        if (smooth) rig.classList.add("is-smooth");
        else rig.classList.remove("is-smooth");
        if (typeof nextYaw === "number") rig.style.setProperty("--yaw", nextYaw + "deg");
        if (typeof nextPitch === "number") rig.style.setProperty("--pitch", nextPitch + "deg");
      },
      setZoom: function (nextZoom) {
        rig.style.setProperty("--zoom", String(nextZoom));
      },
      setPose: function (nextPose) {
        rig.setAttribute("data-pose", nextPose || "idle");
      },
      setScale: function (nextScale) {
        rig.style.setProperty("--s", (Number(nextScale) || 6) + "px");
      },
      setLayers: function (nextLayers) {
        var nodes = rig.querySelectorAll("[data-layer]");
        for (var i = 0; i < nodes.length; i++) {
          var key = nodes[i].getAttribute("data-layer");
          if (Object.prototype.hasOwnProperty.call(nextLayers, key)) {
            nodes[i].classList.toggle("is-hidden", !nextLayers[key]);
          }
        }
      },
      setSkin: function (nextUrl, nextArms) {
        currentUrl = nextUrl;
        if (nextArms && nextArms !== currentArms) {
          return renderVoxelCharacter(mountEl, {
            skinUrl: nextUrl,
            arms: nextArms,
            pose: rig.getAttribute("data-pose"),
            scale: parseFloat(rig.style.getPropertyValue("--s")) || scale,
            layers: nextLayersFromRig(rig),
            yaw: parseFloat(rig.style.getPropertyValue("--yaw")) || -24,
            pitch: parseFloat(rig.style.getPropertyValue("--pitch")) || -6,
            zoom: parseFloat(rig.style.getPropertyValue("--zoom")) || 1
          });
        }
        loadSkinImage(nextUrl, function (img) {
          paintPartFaces(img, rig, buildUvSpecs(currentArms));
        });
        return this;
      }
    };
  }

  function nextLayersFromRig(rig) {
    var obj = { hat: true, jacket: true, sleeves: true, pants: true };
    var nodes = rig.querySelectorAll("[data-layer]");
    for (var i = 0; i < nodes.length; i++) {
      obj[nodes[i].getAttribute("data-layer")] = !nodes[i].classList.contains("is-hidden");
    }
    return obj;
  }

  /* ------------------------------------------------------------------------
     2D Dock Skin Face Avatar
     ------------------------------------------------------------------------ */

  function renderDockAvatar() {
    var cv = document.getElementById("dock-avatar-canvas");
    if (!cv) return;
    var skin = getWornSkin();
    if (!skin || !skin.dataUrl) return;
    loadSkinImage(skin.dataUrl, function (img) {
      var ctx = cv.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 8, 8);
      ctx.drawImage(img, 8, 8, 8, 8, 0, 0, 8, 8);
      ctx.drawImage(img, 40, 8, 8, 8, 0, 0, 8, 8);
    });
  }

  /* ------------------------------------------------------------------------
     Modals (accounts, updater, whatsnew, new-instance)
     ------------------------------------------------------------------------ */

  var updaterState = {
    phase: "ready", // ready | downloading | paused | done | cancelled
    progress: 0,
    timer: null
  };

  function closeModal() {
    var host = document.getElementById("modal-host");
    if (!host) return;
    host.hidden = true;
    host.innerHTML = "";
    if (updaterState.timer) {
      window.clearInterval(updaterState.timer);
      updaterState.timer = null;
    }
  }

  function openModal(id) {
    var host = document.getElementById("modal-host");
    if (!host) return;
    if (id === "accounts") renderAccountsModal(host);
    else if (id === "updater") renderUpdaterModal(host);
    else if (id === "whatsnew") renderWhatsNewModal(host);
    else if (id === "add-mod") renderAddModModal(host);
    else return;
    host.hidden = false;

    var backdrop = host.querySelector(".modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) closeModal();
      });
    }
    var closeBtns = host.querySelectorAll("[data-modal-close]");
    for (var i = 0; i < closeBtns.length; i++) {
      closeBtns[i].addEventListener("click", closeModal);
    }
  }

  function modalCloseSvg() {
    return '<svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"><path d="M2.2 2.2l7.6 7.6M9.8 2.2l-7.6 7.6"/></svg>';
  }

  function renderAccountsModal(host) {
    var addMode = "microsoft";
    function paint() {
      var rows = state.accounts.map(function (acc) {
        var isCurrent = acc.id === state.activeAccount;
        var badge = acc.mode === "microsoft" ? "MS" : (acc.mode === "tlauncher" ? "TL" : "OF");
        return '<div class="acct-row">'
          + '<div class="acct-row-left">'
          + '<span class="acct-badge">' + badge + '</span>'
          + '<div>'
          + '<div class="acct-name">' + escapeHtml(acc.username) + '</div>'
          + '<div class="acct-meta">' + escapeHtml(acc.modeLabel) + ' · ' + escapeHtml(acc.status) + '</div>'
          + '</div>'
          + '</div>'
          + (isCurrent
            ? '<span class="mono" style="font-size:11px;color:var(--green);">Active</span>'
            : '<button class="btn-secondary btn-xs" type="button" data-use-acc="' + escapeHtml(acc.id) + '">Use</button>')
          + '</div>';
      }).join("");

      host.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Manage Accounts">'
        + '<div class="modal-head">'
        + '<div><span class="modal-kicker">Identity & Auth</span><h2 class="modal-title">Accounts</h2></div>'
        + '<button class="tb-icon-btn" type="button" data-modal-close aria-label="Close">' + modalCloseSvg() + '</button>'
        + '</div>'
        + '<div class="modal-body">'
        + '<div class="acct-list">' + rows + '</div>'
        + '<div>'
        + '<div class="acct-mode-tabs">'
        + '<button type="button" class="acct-mode-tab' + (addMode === "microsoft" ? " is-active" : "") + '" data-acc-mode="microsoft">Microsoft</button>'
        + '<button type="button" class="acct-mode-tab' + (addMode === "tlauncher" ? " is-active" : "") + '" data-acc-mode="tlauncher">TLauncher</button>'
        + '<button type="button" class="acct-mode-tab' + (addMode === "offline" ? " is-active" : "") + '" data-acc-mode="offline">Offline</button>'
        + '</div>'
        + '<form id="acct-add-form" class="acct-add-form" style="margin-top:12px;">'
        + '<div class="field-group">'
        + '<label class="field-label" for="acct-name-input">' + (addMode === "microsoft" ? "Xbox / Minecraft Gamertag" : addMode === "tlauncher" ? "Ely.by / TLauncher Username" : "Offline Username") + '</label>'
        + '<input id="acct-name-input" class="field-input" type="text" placeholder="Enter username" maxlength="16" required>'
        + '</div>'
        + '<button class="btn-primary" type="submit">Add Account</button>'
        + '</form>'
        + '</div>'
        + '</div>'
        + '<div class="modal-foot"><button class="btn-secondary" type="button" data-modal-close>Done</button></div>'
        + '</div></div>';

      var backdrop = host.querySelector(".modal-backdrop");
      backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) closeModal(); });
      host.querySelectorAll("[data-modal-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
      host.querySelectorAll("[data-use-acc]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.activeAccount = b.getAttribute("data-use-acc");
          var active = getActiveAccount();
          syncDockAccount();
          log("AUTH", "Switched active account to " + (active ? active.username : "unknown") + ".");
          toast("Signed in as " + (active ? active.username : ""));
          emit("account", active);
          paint();
        });
      });
      host.querySelectorAll("[data-acc-mode]").forEach(function (tab) {
        tab.addEventListener("click", function () {
          addMode = tab.getAttribute("data-acc-mode");
          paint();
        });
      });
      var form = host.querySelector("#acct-add-form");
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var input = host.querySelector("#acct-name-input");
        var name = input ? input.value.trim() : "";
        if (!name) return;
        var modeLabel = addMode === "microsoft" ? "Microsoft Account" : (addMode === "tlauncher" ? "TLauncher Ely.by" : "Offline Profile");
        var acc = {
          id: uid("acc"),
          username: name,
          mode: addMode,
          modeLabel: modeLabel,
          uuid: uid("uuid"),
          status: addMode === "offline" ? "LAN / testing only" : "Verified session"
        };
        state.accounts.push(acc);
        state.activeAccount = acc.id;
        syncDockAccount();
        log("AUTH", "Added " + modeLabel + ": " + acc.username + ".");
        toast("Added account: " + acc.username);
        emit("account", acc);
        paint();
      });
    }
    paint();
  }

  function renderUpdaterModal(host) {
    function startTick() {
      if (updaterState.timer) window.clearInterval(updaterState.timer);
      updaterState.timer = window.setInterval(function () {
        if (updaterState.phase !== "downloading") return;
        updaterState.progress = Math.min(100, updaterState.progress + 5.5 + Math.random() * 4);
        if (updaterState.progress >= 100) {
          updaterState.phase = "done";
          window.clearInterval(updaterState.timer);
          updaterState.timer = null;
          log("SYNC", "Launcher update v0.7.1 staged and verified.");
          toast("Update v0.7.1 ready to restart");
        }
        paint();
      }, 220);
    }

    function paint() {
      var pct = Math.round(updaterState.progress);
      var statusText = updaterState.phase === "ready" ? "Update available: v0.7.1 (14.8 MB)"
        : updaterState.phase === "downloading" ? "Downloading UgeAppage-0.7.1-setup.exe"
        : updaterState.phase === "paused" ? "Download paused"
        : updaterState.phase === "cancelled" ? "Download cancelled"
        : "v0.7.1 staged — restart to apply";

      var actions = "";
      if (updaterState.phase === "ready" || updaterState.phase === "cancelled") {
        actions = '<button class="btn-primary" type="button" id="upd-start">Download Update</button>';
      } else if (updaterState.phase === "downloading") {
        actions = '<button class="btn-secondary" type="button" id="upd-pause">Pause</button>'
          + '<button class="btn-danger" type="button" id="upd-cancel">Cancel</button>';
      } else if (updaterState.phase === "paused") {
        actions = '<button class="btn-primary" type="button" id="upd-resume">Resume</button>'
          + '<button class="btn-danger" type="button" id="upd-cancel">Cancel</button>';
      } else if (updaterState.phase === "done") {
        actions = '<button class="btn-primary" type="button" id="upd-restart">Restart & Apply</button>';
      }

      host.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Launcher Updates">'
        + '<div class="modal-head">'
        + '<div><span class="modal-kicker">Launcher Channel · Stable</span><h2 class="modal-title">Software Update</h2></div>'
        + '<button class="tb-icon-btn" type="button" data-modal-close aria-label="Close">' + modalCloseSvg() + '</button>'
        + '</div>'
        + '<div class="modal-body">'
        + '<div class="upd-stats"><span>' + escapeHtml(statusText) + '</span><span class="mono tabular">' + pct + '%</span></div>'
        + '<div class="upd-progress-bar"><div class="upd-progress-fill" style="width:' + pct + '%"></div></div>'
        + '<div class="upd-notes">'
        + '<strong style="color:var(--cream);">Included in v0.7.1</strong>'
        + '<ul>'
        + '<li>Tightened WebView2 startup time and idle memory footprint.</li>'
        + '<li>Fixed 64×32 legacy skin sleeve mirroring on CustomSkinLoader sync.</li>'
        + '<li>Added Bedrock :19132 quick-copy telemetry on the Season IV portal.</li>'
        + '</ul>'
        + '</div>'
        + '</div>'
        + '<div class="modal-foot"><button class="btn-ghost" type="button" data-modal-close>Close</button>' + actions + '</div>'
        + '</div></div>';

      var backdrop = host.querySelector(".modal-backdrop");
      backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) closeModal(); });
      host.querySelectorAll("[data-modal-close]").forEach(function (b) { b.addEventListener("click", closeModal); });

      var btnStart = host.querySelector("#upd-start");
      var btnPause = host.querySelector("#upd-pause");
      var btnResume = host.querySelector("#upd-resume");
      var btnCancel = host.querySelector("#upd-cancel");
      var btnRestart = host.querySelector("#upd-restart");

      if (btnStart) btnStart.addEventListener("click", function () {
        updaterState.phase = "downloading";
        updaterState.progress = Math.max(4, updaterState.progress);
        log("SYNC", "Started launcher update download v0.7.1.");
        startTick();
        paint();
      });
      if (btnPause) btnPause.addEventListener("click", function () {
        updaterState.phase = "paused";
        log("SYNC", "Paused launcher update download.");
        paint();
      });
      if (btnResume) btnResume.addEventListener("click", function () {
        updaterState.phase = "downloading";
        log("SYNC", "Resumed launcher update download.");
        startTick();
        paint();
      });
      if (btnCancel) btnCancel.addEventListener("click", function () {
        updaterState.phase = "cancelled";
        updaterState.progress = 0;
        if (updaterState.timer) {
          window.clearInterval(updaterState.timer);
          updaterState.timer = null;
        }
        log("SYNC", "Cancelled launcher update download.");
        paint();
      });
      if (btnRestart) btnRestart.addEventListener("click", function () {
        toast("Restart simulation complete — running v0.7.1 preview");
        log("INFO", "Update restart triggered (demo mode).");
        closeModal();
      });
    }
    paint();
  }

  var ADD_MOD_CATALOG = [
    { name: "Mod Menu", author: "Prospector", version: "13.0.1", file: "modmenu-13.0.1.jar", category: "Mods", desc: "Adds a clean mods configuration screen in-game.", sizeMb: 0.9 },
    { name: "AppleSkin", author: "squeek502", version: "3.0.6", file: "appleskin-fabric-mc1.21.3-3.0.6.jar", category: "Mods", desc: "Shows saturation and hunger values on the HUD.", sizeMb: 0.2 },
    { name: "Jade", author: "Snownee", version: "17.2.2", file: "Jade-1.21.4-Fabric-17.2.2.jar", category: "Mods", desc: "Lightweight tooltip showing what block or entity you look at.", sizeMb: 0.7 },
    { name: "Zoomify", author: "isXander", version: "2.14.2", file: "Zoomify-2.14.2+1.21.3.jar", category: "Mods", desc: "Smooth, customizable spyglass-style zoom.", sizeMb: 1.4 },
    { name: "Entity Culling", author: "tr7zw", version: "1.7.2", file: "entityculling-fabric-1.7.2-mc1.21.4.jar", category: "Mods", desc: "Skips rendering hidden entities and block entities.", sizeMb: 0.3 },
    { name: "FerriteCore", author: "malte0811", version: "7.1.1", file: "ferritecore-7.1.1-fabric.jar", category: "Mods", desc: "Reduces Minecraft memory usage significantly.", sizeMb: 0.1 },
    { name: "Continuity", author: "PepperCode1", version: "3.0.0", file: "continuity-3.0.0+1.21.4.jar", category: "Mods", desc: "Connected textures for glass, sandstone, and bookshelves.", sizeMb: 0.8 },
    { name: "MakeUp - Ultra Fast", author: "XavierFST", version: "9.1a", file: "MakeUp-UltraFast-9.1a.zip", category: "Shaders", desc: "High-FPS shaders tuned for survival gameplay.", sizeMb: 0.5 },
    { name: "Fresh Animations", author: "FreshLX", version: "1.9.3", file: "FreshAnimations_v1.9.3.zip", category: "Resource Packs", desc: "Dynamic mob animations with expressive movement.", sizeMb: 1.1 }
  ];

  function renderAddModModal(host) {
    var query = "";
    var inst = getInstance(state.defaultInstanceId);

    function isInstalled(item) {
      var list = (inst && inst.mods) || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].name.toLowerCase() === item.name.toLowerCase() || list[i].file === item.file) return true;
      }
      return false;
    }

    function paint() {
      var q = query.trim().toLowerCase();
      var matches = ADD_MOD_CATALOG.filter(function (item) {
        if (!q) return true;
        return (item.name + " " + item.author + " " + item.category + " " + item.desc).toLowerCase().indexOf(q) !== -1;
      });

      var rows = matches.map(function (item, idx) {
        var installed = isInstalled(item);
        return '<div class="addmod-row">'
          + '<div class="addmod-info">'
          + '<div class="addmod-title-line">'
          + '<strong class="addmod-name">' + escapeHtml(item.name) + '</strong>'
          + '<span class="addmod-cat">' + escapeHtml(item.category) + '</span>'
          + '<span class="addmod-ver mono">v' + escapeHtml(item.version) + '</span>'
          + '</div>'
          + '<div class="addmod-desc">' + escapeHtml(item.desc) + ' · ' + escapeHtml(item.author) + '</div>'
          + '</div>'
          + (installed
            ? '<span class="mono addmod-done">Installed</span>'
            : '<button class="btn-primary btn-xs" type="button" data-install-idx="' + idx + '">Install</button>')
          + '</div>';
      }).join("");

      host.innerHTML = '<div class="modal-backdrop"><div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Add Mod">'
        + '<div class="modal-head">'
        + '<div><span class="modal-kicker">Season IV · Fabric 1.21.4</span><h2 class="modal-title">Add Mod or Pack</h2></div>'
        + '<button class="tb-icon-btn" type="button" data-modal-close aria-label="Close">' + modalCloseSvg() + '</button>'
        + '</div>'
        + '<div class="modal-body">'
        + '<div class="addmod-toolbar">'
        + '<input id="addmod-search" class="field-input" type="search" placeholder="Search curated Fabric 1.21.4 addons..." value="' + escapeHtml(query) + '">'
        + '<label class="btn-secondary btn-xs addmod-import" for="addmod-file-input">Import .jar / .zip<input id="addmod-file-input" type="file" accept=".jar,.zip" hidden></label>'
        + '</div>'
        + '<div class="addmod-list">' + (rows || '<div class="addmod-empty">No addons match your search.</div>') + '</div>'
        + '</div>'
        + '<div class="modal-foot"><button class="btn-secondary" type="button" data-modal-close>Done</button></div>'
        + '</div></div>';

      var backdrop = host.querySelector(".modal-backdrop");
      backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) closeModal(); });
      host.querySelectorAll("[data-modal-close]").forEach(function (b) { b.addEventListener("click", closeModal); });

      var searchEl = host.querySelector("#addmod-search");
      if (searchEl) {
        searchEl.addEventListener("input", function () {
          var pos = searchEl.selectionStart;
          query = searchEl.value;
          paint();
          var next = host.querySelector("#addmod-search");
          if (next) {
            next.focus();
            try { next.setSelectionRange(pos, pos); } catch (err) {}
          }
        });
      }

      var fileEl = host.querySelector("#addmod-file-input");
      if (fileEl) {
        fileEl.addEventListener("change", function () {
          var file = fileEl.files && fileEl.files[0];
          if (!file) return;
          var isZip = /\.zip$/i.test(file.name);
          var cleanName = file.name.replace(/\.(jar|zip)$/i, "").replace(/[_-]+/g, " ").trim() || file.name;
          addMod(inst.id, {
            name: cleanName,
            file: file.name,
            author: "Local Import",
            version: "local",
            category: isZip ? "Resource Packs" : "Mods",
            enabled: true
          });
          fileEl.value = "";
          paint();
        });
      }

      host.querySelectorAll("[data-install-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var item = matches[parseInt(btn.getAttribute("data-install-idx"), 10)];
          if (!item) return;
          btn.disabled = true;
          btn.textContent = "Queued…";
          enqueueDownload(item.name + " (" + item.version + ")", item.sizeMb, function () {
            addMod(inst.id, {
              name: item.name,
              file: item.file,
              author: item.author,
              version: item.version,
              category: item.category,
              enabled: true
            });
            if (!host.hidden && host.querySelector(".addmod-list")) paint();
          });
        });
      });
    }

    paint();
  }

  function renderWhatsNewModal(host) {
    host.innerHTML = '<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Release Notes">'
      + '<div class="modal-head">'
      + '<div><span class="modal-kicker">Changelog</span><h2 class="modal-title">v0.7.0 — Season IV Edition</h2></div>'
      + '<button class="tb-icon-btn" type="button" data-modal-close aria-label="Close">' + modalCloseSvg() + '</button>'
      + '</div>'
      + '<div class="modal-body">'
      + '<div class="hairline-row"><div><strong style="color:var(--cream-bright);">Focused Play Screen</strong><div style="font-size:12.5px;color:var(--muted);">One-click Play dock, balanced Java/Bedrock/Voice/Whitelist info grid, and compact nation selector.</div></div></div>'
      + '<div class="hairline-row"><div><strong style="color:var(--cream-bright);">Four Elemental Nations</strong><div style="font-size:12.5px;color:var(--muted);">Selecting Aquaris, Stonefall, Ashland, or Skyborn shifts the accent theme and syncs your 3D character preset.</div></div></div>'
      + '<div class="hairline-row"><div><strong style="color:var(--cream-bright);">3D Skin Wardrobe</strong><div style="font-size:12.5px;color:var(--muted);">Interactive voxel preview with orbit controls, layer toggles, pose animations, and PNG import.</div></div></div>'
      + '<div class="hairline-row"><div><strong style="color:var(--cream-bright);">Optional Advanced Mode</strong><div style="font-size:12.5px;color:var(--muted);">Enable Advanced Mode in Settings to reveal the curated Modpack list and live Console telemetry.</div></div></div>'
      + '</div>'
      + '<div class="modal-foot"><button class="btn-secondary" type="button" data-modal-close>Close</button></div>'
      + '</div></div>';
  }

  function renderNewInstanceModal(host) {
    var selectedLoader = "fabric";
    var loaders = [
      { id: "fabric", code: "FB", label: "Fabric" },
      { id: "vanilla", code: "VN", label: "Vanilla" },
      { id: "forge", code: "FG", label: "Forge" },
      { id: "neoforge", code: "NF", label: "NeoForge" },
      { id: "quilt", code: "QT", label: "Quilt" }
    ];

    function paint() {
      var choices = loaders.map(function (l) {
        return '<button type="button" class="loader-choice' + (selectedLoader === l.id ? " is-active" : "") + '" data-loader="' + l.id + '">'
          + '<strong>' + l.code + '</strong><span>' + l.label + '</span></button>';
      }).join("");

      host.innerHTML = '<div class="modal-backdrop"><div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="New Instance">'
        + '<div class="modal-head">'
        + '<div><span class="modal-kicker">Instance Manager</span><h2 class="modal-title">Create Instance</h2></div>'
        + '<button class="tb-icon-btn" type="button" data-modal-close aria-label="Close">' + modalCloseSvg() + '</button>'
        + '</div>'
        + '<form id="new-inst-form">'
        + '<div class="modal-body">'
        + '<div class="field-group"><label class="field-label" for="ni-name">Instance Name</label><input id="ni-name" class="field-input" type="text" placeholder="e.g. Season 4 · Builders Profile" required></div>'
        + '<div class="field-group"><span class="field-label">Mod Loader</span><div class="loader-strip">' + choices + '</div></div>'
        + '<div class="field-group"><label class="field-label" for="ni-version">Minecraft Version</label>'
        + '<select id="ni-version" class="field-select">'
        + '<option value="1.21.4">1.21.4 (Season IV)</option>'
        + '<option value="1.21.1">1.21.1 (Season III)</option>'
        + '<option value="1.20.6">1.20.6 (Season II)</option>'
        + '<option value="1.20.4">1.20.4 (Season I)</option>'
        + '</select></div>'
        + '<div class="field-group"><label class="field-label" for="ni-notes">Notes (Optional)</label><textarea id="ni-notes" class="field-textarea" rows="2" placeholder="Pack purpose, shader choice, or server target"></textarea></div>'
        + '</div>'
        + '<div class="modal-foot"><button class="btn-ghost" type="button" data-modal-close>Cancel</button><button class="btn-primary" type="submit">Create Instance</button></div>'
        + '</form>'
        + '</div></div>';

      var backdrop = host.querySelector(".modal-backdrop");
      backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) closeModal(); });
      host.querySelectorAll("[data-modal-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
      host.querySelectorAll("[data-loader]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectedLoader = btn.getAttribute("data-loader");
          var curName = host.querySelector("#ni-name").value;
          var curVer = host.querySelector("#ni-version").value;
          var curNotes = host.querySelector("#ni-notes").value;
          paint();
          host.querySelector("#ni-name").value = curName;
          host.querySelector("#ni-version").value = curVer;
          host.querySelector("#ni-notes").value = curNotes;
        });
      });
      host.querySelector("#new-inst-form").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var name = host.querySelector("#ni-name").value.trim();
        var version = host.querySelector("#ni-version").value;
        var notes = host.querySelector("#ni-notes").value.trim();
        if (!name) return;
        createInstance({ name: name, loader: selectedLoader, version: version, notes: notes });
        closeModal();
        navigate("library");
      });
    }
    paint();
  }

  /* ------------------------------------------------------------------------
     Shell Sync & Live Server Polling (Graceful on file:/// and Offline)
     ------------------------------------------------------------------------ */

  function syncDockAccount() {
    var acc = getActiveAccount();
    var nameEl = document.getElementById("dock-account-name");
    var modeEl = document.getElementById("dock-account-mode");
    if (nameEl) nameEl.textContent = acc ? acc.username : "Guest";
    if (modeEl) modeEl.textContent = acc ? acc.modeLabel : "Not signed in";
    renderDockAvatar();
  }

  function syncDockInstances() {
    var sel = document.getElementById("dock-instance-select");
    if (!sel) return;
    sel.innerHTML = state.instances.map(function (inst) {
      var label = inst.name + " (" + inst.version + ")";
      return '<option value="' + escapeHtml(inst.id) + '"' + (inst.id === state.defaultInstanceId ? " selected" : "") + '>' + escapeHtml(label) + '</option>';
    }).join("");
  }

  function updateRailCounts() {
    var modCount = document.getElementById("rail-count-mods");
    var logCount = document.getElementById("rail-count-logs");
    var inst = getInstance(state.defaultInstanceId);
    if (modCount && inst && Array.isArray(inst.mods)) {
      var enabled = inst.mods.filter(function (m) { return m.enabled !== false; }).length;
      modCount.textContent = String(enabled);
    }
    if (logCount) logCount.textContent = String(state.logs.length);
  }

  function updateServerStatusUi() {
    var dot = document.getElementById("dock-status-dot");
    var count = document.getElementById("dock-server-count");
    if (dot) {
      dot.classList.toggle("is-online", !!state.serverStatus.online);
      dot.classList.toggle("is-offline", state.serverStatus.checked && !state.serverStatus.online);
    }
    if (count) {
      count.textContent = state.serverStatus.label;
    }
  }

  function pollServerStatus() {
    if (typeof fetch !== "function") return;
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timeoutId = controller ? window.setTimeout(function () { controller.abort(); }, 4500) : null;

    fetch("https://api.mcsrvstat.us/3/play.ugeappagesmp.online", {
      method: "GET",
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (timeoutId) window.clearTimeout(timeoutId);
        var isOnline = !!(data && data.online);
        var onlineCount = isOnline && data.players && typeof data.players.online === "number" ? data.players.online : 0;
        var maxCount = isOnline && data.players && typeof data.players.max === "number" ? data.players.max : 100;
        state.serverStatus = {
          online: isOnline,
          players: onlineCount,
          max: maxCount,
          version: (data && data.version) || "1.21.4",
          latency: null,
          checked: true,
          label: isOnline ? (onlineCount + " / " + maxCount + " online") : "Server offline"
        };
        updateServerStatusUi();
        emit("serverStatus", state.serverStatus);
      })
      .catch(function () {
        if (timeoutId) window.clearTimeout(timeoutId);
        state.serverStatus = {
          online: false,
          players: 0,
          max: 100,
          version: "1.21.4",
          latency: null,
          checked: true,
          label: "Offline · play.ugeappagesmp.online"
        };
        updateServerStatusUi();
        emit("serverStatus", state.serverStatus);
      });
  }

  function wireShellEvents() {
    // Left rail navigation
    document.querySelectorAll(".rail-item[data-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigate(btn.getAttribute("data-nav"));
      });
    });

    // Mobile / narrow toggle
    var navToggle = document.getElementById("btn-nav-toggle");
    var shell = document.getElementById("app-shell");
    if (navToggle && shell) {
      navToggle.addEventListener("click", function () {
        shell.classList.toggle("is-rail-expanded");
      });
    }

    // Dock pack pill always opens the Mod Manager
    var packBtn = document.getElementById("dock-pack-btn");
    if (packBtn) {
      packBtn.addEventListener("click", function () {
        navigate("modpack");
      });
    }

    // Titlebar modal triggers
    document.querySelectorAll("[data-open-modal]").forEach(function (el) {
      el.addEventListener("click", function () {
        openModal(el.getAttribute("data-open-modal"));
      });
    });

    // Native window control placeholders
    document.querySelectorAll("[data-win]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-win");
        if (act === "min") toast("Window minimize handled by Tauri shell");
        else if (act === "max") {
          if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(function () {
              toast("Window maximize handled by Tauri shell");
            });
          } else if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(function () {});
          }
        } else if (act === "close") {
          toast("Window close handled by Tauri shell");
        }
      });
    });

    // Dock launch button
    var launchBtn = document.getElementById("dock-launch-btn");
    if (launchBtn) {
      launchBtn.addEventListener("click", function () {
        launch(state.defaultInstanceId, "play.ugeappagesmp.online");
      });
    }

    // Queue drawer toggle
    var qBtn = document.getElementById("dock-queue-btn");
    var drawer = document.getElementById("download-drawer");
    var ddClose = document.getElementById("dd-close-btn");
    var ddClear = document.getElementById("dd-clear-btn");

    function setDrawer(open) {
      if (!drawer || !qBtn) return;
      drawer.hidden = !open;
      qBtn.setAttribute("aria-expanded", open ? "true" : "false");
      qBtn.classList.toggle("is-active", open);
    }

    if (qBtn && drawer) {
      qBtn.addEventListener("click", function () {
        setDrawer(drawer.hidden);
        renderDownloadDrawer();
      });
    }
    if (ddClose) ddClose.addEventListener("click", function () { setDrawer(false); });
    if (ddClear) ddClear.addEventListener("click", function () {
      state.downloads = state.downloads.filter(function (d) { return d.status === "downloading"; });
      renderDownloadDrawer();
      updateDockQueue();
    });

    // Keyboard escape closes modal or drawer
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape") return;
      var mh = document.getElementById("modal-host");
      if (mh && !mh.hidden) closeModal();
      else if (drawer && !drawer.hidden) setDrawer(false);
    });

    // Mark update dot gently after startup
    var updBtn = document.getElementById("tb-update-btn");
    if (updBtn && state.settings.autoCheckUpdates) {
      updBtn.classList.add("has-update");
    }
  }

  /* ------------------------------------------------------------------------
     Expose Public API Synchronously Before Other Defer Scripts Run
     ------------------------------------------------------------------------ */

  window.UgeApp = {
    NATIONS: NATIONS,
    SEASONS: SEASONS,
    state: state,
    on: on,
    emit: emit,
    navigate: navigate,
    setNation: setNation,
    launch: launch,
    enqueueDownload: enqueueDownload,
    createInstance: createInstance,
    setDefaultInstance: setDefaultInstance,
    selectInstance: selectInstance,
    addMod: addMod,
    removeMod: removeMod,
    toggleMod: toggleMod,
    addServer: addServer,
    removeServer: removeServer,
    openModal: openModal,
    closeModal: closeModal,
    setWornSkin: setWornSkin,
    addCustomSkin: addCustomSkin,
    getWornSkin: getWornSkin,
    renderVoxelCharacter: renderVoxelCharacter,
    updateSetting: updateSetting,
    log: log,
    toast: toast,
    copy: copy,
    escape: escapeHtml
  };

  // Initialize shell UI immediately (scripts are deferred so DOM is parsed)
  applyNationTheme(state.nation);
  syncDockAccount();
  syncAdvancedMode();
  updateRailCounts();
  updateDockQueue();
  renderDownloadDrawer();
  updateServerStatusUi();
  wireShellEvents();
  pollServerStatus();
})();
