(() => {
  "use strict";

  const data = globalThis.Gen3Data;
  const sectorSize = 0x1000;
  const sectorPayload = 0xf80;
  const sectorCount = 14;
  const slotSize = sectorSize * sectorCount;
  const signature = 0x08012025;
  const boxSize = 30;
  const boxCount = 14;
  const boxNameLength = 8;
  const boxNameBytes = boxNameLength + 1;
  const boxNamesOffset = 0x8344;
  const boxWallpapersOffset = 0x83c2;
  const lastStorageSectorSize = 0x7d0;
  const boxedPokemonSize = 80;
  const partyPokemonSize = 100;
  const growthPositions = [
    0, 0, 0, 0, 0, 0,
    1, 1, 2, 3, 2, 3,
    1, 1, 2, 3, 2, 3,
    1, 1, 2, 3, 2, 3
  ];

  const hoennBadges = ["Stone", "Knuckle", "Dynamo", "Heat", "Balance", "Feather", "Mind", "Rain"];
  const kantoBadges = ["Boulder", "Cascade", "Thunder", "Rainbow", "Soul", "Marsh", "Volcano", "Earth"];
  const commonWallpapers = [
    "Forest", "City", "Desert", "Savanna", "Crag", "Volcano", "Snow", "Cave",
    "Beach", "Seafloor", "River", "Sky"
  ];
  const layouts = [
    {
      name: "Ruby / Sapphire", trainerSize: 0x890, worldTailSize: 0xc40, party: 0x234,
      flags: 0x1220, firstBadge: 0x807, dexFlag: 0x801, nationalFlag: 0x836,
      seen: [0x938, 0x3a8c], trend: 0x2dd4, clockFlag: 0x835,
      wallpapers: [...commonWallpapers, "Polka Dot", "PokéCenter", "Machine", "Plain"],
      easyChatOverrides: { 0x430: "INNERFOCUS", 0xa48: "HER'S" }
    },
    {
      name: "Emerald", trainerSize: 0xf2c, worldTailSize: 0xf08, party: 0x234,
      flags: 0x1270, firstBadge: 0x867, dexFlag: 0x861, nationalFlag: 0x896,
      seen: [0x988, 0x3b24], trend: 0x2e68, clockFlag: 0x895,
      friendsUnlock: 0x3d86,
      wallpapers: [...commonWallpapers, "Polka Dot", "PokéCenter", "Machine", "Simple", "Friends"]
    },
    {
      name: "FireRed / LeafGreen", trainerSize: 0xf24, worldTailSize: 0xee8, party: 0x34,
      flags: 0xee0, firstBadge: 0x820, dexFlag: 0x829, nationalFlag: 0x840,
      seen: [0x5f8, 0x3a18],
      wallpapers: [...commonWallpapers, "Stars", "PokéCenter", "Tiles", "Simple"]
    }
  ];

  function checksum(view, start, size) {
    let sum = 0;
    for (let i = start; i < start + size; i += 4) {
      sum = (sum + view.getUint32(i, true)) >>> 0;
    }
    return ((sum >>> 16) + sum) & 0xffff;
  }

  function isNewer(candidate, current) {
    const distance = (candidate - current) >>> 0;
    return distance > 0 && distance < 0x80000000;
  }

  function readSlot(view, start) {
    // Flash sectors rotate within a slot. The footer IDs give their logical order.
    const offsets = Array(sectorCount).fill(-1);
    const counters = new Set();
    let duplicate = false;
    for (let i = 0; i < sectorCount; i++) {
      const offset = start + i * sectorSize;
      if (view.getUint32(offset + 0xff8, true) !== signature) continue;
      const id = view.getUint16(offset + 0xff4, true);
      if (id >= sectorCount) continue;
      duplicate ||= offsets[id] !== -1;
      offsets[id] = offset;
      counters.add(view.getUint32(offset + 0xffc, true));
    }
    if (duplicate || counters.size !== 1 || offsets.includes(-1)) return { counters };

    // The differing lengths of the two game-specific sectors distinguish the layouts.
    const matches = layouts.filter(layout => offsets.every((offset, id) => {
      const sizes = { 0: layout.trainerSize, 4: layout.worldTailSize, 13: lastStorageSectorSize };
      const saved = view.getUint16(offset + 0xff6, true);
      return checksum(view, offset, sizes[id] ?? sectorPayload) === saved;
    }));
    if (matches.length === 0) return { counters };
    const marker = view.getUint32(offsets[0] + 0xac, true);
    const preferred = marker === 1 ? layouts[2] : marker === 0 ? layouts[0] : layouts[1];
    return {
      counters, offsets, layout: matches.includes(preferred) ? preferred : matches[0],
      counter: counters.values().next().value
    };
  }

  function combine(view, offsets) {
    const bytes = new Uint8Array(offsets.length * sectorPayload);
    offsets.forEach((offset, i) => {
      const sector = new Uint8Array(view.buffer, view.byteOffset + offset, sectorPayload);
      bytes.set(sector, i * sectorPayload);
    });
    return new DataView(bytes.buffer);
  }

  function textTable(language) {
    return data.charTables[language === 1 ? 1 : 0];
  }

  function decodeText(view, offset, length, language) {
    const table = textTable(language);
    const quotes = { 3: ["«", "»"], 5: ["„", "“"] }[language];
    let text = "";
    for (let i = 0; i < length; i++) {
      const value = view.getUint8(offset + i);
      if (value === 0xff || !table[value]) break;
      text += quotes && (value === 0xb1 || value === 0xb2) ? quotes[value - 0xb1] : table[value];
    }
    return text.trim();
  }

  function normalizeBoxName(value, language, number) {
    const name = value.normalize("NFC").trim().replace(/\s+/g, " ").replaceAll("’", "'");
    const label = `Box ${number}`;
    if (!name || [...name].length > boxNameLength) {
      throw new Error(`${label} needs a name of 1 to ${boxNameLength} characters.`);
    }
    if (!/[\p{L}\p{N}]/u.test(name) || !/^[\p{L}\p{N} .,'!?♀♂！？，．。・-]+$/u.test(name)) {
      throw new Error(`${label} needs a name with letters or numbers and standard punctuation.`);
    }
    const text = language === 1
      ? name.replace(/[A-Za-z0-9!?., -]/g, char => {
        if (char === " ") return "　";
        if (char === "-") return "ー";
        return String.fromCharCode(char.charCodeAt(0) + 0xfee0);
      })
      : name;
    if (![...text].every(char => textTable(language).includes(char))) {
      throw new Error(`${label} contains a character this game's naming screen cannot display.`);
    }
    return text;
  }

  function readPokemon(view, offset) {
    const flags = view.getUint8(offset + 19);
    if (!(flags & 3)) return null;

    const personality = view.getUint32(offset, true);
    const key = personality ^ view.getUint32(offset + 4, true);
    const nickname = decodeText(view, offset + 8, 10, view.getUint8(offset + 18));
    let sum = 0;
    for (let i = 32; i < 80; i += 4) {
      const word = view.getUint32(offset + i, true) ^ key;
      sum += (word & 0xffff) + (word >>> 16);
    }
    if ((flags & 1) || (sum & 0xffff) !== view.getUint16(offset + 28, true)) {
      return { species: "Bad Egg", nickname };
    }

    // The personality value selects the order of the four encrypted substructures.
    const growth = offset + 32 + 12 * growthPositions[personality % 24];
    const speciesId = (view.getUint32(growth, true) ^ key) & 0xffff;
    if (speciesId === 0) return null;
    const species = data.speciesNames[data.internalSpecies[speciesId]] ?? `Species #${speciesId}`;
    return { species: (flags & 4) ? `${species} (Egg)` : species, nickname };
  }

  function flag(view, offset, index) {
    return Boolean(view.getUint8(offset + (index >> 3)) & (1 << (index & 7)));
  }

  function dexSummary(entries) {
    return {
      entries,
      seen: entries.filter(entry => entry.seen).length,
      caught: entries.filter(entry => entry.caught).length
    };
  }

  function readDex(trainer, world, layout) {
    const entries = data.speciesNames.slice(1).map((name, index) => {
      const seen = flag(trainer, 0x5c, index) && layout.seen.every(offset => flag(world, offset, index));
      return { number: index + 1, name, seen, caught: seen && flag(trainer, 0x28, index) };
    });
    const regionalEntries = layout.trend
      ? data.hoennDex.map((number, index) => ({ ...entries[number - 1], number: index + 1 }))
      : entries.slice(0, 151);
    return {
      unlocked: flag(world, layout.flags, layout.dexFlag),
      nationalUnlocked: flag(world, layout.flags, layout.nationalFlag),
      regionalName: layout.trend ? "Hoenn" : "Kanto",
      regional: dexSummary(regionalEntries),
      national: dexSummary(entries)
    };
  }

  function easyChatWord(word) {
    if (word === 0xffff) return "";
    const group = word >>> 9;
    const index = word & 0x1ff;
    if (group === 0 || group === 21) {
      return data.speciesNames[data.internalSpecies[index]]?.toUpperCase() ?? `[0x${word.toString(16)}]`;
    }
    const text = group === 18 || group === 19 ? data.moveNames[index] : data.easyChat[group]?.[index];
    return text ?? `[0x${word.toString(16)}]`;
  }

  function readTrend(world, { trend: offset, easyChatOverrides }) {
    if (offset === undefined) return null;
    const seed = world.getUint16(offset + 2, true);
    const words = [world.getUint16(offset + 4, true), world.getUint16(offset + 6, true)];
    const phrase = words.map(word => easyChatOverrides?.[word] ?? easyChatWord(word)).filter(Boolean).join(" ");
    let rng = seed;
    const rolls = [];
    while (rolls.length < 6) {
      rng = (Math.imul(rng, 0x41c64e6d) + 12345) >>> 0;
      const id = (rng >>> 16) % 447 || 447;
      if (id > 3) rolls.push(id);
    }
    const tiles = [...new Set(rolls)].sort((a, b) => a - b).map(id => {
      const bridge = data.route119Bridge;
      if (id === bridge.id) {
        return { id, x: bridge.x + Math.floor(bridge.width / 2), y: bridge.y, blocked: false };
      }
      const tile = data.route119[id - 1];
      return { id, x: tile % 40, y: Math.floor(tile / 40), blocked: data.route119Blocked.includes(id) };
    });
    return { phrase, seed, tiles };
  }

  function readClock(trainer, world, layout) {
    if (!layout.clockFlag) return { status: "unavailable" };
    if (!flag(world, layout.flags, layout.clockFlag)) return { status: "unset" };
    return {
      status: "recorded", day: trainer.getInt16(0xa0, true),
      hours: trainer.getUint8(0xa2), minutes: trainer.getUint8(0xa3)
    };
  }

  function readSave(buffer) {
    if (!(buffer instanceof ArrayBuffer)) throw new Error("Choose a raw Pokémon Gen III .sav file.");
    const size = buffer.byteLength;
    const hasTwoSlots = size >= 0x20000 && size < 0x20100;
    const hasOneSlot = size >= 0x10000 && size < 0x10100;
    if (!hasTwoSlots && !hasOneSlot) {
      throw new Error("Expected a 128 KiB or 64 KiB .sav export. Save in the game before exporting.");
    }
    const view = new DataView(buffer);
    const slots = [readSlot(view, 0)];
    if (hasTwoSlots) slots.push(readSlot(view, slotSize));
    const valid = slots.filter(slot => slot.layout);
    if (valid.length === 0) {
      throw new Error("No complete Gen III save slot passed validation. Try another in-game save export.");
    }
    const slot = valid.reduce((current, candidate) => isNewer(candidate.counter, current.counter) ? candidate : current);
    const usedBackup = slots.some(other => !other.layout && [...other.counters].some(counter => isNewer(counter, slot.counter)));
    const language = view.getUint16(slot.offsets[0] + 6, true) === 0 ? 1 : 2;
    return { view, slot, language, usedBackup };
  }

  function availableWallpapers(view, { layout, offsets }) {
    if (!layout.friendsUnlock) return layout.wallpapers;
    const section = 1 + Math.floor(layout.friendsUnlock / sectorPayload);
    const offset = offsets[section] + layout.friendsUnlock % sectorPayload;
    return view.getUint8(offset) ? layout.wallpapers : layout.wallpapers.slice(0, -1);
  }

  function parse(buffer) {
    const { view, slot, language, usedBackup } = readSave(buffer);
    const { layout, offsets } = slot;
    const trainer = combine(view, offsets.slice(0, 1));
    const world = combine(view, offsets.slice(1, 5));
    const storage = combine(view, offsets.slice(5));

    const partyCount = Math.min(world.getUint8(layout.party), 6);
    const party = Array.from({ length: 6 }, (_, index) => {
      return index < partyCount ? readPokemon(world, layout.party + 4 + index * partyPokemonSize) : null;
    });
    const boxes = Array.from({ length: boxCount }, (_, index) => {
      const number = index + 1;
      const pokemon = Array.from({ length: boxSize }, (_, position) => {
        return readPokemon(storage, 4 + boxedPokemonSize * (index * boxSize + position));
      });
      const wallpaperId = storage.getUint8(boxWallpapersOffset + index);
      return {
        number, pokemon, count: pokemon.filter(Boolean).length,
        name: decodeText(storage, boxNamesOffset + index * boxNameBytes, boxNameBytes, language) || `Box ${number}`,
        wallpaperId, wallpaper: layout.wallpapers[wallpaperId] ?? `Wallpaper #${wallpaperId}`
      };
    });
    const badgeNames = layout.trend ? hoennBadges : kantoBadges;
    const badges = badgeNames.map((name, index) => ({
      name, earned: flag(world, layout.flags, layout.firstBadge + index)
    }));

    return {
      game: layout.name, trainer: decodeText(trainer, 0, 8, language),
      tid: trainer.getUint16(0x0a, true), sid: trainer.getUint16(0x0c, true),
      playTime: [trainer.getUint16(0x0e, true), trainer.getUint8(0x10), trainer.getUint8(0x11)],
      clock: readClock(trainer, world, layout), badges, dex: readDex(trainer, world, layout),
      trend: readTrend(world, layout), party, boxes,
      currentBox: Math.min(storage.getUint8(0), boxCount - 1),
      language, wallpaperOptions: availableWallpapers(view, slot), usedBackup
    };
  }

  function editBoxes(buffer, edits) {
    const { view: source, slot, language } = readSave(buffer);
    const wallpapers = availableWallpapers(source, slot);
    const output = buffer.slice(0);
    const view = new DataView(output);
    const sector = slot.offsets[13];
    const table = textTable(language);
    // The box names and wallpapers are both in the last PC storage sector.
    for (const { number, name, wallpaperId } of edits) {
      if (!Number.isInteger(number) || number < 1 || number > boxCount) {
        throw new Error("Choose a box from 1 to 14.");
      }
      const index = number - 1;
      if (name !== undefined) {
        const text = normalizeBoxName(name, language, number);
        const offset = sector + boxNamesOffset % sectorPayload + index * boxNameBytes;
        if (text !== decodeText(view, offset, boxNameBytes, language)) {
          const field = new Uint8Array(output, offset, boxNameBytes);
          field.fill(0xff);
          [...text].forEach((char, position) => { field[position] = table.indexOf(char); });
        }
      }
      if (wallpaperId !== undefined) {
        if (!Number.isInteger(wallpaperId) || wallpaperId < 0 || wallpaperId >= wallpapers.length) {
          throw new Error(`That wallpaper is unavailable for Box ${number} in this save.`);
        }
        view.setUint8(sector + boxWallpapersOffset % sectorPayload + index, wallpaperId);
      }
    }
    view.setUint16(sector + 0xff6, checksum(view, sector, lastStorageSectorSize), true);
    return output;
  }

  globalThis.Gen3Save = { parse, editBoxes, normalizeBoxName, boxNameLength };
})();
