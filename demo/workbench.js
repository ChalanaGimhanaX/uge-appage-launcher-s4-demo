/* ==========================================================================
   Uge Appage SMP Launcher — Workbench Views (workbench.js)
   Owns: #view-library, #view-browse, #view-skins, #view-settings, #view-logs
   Classic deferred script consuming window.UgeApp.
   ========================================================================== */
(function () {
  "use strict";

  var App = window.UgeApp;
  if (!App) {
    return;
  }

  /* ------------------------------------------------------------------------
     Inline 1.5px-Stroke SVG Icon Helper (No Emojis)
     ------------------------------------------------------------------------ */
  function svg(paths, size, strokeWidth) {
    var s = size || 15;
    var sw = strokeWidth || 1.5;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' + paths + "</svg>"
    );
  }

  var ICONS = {
    plus: svg('<path d="M12 5v14M5 12h14"/>', 14),
    play: svg('<path d="M7 5l12 7-12 7V5z"/>', 13),
    starOutline: svg('<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9L12 3.5z"/>', 14),
    starFill:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9L12 3.5z"/></svg>',
    search: svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', 14),
    trash: svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 001 1h8a1 1 0 001-1l1-13M9 7V4h6v3"/>', 14),
    folder: svg('<path d="M3 6h6l2 2h10v11a1 1 0 01-1 1H4a1 1 0 01-1-1V6z"/>', 14),
    file: svg('<path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8l-5-5z"/><path d="M14 3v5h5"/>', 14),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"/>', 13),
    check: svg('<path d="M5 12.5l4.2 4.2L19 7"/>', 13),
    download: svg('<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>', 14),
    upload: svg('<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>', 18),
    image: svg('<rect x="3" y="5" width="18" height="14" rx="1"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 15l-5-5L5 19"/>', 20),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>', 15),
    reset: svg('<path d="M3 12a9 9 0 103-6.7L3 8"/><path d="M3 3v5h5"/>', 18, 1.6),
    poseIdle: svg('<circle cx="12" cy="5.2" r="2.5"/><path d="M12 8v6.5M8.5 11h7M9.5 21l2.5-6.5 2.5 6.5"/>', 18, 1.6),
    poseWalk: svg('<circle cx="13" cy="5" r="2.4"/><path d="M12.2 7.6L11 13.8M8 11.2l3.8-1.6 3.7 2.2M7.8 21l3.2-7.2 3.8 3.2 1.2 4"/>', 18, 1.6),
    poseCheer: svg('<circle cx="12" cy="5.5" r="2.4"/><path d="M12 8.2v6.3M6.5 5.8L12 10.2l5.5-4.4M9 21l3-6.5 3 6.5"/>', 18, 1.6),
    poseWave: svg('<circle cx="11.5" cy="5.2" r="2.4"/><path d="M11.5 8v6.5M11.5 10.5L18 6.5M11.5 11l-4 2.8M9 21l2.5-6.5L14 21"/>', 18, 1.6),
    poseDance: svg('<circle cx="12" cy="5.2" r="2.4"/><path d="M12 7.8l-1.2 6.2M6.2 9.5l5 1.3 6.3-3.3M7.5 20.5l3.3-6.5 4.8 2.4-1.1 4.6"/>', 18, 1.6),
    external: svg('<path d="M14 5h5v5M19 5l-9 9M17 13v5a1 1 0 01-1 1H6a1 1 0 01-1-1V8a1 1 0 011-1h5"/>', 13),
    chevronLeft: svg('<path d="M15 6l-6 6 6 6"/>', 15),
    chevronRight: svg('<path d="M9 6l6 6-6 6"/>', 15),
    users: svg('<circle cx="9" cy="8" r="3"/><path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5M16 11a2.5 2.5 0 100-5M17.5 14.5c2 .5 3 2 3 4.5"/>', 14),
    refresh: svg('<path d="M20 12a8 8 0 11-2.3-5.6L20 9"/><path d="M20 4v5h-5"/>', 14)
  };

  /* ------------------------------------------------------------------------
     Constants & Seeded Catalog Data
     ------------------------------------------------------------------------ */
  var LOADER_CODES = {
    fabric: "FB",
    vanilla: "VN",
    forge: "FG",
    neoforge: "NF",
    quilt: "QT"
  };

  var DEFAULT_SCREENSHOTS = [
    {
      title: "Blackstone Sanctum · Nightfall",
      file: "halloween-22-44.webp",
      url: "./demo/assets/halloween-22-44.webp",
      res: "3840×2160",
      date: "2026-11-01"
    },
    {
      title: "Sanctum Courtyard · Lanterns",
      file: "halloween-23-04.webp",
      url: "./demo/assets/halloween-23-04.webp",
      res: "3840×2160",
      date: "2026-11-01"
    },
    {
      title: "Project Aether · Briefing Bay",
      file: "aether-bay.webp",
      url: "./demo/assets/aether-bay.webp",
      res: "2560×1440",
      date: "2026-09-18"
    },
    {
      title: "No Port City · Harbor View",
      file: "harbor-town.webp",
      url: "./demo/assets/harbor-town.webp",
      res: "1920×1080",
      date: "2026-06-04"
    }
  ];

  var DEFAULT_PACKS = {
    resourcePacks: [
      { name: "Faithful 32x", file: "Faithful-32x-1.21.4.zip", author: "Faithful Team", enabled: true },
      { name: "Fresh Animations", file: "FreshAnimations_v1.9.3.zip", author: "FreshLX", enabled: true },
      { name: "Stay True", file: "StayTrue_1.21.zip", author: "haimcyfly", enabled: false }
    ],
    shaders: [
      { name: "Complementary Reimagined", file: "ComplementaryReimagined_r5.4.zip", author: "EminGT", enabled: true },
      { name: "BSL Shaders", file: "BSL_v8.4.zip", author: "CaptTatsu", enabled: false },
      { name: "Photon", file: "photon_v1.0a.zip", author: "sixthsurge", enabled: false }
    ],
    dataPacks: [
      { name: "Terralith", file: "Terralith_1.21_v2.5.7.zip", author: "Stardust Labs", enabled: true },
      { name: "Structory", file: "Structory_1.21_v1.3.7.zip", author: "botanydev", enabled: true },
      { name: "Elemental Recipes S4", file: "uge-elemental-recipes.zip", author: "Uge Appage", enabled: true }
    ]
  };

  var DEFAULT_WORLDS = [
    { name: "Season 4 Local Test", folder: "season4_test", mode: "Survival · Seed -49201834", size: "184 MB", played: "Today, 11:42" },
    { name: "Aquaris Harbor Build", folder: "aquaris_harbor", mode: "Creative · Superflat", size: "62 MB", played: "Yesterday" },
    { name: "Elemental Arena Draft", folder: "arena_draft", mode: "Adventure · Void", size: "29 MB", played: "Dec 24" }
  ];

  var BROWSE_CATALOG = [
    /* Modrinth — Mods */
    { id: "mr-sodium", source: "modrinth", cat: "mods", code: "SO", accent: "#39d98a", title: "Sodium", author: "jellysquid3", version: "0.6.5", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 58400000, updated: 99, sizeMb: 1.4, file: "sodium-fabric-0.6.5+mc1.21.4.jar", desc: "Modern rendering engine replacement that raises frame rates and trims micro-stutter." },
    { id: "mr-lithium", source: "modrinth", cat: "mods", code: "LI", accent: "#77dfff", title: "Lithium", author: "jellysquid3", version: "0.14.6", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 34200000, updated: 95, sizeMb: 0.9, file: "lithium-fabric-0.14.6+mc1.21.4.jar", desc: "No-compromises game logic optimization for physics, AI, and chunk ticking." },
    { id: "mr-iris", source: "modrinth", cat: "mods", code: "IR", accent: "#e6b34c", title: "Iris Shaders", author: "coderbot", version: "1.8.4", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 41600000, updated: 98, sizeMb: 2.8, file: "iris-fabric-1.8.4+mc1.21.4.jar", desc: "Fast shader loader compatible with Sodium and OptiFine shader packs." },
    { id: "mr-svc", source: "modrinth", cat: "mods", code: "VC", accent: "#20c979", title: "Simple Voice Chat", author: "henkelmax", version: "2.5.26", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 29100000, updated: 97, sizeMb: 5.2, file: "voicechat-fabric-1.21.4-2.5.26.jar", desc: "Working proximity voice chat required for Season 4 nation diplomacy and events." },
    { id: "mr-modmenu", source: "modrinth", cat: "mods", code: "MM", accent: "#e7bd80", title: "Mod Menu", author: "Prospector", version: "13.0.0", loaders: ["fabric", "quilt"], mc: "1.21.4", downloads: 38900000, updated: 93, sizeMb: 0.7, file: "modmenu-13.0.0.jar", desc: "Clean in-game screen for browsing installed Fabric mods and configuration menus." },
    { id: "mr-csl", source: "modrinth", cat: "mods", code: "CS", accent: "#77dfff", title: "CustomSkinLoader", author: "xfl03", version: "14.21", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 12400000, updated: 90, sizeMb: 1.6, file: "CustomSkinLoader_Fabric-14.21.jar", desc: "Loads custom local, TLauncher, and server-synced skins including slim and HD capes." },
    { id: "mr-dh", source: "modrinth", cat: "mods", code: "DH", accent: "#e5f5ff", title: "Distant Horizons", author: "James_Seibel", version: "2.2.1", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 14700000, updated: 91, sizeMb: 12.4, file: "DistantHorizons-2.2.1-a-1.21.4.jar", desc: "Level-of-detail renderer allowing long sightlines across nation capitals and harbors." },
    { id: "mr-cull", source: "modrinth", cat: "mods", code: "EC", accent: "#78e08f", title: "Entity Culling", author: "tr7zw", version: "1.7.2", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 27800000, updated: 88, sizeMb: 0.5, file: "entityculling-fabric-1.7.2-mc1.21.4.jar", desc: "Skips rendering entities and block entities hidden behind solid walls." },

    /* Modrinth — Modpacks */
    { id: "mr-fo", source: "modrinth", cat: "modpacks", code: "FO", accent: "#20c979", title: "Fabulously Optimized", author: "robotkoer", version: "6.2.0", loaders: ["fabric"], mc: "1.21.4", downloads: 16200000, updated: 96, sizeMb: 28.6, file: "FabulouslyOptimized-6.2.0.mrpack", desc: "Performance-first Fabric base pack with shader, zoom, and connected texture parity." },
    { id: "mr-s4pack", source: "modrinth", cat: "modpacks", code: "S4", accent: "#77dfff", title: "Uge Appage Elemental Base", author: "Uge Appage", version: "4.0.2", loaders: ["fabric"], mc: "1.21.4", downloads: 4280, updated: 100, sizeMb: 42.1, file: "uge-season4-elemental-4.0.2.mrpack", desc: "Recommended client bundle for Season 4 with voice chat, CustomSkinLoader, and Sodium." },
    { id: "mr-sop", source: "modrinth", cat: "modpacks", code: "SP", accent: "#e7bd80", title: "Simply Optimized", author: "hyperion", version: "1.21.4-2", loaders: ["fabric"], mc: "1.21.4", downloads: 4900000, updated: 86, sizeMb: 18.4, file: "SimplyOptimized-1.21.4.mrpack", desc: "Minimalist tuning pack focused strictly on frametime consistency and low memory use." },

    /* Modrinth — Shaders */
    { id: "mr-comp", source: "modrinth", cat: "shaders", code: "CR", accent: "#ff9a61", title: "Complementary Reimagined", author: "EminGT", version: "r5.4", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 21500000, updated: 99, sizeMb: 0.6, file: "ComplementaryReimagined_r5.4.zip", desc: "Balanced lighting that preserves Minecraft atmosphere across ocean cities and lava keeps." },
    { id: "mr-bsl", source: "modrinth", cat: "shaders", code: "BS", accent: "#e6b34c", title: "BSL Shaders", author: "CaptTatsu", version: "8.4", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 19300000, updated: 94, sizeMb: 0.9, file: "BSL_v8.4.zip", desc: "Soft sunlit haze, crisp water reflections, and customizable bloom presets." },
    { id: "mr-photon", source: "modrinth", cat: "shaders", code: "PH", accent: "#77dfff", title: "Photon", author: "sixthsurge", version: "1.0a", loaders: ["fabric", "neoforge"], mc: "1.21.4", downloads: 2800000, updated: 92, sizeMb: 1.1, file: "photon_v1.0a.zip", desc: "Clean atmospheric scattering and volumetric clouds suited to Skyborn spires." },

    /* Modrinth — Resource Packs */
    { id: "mr-fresh", source: "modrinth", cat: "resourcePacks", code: "FA", accent: "#78e08f", title: "Fresh Animations", author: "FreshLX", version: "1.9.3", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 26700000, updated: 96, sizeMb: 1.3, file: "FreshAnimations_v1.9.3.zip", desc: "Fluid mob walk cycles, blinking eyes, and subtle idle motion without leaving vanilla style." },
    { id: "mr-faithful", source: "modrinth", cat: "resourcePacks", code: "F3", accent: "#e7bd80", title: "Faithful 32x", author: "Faithful Team", version: "1.21.4", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 11200000, updated: 94, sizeMb: 14.2, file: "Faithful-32x-1.21.4.zip", desc: "Hand-redrawn double-resolution textures faithful to the original block palette." },
    { id: "mr-mandala", source: "modrinth", cat: "resourcePacks", code: "MD", accent: "#e6b34c", title: "Mandala's GUI Dark", author: "CesarZorak", version: "4.6", loaders: ["vanilla", "fabric"], mc: "1.21.4", downloads: 3600000, updated: 87, sizeMb: 2.1, file: "MandalasGUI_Dark_4.6.zip", desc: "Low-glare charcoal container and inventory frames with legible gold accents." },

    /* Modrinth — Data Packs */
    { id: "mr-terralith", source: "modrinth", cat: "dataPacks", code: "TL", accent: "#78e08f", title: "Terralith", author: "Stardust Labs", version: "2.5.7", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 18400000, updated: 95, sizeMb: 3.2, file: "Terralith_1.21_v2.5.7.zip", desc: "Overworld biome expansion built solely with vanilla blocks and dramatic elevation." },
    { id: "mr-incendium", source: "modrinth", cat: "dataPacks", code: "IN", accent: "#ff9a61", title: "Incendium", author: "Stardust Labs", version: "5.4.3", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 9400000, updated: 89, sizeMb: 4.5, file: "Incendium_1.21_v5.4.3.zip", desc: "Nether biomes, fortresses, and volcanic structures matching Ashland expeditions." },
    { id: "mr-structory", source: "modrinth", cat: "dataPacks", code: "ST", accent: "#e7bd80", title: "Structory", author: "botanydev", version: "1.3.7", loaders: ["vanilla", "fabric"], mc: "1.21.4", downloads: 6800000, updated: 91, sizeMb: 1.9, file: "Structory_1.21_v1.3.7.zip", desc: "Weathered ruins, fire towers, and cliffside shrines scattered across survival worlds." },

    /* CurseForge — Mods */
    { id: "cf-jei", source: "curseforge", cat: "mods", code: "JE", accent: "#e6b34c", title: "Just Enough Items", author: "mezz", version: "19.21.0", loaders: ["neoforge", "forge", "fabric"], mc: "1.21.4", downloads: 194000000, updated: 98, sizeMb: 1.5, file: "jei-1.21.4-19.21.0.jar", desc: "Fast recipe and ingredient lookup panel with crafting grid transfer." },
    { id: "cf-jmap", source: "curseforge", cat: "mods", code: "JM", accent: "#77dfff", title: "JourneyMap", author: "techbrew", version: "6.0.0", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 148000000, updated: 96, sizeMb: 7.4, file: "journeymap-1.21.4-6.0.0.jar", desc: "Real-time world mapping in-game with waypoints for harbors, citadels, and borders." },
    { id: "cf-create", source: "curseforge", cat: "mods", code: "CR", accent: "#e7bd80", title: "Create", author: "simibubi", version: "6.0.2", loaders: ["neoforge", "forge"], mc: "1.21.1", downloads: 112000000, updated: 92, sizeMb: 19.2, file: "create-1.21.1-6.0.2.jar", desc: "Rotational engineering, contraptions, and kinetic workshops for industrial builds." },
    { id: "cf-appleskin", source: "curseforge", cat: "mods", code: "AS", accent: "#ff9a61", title: "AppleSkin", author: "squeek502", version: "3.0.6", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 98000000, updated: 91, sizeMb: 0.4, file: "appleskin-fabric-mc1.21.4-3.0.6.jar", desc: "Displays saturation and exhaustion overlay directly along the hunger bar." },
    { id: "cf-embeddium", source: "curseforge", cat: "mods", code: "EM", accent: "#78e08f", title: "Embeddium", author: "embeddedt", version: "0.3.31", loaders: ["forge", "neoforge"], mc: "1.21.1", downloads: 36500000, updated: 87, sizeMb: 1.3, file: "embeddium-0.3.31.jar", desc: "Sodium-derived rendering optimization tuned for Forge and NeoForge modpacks." },
    { id: "cf-oculus", source: "curseforge", cat: "mods", code: "OC", accent: "#e5f5ff", title: "Oculus", author: "Asek3", version: "1.8.0", loaders: ["forge", "neoforge"], mc: "1.21.1", downloads: 44100000, updated: 84, sizeMb: 2.6, file: "oculus-mc1.21.1-1.8.0.jar", desc: "Shader pipeline fork bringing Iris pack support to Forge and Embeddium stacks." },

    /* CurseForge — Modpacks */
    { id: "cf-atm10", source: "curseforge", cat: "modpacks", code: "AT", accent: "#ff9a61", title: "All the Mods 10", author: "ATMTeam", version: "2.31", loaders: ["neoforge"], mc: "1.21.1", downloads: 6400000, updated: 97, sizeMb: 148.0, file: "ATM10-2.31.zip", desc: "Large kitchen-sink NeoForge progression pack with tech, magic, and quest books." },
    { id: "cf-bmc", source: "curseforge", cat: "modpacks", code: "BM", accent: "#e6b34c", title: "Better MC [FABRIC]", author: "LunaPixelStudios", version: "v32", loaders: ["fabric"], mc: "1.21.1", downloads: 12900000, updated: 93, sizeMb: 92.5, file: "BetterMC-Fabric-v32.zip", desc: "Vanilla-plus survival expansion with new bosses, structures, and quality tweaks." },

    /* CurseForge — Shaders */
    { id: "cf-seus", source: "curseforge", cat: "shaders", code: "SE", accent: "#e5f5ff", title: "SEUS Renewed", author: "sonicether", version: "1.0.1", loaders: ["fabric", "forge", "neoforge"], mc: "1.21.4", downloads: 8900000, updated: 78, sizeMb: 0.7, file: "SEUS-Renewed-v1.0.1.zip", desc: "Classic physically inspired daylight lighting and deep shadow contrast." },
    { id: "cf-makeup", source: "curseforge", cat: "shaders", code: "MU", accent: "#78e08f", title: "MakeUp - Ultra Fast", author: "XavierFST", version: "9.1", loaders: ["fabric", "forge"], mc: "1.21.4", downloads: 15200000, updated: 94, sizeMb: 0.5, file: "MakeUp-UltraFast-9.1.zip", desc: "Scalable shader package built to stay playable on integrated and mobile GPUs." },

    /* CurseForge — Resource Packs */
    { id: "cf-staytrue", source: "curseforge", cat: "resourcePacks", code: "ST", accent: "#78e08f", title: "Stay True", author: "haimcyfly", version: "1.21", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 17100000, updated: 88, sizeMb: 3.4, file: "StayTrue_1.21.zip", desc: "Subtle connected foliage, varied cobble, and richer biome grass tones." },
    { id: "cf-xali", source: "curseforge", cat: "resourcePacks", code: "XL", accent: "#e7bd80", title: "xali's Enhanced Vanilla", author: "xalixilax", version: "1.11.2", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 6100000, updated: 83, sizeMb: 2.8, file: "xalisEnhancedVanilla_1.11.2.zip", desc: "Layered brick detail and subtle block overlays that preserve readable builds." },

    /* CurseForge — Data Packs */
    { id: "cf-null", source: "curseforge", cat: "dataPacks", code: "NS", accent: "#77dfff", title: "Nullscape", author: "Stardust Labs", version: "1.2.10", loaders: ["vanilla", "fabric", "forge"], mc: "1.21.4", downloads: 5700000, updated: 90, sizeMb: 1.7, file: "Nullscape_1.21_v1.2.10.zip", desc: "High-altitude End island geometry with windswept spires and crystal plains." },
    { id: "cf-tectonic", source: "curseforge", cat: "dataPacks", code: "TC", accent: "#e6b34c", title: "Tectonic", author: "Apollo", version: "2.4.1", loaders: ["vanilla", "fabric", "neoforge"], mc: "1.21.4", downloads: 7400000, updated: 94, sizeMb: 2.3, file: "tectonic-datapack-2.4.1.zip", desc: "Continental mountain ranges, deep rivers, and sweeping valleys without modded blocks." }
  ];

  var POSES = [
    { id: "idle", label: "Idle", icon: ICONS.poseIdle },
    { id: "walk", label: "Walk", icon: ICONS.poseWalk },
    { id: "cheer", label: "Cheer", icon: ICONS.poseCheer },
    { id: "wave", label: "Wave", icon: ICONS.poseWave },
    { id: "dance", label: "Dance", icon: ICONS.poseDance }
  ];

  /* ------------------------------------------------------------------------
     Local UI State
     ------------------------------------------------------------------------ */
  var ui = {
    libTab: "content",
    contentCat: "mods",
    contentQuery: "",
    filePath: [],
    lightboxIdx: -1,

    browseSource: "modrinth",
    browseCat: "mods",
    browseQuery: "",
    browseLoader: "all",
    browseSort: "downloads",
    installedIds: {},

    skinYaw: -22,
    skinPitch: -6,
    skinZoom: 1,
    skinHandle: null,
    skinDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartYaw: 0,
    dragStartPitch: 0,

    modpackCat: "All",
    modpackQuery: "",
    logFilter: "ALL",
    logQuery: "",

    saveFlashTimer: null,
    packStore: {},
    worldStore: {}
  };

  /* ------------------------------------------------------------------------
     Defensive Helpers
     ------------------------------------------------------------------------ */
  function esc(val) {
    return typeof App.escape === "function"
      ? App.escape(String(val == null ? "" : val))
      : String(val == null ? "" : val)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function getInstances() {
    return Array.isArray(App.state.instances) ? App.state.instances : [];
  }

  function getSelectedInstance() {
    var list = getInstances();
    if (!list.length) return null;
    var id = App.state.selectedInstanceId || App.state.defaultInstanceId;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function getLoaderKey(loader) {
    var v = String(loader || "vanilla").toLowerCase();
    if (v.indexOf("neo") !== -1) return "neoforge";
    if (v.indexOf("fab") !== -1) return "fabric";
    if (v.indexOf("for") !== -1) return "forge";
    if (v.indexOf("qui") !== -1) return "quilt";
    return "vanilla";
  }

  function getLoaderCode(loader) {
    return LOADER_CODES[getLoaderKey(loader)] || "VN";
  }

  function getLoaderLabel(loader) {
    var k = getLoaderKey(loader);
    if (k === "neoforge") return "NeoForge";
    if (k === "fabric") return "Fabric";
    if (k === "forge") return "Forge";
    if (k === "quilt") return "Quilt";
    return "Vanilla";
  }

  function slugify(str) {
    return String(str || "instance")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "instance";
  }

  function formatDownloads(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return String(n);
  }

  var CAT_LABELS = {
    mods: "Mods",
    resourcePacks: "Resource Packs",
    shaders: "Shaders",
    dataPacks: "Data Packs"
  };

  function itemMatchesCat(item, cat) {
    var want = CAT_LABELS[cat] || "Mods";
    var got = String(item.category || "Mods").trim().toLowerCase();
    return got === want.toLowerCase();
  }

  function getInstancePacksWithIdx(inst, cat) {
    if (!inst) return [];
    var raw = Array.isArray(inst.mods) ? inst.mods : [];
    var hasCategories = false;
    for (var i = 0; i < raw.length; i++) {
      if (raw[i] && raw[i].category) { hasCategories = true; break; }
    }
    if (hasCategories || cat === "mods") {
      var out = [];
      for (var j = 0; j < raw.length; j++) {
        if (itemMatchesCat(raw[j], cat)) {
          out.push({ item: raw[j], idx: j, inMods: true });
        }
      }
      return out;
    }
    if (!ui.packStore[inst.id]) {
      ui.packStore[inst.id] = {
        resourcePacks: DEFAULT_PACKS.resourcePacks.map(function (p) { return Object.assign({}, p, { category: "Resource Packs" }); }),
        shaders: DEFAULT_PACKS.shaders.map(function (p) { return Object.assign({}, p, { category: "Shaders" }); }),
        dataPacks: DEFAULT_PACKS.dataPacks.map(function (p) { return Object.assign({}, p, { category: "Data Packs" }); })
      };
    }
    var arr = ui.packStore[inst.id][cat] || [];
    return arr.map(function (item, idx) {
      return { item: item, idx: idx, inMods: false };
    });
  }

  function getInstancePacks(inst, cat) {
    return getInstancePacksWithIdx(inst, cat).map(function (e) { return e.item; });
  }

  function getInstanceRamGb(inst) {
    if (inst && typeof inst.memoryMb === "number") return Math.max(2, Math.round(inst.memoryMb / 1024));
    if (inst && typeof inst.ramGb === "number") return inst.ramGb;
    var s = App.state.settings || {};
    if (typeof s.memoryMb === "number") return Math.max(2, Math.round(s.memoryMb / 1024));
    return s.ramGb || 4;
  }

  function resolveActiveAccount() {
    var raw = App.state.activeAccount;
    if (raw && typeof raw === "object") return raw;
    var list = Array.isArray(App.state.accounts) ? App.state.accounts : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === raw) return list[i];
    }
    return list[0] || { username: "Player", mode: "offline", modeLabel: "Offline Profile" };
  }

  function getInstanceWorlds(inst) {
    if (!inst) return [];
    if (Array.isArray(inst.worlds) && inst.worlds.length) {
      return inst.worlds.map(function (w) {
        if (typeof w === "string") {
          return { name: w, folder: slugify(w), mode: "Survival", size: "94 MB", played: "Recently" };
        }
        return {
          name: w.name || "World",
          folder: w.folder || slugify(w.name),
          mode: w.mode || "Survival",
          size: w.size || "128 MB",
          played: w.played || w.modified || w.lastPlayed || "Recently"
        };
      });
    }
    if (!ui.worldStore[inst.id]) {
      ui.worldStore[inst.id] = DEFAULT_WORLDS.map(function (w) { return Object.assign({}, w); });
    }
    return ui.worldStore[inst.id];
  }

  function getInstanceScreenshots(inst) {
    if (inst && Array.isArray(inst.screenshots) && inst.screenshots.length) {
      return inst.screenshots.map(function (s, i) {
        if (typeof s === "string") {
          var cleanName = s.split("/").pop() || ("screenshot-" + (i + 1) + ".webp");
          return { title: cleanName.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "), file: cleanName, url: s, res: "3840×2160", date: "Season 4" };
        }
        return {
          title: s.title || s.name || ("Capture " + (i + 1)),
          file: s.file || (s.url ? s.url.split("/").pop() : "capture.webp"),
          url: s.url || s.src || "",
          res: s.res || "3840×2160",
          date: s.date || "Season 4"
        };
      });
    }
    return DEFAULT_SCREENSHOTS;
  }

  function getSkinUrl(skin) {
    if (!skin) return "";
    return skin.dataUrl || skin.url || skin.src || "";
  }

  function getSkinArms(skin) {
    if (!skin) return "classic";
    var a = String(skin.arms || skin.model || "classic").toLowerCase();
    return a === "slim" || a === "alex" ? "slim" : "classic";
  }

  function getSkinLayers() {
    var src = App.state.skinLayers;
    if (src && typeof src === "object") {
      return {
        hat: src.hat !== false,
        jacket: src.jacket !== false,
        sleeves: src.sleeves !== false,
        pants: src.pants !== false
      };
    }
    return { hat: true, jacket: true, sleeves: true, pants: true };
  }

  function getWornSkinSafe() {
    if (typeof App.getWornSkin === "function") {
      var s = App.getWornSkin();
      if (s) return s;
    }
    var list = Array.isArray(App.state.skins) ? App.state.skins : [];
    var id = App.state.wornSkinId;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  /* ------------------------------------------------------------------------
     2D Pixelated Skin Canvas Draw Helpers (64×64 and legacy 64×32)
     ------------------------------------------------------------------------ */
  function drawSkinBody(canvas, skinUrl, arms, layers) {
    if (!canvas || !skinUrl) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      var cw = canvas.width;
      var ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = false;
      var isLegacy = img.height === 32;
      var armW = arms === "slim" ? 3 : 4;
      var sx = cw / 16;
      var sy = ch / 32;

      function blit(x, y, w, h, dx, dy) {
        ctx.drawImage(img, x, y, w, h, Math.round(dx * sx), Math.round(dy * sy), Math.round(w * sx), Math.round(h * sy));
      }

      // Base body
      blit(8, 8, 8, 8, 4, 0);        // Head
      blit(20, 20, 8, 12, 4, 8);     // Torso
      blit(44, 20, armW, 12, 4 - armW, 8); // Right arm
      if (isLegacy) {
        // Mirror right arm & right leg for 64x32 skins
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(img, 44, 20, armW, 12, -Math.round((12 + armW) * sx), Math.round(8 * sy), Math.round(armW * sx), Math.round(12 * sy));
        ctx.drawImage(img, 4, 20, 4, 12, -Math.round(12 * sx), Math.round(20 * sy), Math.round(4 * sx), Math.round(12 * sy));
        ctx.restore();
      } else {
        blit(36, 52, armW, 12, 12, 8); // Left arm
        blit(20, 52, 4, 12, 8, 20);    // Left leg
      }
      blit(4, 20, 4, 12, 4, 20);       // Right leg

      // Overlays
      if (layers.hat) blit(40, 8, 8, 8, 4, 0);
      if (!isLegacy) {
        if (layers.jacket) blit(20, 36, 8, 12, 4, 8);
        if (layers.sleeves) {
          blit(44, 36, armW, 12, 4 - armW, 8);
          blit(52, 52, armW, 12, 12, 8);
        }
        if (layers.pants) {
          blit(4, 36, 4, 12, 4, 20);
          blit(4, 52, 4, 12, 8, 20);
        }
      }
    };
    img.src = skinUrl;
  }

  function drawSkinFace(canvas, skinUrl, showHat) {
    if (!canvas || !skinUrl) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 8, 8, 8, 8, 0, 0, canvas.width, canvas.height);
      if (showHat !== false) {
        ctx.drawImage(img, 40, 8, 8, 8, 0, 0, canvas.width, canvas.height);
      }
    };
    img.src = skinUrl;
  }

  function convertLegacySkinIfNeeded(dataUrl, callback) {
    var img = new Image();
    img.onload = function () {
      if (img.width === 64 && img.height === 64) {
        callback(null, dataUrl, "64×64");
        return;
      }
      if (img.width === 64 && img.height === 32) {
        var c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        var ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        // Copy right leg to left leg & right arm to left arm (mirrored)
        function copyMirror(sx, sy, sw, sh, dx, dy) {
          ctx.save();
          ctx.translate(dx + sw, dy);
          ctx.scale(-1, 1);
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
          ctx.restore();
        }
        copyMirror(0, 16, 16, 16, 16, 48); // leg
        copyMirror(40, 16, 16, 16, 32, 48); // arm
        callback(null, c.toDataURL("image/png"), "64×32 converted to 64×64");
        return;
      }
      callback("Expected a 64×64 or 64×32 Minecraft skin PNG (got " + img.width + "×" + img.height + ").");
    };
    img.onerror = function () {
      callback("Could not read PNG image file.");
    };
    img.src = dataUrl;
  }

  /* ------------------------------------------------------------------------
     Virtual File Tree for Instances > Files
     ------------------------------------------------------------------------ */
  function getFilesAt(inst, pathArr) {
    var mods = getInstancePacks(inst, "mods");
    var rps = getInstancePacks(inst, "resourcePacks");
    var shaders = getInstancePacks(inst, "shaders");
    var dps = getInstancePacks(inst, "dataPacks");
    var worlds = getInstanceWorlds(inst);

    if (pathArr.length === 0) {
      return [
        { name: "mods", isDir: true, type: "Folder", size: mods.length + " items", modified: "Today, 12:14" },
        { name: "resourcepacks", isDir: true, type: "Folder", size: rps.length + " items", modified: "Dec 28, 19:02" },
        { name: "shaderpacks", isDir: true, type: "Folder", size: shaders.length + " items", modified: "Dec 27, 21:40" },
        { name: "datapacks", isDir: true, type: "Folder", size: dps.length + " items", modified: "Dec 26, 15:11" },
        { name: "saves", isDir: true, type: "Folder", size: worlds.length + " worlds", modified: "Today, 11:42" },
        { name: "config", isDir: true, type: "Folder", size: "14 files", modified: "Today, 11:39" },
        { name: "screenshots", isDir: true, type: "Folder", size: getInstanceScreenshots(inst).length + " images", modified: "Nov 01, 23:04" },
        { name: "options.txt", isDir: false, type: "Text", size: "4.2 KB", modified: "Today, 11:42" },
        { name: "servers.dat", isDir: false, type: "NBT", size: "1.8 KB", modified: "Today, 12:08" },
        { name: "instance.json", isDir: false, type: "JSON", size: "612 B", modified: "Today, 12:14" }
      ];
    }

    var dir = pathArr[0];
    if (dir === "mods") {
      return mods.map(function (m) {
        var enabled = m.enabled !== false;
        var base = m.file || m.filename || slugify(m.name) + ".jar";
        var f = enabled ? base.replace(/\.disabled$/i, "") : (base.endsWith(".disabled") ? base : base + ".disabled");
        return { name: f, isDir: false, type: enabled ? "JAR" : "Disabled", size: m.size || "1.4 MB", modified: "Dec 29, 20:15" };
      });
    }
    if (dir === "resourcepacks") {
      return rps.map(function (r) {
        return { name: r.file || slugify(r.name) + ".zip", isDir: false, type: "ZIP", size: r.size || "4.8 MB", modified: "Dec 28, 19:02" };
      });
    }
    if (dir === "shaderpacks") {
      return shaders.map(function (s) {
        return { name: s.file || slugify(s.name) + ".zip", isDir: false, type: "Shader", size: s.size || "0.9 MB", modified: "Dec 27, 21:40" };
      });
    }
    if (dir === "datapacks") {
      return dps.map(function (d) {
        return { name: d.file || slugify(d.name) + ".zip", isDir: false, type: "ZIP", size: d.size || "2.4 MB", modified: "Dec 26, 15:11" };
      });
    }
    if (dir === "saves") {
      return worlds.map(function (w) {
        return { name: w.folder, isDir: true, type: "World", size: w.size, modified: w.played };
      });
    }
    if (dir === "screenshots") {
      return getInstanceScreenshots(inst).map(function (s) {
        return { name: s.file, isDir: false, type: "WEBP", size: "2.1 MB", modified: s.date };
      });
    }
    return [
      { name: "voicechat-client.properties", isDir: false, type: "Config", size: "2.4 KB", modified: "Today, 11:39" },
      { name: "sodium-options.json", isDir: false, type: "JSON", size: "1.1 KB", modified: "Today, 11:39" },
      { name: "CustomSkinLoader.json", isDir: false, type: "JSON", size: "1.6 KB", modified: "Dec 29, 18:22" },
      { name: "iris.properties", isDir: false, type: "Config", size: "524 B", modified: "Dec 27, 21:40" }
    ];
  }

  /* ------------------------------------------------------------------------
     VIEW 1: #view-library ("Instances")
     ------------------------------------------------------------------------ */
  function renderLibrary() {
    var root = document.getElementById("view-library");
    if (!root) return;

    var instances = getInstances();
    var inst = getSelectedInstance();
    var defaultId = App.state.defaultInstanceId;

    var railRows = instances
      .map(function (item) {
        var isSel = inst && item.id === inst.id;
        var isDef = item.id === defaultId;
        var lk = getLoaderKey(item.loader);
        return (
          '<div class="wb-inst-item' + (isSel ? " is-selected" : "") + '" data-select-inst="' + esc(item.id) + '" role="button" tabindex="0">' +
            '<span class="wb-loader-mark" data-loader="' + lk + '">' + getLoaderCode(item.loader) + "</span>" +
            '<span class="wb-inst-meta">' +
              '<span class="wb-inst-name">' + esc(item.name) + "</span>" +
              '<span class="wb-inst-sub">' + esc(getLoaderLabel(item.loader)) + " " + esc(item.version || "1.21.4") + "</span>" +
            "</span>" +
            '<button type="button" class="wb-icon-btn' + (isDef ? " is-starred" : "") + '" data-star-inst="' + esc(item.id) + '" ' +
              'title="' + (isDef ? "Default instance" : "Set as default instance") + '" aria-label="Set ' + esc(item.name) + ' as default">' +
              (isDef ? ICONS.starFill : ICONS.starOutline) +
            "</button>" +
          "</div>"
        );
      })
      .join("");

    var totalMods = 0;
    for (var i = 0; i < instances.length; i++) {
      totalMods += Array.isArray(instances[i].mods) ? instances[i].mods.length : 0;
    }

    var detailHtml = inst
      ? renderLibraryDetail(inst)
      : '<div class="wb-empty">No instances configured yet. Create one to begin.</div>';

    root.innerHTML =
      '<div class="wb-lib">' +
        '<aside class="wb-lib-rail">' +
          '<div class="wb-lib-rail-head">' +
            '<span class="wb-kicker">Library</span>' +
            '<div class="wb-lib-rail-title-row">' +
              "<h2>Instances</h2>" +
              '<span class="wb-lib-rail-count">' + instances.length + "</span>" +
            "</div>" +
            '<button type="button" class="wb-btn wb-btn-primary wb-lib-new-btn" data-action="new-instance">' +
              ICONS.plus + "<span>New Instance</span>" +
            "</button>" +
          "</div>" +
          '<div class="wb-lib-list">' + railRows + "</div>" +
          '<div class="wb-lib-rail-foot">' +
            "<span>" + totalMods + " mods indexed</span>" +
            "<span>Local store</span>" +
          "</div>" +
        "</aside>" +
        '<div class="wb-lib-detail">' + detailHtml + "</div>" +
      "</div>";

    bindLibraryEvents(root, inst);
  }

  function renderLibraryDetail(inst) {
    var lk = getLoaderKey(inst.loader);
    var mods = getInstancePacks(inst, "mods");
    var worlds = getInstanceWorlds(inst);
    var shots = getInstanceScreenshots(inst);
    var isDef = inst.id === App.state.defaultInstanceId;
    var tabs = [
      { id: "content", label: "Content", count: mods.length },
      { id: "worlds", label: "Worlds", count: worlds.length },
      { id: "screenshots", label: "Screenshots", count: shots.length },
      { id: "files", label: "Files", count: null },
      { id: "settings", label: "Instance Settings", count: null }
    ];

    var tabHtml = tabs
      .map(function (t) {
        return (
          '<button type="button" class="wb-tab' + (ui.libTab === t.id ? " is-active" : "") + '" data-lib-tab="' + t.id + '">' +
            "<span>" + t.label + "</span>" +
            (t.count !== null ? '<span class="wb-tab-count">' + t.count + "</span>" : "") +
          "</button>"
        );
      })
      .join("");

    var bodyHtml = "";
    if (ui.libTab === "content") bodyHtml = renderLibraryContentTab(inst);
    else if (ui.libTab === "worlds") bodyHtml = renderLibraryWorldsTab(inst, worlds);
    else if (ui.libTab === "screenshots") bodyHtml = renderLibraryScreenshotsTab(shots);
    else if (ui.libTab === "files") bodyHtml = renderLibraryFilesTab(inst);
    else bodyHtml = renderLibrarySettingsTab(inst);

    return (
      '<header class="wb-lib-header">' +
        '<div class="wb-lib-header-left">' +
          '<span class="wb-loader-mark" data-loader="' + lk + '">' + getLoaderCode(inst.loader) + "</span>" +
          '<div class="wb-lib-header-meta">' +
            '<h1 class="wb-lib-header-title">' + esc(inst.name) + "</h1>" +
            '<div class="wb-lib-header-spec">' +
              "<span>" + esc(getLoaderLabel(inst.loader)) + " " + esc(inst.version || "1.21.4") + "</span>" +
              '<span class="wb-sep"></span>' +
              "<span>" + (isDef ? "Default instance" : "Secondary profile") + "</span>" +
              '<span class="wb-sep"></span>' +
              "<span>" + getInstanceRamGb(inst) + " GB RAM</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="wb-lib-header-actions">' +
          '<button type="button" class="wb-btn wb-btn-ghost" data-action="open-folder">' +
            ICONS.folder + "<span>Folder</span>" +
          "</button>" +
          '<button type="button" class="wb-btn wb-btn-primary" data-action="launch-inst">' +
            ICONS.play + "<span>Play</span>" +
          "</button>" +
        "</div>" +
      "</header>" +
      '<nav class="wb-tabs" role="tablist" aria-label="Instance sections">' + tabHtml + "</nav>" +
      '<div class="wb-lib-body">' + bodyHtml + "</div>"
    );
  }

  function renderLibraryContentTab(inst) {
    var cats = [
      { id: "mods", label: "Mods" },
      { id: "resourcePacks", label: "Resource Packs" },
      { id: "shaders", label: "Shaders" },
      { id: "dataPacks", label: "Data Packs" }
    ];
    var entries = getInstancePacksWithIdx(inst, ui.contentCat);
    var enabledCount = 0;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].item.enabled !== false) enabledCount++;
    }
    var q = ui.contentQuery.trim().toLowerCase();

    var rows = entries
      .map(function (entry) {
        var item = entry.item;
        var name = item.name || item.title || "Package";
        var rawFile = item.file || item.filename || slugify(name) + (ui.contentCat === "mods" ? ".jar" : ".zip");
        var author = item.author || "Community";
        var enabled = item.enabled !== false;
        if (q && (name + " " + rawFile + " " + author).toLowerCase().indexOf(q) === -1) return "";
        var dispFile = enabled ? rawFile.replace(/\.disabled$/i, "") : (rawFile.endsWith(".disabled") ? rawFile : rawFile + ".disabled");
        return (
          '<div class="wb-mod-row' + (enabled ? "" : " is-disabled") + '">' +
            '<div class="wb-mod-main">' +
              '<span class="wb-mod-name">' + esc(name) + "</span>" +
              '<span class="wb-mod-file">' + esc(dispFile) + "</span>" +
            "</div>" +
            '<span class="wb-mod-author">' + esc(author) + "</span>" +
            '<button type="button" role="switch" aria-checked="' + (enabled ? "true" : "false") + '" ' +
              'aria-label="Toggle ' + esc(name) + '" class="wb-switch' + (enabled ? " is-on" : "") + '" ' +
              'data-toggle-idx="' + entry.idx + '" data-in-mods="' + (entry.inMods ? "1" : "0") + '">' +
              '<span class="wb-switch-thumb"></span>' +
            "</button>" +
            '<button type="button" class="wb-icon-btn is-danger" data-del-pkg="' + entry.idx + '" data-in-mods="' + (entry.inMods ? "1" : "0") + '" title="Remove package" aria-label="Remove ' + esc(name) + '">' +
              ICONS.trash +
            "</button>" +
          "</div>"
        );
      })
      .join("");

    var subHtml = cats
      .map(function (c) {
        return (
          '<button type="button" class="wb-subtab' + (ui.contentCat === c.id ? " is-active" : "") + '" data-content-cat="' + c.id + '">' +
            c.label +
          "</button>"
        );
      })
      .join("");

    return (
      '<div class="wb-subbar">' +
        '<div class="wb-subtabs">' + subHtml + "</div>" +
        '<div class="wb-subtools">' +
          '<span class="wb-counter">' + enabledCount + " of " + entries.length + " enabled</span>" +
          '<div class="wb-search-wrap">' +
            ICONS.search +
            '<input type="search" class="wb-input" id="wb-content-search" placeholder="Filter packages..." value="' + esc(ui.contentQuery) + '" />' +
          "</div>" +
          '<button type="button" class="wb-btn wb-btn-sm" data-action="go-browse">' +
            ICONS.plus + "<span>Add</span>" +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="wb-content-list">' +
        (rows || '<div class="wb-empty">No matching packages in this category.</div>') +
      "</div>"
    );
  }

  function renderLibraryWorldsTab(inst, worlds) {
    var rows = worlds
      .map(function (w, idx) {
        return (
          '<div class="wb-table-row wb-world-cols">' +
            '<div class="wb-cell-with-icon is-dir">' +
              ICONS.folder +
              '<div style="min-width:0">' +
                '<span class="wb-cell-title">' + esc(w.name) + "</span>" +
                '<span class="wb-cell-sub">' + esc(w.folder) + "/level.dat</span>" +
              "</div>" +
            "</div>" +
            '<span class="wb-mono" style="font-size:11px;color:var(--muted)">' + esc(w.mode) + "</span>" +
            '<span class="wb-num wb-cell-right" style="color:var(--muted)">' + esc(w.size) + "</span>" +
            '<span class="wb-num wb-cell-right" style="color:var(--muted-dim);font-size:11.5px">' + esc(w.played) + "</span>" +
            '<div class="wb-cell-actions">' +
              '<button type="button" class="wb-icon-btn" data-world-play="' + idx + '" title="Launch world" aria-label="Launch ' + esc(w.name) + '">' + ICONS.play + "</button>" +
              '<button type="button" class="wb-icon-btn is-danger" data-world-del="' + idx + '" title="Delete world" aria-label="Delete ' + esc(w.name) + '">' + ICONS.trash + "</button>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="wb-table-head wb-world-cols">' +
        "<span>World</span><span>Mode / Seed</span><span class=\"wb-cell-right\">Size</span>" +
        '<span class="wb-cell-right">Last Played</span><span class="wb-cell-right">Actions</span>' +
      "</div>" +
      (rows || '<div class="wb-empty">No local worlds found in saves/.</div>')
    );
  }

  function renderLibraryScreenshotsTab(shots) {
    var cards = shots
      .map(function (s, idx) {
        return (
          '<button type="button" class="wb-shot-card" data-shot-idx="' + idx + '">' +
            '<div class="wb-shot-frame">' +
              '<img src="' + esc(s.url) + '" alt="' + esc(s.title) + '" loading="lazy" data-shot-fallback-title="' + esc(s.title) + '" />' +
            "</div>" +
            '<div class="wb-shot-meta">' +
              '<span class="wb-shot-title">' + esc(s.title) + "</span>" +
              '<span class="wb-shot-res">' + esc(s.res) + "</span>" +
            "</div>" +
          "</button>"
        );
      })
      .join("");

    return '<div class="wb-shot-grid">' + cards + "</div>";
  }

  function renderLibraryFilesTab(inst) {
    var slug = slugify(inst.name);
    var crumbs = ['<button type="button" class="wb-crumb' + (ui.filePath.length === 0 ? " is-current" : "") + '" data-crumb="-1">' + esc(slug) + "</button>"];
    for (var i = 0; i < ui.filePath.length; i++) {
      var isLast = i === ui.filePath.length - 1;
      crumbs.push('<span>/</span><button type="button" class="wb-crumb' + (isLast ? " is-current" : "") + '" data-crumb="' + i + '">' + esc(ui.filePath[i]) + "</button>");
    }

    var files = getFilesAt(inst, ui.filePath);
    var rows = files
      .map(function (f) {
        var relPath = (ui.filePath.length ? ui.filePath.join("/") + "/" : "") + f.name;
        return (
          '<div class="wb-table-row wb-file-cols" ' + (f.isDir ? 'data-open-dir="' + esc(f.name) + '" style="cursor:pointer"' : "") + ">" +
            '<div class="wb-cell-with-icon' + (f.isDir ? " is-dir" : "") + '">' +
              (f.isDir ? ICONS.folder : ICONS.file) +
              '<span class="wb-cell-title wb-mono" style="font-size:12px">' + esc(f.name) + "</span>" +
            "</div>" +
            '<span class="wb-mono" style="font-size:11px;color:var(--muted-dim)">' + esc(f.type) + "</span>" +
            '<span class="wb-num wb-cell-right" style="color:var(--muted);font-size:12px">' + esc(f.size) + "</span>" +
            '<span class="wb-num wb-cell-right" style="color:var(--muted-dim);font-size:11px">' + esc(f.modified) + "</span>" +
            '<div class="wb-cell-actions">' +
              '<button type="button" class="wb-icon-btn" data-copy-path="' + esc(slug + "/" + relPath) + '" title="Copy path" aria-label="Copy path">' + ICONS.copy + "</button>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="wb-breadcrumbs">' +
        "<span>instances</span><span>/</span>" + crumbs.join("") +
      "</div>" +
      '<div class="wb-table-head wb-file-cols">' +
        "<span>Name</span><span>Kind</span><span class=\"wb-cell-right\">Size</span>" +
        '<span class="wb-cell-right">Modified</span><span class="wb-cell-right">Path</span>' +
      "</div>" +
      (rows || '<div class="wb-empty">Empty folder.</div>')
    );
  }

  function renderLibrarySettingsTab(inst) {
    var ram = getInstanceRamGb(inst);
    var jvm = inst.jvmArgs || "-XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200";
    var canDelete = getInstances().length > 1;
    return (
      '<div class="wb-form-column">' +
        '<div class="wb-setting-row is-stacked">' +
          '<label class="wb-setting-label" for="wb-inst-rename">Instance Name</label>' +
          '<input type="text" id="wb-inst-rename" class="wb-input" value="' + esc(inst.name) + '" />' +
        "</div>" +
        '<div class="wb-setting-row is-stacked">' +
          '<label class="wb-setting-label" for="wb-inst-notes">Profile Notes</label>' +
          '<input type="text" id="wb-inst-notes" class="wb-input" value="' + esc(inst.notes || "") + '" placeholder="Optional description shown in logs and details" />' +
        "</div>" +
        '<div class="wb-setting-row">' +
          '<div>' +
            '<span class="wb-setting-label">Memory Allocation</span>' +
            '<span class="wb-setting-desc">Maximum JVM heap size reserved when launching this instance.</span>' +
          "</div>" +
          '<div class="wb-range-wrap">' +
            '<input type="range" id="wb-inst-ram" class="wb-range" min="2" max="16" step="1" value="' + ram + '" />' +
            '<span class="wb-range-val" id="wb-inst-ram-val">' + ram + " GB</span>" +
          "</div>" +
        "</div>" +
        '<div class="wb-setting-row">' +
          '<div>' +
            '<span class="wb-setting-label">Loader &amp; Minecraft Version</span>' +
            '<span class="wb-setting-desc">Managed runtime pinned to this profile directory.</span>' +
          "</div>" +
          '<span class="wb-mono" style="font-size:12px;color:var(--cream)">' + esc(getLoaderLabel(inst.loader)) + " " + esc(inst.version || "1.21.4") + "</span>" +
        "</div>" +
        '<div class="wb-setting-row is-stacked">' +
          '<label class="wb-setting-label" for="wb-inst-jvm">Additional JVM Arguments</label>' +
          '<input type="text" id="wb-inst-jvm" class="wb-input wb-mono" style="font-size:11.5px" value="' + esc(jvm) + '" />' +
        "</div>" +
        '<div class="wb-setting-row">' +
          '<div>' +
            '<span class="wb-setting-label">Delete Instance</span>' +
            '<span class="wb-setting-desc">Removes this profile entry from the launcher ledger.</span>' +
          "</div>" +
          '<button type="button" class="wb-btn wb-btn-danger" id="wb-inst-delete"' + (canDelete ? "" : " disabled") + ">" +
            ICONS.trash + "<span>Delete</span>" +
          "</button>" +
        "</div>" +
      "</div>"
    );
  }

  function attachShotFallbacks(container) {
    var imgs = container.querySelectorAll("img[data-shot-fallback-title]");
    for (var i = 0; i < imgs.length; i++) {
      (function (img) {
        img.addEventListener("error", function () {
          var parent = img.parentNode;
          if (!parent) return;
          var title = img.getAttribute("data-shot-fallback-title") || "Offline capture";
          var fb = document.createElement("div");
          fb.className = "wb-shot-fallback";
          fb.innerHTML = ICONS.image + "<span>" + esc(title) + "</span>";
          parent.replaceChild(fb, img);
        }, { once: true });
      })(imgs[i]);
    }
  }

  function openLightbox(shots, idx) {
    ui.lightboxIdx = idx;
    var existing = document.getElementById("wb-lightbox");
    if (existing) existing.remove();
    var s = shots[idx];
    if (!s) return;

    var el = document.createElement("div");
    el.id = "wb-lightbox";
    el.className = "wb-lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.innerHTML =
      '<div class="wb-lightbox-panel">' +
        '<div class="wb-lightbox-media">' +
          '<img src="' + esc(s.url) + '" alt="' + esc(s.title) + '" data-shot-fallback-title="' + esc(s.title) + '" />' +
        "</div>" +
        '<div class="wb-lightbox-bar">' +
          '<div class="wb-lightbox-info">' +
            '<h3 class="wb-lightbox-title">' + esc(s.title) + "</h3>" +
            '<div class="wb-lightbox-sub">' + esc(s.file) + " · " + esc(s.res) + " · " + esc(s.date) + "</div>" +
          "</div>" +
          '<div class="wb-lightbox-actions">' +
            '<button type="button" class="wb-icon-btn" data-lb="prev" aria-label="Previous screenshot">' + ICONS.chevronLeft + "</button>" +
            '<button type="button" class="wb-icon-btn" data-lb="next" aria-label="Next screenshot">' + ICONS.chevronRight + "</button>" +
            '<button type="button" class="wb-btn wb-btn-sm" data-lb="copy">' + ICONS.copy + "<span>Copy URL</span></button>" +
            '<button type="button" class="wb-icon-btn" data-lb="close" aria-label="Close preview">' + ICONS.close + "</button>" +
          "</div>" +
        "</div>" +
      "</div>";

    document.body.appendChild(el);
    attachShotFallbacks(el);

    function close() {
      el.remove();
      ui.lightboxIdx = -1;
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") openLightbox(shots, (idx - 1 + shots.length) % shots.length);
      else if (e.key === "ArrowRight") openLightbox(shots, (idx + 1) % shots.length);
    }
    document.addEventListener("keydown", onKey);

    el.addEventListener("click", function (e) {
      if (e.target === el) close();
    });
    el.querySelector('[data-lb="close"]').addEventListener("click", close);
    el.querySelector('[data-lb="prev"]').addEventListener("click", function () {
      document.removeEventListener("keydown", onKey);
      openLightbox(shots, (idx - 1 + shots.length) % shots.length);
    });
    el.querySelector('[data-lb="next"]').addEventListener("click", function () {
      document.removeEventListener("keydown", onKey);
      openLightbox(shots, (idx + 1) % shots.length);
    });
    el.querySelector('[data-lb="copy"]').addEventListener("click", function () {
      App.copy(s.url, "Screenshot URL");
    });
  }

  function bindLibraryEvents(root, inst) {
    attachShotFallbacks(root);

    var newBtn = root.querySelector('[data-action="new-instance"]');
    if (newBtn) {
      newBtn.addEventListener("click", function () {
        App.openModal("new-instance");
      });
    }

    root.querySelectorAll("[data-select-inst]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target.closest("[data-star-inst]")) return;
        var id = el.getAttribute("data-select-inst");
        ui.filePath = [];
        if (typeof App.selectInstance === "function") App.selectInstance(id);
        else { App.state.selectedInstanceId = id; renderLibrary(); }
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    });

    root.querySelectorAll("[data-star-inst]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var id = btn.getAttribute("data-star-inst");
        App.setDefaultInstance(id);
        App.toast("Default instance updated");
      });
    });

    root.querySelectorAll("[data-lib-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        ui.libTab = tab.getAttribute("data-lib-tab");
        renderLibrary();
      });
    });

    var launchBtn = root.querySelector('[data-action="launch-inst"]');
    if (launchBtn && inst) {
      launchBtn.addEventListener("click", function () {
        App.launch(inst.id);
      });
    }

    var folderBtn = root.querySelector('[data-action="open-folder"]');
    if (folderBtn && inst) {
      folderBtn.addEventListener("click", function () {
        var dir = (App.state.settings && App.state.settings.gameDir) || "%APPDATA%/UgeAppage";
        var full = dir + "\\instances\\" + slugify(inst.name);
        App.copy(full, "Instance path");
      });
    }

    var goBrowse = root.querySelector('[data-action="go-browse"]');
    if (goBrowse) {
      goBrowse.addEventListener("click", function () {
        App.navigate("browse");
      });
    }

    root.querySelectorAll("[data-content-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.contentCat = btn.getAttribute("data-content-cat");
        renderLibrary();
      });
    });

    var searchEl = root.querySelector("#wb-content-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        var pos = searchEl.selectionStart;
        ui.contentQuery = searchEl.value;
        renderLibrary();
        var next = document.getElementById("wb-content-search");
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    root.querySelectorAll("[data-toggle-idx]").forEach(function (sw) {
      sw.addEventListener("click", function () {
        if (!inst) return;
        var idx = parseInt(sw.getAttribute("data-toggle-idx"), 10);
        var inMods = sw.getAttribute("data-in-mods") === "1";
        if (inMods && typeof App.toggleMod === "function") {
          App.toggleMod(inst.id, idx);
        } else {
          var arr = ui.packStore[inst.id] && ui.packStore[inst.id][ui.contentCat];
          if (arr && arr[idx]) {
            arr[idx].enabled = arr[idx].enabled === false;
            App.log("INFO", (arr[idx].enabled ? "Enabled " : "Disabled ") + arr[idx].name + " in " + inst.name);
            renderLibrary();
          }
        }
      });
    });

    root.querySelectorAll("[data-del-pkg]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!inst) return;
        var idx = parseInt(btn.getAttribute("data-del-pkg"), 10);
        var inMods = btn.getAttribute("data-in-mods") === "1";
        var arr = inMods ? inst.mods : (ui.packStore[inst.id] && ui.packStore[inst.id][ui.contentCat]);
        if (!Array.isArray(arr)) return;
        var removed = arr.splice(idx, 1)[0];
        if (removed) {
          App.log("INFO", "Removed " + (removed.name || removed.title) + " from " + inst.name);
          App.toast("Removed " + (removed.name || removed.title));
          if (typeof App.emit === "function") App.emit("instances", App.state.instances);
          else renderLibrary();
        }
      });
    });

    root.querySelectorAll("[data-world-play]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (inst) App.launch(inst.id);
      });
    });

    root.querySelectorAll("[data-world-del]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!inst) return;
        var idx = parseInt(btn.getAttribute("data-world-del"), 10);
        var arr = getInstanceWorlds(inst);
        var removed = arr.splice(idx, 1)[0];
        if (removed) {
          App.log("INFO", "Deleted local world " + removed.name);
          App.toast("Deleted world " + removed.name);
          renderLibrary();
        }
      });
    });

    root.querySelectorAll("[data-shot-idx]").forEach(function (card) {
      card.addEventListener("click", function () {
        var idx = parseInt(card.getAttribute("data-shot-idx"), 10);
        openLightbox(getInstanceScreenshots(inst), idx);
      });
    });

    root.querySelectorAll("[data-crumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-crumb"), 10);
        ui.filePath = idx < 0 ? [] : ui.filePath.slice(0, idx + 1);
        renderLibrary();
      });
    });

    root.querySelectorAll("[data-open-dir]").forEach(function (row) {
      row.addEventListener("click", function (e) {
        if (e.target.closest("[data-copy-path]")) return;
        ui.filePath.push(row.getAttribute("data-open-dir"));
        renderLibrary();
      });
    });

    root.querySelectorAll("[data-copy-path]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        App.copy(btn.getAttribute("data-copy-path"), "Relative path");
      });
    });

    // Instance settings bindings
    var renameEl = root.querySelector("#wb-inst-rename");
    if (renameEl && inst) {
      renameEl.addEventListener("change", function () {
        var val = renameEl.value.trim();
        if (val) {
          inst.name = val;
          App.log("INFO", "Renamed instance to " + val);
          App.toast("Instance renamed");
          App.emit("instances", App.state.instances);
        }
      });
    }

    var notesEl = root.querySelector("#wb-inst-notes");
    if (notesEl && inst) {
      notesEl.addEventListener("change", function () {
        inst.notes = notesEl.value.trim();
        App.toast("Instance notes saved");
      });
    }

    var ramEl = root.querySelector("#wb-inst-ram");
    var ramVal = root.querySelector("#wb-inst-ram-val");
    if (ramEl && inst) {
      ramEl.addEventListener("input", function () {
        if (ramVal) ramVal.textContent = ramEl.value + " GB";
      });
      ramEl.addEventListener("change", function () {
        var gb = parseInt(ramEl.value, 10);
        inst.memoryMb = gb * 1024;
        inst.ramGb = gb;
        App.log("INFO", inst.name + " memory limit set to " + gb + " GB");
        App.emit("instances", App.state.instances);
      });
    }

    var jvmEl = root.querySelector("#wb-inst-jvm");
    if (jvmEl && inst) {
      jvmEl.addEventListener("change", function () {
        inst.jvmArgs = jvmEl.value.trim();
        App.toast("JVM arguments updated");
      });
    }

    var delInstBtn = root.querySelector("#wb-inst-delete");
    if (delInstBtn && inst) {
      delInstBtn.addEventListener("click", function () {
        var list = getInstances();
        if (list.length <= 1) return;
        var idx = list.indexOf(inst);
        if (idx !== -1) list.splice(idx, 1);
        App.state.selectedInstanceId = list[0].id;
        if (App.state.defaultInstanceId === inst.id) {
          App.state.defaultInstanceId = list[0].id;
        }
        App.log("WARN", "Deleted instance " + inst.name);
        App.toast("Deleted " + inst.name);
        App.emit("instances", list);
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 2: #view-browse ("Content")
     ------------------------------------------------------------------------ */
  function isItemInstalled(item, inst) {
    if (!inst) return false;
    var key = inst.id + "::" + item.id;
    if (ui.installedIds[key]) return true;
    var bucket = item.cat === "modpacks" ? "mods" : item.cat;
    var arr = getInstancePacks(inst, bucket);
    for (var i = 0; i < arr.length; i++) {
      var n = (arr[i].name || arr[i].title || "").toLowerCase();
      if (n === item.title.toLowerCase()) return true;
    }
    return false;
  }

  function renderBrowse() {
    var root = document.getElementById("view-browse");
    if (!root) return;

    var inst = getSelectedInstance();
    var targetLoader = inst ? getLoaderKey(inst.loader) : "fabric";
    var targetVer = inst ? inst.version || "1.21.4" : "1.21.4";

    var cats = [
      { id: "mods", label: "Mods" },
      { id: "modpacks", label: "Modpacks" },
      { id: "shaders", label: "Shaders" },
      { id: "resourcePacks", label: "Resource Packs" },
      { id: "dataPacks", label: "Data Packs" }
    ];

    var q = ui.browseQuery.trim().toLowerCase();
    var items = BROWSE_CATALOG.filter(function (item) {
      if (item.source !== ui.browseSource) return false;
      if (item.cat !== ui.browseCat) return false;
      if (ui.browseLoader !== "all" && item.loaders.indexOf(ui.browseLoader) === -1) return false;
      if (q && (item.title + " " + item.author + " " + item.desc).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    items.sort(function (a, b) {
      if (ui.browseSort === "updated") return b.updated - a.updated;
      if (ui.browseSort === "name") return a.title.localeCompare(b.title);
      return b.downloads - a.downloads;
    });

    var catTabs = cats
      .map(function (c) {
        return (
          '<button type="button" class="wb-tab' + (ui.browseCat === c.id ? " is-active" : "") + '" data-browse-cat="' + c.id + '">' +
            c.label +
          "</button>"
        );
      })
      .join("");

    var rows = items
      .map(function (item) {
        var compatible = item.loaders.indexOf(targetLoader) !== -1 || item.cat === "shaders" || item.cat === "resourcePacks" || item.cat === "dataPacks";
        var installed = isItemInstalled(item, inst);
        var loaderSummary = item.loaders.map(getLoaderLabel).slice(0, 3).join(", ");
        return (
          '<article class="wb-dir-row">' +
            '<div class="wb-dir-glyph" style="--tile-accent:' + item.accent + '">' + esc(item.code) + "</div>" +
            '<div class="wb-dir-body">' +
              '<div class="wb-dir-title-line">' +
                '<span class="wb-dir-title">' + esc(item.title) + "</span>" +
                '<span class="wb-dir-author">by ' + esc(item.author) + "</span>" +
                '<span class="wb-mono" style="font-size:10.5px;color:var(--muted-dim)">v' + esc(item.version) + "</span>" +
              "</div>" +
              '<p class="wb-dir-desc">' + esc(item.desc) + "</p>" +
              '<div class="wb-dir-compat">' +
                (compatible
                  ? '<span class="wb-compat-ok">Compatible · ' + esc(getLoaderLabel(targetLoader)) + " " + esc(targetVer) + "</span>"
                  : '<span class="wb-compat-warn">' + esc(loaderSummary) + " only</span>") +
                "<span>" + esc(item.sizeMb.toFixed(1)) + " MB</span>" +
              "</div>" +
            "</div>" +
            '<div class="wb-dir-dl">' +
              "<strong>" + formatDownloads(item.downloads) + "</strong>" +
              "<span>downloads</span>" +
            "</div>" +
            '<button type="button" class="wb-btn wb-btn-sm' + (installed ? "" : " wb-btn-primary") + '" data-install-id="' + esc(item.id) + '"' + (installed ? " disabled" : "") + ">" +
              (installed ? ICONS.check + "<span>Installed</span>" : ICONS.download + "<span>Install</span>") +
            "</button>" +
          "</article>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="wb-browse">' +
        '<header class="wb-browse-head">' +
          "<div>" +
            '<span class="wb-kicker">Directory</span>' +
            '<h1 class="wb-heading">Content</h1>' +
          "</div>" +
          '<div class="wb-browse-target">' +
            "<span>Target</span>" +
            "<strong>" + esc(inst ? inst.name : "No instance") + "</strong>" +
            '<span class="wb-sep"></span>' +
            "<span>" + esc(getLoaderLabel(targetLoader)) + " " + esc(targetVer) + "</span>" +
          "</div>" +
        "</header>" +
        '<div class="wb-browse-controls">' +
          '<div class="wb-seg" role="tablist" aria-label="Content source">' +
            '<button type="button" class="wb-seg-btn' + (ui.browseSource === "modrinth" ? " is-active" : "") + '" data-source="modrinth">' +
              '<span class="wb-seg-dot"></span><span>Modrinth</span>' +
            "</button>" +
            '<button type="button" class="wb-seg-btn' + (ui.browseSource === "curseforge" ? " is-active" : "") + '" data-source="curseforge">' +
              '<span class="wb-seg-dot"></span><span>CurseForge</span>' +
            "</button>" +
          "</div>" +
          '<div class="wb-browse-filters">' +
            '<div class="wb-search-wrap" style="min-width:220px">' +
              ICONS.search +
              '<input type="search" id="wb-browse-search" class="wb-input" placeholder="Search ' + (ui.browseSource === "modrinth" ? "Modrinth" : "CurseForge") + '..." value="' + esc(ui.browseQuery) + '" />' +
            "</div>" +
            '<select id="wb-browse-loader" class="wb-select" aria-label="Filter by loader">' +
              '<option value="all"' + (ui.browseLoader === "all" ? " selected" : "") + ">All Loaders</option>" +
              '<option value="fabric"' + (ui.browseLoader === "fabric" ? " selected" : "") + ">Fabric</option>" +
              '<option value="vanilla"' + (ui.browseLoader === "vanilla" ? " selected" : "") + ">Vanilla</option>" +
              '<option value="forge"' + (ui.browseLoader === "forge" ? " selected" : "") + ">Forge</option>" +
              '<option value="neoforge"' + (ui.browseLoader === "neoforge" ? " selected" : "") + ">NeoForge</option>" +
              '<option value="quilt"' + (ui.browseLoader === "quilt" ? " selected" : "") + ">Quilt</option>" +
            "</select>" +
            '<select id="wb-browse-sort" class="wb-select" aria-label="Sort results">' +
              '<option value="downloads"' + (ui.browseSort === "downloads" ? " selected" : "") + ">Downloads</option>" +
              '<option value="updated"' + (ui.browseSort === "updated" ? " selected" : "") + ">Recently Updated</option>" +
              '<option value="name"' + (ui.browseSort === "name" ? " selected" : "") + ">Name (A–Z)</option>" +
            "</select>" +
          "</div>" +
        "</div>" +
        '<nav class="wb-cat-strip" role="tablist" aria-label="Content categories">' + catTabs + "</nav>" +
        '<div class="wb-dir-list">' +
          (rows || '<div class="wb-empty">No packages match your current filters.</div>') +
        "</div>" +
      "</div>";

    bindBrowseEvents(root, inst);
  }

  function bindBrowseEvents(root, inst) {
    root.querySelectorAll("[data-source]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.browseSource = btn.getAttribute("data-source");
        renderBrowse();
      });
    });

    root.querySelectorAll("[data-browse-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.browseCat = btn.getAttribute("data-browse-cat");
        renderBrowse();
      });
    });

    var searchEl = root.querySelector("#wb-browse-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        var pos = searchEl.selectionStart;
        ui.browseQuery = searchEl.value;
        renderBrowse();
        var next = document.getElementById("wb-browse-search");
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    var loaderEl = root.querySelector("#wb-browse-loader");
    if (loaderEl) {
      loaderEl.addEventListener("change", function () {
        ui.browseLoader = loaderEl.value;
        renderBrowse();
      });
    }

    var sortEl = root.querySelector("#wb-browse-sort");
    if (sortEl) {
      sortEl.addEventListener("change", function () {
        ui.browseSort = sortEl.value;
        renderBrowse();
      });
    }

    root.querySelectorAll("[data-install-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-install-id");
        var item = null;
        for (var i = 0; i < BROWSE_CATALOG.length; i++) {
          if (BROWSE_CATALOG[i].id === id) { item = BROWSE_CATALOG[i]; break; }
        }
        if (!item || !inst) return;
        btn.disabled = true;
        btn.innerHTML = "<span>Queued...</span>";
        App.enqueueDownload(item.title, item.sizeMb, function () {
          ui.installedIds[inst.id + "::" + item.id] = true;
          var catLabel = item.cat === "modpacks" ? "Mods" : (CAT_LABELS[item.cat] || "Mods");
          if (!Array.isArray(inst.mods)) inst.mods = [];
          inst.mods.push({
            name: item.title,
            file: item.file,
            author: item.author,
            version: item.version,
            enabled: true,
            category: catLabel
          });
          App.log("SYNC", "Installed " + item.title + " (" + item.version + ") into " + inst.name);
          if (typeof App.emit === "function") App.emit("instances", App.state.instances);
          renderBrowse();
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 3: #view-skins ("Wardrobe")
     ------------------------------------------------------------------------ */
  function applyStageTransform(smooth) {
    if (ui.skinHandle) {
      if (typeof ui.skinHandle.setRotation === "function") {
        ui.skinHandle.setRotation(ui.skinYaw, ui.skinPitch, !!smooth);
      }
      if (typeof ui.skinHandle.setZoom === "function") {
        ui.skinHandle.setZoom(ui.skinZoom);
      }
      return;
    }
    var pivot = document.getElementById("wb-sk-pivot");
    if (pivot) {
      pivot.style.transform =
        "scale(" + ui.skinZoom.toFixed(3) + ") rotateX(" + ui.skinPitch.toFixed(1) + "deg) rotateY(" + ui.skinYaw.toFixed(1) + "deg)";
    }
  }

  function mountStageCharacter() {
    var mount = document.getElementById("wb-sk-mount");
    if (!mount || typeof App.renderVoxelCharacter !== "function") return;
    var skin = getWornSkinSafe();
    var pose = App.state.skinPose || "idle";
    var layers = getSkinLayers();
    mount.innerHTML = "";
    ui.skinHandle = App.renderVoxelCharacter(mount, {
      skinUrl: getSkinUrl(skin),
      pose: pose,
      scale: 8,
      arms: getSkinArms(skin),
      layers: layers,
      yaw: ui.skinYaw,
      pitch: ui.skinPitch,
      zoom: ui.skinZoom
    });
    syncStageLayerDOM(mount, layers);
    applyStageTransform(false);
  }

  function syncStageLayerDOM(container, layers) {
    if (!container) return;
    ["hat", "jacket", "sleeves", "pants"].forEach(function (key) {
      var nodes = container.querySelectorAll('[data-layer="' + key + '"]');
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].classList.toggle("is-hidden", !layers[key]);
      }
    });
  }

  function renderSkins() {
    var root = document.getElementById("view-skins");
    if (!root) return;

    var nationId = App.state.nation || "aquaris";
    var nationObj = (App.NATIONS && App.NATIONS[nationId]) || { name: "Aquaris", rgb: "119, 223, 255" };
    var skin = getWornSkinSafe();
    var skins = Array.isArray(App.state.skins) ? App.state.skins : [];
    var layers = getSkinLayers();
    var currentPose = App.state.skinPose || "idle";
    var armsLabel = getSkinArms(skin) === "slim" ? "Slim (3px)" : "Classic (4px)";

    var layerDefs = [
      { id: "hat", label: "Hat" },
      { id: "jacket", label: "Jacket" },
      { id: "sleeves", label: "Sleeves" },
      { id: "pants", label: "Pants" }
    ];

    var layerBtns = layerDefs
      .map(function (l) {
        var on = layers[l.id] !== false;
        return (
          '<button type="button" class="sk-layer-btn' + (on ? " is-on" : "") + '" data-layer-toggle="' + l.id + '" aria-pressed="' + (on ? "true" : "false") + '">' +
            l.label +
          "</button>"
        );
      })
      .join("");

    var poseBtns = POSES.map(function (p) {
      return (
        '<button type="button" class="sk-pose-btn' + (currentPose === p.id ? " is-active" : "") + '" data-pose="' + p.id + '" title="' + p.label + '" aria-label="' + p.label + ' pose">' +
          p.icon +
        "</button>"
      );
    }).join("");

    var presetCount = 0;
    var customCount = 0;
    var cards = skins
      .map(function (s) {
        var isWorn = skin && s.id === skin.id;
        var isCustom = s.preset === false || (!s.preset && (!!s.custom || s.nation === "custom" || !s.nation));
        if (isCustom) customCount++;
        else presetCount++;
        var cardNation = s.nation && App.NATIONS && App.NATIONS[s.nation];
        var cardRgb = cardNation ? cardNation.rgb : nationObj.rgb;
        return (
          '<button type="button" class="sk-card' + (isWorn ? " is-worn" : "") + '" data-skin-id="' + esc(s.id) + '" style="--card-rgb:' + cardRgb + '">' +
            '<div class="sk-card-preview">' +
              '<canvas width="64" height="128" style="width:52px;height:104px" data-preview-skin="' + esc(s.id) + '"></canvas>' +
            "</div>" +
            '<span class="sk-card-name">' + esc(s.name) + "</span>" +
            '<span class="sk-card-meta">' +
              "<span>" + (getSkinArms(s) === "slim" ? "Slim" : "Classic") + "</span>" +
              (isWorn ? '<span class="sk-card-state">Equipped</span>' : "<span>64×64</span>") +
            "</span>" +
          "</button>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="wb-skins">' +
        '<div class="sk-stage" id="wb-sk-stage">' +
          '<div class="sk-stage-beam"></div>' +
          '<div class="sk-stage-watermark">' + esc(nationObj.name) + "</div>" +
          '<div class="sk-stage-floor"></div>' +
          '<div class="sk-stage-viewport">' +
            '<div class="sk-stage-pivot" id="wb-sk-pivot">' +
              '<div id="wb-sk-mount"></div>' +
            "</div>" +
          "</div>" +
          '<div class="sk-layer-dock" role="group" aria-label="Outer skin layers">' +
            '<span class="sk-layer-label">LAYERS</span>' +
            layerBtns +
          "</div>" +
          '<div class="sk-pose-dock" role="group" aria-label="Character poses">' +
            poseBtns +
            '<div class="sk-pose-sep"></div>' +
            '<button type="button" class="sk-pose-btn" id="wb-sk-reset" title="Reset camera" aria-label="Reset camera">' + ICONS.reset + "</button>" +
          "</div>" +
          '<div class="sk-nameplate">' +
            '<span class="wb-kicker">Equipped Skin</span>' +
            '<h1 class="sk-nameplate-title">' + esc(skin ? skin.name : "Elemental Wanderer") + "</h1>" +
            '<div class="sk-nameplate-sub">64×64 · ' + armsLabel + " · CustomSkinLoader synced</div>" +
          "</div>" +
          '<div class="sk-hint">Drag to orbit · Scroll to zoom</div>' +
        "</div>" +
        '<section class="sk-rail-section">' +
          '<div class="sk-rail-head">' +
            "<div>" +
              '<span class="wb-kicker">Collection</span>' +
              "<h2>Wardrobe</h2>" +
            "</div>" +
            '<span class="wb-counter">' + presetCount + " presets" + (customCount ? " · " + customCount + " custom" : "") + "</span>" +
          "</div>" +
          '<div class="sk-rail-grid">' +
            cards +
            '<label class="sk-import-tile" for="wb-skin-file">' +
              ICONS.upload +
              "<strong>+ Import PNG</strong>" +
              "<span>64×64 or 64×32 skin</span>" +
              '<input type="file" id="wb-skin-file" accept="image/png" hidden />' +
            "</label>" +
          "</div>" +
        "</section>" +
      "</div>";

    // Draw 2D front-body previews
    root.querySelectorAll("canvas[data-preview-skin]").forEach(function (canvas) {
      var sid = canvas.getAttribute("data-preview-skin");
      var found = null;
      for (var i = 0; i < skins.length; i++) {
        if (skins[i].id === sid) { found = skins[i]; break; }
      }
      if (found) {
        drawSkinBody(canvas, getSkinUrl(found), getSkinArms(found), layers);
      }
    });

    mountStageCharacter();
    bindSkinsEvents(root);
  }

  function bindSkinsEvents(root) {
    var stage = root.querySelector("#wb-sk-stage");
    if (stage) {
      stage.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".sk-layer-dock, .sk-pose-dock")) return;
        ui.skinDragging = true;
        ui.dragStartX = e.clientX;
        ui.dragStartY = e.clientY;
        ui.dragStartYaw = ui.skinYaw;
        ui.dragStartPitch = ui.skinPitch;
        stage.classList.add("is-dragging");
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      });
      stage.addEventListener("pointermove", function (e) {
        if (!ui.skinDragging) return;
        ui.skinYaw = ui.dragStartYaw + (e.clientX - ui.dragStartX) * 0.65;
        ui.skinPitch = Math.max(-32, Math.min(28, ui.dragStartPitch - (e.clientY - ui.dragStartY) * 0.4));
        applyStageTransform();
      });
      function endDrag() {
        ui.skinDragging = false;
        stage.classList.remove("is-dragging");
      }
      stage.addEventListener("pointerup", endDrag);
      stage.addEventListener("pointercancel", endDrag);
      stage.addEventListener("wheel", function (e) {
        e.preventDefault();
        var delta = e.deltaY > 0 ? -0.08 : 0.08;
        ui.skinZoom = Math.max(0.65, Math.min(1.55, ui.skinZoom + delta));
        applyStageTransform();
      }, { passive: false });
    }

    root.querySelectorAll("[data-layer-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-layer-toggle");
        if (!App.state.skinLayers || typeof App.state.skinLayers !== "object") {
          App.state.skinLayers = { hat: true, jacket: true, sleeves: true, pants: true };
        }
        App.state.skinLayers[key] = App.state.skinLayers[key] === false;
        var isOn = App.state.skinLayers[key] !== false;
        btn.classList.toggle("is-on", isOn);
        btn.setAttribute("aria-pressed", isOn ? "true" : "false");
        if (ui.skinHandle && typeof ui.skinHandle.setLayers === "function") {
          ui.skinHandle.setLayers(App.state.skinLayers);
        }
        syncStageLayerDOM(document.getElementById("wb-sk-mount"), getSkinLayers());
        // Update 2D rail previews to reflect layer visibility
        var skins = Array.isArray(App.state.skins) ? App.state.skins : [];
        root.querySelectorAll("canvas[data-preview-skin]").forEach(function (c) {
          var sid = c.getAttribute("data-preview-skin");
          for (var i = 0; i < skins.length; i++) {
            if (skins[i].id === sid) {
              drawSkinBody(c, getSkinUrl(skins[i]), getSkinArms(skins[i]), getSkinLayers());
              break;
            }
          }
        });
        if (typeof App.emit === "function") App.emit("skin", getWornSkinSafe());
      });
    });

    root.querySelectorAll("[data-pose]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pose = btn.getAttribute("data-pose");
        App.state.skinPose = pose;
        root.querySelectorAll("[data-pose]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-pose") === pose);
        });
        if (ui.skinHandle && typeof ui.skinHandle.setPose === "function") {
          ui.skinHandle.setPose(pose);
        } else {
          mountStageCharacter();
        }
        if (typeof App.emit === "function") App.emit("skin", getWornSkinSafe());
      });
    });

    var resetBtn = root.querySelector("#wb-sk-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        ui.skinYaw = -22;
        ui.skinPitch = -6;
        ui.skinZoom = 1;
        applyStageTransform(true);
      });
    }

    root.querySelectorAll("[data-skin-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-skin-id");
        if (typeof App.setWornSkin === "function") {
          App.setWornSkin(id);
        } else {
          App.state.wornSkinId = id;
          renderSkins();
        }
        var skin = getWornSkinSafe();
        if (skin) App.toast("Equipped " + skin.name);
      });
    });

    var fileInput = root.querySelector("#wb-skin-file");
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          convertLegacySkinIfNeeded(String(reader.result || ""), function (err, convertedUrl, note) {
            if (err) {
              App.toast(err);
              App.log("WARN", err);
              return;
            }
            var cleanName = file.name.replace(/\.png$/i, "").replace(/[_-]+/g, " ").trim() || "Custom Skin";
            if (typeof App.addCustomSkin === "function") {
              App.addCustomSkin(cleanName, convertedUrl, "classic");
            }
            App.log("SYNC", "Imported skin " + cleanName + " (" + note + ")");
            App.toast("Imported " + cleanName);
            renderSkins();
          });
        };
        reader.readAsDataURL(file);
        fileInput.value = "";
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 4: #view-settings ("Settings")
     ------------------------------------------------------------------------ */
  function flashAutoSave() {
    var el = document.getElementById("wb-autosave-indicator");
    if (!el) return;
    el.classList.add("is-flash");
    el.innerHTML = ICONS.check + "<span>Saved</span>";
    clearTimeout(ui.saveFlashTimer);
    ui.saveFlashTimer = setTimeout(function () {
      var cur = document.getElementById("wb-autosave-indicator");
      if (cur) {
        cur.classList.remove("is-flash");
        cur.innerHTML = ICONS.check + "<span>Auto-saved</span>";
      }
    }, 1600);
  }

  function renderSettings() {
    var root = document.getElementById("view-settings");
    if (!root) return;

    var settings = App.state.settings || {};
    var account = resolveActiveAccount();
    var worn = getWornSkinSafe();
    var gameDir = settings.gameDir || "C:\\Users\\Chalana\\AppData\\Roaming\\UgeAppageLauncher";
    var voiceChat = settings.voiceChatEnabled !== false;
    var discordRpc = settings.discordRpc !== false;
    var homePose = settings.homePose || App.state.skinPose || "idle";
    var ramGb = settings.memoryMb ? Math.round(settings.memoryMb / 1024) : (settings.ramGb || 4);
    var accMode = account.modeLabel || account.mode || "Offline Profile";

    root.innerHTML =
      '<div class="wb-settings">' +
        '<header class="wb-settings-head">' +
          "<div>" +
            '<span class="wb-kicker">Preferences</span>' +
            '<h1 class="wb-heading">Settings</h1>' +
          "</div>" +
          '<span class="wb-autosave" id="wb-autosave-indicator">' + ICONS.check + "<span>Auto-saved</span></span>" +
        "</header>" +

        '<div class="wb-account-strip">' +
          '<div class="wb-account-info">' +
            '<canvas class="wb-account-face" id="wb-settings-face" width="64" height="64"></canvas>' +
            "<div>" +
              '<span class="wb-account-name">' + esc(account.username || account.name || "Player") + "</span>" +
              '<span class="wb-account-mode">' + esc(accMode) + " · CustomSkinLoader active</span>" +
            "</div>" +
          "</div>" +
          '<button type="button" class="wb-btn" id="wb-manage-accounts">' +
            ICONS.users + "<span>Manage Accounts</span>" +
          "</button>" +
        "</div>" +

        '<div class="wb-settings-section-label">Runtime</div>' +
        '<div class="wb-setting-row is-stacked">' +
          "<div>" +
            '<label class="wb-setting-label" for="wb-set-gamedir">Game Directory</label>' +
            '<span class="wb-setting-desc">Root folder for instances, assets, worlds, and cached mod libraries.</span>' +
          "</div>" +
          '<div class="wb-path-control">' +
            '<input type="text" id="wb-set-gamedir" class="wb-input" value="' + esc(gameDir) + '" />' +
            '<button type="button" class="wb-btn wb-btn-sm" id="wb-set-copy-dir">' + ICONS.copy + "<span>Copy</span></button>" +
            '<button type="button" class="wb-btn wb-btn-sm" id="wb-set-browse-dir">' + ICONS.folder + "<span>Browse</span></button>" +
          "</div>" +
        "</div>" +

        '<div class="wb-setting-row">' +
          "<div>" +
            '<span class="wb-setting-label">Default Memory Allocation</span>' +
            '<span class="wb-setting-desc">Applied to newly created instances unless overridden per profile.</span>' +
          "</div>" +
          '<div class="wb-range-wrap">' +
            '<input type="range" id="wb-set-ram" class="wb-range" min="2" max="16" step="1" value="' + ramGb + '" />' +
            '<span class="wb-range-val" id="wb-set-ram-val">' + ramGb + " GB</span>" +
          "</div>" +
        "</div>" +

        '<div class="wb-settings-section-label">Season 4 Integration</div>' +
        '<div class="wb-setting-row">' +
          "<div>" +
            '<span class="wb-setting-label">Simple Voice Chat</span>' +
            '<span class="wb-setting-desc">Verify proximity voice plugin and microphone routing before joining Season 4.</span>' +
          "</div>" +
          '<button type="button" role="switch" aria-checked="' + (voiceChat ? "true" : "false") + '" aria-label="Toggle Simple Voice Chat" class="wb-switch' + (voiceChat ? " is-on" : "") + '" id="wb-set-voice">' +
            '<span class="wb-switch-thumb"></span>' +
          "</button>" +
        "</div>" +

        '<div class="wb-setting-row">' +
          "<div>" +
            '<label class="wb-setting-label" for="wb-set-pose">Home Character Pose</label>' +
            '<span class="wb-setting-desc">Default stance used by the 3D character on the Portal screen.</span>' +
          "</div>" +
          '<select id="wb-set-pose" class="wb-select" style="min-width:140px">' +
            POSES.map(function (p) {
              return '<option value="' + p.id + '"' + (homePose === p.id ? " selected" : "") + ">" + p.label + "</option>";
            }).join("") +
          "</select>" +
        "</div>" +

        '<div class="wb-setting-row">' +
          "<div>" +
            '<span class="wb-setting-label">Discord Rich Presence</span>' +
            '<span class="wb-setting-desc">Display active Season 4 nation, server status, and elapsed play time in Discord.</span>' +
          "</div>" +
          '<button type="button" role="switch" aria-checked="' + (discordRpc ? "true" : "false") + '" aria-label="Toggle Discord Rich Presence" class="wb-switch' + (discordRpc ? " is-on" : "") + '" id="wb-set-discord">' +
            '<span class="wb-switch-thumb"></span>' +
          "</button>" +
        "</div>" +

        '<div class="wb-settings-section-label">Launcher</div>' +
        '<div class="wb-setting-row">' +
          "<div>" +
            '<span class="wb-setting-label">Advanced Mode</span>' +
            '<span class="wb-setting-desc">Show the live Console telemetry tab in the sidebar.</span>' +
          "</div>" +
          '<button type="button" role="switch" aria-checked="' + (settings.advancedMode ? "true" : "false") + '" aria-label="Toggle Advanced Mode" class="wb-switch' + (settings.advancedMode ? " is-on" : "") + '" id="wb-set-advanced">' +
            '<span class="wb-switch-thumb"></span>' +
          "</button>" +
        "</div>" +

        '<div class="wb-setting-row">' +
          "<div>" +
            '<span class="wb-setting-label">Launcher Updates</span>' +
            '<span class="wb-setting-desc">Uge Appage Launcher v0.7.0 · Stable channel (Windows x64).</span>' +
          "</div>" +
          '<div style="display:flex;align-items:center;gap:8px">' +
            '<button type="button" class="wb-btn wb-btn-ghost" id="wb-release-notes"><span>Release Notes</span></button>' +
            '<button type="button" class="wb-btn" id="wb-check-updates">' +
              ICONS.refresh + "<span>Check Now</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>";

    var faceCanvas = document.getElementById("wb-settings-face");
    if (faceCanvas && worn) {
      drawSkinFace(faceCanvas, getSkinUrl(worn), getSkinLayers().hat);
    }

    var accBtn = root.querySelector("#wb-manage-accounts");
    if (accBtn) {
      accBtn.addEventListener("click", function () {
        App.openModal("accounts");
      });
    }

    var dirInput = root.querySelector("#wb-set-gamedir");
    if (dirInput) {
      dirInput.addEventListener("change", function () {
        App.updateSetting("gameDir", dirInput.value.trim());
        flashAutoSave();
      });
    }

    var copyDir = root.querySelector("#wb-set-copy-dir");
    if (copyDir && dirInput) {
      copyDir.addEventListener("click", function () {
        App.copy(dirInput.value, "Game directory");
      });
    }

    var browseDir = root.querySelector("#wb-set-browse-dir");
    if (browseDir && dirInput) {
      browseDir.addEventListener("click", function () {
        App.toast("Folder picker available in native desktop build");
        App.log("INFO", "Game directory verified: " + dirInput.value);
      });
    }

    var ramEl = root.querySelector("#wb-set-ram");
    var ramVal = root.querySelector("#wb-set-ram-val");
    if (ramEl) {
      ramEl.addEventListener("input", function () {
        if (ramVal) ramVal.textContent = ramEl.value + " GB";
      });
      ramEl.addEventListener("change", function () {
        var gb = parseInt(ramEl.value, 10);
        App.updateSetting("memoryMb", gb * 1024);
        flashAutoSave();
      });
    }

    var voiceBtn = root.querySelector("#wb-set-voice");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", function () {
        var next = !(App.state.settings && App.state.settings.voiceChatEnabled !== false);
        App.updateSetting("voiceChatEnabled", next);
        voiceBtn.classList.toggle("is-on", next);
        voiceBtn.setAttribute("aria-checked", next ? "true" : "false");
        flashAutoSave();
      });
    }

    var poseSel = root.querySelector("#wb-set-pose");
    if (poseSel) {
      poseSel.addEventListener("change", function () {
        App.updateSetting("homePose", poseSel.value);
        App.state.skinPose = poseSel.value;
        flashAutoSave();
      });
    }

    var discBtn = root.querySelector("#wb-set-discord");
    if (discBtn) {
      discBtn.addEventListener("click", function () {
        var next = !(App.state.settings && App.state.settings.discordRpc !== false);
        App.updateSetting("discordRpc", next);
        discBtn.classList.toggle("is-on", next);
        discBtn.setAttribute("aria-checked", next ? "true" : "false");
        flashAutoSave();
      });
    }

    var advBtn = root.querySelector("#wb-set-advanced");
    if (advBtn) {
      advBtn.addEventListener("click", function () {
        var next = !(App.state.settings && App.state.settings.advancedMode);
        App.updateSetting("advancedMode", next);
        advBtn.classList.toggle("is-on", next);
        advBtn.setAttribute("aria-checked", next ? "true" : "false");
        App.toast(next ? "Advanced Mode enabled" : "Advanced Mode disabled");
        flashAutoSave();
      });
    }

    var notesBtn = root.querySelector("#wb-release-notes");
    if (notesBtn) {
      notesBtn.addEventListener("click", function () {
        App.openModal("whatsnew");
      });
    }

    var updBtn = root.querySelector("#wb-check-updates");
    if (updBtn) {
      updBtn.addEventListener("click", function () {
        App.openModal("updater");
      });
    }
  }

  /* ------------------------------------------------------------------------
     VIEW: #view-modpack ("Mods" — Season IV Mod Manager)
     ------------------------------------------------------------------------ */
  function renderModpack() {
    var root = document.getElementById("view-modpack");
    if (!root) return;

    var inst = (App.state.instances && App.state.instances[0]) || {
      id: "inst-s4",
      name: "Season 4 · Elemental Pack",
      loader: "fabric",
      version: "1.21.4",
      mods: []
    };
    var mods = Array.isArray(inst.mods) ? inst.mods : [];
    var cats = ["All", "Mods", "Resource Packs", "Shaders", "Data Packs"];
    var q = ui.modpackQuery.trim().toLowerCase();

    var catCounts = { All: mods.length };
    mods.forEach(function (m) {
      var c = m.category || "Mods";
      catCounts[c] = (catCounts[c] || 0) + 1;
    });

    var filtered = mods
      .map(function (m, idx) { return { mod: m, idx: idx }; })
      .filter(function (entry) {
        var c = entry.mod.category || "Mods";
        if (ui.modpackCat !== "All" && c !== ui.modpackCat) return false;
        if (!q) return true;
        var hay = (entry.mod.name + " " + (entry.mod.file || "") + " " + (entry.mod.author || "") + " " + c).toLowerCase();
        return hay.indexOf(q) !== -1;
      });

    var enabledCount = mods.filter(function (m) { return m.enabled !== false; }).length;

    var catTabsHtml = cats
      .map(function (cat) {
        var active = ui.modpackCat === cat;
        var count = catCounts[cat] || 0;
        return (
          '<button type="button" class="wb-tab' + (active ? " is-active" : "") + '" data-mp-cat="' + esc(cat) + '" role="tab" aria-selected="' + (active ? "true" : "false") + '">' +
            esc(cat) + ' <span class="wb-tab-count">' + count + "</span>" +
          "</button>"
        );
      })
      .join("");

    var rowsHtml = filtered
      .map(function (entry) {
        var m = entry.mod;
        var on = m.enabled !== false;
        var badge = m.required
          ? '<span class="wb-mp-badge is-core">Core</span>'
          : (m.official ? '<span class="wb-mp-badge">Official</span>' : "");
        var removeBtn = m.required
          ? ""
          : '<button type="button" class="wb-mp-del" data-mp-remove="' + entry.idx + '" title="Remove ' + esc(m.name) + '" aria-label="Remove ' + esc(m.name) + '">' + ICONS.trash + "</button>";
        return (
          '<div class="wb-mp-row' + (on ? "" : " is-disabled") + '">' +
            '<div class="wb-mp-info">' +
              '<div class="wb-mp-title-line">' +
                '<span class="wb-mp-name">' + esc(m.name) + "</span>" +
                badge +
                '<span class="wb-mp-cat">' + esc(m.category || "Mods") + "</span>" +
              "</div>" +
              '<span class="wb-mp-file mono">' + esc(m.file || "") + (m.author ? " · " + esc(m.author) : "") + (m.version && m.version !== "local" ? " · v" + esc(m.version) : "") + "</span>" +
            "</div>" +
            '<div class="wb-mp-actions">' +
              removeBtn +
              '<button type="button" role="switch" aria-checked="' + (on ? "true" : "false") + '" aria-label="Toggle ' + esc(m.name) + '" class="wb-switch' + (on ? " is-on" : "") + '" data-mp-toggle="' + entry.idx + '">' +
                '<span class="wb-switch-thumb"></span>' +
              "</button>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="wb-modpack">' +
        '<header class="wb-modpack-head">' +
          "<div>" +
            '<span class="wb-kicker">Season IV · Fabric ' + esc(inst.version || "1.21.4") + "</span>" +
            '<div class="wb-title-row">' +
              '<h1 class="wb-heading">Mods</h1>' +
              '<span class="wb-counter">' + enabledCount + " / " + mods.length + " enabled</span>" +
            "</div>" +
          "</div>" +
          '<div class="wb-mp-head-actions">' +
            '<button type="button" class="wb-btn wb-btn-ghost" id="wb-mp-sync">' +
              ICONS.refresh + "<span>Sync Pack</span>" +
            "</button>" +
            '<button type="button" class="wb-btn wb-btn-accent" id="wb-mp-add">' +
              ICONS.plus + "<span>Add Mod</span>" +
            "</button>" +
          "</div>" +
        "</header>" +
        '<div class="wb-modpack-bar">' +
          '<div class="wb-mp-tabs" role="tablist" aria-label="Addon categories">' +
            catTabsHtml +
          "</div>" +
          '<div class="wb-search-wrap" style="padding:4px 0;max-width:250px;width:100%">' +
            ICONS.search +
            '<input type="search" id="wb-mp-search" class="wb-input" style="height:28px" placeholder="Filter mods, shaders, packs..." value="' + esc(ui.modpackQuery) + '" />' +
          "</div>" +
        "</div>" +
        '<div class="wb-mp-list">' +
          (rowsHtml || '<div class="wb-empty" style="border-bottom:0">No mods or packs match this filter.</div>') +
        "</div>" +
      "</div>";

    var addBtn = root.querySelector("#wb-mp-add");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        App.openModal("add-mod");
      });
    }

    var syncBtn = root.querySelector("#wb-mp-sync");
    if (syncBtn) {
      syncBtn.addEventListener("click", function () {
        if (typeof App.enqueueDownload === "function") {
          App.enqueueDownload("Season IV Pack Sync (" + inst.version + ")", 18.4, function () {
            App.toast("Season IV modpack verified");
          });
        } else {
          App.toast("Season IV modpack verified");
        }
      });
    }

    root.querySelectorAll("[data-mp-cat]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        ui.modpackCat = tab.getAttribute("data-mp-cat") || "All";
        renderModpack();
      });
    });

    var searchEl = root.querySelector("#wb-mp-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        var pos = searchEl.selectionStart;
        ui.modpackQuery = searchEl.value;
        renderModpack();
        var next = document.getElementById("wb-mp-search");
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    root.querySelectorAll("[data-mp-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-mp-toggle"), 10);
        if (!isNaN(idx) && typeof App.toggleMod === "function") {
          App.toggleMod(inst.id, idx);
        }
      });
    });

    root.querySelectorAll("[data-mp-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-mp-remove"), 10);
        if (!isNaN(idx) && typeof App.removeMod === "function") {
          App.removeMod(inst.id, idx);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW 5: #view-logs ("Console")
     ------------------------------------------------------------------------ */
  function getLogEntries() {
    var raw = Array.isArray(App.state.logs) ? App.state.logs : [];
    return raw.map(function (entry) {
      if (typeof entry === "string") {
        return { time: "--:--:--", level: "INFO", msg: entry };
      }
      return {
        time: entry.time || entry.ts || entry.timestamp || "--:--:--",
        level: String(entry.level || "INFO").toUpperCase(),
        msg: entry.msg || entry.message || ""
      };
    });
  }

  function renderLogs() {
    var root = document.getElementById("view-logs");
    if (!root) return;

    var prevBody = document.getElementById("wb-logs-body");
    var stickBottom = !prevBody || prevBody.scrollHeight - prevBody.scrollTop - prevBody.clientHeight < 60;

    var all = getLogEntries();
    var q = ui.logQuery.trim().toLowerCase();
    var filtered = all.filter(function (row) {
      if (ui.logFilter !== "ALL" && row.level !== ui.logFilter) return false;
      if (q && (row.level + " " + row.msg).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    var filters = ["ALL", "INFO", "PORTAL", "AUTH", "SYNC"];
    var filterTabs = filters
      .map(function (lvl) {
        return (
          '<button type="button" class="wb-tab' + (ui.logFilter === lvl ? " is-active" : "") + '" data-log-filter="' + lvl + '">' +
            lvl +
          "</button>"
        );
      })
      .join("");

    var rowsHtml = filtered
      .map(function (r) {
        return (
          '<div class="wb-log-row">' +
            '<span class="wb-log-time">' + esc(r.time) + "</span>" +
            '<span class="wb-log-level" data-level="' + esc(r.level) + '">' + esc(r.level) + "</span>" +
            '<span class="wb-log-msg">' + esc(r.msg) + "</span>" +
          "</div>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="wb-logs">' +
        '<header class="wb-logs-head">' +
          '<div class="wb-logs-title-group">' +
            '<span class="wb-kicker">Telemetry</span>' +
            '<div class="wb-title-row">' +
              "<h2>Console</h2>" +
              '<span class="wb-counter">' + filtered.length + " / " + all.length + " entries</span>" +
            "</div>" +
          "</div>" +
          '<div class="wb-subtools">' +
            '<button type="button" class="wb-btn wb-btn-sm" id="wb-logs-copy">' + ICONS.copy + "<span>Copy All</span></button>" +
            '<button type="button" class="wb-btn wb-btn-sm wb-btn-ghost" id="wb-logs-clear">' + ICONS.trash + "<span>Clear</span></button>" +
          "</div>" +
        "</header>" +
        '<div class="wb-logs-bar">' +
          '<div class="wb-logs-filters" role="tablist" aria-label="Log level filter">' + filterTabs + "</div>" +
          '<div class="wb-search-wrap" style="padding:5px 0">' +
            ICONS.search +
            '<input type="search" id="wb-logs-search" class="wb-input" style="height:26px" placeholder="Filter output..." value="' + esc(ui.logQuery) + '" />' +
          "</div>" +
        "</div>" +
        '<div class="wb-logs-body" id="wb-logs-body">' +
          (rowsHtml || '<div class="wb-empty" style="border-bottom:0">No log entries match the active filter.</div>') +
        "</div>" +
      "</div>";

    var bodyEl = document.getElementById("wb-logs-body");
    if (bodyEl && stickBottom) {
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }

    root.querySelectorAll("[data-log-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ui.logFilter = btn.getAttribute("data-log-filter");
        renderLogs();
      });
    });

    var searchEl = root.querySelector("#wb-logs-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        var pos = searchEl.selectionStart;
        ui.logQuery = searchEl.value;
        renderLogs();
        var next = document.getElementById("wb-logs-search");
        if (next) {
          next.focus();
          try { next.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }

    var copyBtn = root.querySelector("#wb-logs-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = filtered
          .map(function (r) { return "[" + r.time + "] [" + r.level + "] " + r.msg; })
          .join("\n");
        App.copy(text || "(empty console)", "Console logs");
      });
    }

    var clearBtn = root.querySelector("#wb-logs-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (Array.isArray(App.state.logs)) {
          App.state.logs.length = 0;
        }
        App.toast("Console cleared");
        renderLogs();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Reactivity Subscriptions & Boot
     ------------------------------------------------------------------------ */
  function safeRender(fn) {
    try { fn(); } catch (err) {
      if (window.console && console.error) console.error("[workbench]", err);
    }
  }

  function renderAll() {
    safeRender(renderSkins);
    safeRender(renderSettings);
    safeRender(renderModpack);
    safeRender(renderLogs);
  }

  if (typeof App.on === "function") {
    App.on("instances", function () {
      safeRender(renderModpack);
    });
    App.on("logs", function () {
      safeRender(renderLogs);
    });
    App.on("nation", function () {
      // Update watermark & accent smoothly on active Wardrobe stage without rebuilding drag state
      var wm = document.querySelector("#view-skins .sk-stage-watermark");
      var n = App.NATIONS && App.NATIONS[App.state.nation];
      if (wm && n) wm.textContent = n.name;
      safeRender(renderSkins);
    });
    App.on("skin", function (detail) {
      // Avoid recursive re-render if triggered by our own layer/pose click while user orbits
      var activeSkin = getWornSkinSafe();
      var titleEl = document.querySelector("#view-skins .sk-nameplate-title");
      var mounted = document.getElementById("wb-sk-mount");
      if (!mounted || (detail && detail.id && titleEl && titleEl.textContent !== detail.name)) {
        safeRender(renderSkins);
      } else if (activeSkin && titleEl && titleEl.textContent !== activeSkin.name) {
        safeRender(renderSkins);
      }
      var faceCanvas = document.getElementById("wb-settings-face");
      if (faceCanvas && activeSkin) {
        drawSkinFace(faceCanvas, getSkinUrl(activeSkin), getSkinLayers().hat);
      }
    });
    App.on("account", function () {
      safeRender(renderSettings);
    });
    App.on("settings", function () {
      safeRender(renderSettings);
    });
  }

  renderAll();
})();
