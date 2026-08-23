const state = { templates: [], catalog: new Map(), filter: "all", query: "", unavailablePreviews: new Set() };
let modalReturnFocus = null;
let copyStatusTimer = null;

const els = {
  countLine: document.getElementById("count-line"),
  search: document.getElementById("search"),
  catBar: document.getElementById("category-bar"),
  grid: document.getElementById("grid"),
  empty: document.getElementById("empty"),
  loadError: document.getElementById("load-error"),
  modal: document.getElementById("modal"),
  modalImg: document.getElementById("modal-img"),
  modalVideo: document.getElementById("modal-video"),
  modalTitle: document.getElementById("modal-title"),
  modalDesc: document.getElementById("modal-desc"),
  modalMeta: document.getElementById("modal-meta"),
  modalProps: document.getElementById("modal-props"),
  modalRole: document.getElementById("modal-role"),
  modalUseCases: document.getElementById("modal-use-cases"),
  modalInputs: document.getElementById("modal-inputs"),
  modalTiming: document.getElementById("modal-timing"),
  modalComposition: document.getElementById("modal-composition"),
  modalExamples: document.getElementById("modal-examples"),
  modalConstraints: document.getElementById("modal-constraints"),
  modalAgentPrompt: document.getElementById("modal-agent-prompt"),
  copyAgentPrompt: document.getElementById("copy-agent-prompt"),
  copyProps: document.getElementById("copy-props"),
  modalClose: document.getElementById("modal-close"),
  copyStatus: document.getElementById("copy-status"),
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character]);
}

function fmtDuration(t) {
  const s = t.durationInFrames / t.fps;
  return `${s.toFixed(1)}s loop`;
}

function fmtDims(t) {
  return `${t.width}×${t.height}`;
}

function renderInputGroup(group) {
  if (!group?.length) return `<p class="muted-small">None — the default props render immediately.</p>`;
  return `<ul class="input-list">${group.map((prop) => `<li><strong>${escapeHtml(prop.label ?? prop.name)}</strong><span>${escapeHtml(prop.type)} · ${escapeHtml(prop.purpose ?? "Template input")}</span>${prop.default !== undefined ? `<code>${escapeHtml(prop.summary ?? JSON.stringify(prop.default))}</code>` : `<span class="muted-small">required</span>`}</li>`).join("")}</ul>`;
}

function catalogFor(t) {
  return state.catalog.get(t.id) ?? {
    visualRole: "A reusable motion composition for structured visual storytelling.",
    bestUseCases: ["short-form branded edits", "explainers and social content"],
    inputs: { required: [], optional: [] },
    timing: { durationSeconds: t.durationInFrames / t.fps, storyBeats: [] },
    composability: { worksWith: ["title-cards", "outro-endcards"], sequencePattern: "Establish the subject, reveal the message, hold the takeaway, then resolve.", handoff: "Match the next scene's palette or motion direction." },
    usageExamples: [], constraints: ["Validate production copy and values before publishing."], customizationNotes: [], agentPrompt: `Use ${t.id} for ${t.description}`,
  };
}

function cardHtml(t) {
  const thumbnail = `./thumbnails/${t.id}.png`;
  const preview = `./previews/${t.id}.mp4`;
  return `
    <div class="card-media">
      <img class="card-fallback" loading="lazy" src="${thumbnail}" alt="${escapeHtml(t.title)} thumbnail" />
      <video class="card-preview" muted loop playsinline preload="none" poster="${thumbnail}" data-src="${preview}" aria-hidden="true"></video>
    </div>
    <div class="card-body">
      <h3 class="card-title">${escapeHtml(t.title)}</h3>
      <div class="card-meta">
        <span class="badge">${escapeHtml(t.category)}</span>
        <span>${fmtDuration(t)}</span>
        <span>${fmtDims(t)}</span>
      </div>
    </div>`;
}

function matches(t) {
  if (state.filter !== "all" && t.category !== state.filter) return false;
  if (!state.query) return true;
  const q = state.query.toLowerCase();
  return (
    t.title.toLowerCase().includes(q) ||
    t.description.toLowerCase().includes(q) ||
    t.id.includes(q) ||
    t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
    t.category.includes(q)
  );
}

function render() {
  const list = state.templates.filter(matches);
  els.grid.innerHTML = list
    .map((t) => `<div class="card" data-id="${t.id}" role="button" tabindex="0" aria-label="Open ${escapeHtml(t.title)} preview and details">${cardHtml(t)}</div>`)
    .join("");
  els.empty.classList.toggle("hidden", list.length > 0);
}

function renderCategories() {
  const cats = [...new Set(state.templates.map((t) => t.category))].sort();
  const counts = Object.fromEntries(cats.map((c) => [c, state.templates.filter((t) => t.category === c).length]));
  els.catBar.innerHTML = ["all", ...cats]
    .map((c) =>
      `<button type="button" class="chip ${state.filter === c ? "active" : ""}" data-cat="${escapeHtml(c)}" aria-pressed="${state.filter === c}">
        ${c === "all" ? "All" : escapeHtml(c.replace(/-/g, " "))}${c === "all" ? ` (${state.templates.length})` : ` (${counts[c]})`}
      </button>`, 
    )
    .join("");
}

function previewForCard(card) {
  return card?.querySelector(".card-preview");
}

function startCardPreview(card) {
  const video = previewForCard(card);
  if (!video || reducedMotion.matches || state.unavailablePreviews.has(card.dataset.id)) return;
  if (!video.src) {
    video.src = video.dataset.src;
    video.load();
  }
  video.play().catch(() => {});
}

function stopCardPreview(card) {
  const video = previewForCard(card);
  if (!video) return;
  video.pause();
  if (video.readyState > 0) video.currentTime = 0;
}

function stopAllCardPreviews() {
  els.grid.querySelectorAll(".card").forEach(stopCardPreview);
}

function showLoadError(message) {
  els.loadError.textContent = message;
  els.loadError.classList.remove("hidden");
}

function setCopyStatus(message) {
  if (copyStatusTimer) clearTimeout(copyStatusTimer);
  els.copyStatus.textContent = message;
  if (message) copyStatusTimer = setTimeout(() => { els.copyStatus.textContent = ""; }, 2200);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try { copied = document.execCommand("copy"); } catch (_) { copied = false; }
  textarea.remove();
  return copied;
}

async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fall through to the synchronous compatibility path.
  }
  return fallbackCopy(text);
}

function focusableModalElements() {
  return [...els.modal.querySelectorAll('button, [href], input, select, textarea, video, [tabindex]:not([tabindex="-1"])')]
    .filter((element) => !element.disabled && !element.hidden && element.getClientRects().length > 0);
}

function openModal(t, trigger) {
  const thumbnail = `./thumbnails/${t.id}.png`;
  const guide = catalogFor(t);
  modalReturnFocus = trigger;
  stopAllCardPreviews();

  els.modalImg.src = thumbnail;
  els.modalImg.alt = `${t.title} thumbnail`;
  els.modalVideo.classList.remove("hidden");
  els.modalVideo.poster = thumbnail;
  els.modalVideo.src = `./previews/${t.id}.mp4`;
  els.modalVideo.dataset.id = t.id;
  els.modalVideo.setAttribute("aria-label", `${t.title} video preview`);
  els.modalVideo.load();

  els.modalTitle.textContent = t.title;
  els.modalDesc.textContent = t.description;
  els.modalMeta.innerHTML = [
    `<span>id: ${escapeHtml(t.id)}</span>`,
    `<span>${t.fps} fps</span>`,
    `<span>${fmtDims(t)}</span>`,
    `<span>${fmtDuration(t)}</span>`,
    ...t.tags.map((tag) => `<span>#${escapeHtml(tag)}</span>`),
  ].join("");
  els.modalRole.textContent = guide.visualRole;
  els.modalUseCases.innerHTML = guide.bestUseCases.map((item) => `<span class="use-case">${escapeHtml(item)}</span>`).join("");
  els.modalInputs.innerHTML = `<div class="input-group"><strong>Required</strong>${renderInputGroup(guide.inputs.required)}</div><div class="input-group"><strong>Optional</strong>${renderInputGroup(guide.inputs.optional)}</div>`;
  els.modalTiming.innerHTML = `<p>${Number(guide.timing.durationSeconds ?? t.durationInFrames / t.fps).toFixed(1)}s · ${t.fps} fps · ${t.durationInFrames} frames</p>${(guide.timing.storyBeats ?? []).map((beat) => `<div class="beat"><code>f${beat.atFrame}</code><span><strong>${escapeHtml(beat.label)}</strong> — ${escapeHtml(beat.guidance)}</span></div>`).join("")}`;
  els.modalComposition.innerHTML = `<strong>Sequence:</strong> ${escapeHtml(guide.composability.sequencePattern)}<br><strong>Handoff:</strong> ${escapeHtml(guide.composability.handoff)}<br><strong>Pairs well with:</strong> ${guide.composability.worksWith.map(escapeHtml).join(", ")}`;
  els.modalExamples.innerHTML = guide.usageExamples.map((example) => `<article class="example"><strong>${escapeHtml(example.scenario)}</strong><p>${escapeHtml(example.recipe)}</p><code>${escapeHtml(JSON.stringify(example.props ?? t.defaultProps ?? {}))}</code></article>`).join("");
  els.modalConstraints.innerHTML = guide.constraints.map((constraint) => `<li>${escapeHtml(constraint)}</li>`).join("");
  els.modalAgentPrompt.textContent = guide.agentPrompt;
  els.modalProps.textContent = JSON.stringify(t.defaultProps ?? {}, null, 2);
  els.copyAgentPrompt.onclick = async () => {
    const copied = await copyText(guide.agentPrompt);
    els.copyAgentPrompt.textContent = copied ? "Copied ✓" : "Copy failed";
    setCopyStatus(copied ? "Agent prompt copied to clipboard." : "Copy failed. Select the prompt text and copy it manually.");
    setTimeout(() => (els.copyAgentPrompt.textContent = "Copy agent prompt"), 1200);
  };
  els.copyProps.onclick = async () => {
    const copied = await copyText(JSON.stringify(t.defaultProps ?? {}, null, 2));
    els.copyProps.textContent = copied ? "Copied ✓" : "Copy failed";
    setCopyStatus(copied ? "Props JSON copied to clipboard." : "Copy failed. Select the JSON text and copy it manually.");
    setTimeout(() => (els.copyProps.textContent = "Copy props JSON"), 1200);
  };
  els.modal.classList.remove("hidden");
  requestAnimationFrame(() => els.modalClose.focus());
}

function closeModal() {
  if (els.modal.classList.contains("hidden")) return;
  els.modalVideo.pause();
  els.modalVideo.removeAttribute("src");
  els.modalVideo.removeAttribute("poster");
  els.modalVideo.load();
  els.modal.classList.add("hidden");
  if (modalReturnFocus?.isConnected) modalReturnFocus.focus();
  modalReturnFocus = null;
}

function templateFromCard(card) {
  return state.templates.find((template) => template.id === card?.dataset.id);
}

async function init() {
  try {
    const [registryResult, catalogResult] = await Promise.allSettled([
      fetch("./data/registry.json", { cache: "no-store" }),
      fetch("./data/agent-catalog.json", { cache: "no-store" }),
    ]);
    if (registryResult.status === "rejected") throw registryResult.reason;
    const registryRes = registryResult.value;
    if (!registryRes.ok) throw new Error(`Template registry returned HTTP ${registryRes.status}`);
    state.templates = await registryRes.json();

    if (catalogResult.status === "fulfilled" && catalogResult.value.ok) {
      try {
        const payload = await catalogResult.value.json();
        for (const entry of payload.templates ?? []) state.catalog.set(entry.id, entry);
      } catch (_) {
        showLoadError("Agent recipe catalog could not be read; template browsing is still available.");
      }
    } else {
      const detail = catalogResult.status === "fulfilled" ? `HTTP ${catalogResult.value.status}` : "network error";
      showLoadError(`Agent recipe catalog unavailable (${detail}); template browsing is still available.`);
    }
    els.countLine.textContent = `${state.templates.length} advanced templates · ${new Set(state.templates.map((t) => t.category)).size} categories · agent recipes ready`;
    renderCategories();
    render();
  } catch (error) {
    console.error("Template library failed to load", error);
    els.countLine.textContent = "Unable to load the template library";
    els.empty.textContent = "The template registry could not be loaded. Refresh to try again.";
    els.empty.classList.remove("hidden");
    showLoadError("Template library unavailable. Check the server connection and refresh the page.");
  }

  els.search.addEventListener("input", () => {
    state.query = els.search.value.trim();
    render();
  });
  els.catBar.addEventListener("click", (e) => {
    const chip = e.target.closest("button[data-cat]");
    if (!chip) return;
    state.filter = chip.dataset.cat;
    renderCategories();
    render();
  });
  els.grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-id]");
    const template = templateFromCard(card);
    if (template) openModal(template, card);
  });
  els.grid.addEventListener("keydown", (e) => {
    const card = e.target.closest("[data-id]");
    if (!card || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    const template = templateFromCard(card);
    if (template) openModal(template, card);
  });
  els.grid.addEventListener("pointerover", (e) => {
    const card = e.target.closest("[data-id]");
    if (card && !card.contains(e.relatedTarget)) startCardPreview(card);
  });
  els.grid.addEventListener("pointerout", (e) => {
    const card = e.target.closest("[data-id]");
    if (card && !card.contains(e.relatedTarget)) stopCardPreview(card);
  });
  els.grid.addEventListener("focusin", (e) => startCardPreview(e.target.closest("[data-id]")));
  els.grid.addEventListener("focusout", (e) => {
    const card = e.target.closest("[data-id]");
    if (card && !card.contains(e.relatedTarget)) stopCardPreview(card);
  });
  els.grid.addEventListener("error", (e) => {
    const video = e.target.closest(".card-preview");
    if (!video) return;
    const card = video.closest("[data-id]");
    state.unavailablePreviews.add(card.dataset.id);
    video.classList.add("hidden");
  }, true);
  els.modalVideo.addEventListener("error", () => {
    state.unavailablePreviews.add(els.modalVideo.dataset.id);
    els.modalVideo.classList.add("hidden");
  });
  els.modalClose.addEventListener("click", closeModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (els.modal.classList.contains("hidden")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = focusableModalElements();
    if (focusable.length === 0) {
      e.preventDefault();
      els.modalClose.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeInside = els.modal.contains(document.activeElement);
    if (!activeInside) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

init();
