/* ==========================================================================
   Uge Appage SMP Launcher — Play (Home) View
   Focused single-screen portal: hero + 2x2 server info + 3D character,
   compact Four Nations selector (theme + skin sync), and community links.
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
    aquaris: "linear-gradient(145deg, #104152 0%, #092630 55%, #041013 100%)",
    stonfall: "linear-gradient(145deg, #4b3d2b 0%, #272017 55%, #0a0d0b 100%)",
    ashland: "linear-gradient(145deg, #5a2618 0%, #2b120e 55%, #0a0707 100%)",
    skyborn: "linear-gradient(145deg, #2d4c5c 0%, #162a33 55%, #071215 100%)"
  };

  var NATION_SIGILS = {
    aquaris:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3.2c-3.2 4.3-6 7.5-6 10.6a6 6 0 0 0 12 0c0-3.1-2.8-6.3-6-10.6Z"/>' +
      '<path d="M9.2 14.2a3.1 3.1 0 0 0 2.8 2.6"/>' +
      "</svg>",
    stonfall:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 19 9.5 7l4.2 7.2 2.8-4.4L21 19H3Z"/>' +
      '<path d="M7.8 11.4 9.5 13l1.9-1.7"/>' +
      "</svg>",
    ashland:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12.4 2.8c.4 3.4 2.9 5.3 4.2 7.7a5.9 5.9 0 1 1-9.9 5.8c-.3-2.6 1.2-5 2.4-6.4.2 1.7 1 2.7 2 3.1-.4-2.9.2-6.2 1.3-10.2Z"/>' +
      "</svg>",
    skyborn:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3.5 9.5h11a2.5 2.5 0 1 0-2.5-2.5"/>' +
      '<path d="M3.5 13.5h14a2.5 2.5 0 1 1-2.5 2.5"/>' +
      '<path d="M5.5 17.5h6"/>' +
      "</svg>"
  };

  var ICONS = {
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="9" y="9" width="11" height="11" rx="1.5"/>' +
      '<path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5V4A1.5 1.5 0 0 1 4 2.5h9.5A1.5 1.5 0 0 1 15 4v1"/>' +
      "</svg>",
    extArrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M7 17 17 7"/>' +
      '<path d="M8.5 7H17v8.5"/>' +
      "</svg>"
  };

  var COMMUNITY_LINKS = [
    { label: "News", href: "https://ugeappagesmp.online/news" },
    { label: "Rules (EN / සිංහල)", href: "https://ugeappagesmp.online/rules" },
    { label: "Whitelist Apply", href: "https://ugeappagesmp.online/apply" },
    { label: "Four Seasons Archive", href: "https://ugeappagesmp.online/seasons" }
  ];

  var currentPose = "idle";
  var voxelMounted = false;
  var voxelHandle = null;
  var lastSkinKey = "";
  var portalBound = false;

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

  function capitalize(s) {
    var str = String(s || "");
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
  }

  function getNations() {
    var api = app();
    var src = (api && api.NATIONS) || {};
    return NATION_ORDER.map(function (id) {
      var n = src[id] || {};
      return {
        id: id,
        name: n.name || capitalize(id),
        element: n.element || "",
        hex: n.hex || "#77dfff",
        rgb: n.rgb || "119, 223, 255",
        tag: n.tag || "",
        quote: n.quote || "",
        slice: n.slice || "0%"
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
    var pose = (api && api.state && api.state.skinPose) || currentPose || "idle";
    return POSES.indexOf(pose) >= 0 ? pose : "idle";
  }

  function getSkinSignature() {
    var api = app();
    var skin = api && typeof api.getWornSkin === "function" ? api.getWornSkin() : null;
    var layers = (api && api.state && api.state.skinLayers) || {};
    return [
      skin ? skin.id || skin.name || "skin" : "none",
      skin ? (skin.dataUrl || "").slice(-16) : "",
      getCurrentPose(),
      layers.hat !== false ? 1 : 0,
      layers.jacket !== false ? 1 : 0,
      layers.sleeves !== false ? 1 : 0,
      layers.pants !== false ? 1 : 0
    ].join("|");
  }

  function buildPortalHTML() {
    var api = app();
    var state = (api && api.state) || {};
    var activeNationId = state.nation || "aquaris";
    var activeNation = getNationById(activeNationId);
    var voiceEnabled = !(state.settings && state.settings.voiceChatEnabled === false);
    var poseLabel = capitalize(getCurrentPose());

    var nationCardsHtml = getNations()
      .map(function (n) {
        var active = n.id === activeNationId;
        var roman = NATION_ROMAN[n.id] || "";
        var sigil = NATION_SIGILS[n.id] || "";
        var fallback = NATION_FALLBACKS[n.id] || "";
        return (
          '<button type="button" class="ps-nation-card' + (active ? " is-active" : "") + '" ' +
            'role="tab" aria-selected="' + (active ? "true" : "false") + '" ' +
            'data-nation-id="' + esc(n.id) + '" ' +
            'style="--n-color:' + esc(n.hex) + ";--n-rgb:" + esc(n.rgb) + ";--n-slice:" + esc(n.slice) + ";--n-fallback:" + fallback + ';">' +
            '<span class="ps-nation-card-art" aria-hidden="true"></span>' +
            '<span class="ps-nation-card-scrim" aria-hidden="true"></span>' +
            '<span class="ps-nation-card-inner">' +
              '<span class="ps-nation-card-top">' +
                '<span class="ps-sigil">' + sigil + "</span>" +
                '<span class="ps-nation-roman">' + esc(roman) + "</span>" +
              "</span>" +
              '<span class="ps-nation-card-meta">' +
                '<span class="ps-nation-el">' + esc(n.element) + "</span>" +
                '<span class="ps-nation-name">' + esc(n.name) + "</span>" +
              "</span>" +
            "</span>" +
          "</button>"
        );
      })
      .join("");

    var linksHtml = COMMUNITY_LINKS.map(function (link) {
      return (
        '<a class="ps-link-pill" href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer">' +
          "<span>" + esc(link.label) + "</span>" +
          ICONS.extArrow +
        "</a>"
      );
    }).join("");

    return (
      '<div class="ps-play">' +
        '<header class="ps-hero">' +
          '<div class="ps-hero-bg" aria-hidden="true"></div>' +
          '<div class="ps-hero-copy">' +
            '<span class="ps-eyebrow">SEASON IV &mdash; 2027</span>' +
            '<h1 class="ps-hero-title">Four nations. One world.</h1>' +
            '<p class="ps-hero-sub">Sri Lanka\'s elemental survival server across Java and Bedrock.</p>' +
            '<div class="ps-info-grid" role="region" aria-label="Server info">' +
              '<div class="ps-info-cell">' +
                '<span class="ps-info-label">Java</span>' +
                '<button type="button" class="ps-info-action" data-copy="play.ugeappagesmp.online" data-copy-label="Java address">' +
                  '<span class="mono">play.ugeappagesmp.online</span>' +
                  ICONS.copy +
                "</button>" +
              "</div>" +
              '<div class="ps-info-cell">' +
                '<span class="ps-info-label">Bedrock</span>' +
                '<button type="button" class="ps-info-action" data-copy="play.ugeappagesmp.online:19132" data-copy-label="Bedrock port">' +
                  '<span class="mono">:19132</span>' +
                  ICONS.copy +
                "</button>" +
              "</div>" +
              '<div class="ps-info-cell">' +
                '<span class="ps-info-label">Voice Chat</span>' +
                '<span class="ps-info-value" id="ps-voice-status">' +
                  '<span class="ps-info-dot' + (voiceEnabled ? "" : " is-muted") + '"></span>' +
                  "<span>" + (voiceEnabled ? "Ready" : "Muted") + "</span>" +
                "</span>" +
              "</div>" +
              '<div class="ps-info-cell">' +
                '<span class="ps-info-label">Whitelist</span>' +
                '<a class="ps-info-action" href="https://ugeappagesmp.online/apply" target="_blank" rel="noopener noreferrer">' +
                  "<span>Active &middot; Apply</span>" +
                  ICONS.extArrow +
                "</a>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="ps-hero-stage" id="ps-hero-stage" title="Click to cycle pose · Double-click to open Wardrobe" role="button" tabindex="0" aria-label="Character preview. Click to cycle pose, double-click to open Wardrobe.">' +
            '<div class="ps-voxel-mount" id="ps-voxel-mount"></div>' +
            '<div class="ps-floor-ring" aria-hidden="true"></div>' +
            '<div class="ps-stage-caption">' +
              '<span id="ps-pose-label">' + esc(poseLabel) + "</span>" +
              '<span class="ps-sep">/</span>' +
              "<span>Double-click for Wardrobe</span>" +
            "</div>" +
          "</div>" +
        "</header>" +

        '<section class="ps-nations-section" aria-label="Choose your nation">' +
          '<div class="ps-section-head">' +
            '<h2 class="ps-section-title">Choose your nation</h2>' +
            '<span class="ps-section-meta" id="ps-nation-meta">' +
              '<strong>' + esc(activeNation.name) + "</strong> &middot; " + esc(activeNation.element) +
            "</span>" +
          "</div>" +
          '<div class="ps-nation-grid" id="ps-nation-grid" role="tablist" aria-label="Elemental nations">' +
            nationCardsHtml +
          "</div>" +
          '<p class="ps-nation-caption" id="ps-nation-caption">' + esc(activeNation.quote) + "</p>" +
        "</section>" +

        '<nav class="ps-links-bar" aria-label="Community links">' +
          linksHtml +
        "</nav>" +
      "</div>"
    );
  }

  function syncNationUI(nationId) {
    var nation = getNationById(nationId);
    var cards = document.querySelectorAll("#ps-nation-grid .ps-nation-card");
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var isActive = c.getAttribute("data-nation-id") === nation.id;
      c.classList.toggle("is-active", isActive);
      c.setAttribute("aria-selected", isActive ? "true" : "false");
    }

    var metaEl = document.getElementById("ps-nation-meta");
    if (metaEl) {
      metaEl.innerHTML =
        "<strong>" + esc(nation.name) + "</strong> &middot; " + esc(nation.element);
    }

    var captionEl = document.getElementById("ps-nation-caption");
    if (captionEl) {
      captionEl.textContent = nation.quote;
    }
  }

  function syncVoiceStatus() {
    var api = app();
    var el = document.getElementById("ps-voice-status");
    if (!el || !api || !api.state) return;
    var enabled = !(api.state.settings && api.state.settings.voiceChatEnabled === false);
    el.innerHTML =
      '<span class="ps-info-dot' + (enabled ? "" : " is-muted") + '"></span>' +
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
      labelEl.textContent = capitalize(pose);
    }

    if (!force && voxelMounted && sig === lastSkinKey) {
      return;
    }

    if (typeof api.renderVoxelCharacter !== "function") {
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

    if (!force && voxelHandle && typeof voxelHandle.update === "function" && sig.split("|")[0] === lastSkinKey.split("|")[0]) {
      try {
        voxelHandle.update({ skinUrl: skinUrl, pose: pose, layers: layers });
        lastSkinKey = sig;
        return;
      } catch (_err) {
        // Fall back to full remount
      }
    }

    try {
      voxelHandle = api.renderVoxelCharacter(mountEl, {
        skinUrl: skinUrl,
        pose: pose,
        scale: 5.5,
        layers: layers
      });
      voxelMounted = true;
      lastSkinKey = sig;
    } catch (_err) {
      mountEl.innerHTML = "";
    }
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
      api.toast("Pose: " + capitalize(next));
    }
  }

  function renderPortal() {
    var root = document.getElementById("view-portal");
    if (!root) return;

    voxelMounted = false;
    voxelHandle = null;
    lastSkinKey = "";

    root.innerHTML = buildPortalHTML();
    mountOrUpdateVoxelCharacter(true);

    if (!portalBound) {
      portalBound = true;
      root.addEventListener("click", handlePortalClick);
      root.addEventListener("dblclick", handlePortalDblClick);
      root.addEventListener("keydown", handlePortalKeydown);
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

    var stage = e.target.closest("#ps-hero-stage");
    if (stage) {
      cyclePose();
      return;
    }

    var card = e.target.closest(".ps-nation-card[data-nation-id]");
    if (card) {
      var nId = card.getAttribute("data-nation-id");
      if (typeof api.setNation === "function") {
        api.setNation(nId);
      }
      syncNationUI(nId);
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
    var api = app();
    if (!api) return;

    var card = e.target.closest(".ps-nation-card[data-nation-id]");
    if (card && e.target === card) {
      e.preventDefault();
      var nId = card.getAttribute("data-nation-id");
      if (typeof api.setNation === "function") {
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

  function bindEvents() {
    var api = app();
    if (!api || typeof api.on !== "function") return;

    api.on("nation", function (payload) {
      var id = (payload && payload.id) || (api.state && api.state.nation) || "aquaris";
      syncNationUI(id);
    });

    api.on("skin", function (payload) {
      if (payload && typeof payload.pose === "string") {
        currentPose = payload.pose;
      }
      mountOrUpdateVoxelCharacter(false);
    });

    api.on("settings", function (payload) {
      syncVoiceStatus();
      if (payload && payload.key === "homePose" && payload.value) {
        currentPose = payload.value;
        mountOrUpdateVoxelCharacter(false);
      }
    });

    api.on("view", function (payload) {
      var viewId = typeof payload === "string" ? payload : (payload && payload.view) || "";
      if (viewId === "portal") {
        mountOrUpdateVoxelCharacter(false);
        syncVoiceStatus();
        syncNationUI((api.state && api.state.nation) || "aquaris");
      }
    });
  }

  function init() {
    var api = app();
    if (!api) return;
    currentPose = getCurrentPose();
    renderPortal();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
