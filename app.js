(() => {
  "use strict";

  const get = id => document.getElementById(id);
  const set = (id, value) => { get(id).textContent = value; };
  const pad = (number, length = 2) => String(number).padStart(length, "0");
  const boxButtons = get("boxes");
  const workspace = document.querySelector(".workspace");
  const viewButtons = [...document.querySelectorAll(".view-switch button")];
  const compactView = matchMedia("(max-width: 58rem)");
  const fileInput = get("save-file");
  const boxEditor = get("box-editor");
  const boxDownload = get("box-download");
  const saveFormat = globalThis.Gen3Save;
  const routeDialog = get("route-dialog");
  const routeMap = get("route-map");
  const routeViewport = get("route-viewport");
  const routeZoom = get("route-zoom");
  const routeTiles = get("route-tiles");
  const dexDialog = get("dex-dialog");
  const dexScope = get("dex-scope");
  const dexFilter = get("dex-filter");
  const dexSearch = get("dex-search");
  const pageSize = 10;
  const routeWidth = 40;
  const { route119, route119Blocked, route119Bridge, route119Rocks } = globalThis.Gen3Data;
  const blockedWater = new Set(route119Blocked);
  const surfableWater = new Set(route119.filter((_, index) => !blockedWater.has(index + 1)));
  const riverStairs = { x: 25, y: 41, name: "the river stairs" };
  const routeLandmarks = [
    { x: 6, y: 32, symbol: "W", name: "the Weather Institute entrance" },
    { x: 39, y: 8, symbol: "F", name: "the Fortree City exit" },
    { x: 33, y: 109, symbol: "H", name: "the Route 119 house" },
    { x: 18, y: 139, symbol: "R", name: "the Route 118 exit" }
  ];
  const routeReferences = [
    ...routeLandmarks,
    riverStairs,
    { x: 18, y: 33, name: "the center of the Weather Institute bridge" },
    { x: 18, y: 25, name: "the top of the upper waterfall" },
    { x: 22, y: 79, name: "the top of the lower waterfall" }
  ];
  const castDirections = [
    { dx: 0, dy: -1, direction: "south" },
    { dx: 0, dy: 1, direction: "north" },
    { dx: -1, dy: 0, direction: "east" },
    { dx: 1, dy: 0, direction: "west" }
  ];
  let save = null;
  let saveBytes = null;
  let saveFileName = "pokemon.sav";
  let boxEditorRows = [];
  let selectedBox = 0;
  let selectedRouteTile = null;
  let uploadNumber = 0;
  let dexPage = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showView(view) {
    workspace.dataset.view = view;
    viewButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.view === view));
  }

  viewButtons.forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));

  function renderBadges(badges) {
    const slots = badges ?? Array.from({ length: 8 }, (_, index) => ({ name: `Badge ${index + 1}` }));
    get("badges").replaceChildren(...slots.map(({ name, earned }) => {
      const item = element("li", earned ? "badge earned" : "badge");
      const marker = element("span", "badge-mark", earned ? "✓" : "");
      marker.setAttribute("aria-hidden", "true");
      item.append(marker, element("span", "", name));
      if (badges) item.append(element("span", "visually-hidden", earned ? " earned" : " missing"));
      return item;
    }));
    set("badge-count", badges ? `${badges.filter(badge => badge.earned).length} / 8` : "— / 8");
  }

  function feebasTileItem({ id, x, y, blocked }, selectTile) {
    const item = element("li");
    const button = element("button");
    button.type = "button";
    button.dataset.tileId = id;
    button.setAttribute("aria-label", `Tile ${id}, x ${x}, y ${y}${blocked ? ", blocked" : ""}`);
    button.append(element("strong", "", `#${id}`), element("span", "", blocked ? "Blocked" : `${x}, ${y}`));
    button.addEventListener("click", () => selectTile(id));
    item.append(button);
    return item;
  }

  function routeCell(className, { x, y, width = 1, height = 1 }) {
    const cell = element("span", className);
    cell.style.gridColumn = `${x + 1} / span ${width}`;
    cell.style.gridRow = `${y + 1} / span ${height}`;
    return cell;
  }

  function describeRouteLocation({ id, x, y }) {
    if (id === route119Bridge.id) return "Fish beneath the Weather Institute bridge.";
    const distance = point => Math.abs(x - point.x) + Math.abs(y - point.y);
    const landmark = routeReferences.reduce((nearest, point) => distance(point) < distance(nearest) ? point : nearest);
    const steps = (difference, positive, negative) => {
      const count = Math.abs(difference);
      return count ? `${count} ${count === 1 ? "tile" : "tiles"} ${difference > 0 ? positive : negative}` : "";
    };
    const offset = [steps(x - landmark.x, "east", "west"), steps(y - landmark.y, "south", "north")]
      .filter(Boolean).join(" and ");
    return offset ? `${offset} of ${landmark.name}.` : `At ${landmark.name}.`;
  }

  function findCastPosition(tile) {
    if (tile.blocked) return null;
    return castDirections.map(({ dx, dy, direction }) => ({
      x: tile.x + dx, y: tile.y + dy, direction
    })).find(({ x, y }) => x >= 0 && x < routeWidth && surfableWater.has(y * routeWidth + x));
  }

  function centerRouteOn(tile) {
    const viewport = routeViewport.getBoundingClientRect();
    const map = routeMap.getBoundingClientRect();
    const size = map.width / routeWidth;
    routeViewport.scrollTo({
      left: Math.max(0, routeViewport.scrollLeft + map.left - viewport.left - routeViewport.clientLeft
        + (tile.x + .5) * size - routeViewport.clientWidth / 2),
      top: Math.max(0, routeViewport.scrollTop + map.top - viewport.top - routeViewport.clientTop
        + (tile.y + .5) * size - routeViewport.clientHeight / 2)
    });
  }

  function selectRouteTile(id) {
    const targets = save.trend.tiles;
    const tile = targets.find(target => target.id === id);
    if (!tile) return;
    selectedRouteTile = tile;
    const currentId = String(id);
    routeMap.querySelectorAll(".route-marker").forEach(marker => {
      marker.classList.toggle("selected", marker.dataset.tileId === currentId);
    });
    routeTiles.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.tileId === currentId);
    });
    set("route-guide-title", `Tile #${id} (${tile.x}, ${tile.y})`);
    set("route-location", describeRouteLocation(tile));
    const position = findCastPosition(tile);
    if (position) {
      set("route-cast", `Surf to (${position.x}, ${position.y}), face ${position.direction}, and cast into the red square.`);
    } else {
      set("route-cast", tile.blocked ? "The game blocks fishing on this square." : "Face the red square from adjacent fishable water.");
    }
    centerRouteOn(tile);
  }

  function openRouteMap(selectedId) {
    const tiles = save?.trend?.tiles;
    if (!tiles?.length) return;

    // IDs 1 to 3 are unreachable. The plot starts with the first fishable tile.
    const water = route119.slice(3).map(tile => routeCell("route-water", {
      x: tile % routeWidth, y: Math.floor(tile / routeWidth)
    }));
    const terrain = [
      routeCell("route-falls", { x: 17, y: 25, width: 3, height: 4 }),
      routeCell("route-falls", { x: 21, y: 79, width: 3, height: 4 }),
      routeCell("route-bridge", route119Bridge),
      routeCell("route-bridge", { x: 21, y: 84, width: 3, height: 2 }),
      routeCell("route-stairs", riverStairs),
      ...route119Rocks.map(([x, y]) => routeCell("route-rock", { x, y, width: 2, height: 2 }))
    ];
    const landmarks = routeLandmarks.map(location => {
      const marker = routeCell("route-landmark", location);
      marker.dataset.label = location.symbol;
      return marker;
    });
    const markers = tiles.map(tile => {
      const area = tile.id === route119Bridge.id ? route119Bridge : tile;
      const marker = routeCell(tile.blocked ? "route-marker blocked" : "route-marker", area);
      marker.dataset.tileId = tile.id;
      return marker;
    });

    routeMap.replaceChildren(...water, ...terrain, ...landmarks, ...markers);
    routeTiles.replaceChildren(...tiles.map(tile => feebasTileItem(tile, selectRouteTile)));
    get("route-key-blocked").hidden = !tiles.some(tile => tile.blocked);
    routeDialog.showModal();
    selectRouteTile(selectedId ?? tiles.find(tile => !tile.blocked)?.id ?? tiles[0].id);
  }

  get("open-route-map").addEventListener("click", () => openRouteMap());
  routeZoom.addEventListener("change", () => {
    routeMap.style.setProperty("--route-cell", `${routeZoom.value}px`);
    if (selectedRouteTile) centerRouteOn(selectedRouteTile);
  });
  routeMap.addEventListener("click", event => {
    const marker = event.target.closest(".route-marker");
    if (marker) selectRouteTile(Number(marker.dataset.tileId));
  });

  function renderOverview() {
    set("trainer", save ? save.trainer || "Unnamed trainer" : "No save loaded");
    set("game", save?.game ?? "—");
    set("tid", save ? pad(save.tid, 5) : "—");
    set("sid", save ? pad(save.sid, 5) : "—");
    set("play-time", save ? save.playTime.map(time => pad(time)).join(":") : "—");
    const clock = save?.clock;
    set("clock-label", clock?.status === "recorded" ? "In-game clock (saved)" : "In-game clock");
    const recordedClock = clock?.status === "recorded" ? `${pad(clock.hours)}:${pad(clock.minutes)}` : "";
    set("clock", recordedClock || ({ unavailable: "Unavailable", unset: "Unset" })[clock?.status] || "—");
    get("clock").title = recordedClock ? `Day ${clock.day} at the last recorded berry update` : "";

    renderBadges(save?.badges);
    const dex = save?.dex;
    get("open-dex").disabled = !dex;
    if (dex) {
      const kind = dex.nationalUnlocked ? "National" : dex.regionalName;
      const { seen, caught } = dex.nationalUnlocked ? dex.national : dex.regional;
      set("dex-summary", dex.unlocked || seen || caught
        ? `${kind} · ${seen} seen · ${caught} caught`
        : `${kind} · Pokédex still locked`);
    } else {
      set("dex-summary", "— seen · — caught");
    }

    const trend = save?.trend;
    set("trend-phrase", trend ? trend.phrase || "No phrase saved" : save ? "Unavailable in this game" : "—");
    get("trend-phrase").title = trend ? "English Easy Chat word list" : "";
    get("open-route-map").disabled = !trend?.tiles.length;
    if (routeDialog.open) routeDialog.close();
    get("feebas-tiles").replaceChildren(...(trend?.tiles ?? []).map(tile => {
      const item = feebasTileItem(tile, openRouteMap);
      item.firstElementChild.setAttribute("aria-haspopup", "dialog");
      item.firstElementChild.setAttribute("aria-controls", "route-dialog");
      return item;
    }));
    set("feebas-note", trend ? "x, y from the top-left of Route 119" : save ? "Unavailable in this game" : "—");
  }

  function renderSlots(id, pokemon, capacity) {
    const slots = Array.from({ length: capacity }, (_, index) => {
      const mon = pokemon?.[index];
      const slot = element("li", mon ? "pokemon-slot" : "pokemon-slot empty");
      const slotNumber = element("span", "slot-number", pad(index + 1));
      slotNumber.prepend(element("span", "visually-hidden", "Slot "));
      slot.append(slotNumber);
      if (mon) {
        slot.append(element("span", "slot-species", mon.species));
        if (mon.nickname) slot.append(element("span", "slot-nickname", mon.nickname));
      } else {
        slot.append(element("span", "visually-hidden", "empty"));
      }
      return slot;
    });
    get(id).replaceChildren(...slots);
  }

  function renderSelectedBox() {
    const box = save?.boxes[selectedBox];
    const number = `Box ${selectedBox + 1}`;
    const customName = box?.name && box.name.replace(/\s/g, "").toUpperCase() !== `BOX${selectedBox + 1}`;
    set("box-title", customName ? `${number} · ${box.name}` : number);
    set("box-meta", box ? `${box.wallpaper} · ${box.count} / 30` : "— / 30");
    [...boxButtons.querySelectorAll("button")].forEach((button, index) => {
      button.setAttribute("aria-pressed", index === selectedBox);
    });
    renderSlots("box-grid", box?.pokemon, 30);
  }

  function renderStorage() {
    const total = save?.boxes.reduce((count, box) => count + box.count, 0);
    set("storage-total", `${total ?? "—"} / 420`);
    get("open-box-editor").disabled = !save;
    boxButtons.replaceChildren(...Array.from({ length: 14 }, (_, index) => {
      const box = save?.boxes[index];
      const item = element("li");
      const row = element("button", "box-row");
      row.type = "button";
      row.disabled = !box;
      row.setAttribute("aria-controls", "box-grid");
      const name = element("span", "box-name", box?.name || `Box ${index + 1}`);
      name.append(element("span", "box-wallpaper", box?.wallpaper ?? "—"));
      row.append(
        element("span", "box-number tabular", pad(index + 1)),
        name,
        element("span", "box-count tabular", `${box?.count ?? "—"}/30`)
      );
      row.addEventListener("click", () => {
        selectedBox = index;
        renderSelectedBox();
        if (compactView.matches) {
          showView("pokemon");
          get("box-title").focus();
        }
      });
      item.append(row);
      return item;
    }));
    renderSelectedBox();
    set("party-count", `${save?.party.filter(Boolean).length ?? "—"} / 6`);
    renderSlots("party-grid", save?.party, 6);
  }

  function boxChanges() {
    return boxEditorRows.flatMap(({ box, nameInput, wallpaperSelect }) => {
      const name = nameInput.value === box.name ? undefined : nameInput.value;
      const wallpaper = Number(wallpaperSelect.value);
      const wallpaperId = wallpaper === box.wallpaperId ? undefined : wallpaper;
      return name === undefined && wallpaperId === undefined ? [] : [{ number: box.number, name, wallpaperId }];
    });
  }

  function updateBoxEditor() {
    boxDownload.disabled = boxChanges().length === 0;
    set("box-edit-error", "");
  }

  function openBoxEditor() {
    if (!save) return;
    boxEditorRows = save.boxes.map(box => {
      const row = element("tr");
      const label = element("th", "tabular", box.number);
      label.scope = "row";
      const nameInput = element("input");
      nameInput.type = "text";
      nameInput.value = box.name;
      nameInput.spellcheck = false;
      nameInput.autocomplete = "off";
      nameInput.setAttribute("aria-label", `Box ${box.number} name`);
      const wallpaperSelect = element("select");
      wallpaperSelect.setAttribute("aria-label", `Box ${box.number} wallpaper`);
      const options = save.wallpaperOptions.map((name, id) => new Option(name, id));
      if (!options[box.wallpaperId]) options.push(new Option(box.wallpaper, box.wallpaperId));
      wallpaperSelect.append(...options);
      wallpaperSelect.value = box.wallpaperId;
      const nameCell = element("td");
      nameCell.append(nameInput);
      const wallpaperCell = element("td");
      wallpaperCell.append(wallpaperSelect);
      row.append(label, nameCell, wallpaperCell);
      return { box, nameInput, wallpaperSelect, row };
    });
    get("box-edit-rows").replaceChildren(...boxEditorRows.map(({ row }) => row));
    get("box-import-names").value = "";
    set("box-import-status", "");
    updateBoxEditor();
    boxEditor.showModal();
  }

  function importBoxNames() {
    const status = get("box-import-status");
    status.classList.remove("error");
    try {
      const lines = get("box-import-names").value.split(/\r\n?|\n/);
      const edits = new Map();
      for (const [index, text] of lines.entries()) {
        const line = text.trim();
        if (!line) continue;
        const address = line.match(/^(?:\d+\.\s*)?(?:&#x20;\s*)*box\s+(\d+)\s*:\s*(?:\(([^()]*)\))?/i);
        const number = address ? Number(address[1]) : index + 1;
        if (number < 1 || number > boxEditorRows.length) {
          throw new Error(`Choose a box from 1 to ${boxEditorRows.length} on line ${index + 1}.`);
        }
        if (address && address[2] === undefined) {
          throw new Error(`Put the name for Box ${number} inside parentheses.`);
        }
        if (edits.has(number)) throw new Error(`Box ${number} appears more than once.`);
        const name = address ? address[2] : line;
        edits.set(number, saveFormat.normalizeBoxName(name, save.language, number));
      }
      if (!edits.size) throw new Error("Enter at least one box name.");
      edits.forEach((name, number) => { boxEditorRows[number - 1].nameInput.value = name; });
      set("box-import-status", `Filled ${edits.size} ${edits.size === 1 ? "name" : "names"}.`);
      updateBoxEditor();
    } catch (error) {
      status.classList.add("error");
      set("box-import-status", error.message);
    }
  }

  function downloadBoxEdits(event) {
    event.preventDefault();
    const edits = boxChanges();
    if (!edits.length || !saveBytes) return;
    try {
      const editedBytes = saveFormat.editBoxes(saveBytes, edits);
      const editedSave = saveFormat.parse(editedBytes);
      const blob = new Blob([editedBytes], { type: "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const link = element("a");
      link.href = url;
      link.download = `${saveFileName.replace(/\.sav$/i, "")}-edited.sav`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
      saveBytes = editedBytes;
      save = editedSave;
      boxEditor.close();
      set("file-status", "Edited save download started.");
      renderStorage();
    } catch (error) {
      set("box-edit-error", error.message || "Could not write the edited save.");
    }
  }

  get("open-box-editor").addEventListener("click", openBoxEditor);
  get("box-edit-rows").addEventListener("input", updateBoxEditor);
  get("box-edit-rows").addEventListener("change", updateBoxEditor);
  get("box-import-button").addEventListener("click", importBoxNames);
  get("box-edit-form").addEventListener("submit", downloadBoxEdits);

  function render() {
    renderOverview();
    renderStorage();
  }

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;
    const currentUpload = ++uploadNumber;
    const status = get("file-status");
    status.classList.remove("error");
    set("file-status", "Reading save…");
    get("open-box-editor").disabled = true;
    try {
      if (file.size >= 0x20100 || file.size < 0x10000) {
        throw new Error("Expected a 128 KiB or 64 KiB .sav export.");
      }
      const contents = await file.arrayBuffer();
      if (currentUpload !== uploadNumber) return;
      save = saveFormat.parse(contents);
      saveBytes = contents;
      saveFileName = file.name || "pokemon.sav";
      selectedBox = save.currentBox;
      set("file-status", save.usedBackup ? "Opened the backup. The newest save slot is incomplete or damaged." : "Save loaded.");
    } catch (error) {
      if (currentUpload !== uploadNumber) return;
      save = null;
      saveBytes = null;
      selectedBox = 0;
      status.classList.add("error");
      set("file-status", error.message || "Could not read this save file.");
      fileInput.value = "";
    }
    if (boxEditor.open) boxEditor.close();
    showView("overview");
    render();
  });

  function renderDex() {
    const term = dexSearch.value.trim().toLowerCase();
    const filter = dexFilter.value;
    const entries = save.dex[dexScope.value].entries.filter(entry => {
      const matchesTerm = entry.name.toLowerCase().includes(term)
        || (/^\d+$/.test(term) && entry.number === Number(term));
      if (!matchesTerm) return false;
      if (filter === "unseen") return !entry.seen;
      return filter === "all" || entry[filter];
    });
    const pages = Math.max(1, Math.ceil(entries.length / pageSize));
    dexPage = Math.max(0, Math.min(dexPage, pages - 1));
    const rows = entries.slice(dexPage * pageSize, (dexPage + 1) * pageSize).map(entry => {
      const row = element("tr");
      row.append(
        element("td", "tabular", pad(entry.number, 3)),
        element("td", "", entry.name),
        element("td", "", entry.caught ? "Caught" : entry.seen ? "Seen" : "Unseen")
      );
      return row;
    });
    if (!rows.length) {
      const row = element("tr");
      const cell = element("td", "quiet", "No matching entries.");
      cell.colSpan = 3;
      row.append(cell);
      rows.push(row);
    }
    get("dex-rows").replaceChildren(...rows);
    set("dex-page", `${dexPage + 1} / ${pages} · ${entries.length} entries`);
    get("dex-prev").disabled = dexPage === 0;
    get("dex-next").disabled = dexPage === pages - 1;
  }

  get("open-dex").addEventListener("click", () => {
    dexScope.options[0].textContent = save.dex.regionalName;
    dexScope.value = save.dex.nationalUnlocked ? "national" : "regional";
    dexFilter.value = "all";
    dexSearch.value = "";
    dexPage = 0;
    renderDex();
    dexDialog.showModal();
  });

  for (const control of [dexScope, dexFilter, dexSearch]) {
    control.addEventListener("input", () => {
      dexPage = 0;
      renderDex();
    });
  }
  get("dex-prev").addEventListener("click", () => {
    dexPage--;
    renderDex();
  });
  get("dex-next").addEventListener("click", () => {
    dexPage++;
    renderDex();
  });

  get("box-title").tabIndex = -1;
  render();
})();
