(function attachCharacterCreatorState(globalScope) {
  'use strict';

  function loadState(storageKey, defaultState, abilityKeys, storage = localStorage) {
    let state = structuredClone(defaultState);

    try {
      const saved = JSON.parse(storage.getItem(storageKey) || 'null');

      if (saved && typeof saved === 'object') {
        state = {
          ...structuredClone(defaultState),
          ...saved,
          profile: {
            ...structuredClone(defaultState.profile || {}),
            ...(saved.profile && typeof saved.profile === 'object'
              ? saved.profile
              : {})
          },
          backgroundCharacteristics: {
            ...structuredClone(defaultState.backgroundCharacteristics || {}),
            ...(saved.backgroundCharacteristics &&
            typeof saved.backgroundCharacteristics === 'object'
              ? saved.backgroundCharacteristics
              : {})
          },
          physique: {
            ...structuredClone(defaultState.physique),
            ...(saved.physique || {})
          },
          choices:
            saved.choices && typeof saved.choices === 'object'
              ? saved.choices
              : {},
          customDeity: {
            ...structuredClone(defaultState.customDeity || {}),
            ...(saved.customDeity && typeof saved.customDeity === 'object'
              ? saved.customDeity
              : {})
          },
          customPatron: {
            ...structuredClone(defaultState.customPatron || {}),
            ...(saved.customPatron && typeof saved.customPatron === 'object'
              ? saved.customPatron
              : {})
          },
          spells: {
            cantrips: Array.isArray(saved.spells?.cantrips)
              ? saved.spells.cantrips
              : [],
            level1: Array.isArray(saved.spells?.level1)
              ? saved.spells.level1
              : [],
            sources:
              saved.spells?.sources &&
              typeof saved.spells.sources === 'object'
                ? saved.spells.sources
                : {}
          },
          equipment: {
            initializedFor:
              Number(saved.equipment?.version || 0) >= 6
                ? String(saved.equipment?.initializedFor || '')
                : '',
            inventory:
              Number(saved.equipment?.version || 0) >= 6 &&
              Array.isArray(saved.equipment?.inventory)
                ? saved.equipment.inventory
                : [],
            goldCopper:
              Number(saved.equipment?.version || 0) >= 6
                ? Number(saved.equipment?.goldCopper || 0)
                : 0,
            classVariantIndex: Number(
              saved.equipment?.classVariantIndex || 0
            ),
            purchaseConfirmed: Boolean(
              saved.equipment?.purchaseConfirmed
            ),
            version: 7
          },
          abilities: Object.fromEntries(
            abilityKeys.map((key) => {
              const value = saved.abilities?.[key];

              return [
                key,
                typeof value === 'object'
                  ? {
                      base: Number(value.base) || 8,
                      bonus: Number(value.bonus) || 0
                    }
                  : { base: 8, bonus: 0 }
              ];
            })
          ),
          alignment: saved.alignment || null
        };
      }
    } catch (_) {
      return structuredClone(defaultState);
    }

    return state;
  }

  function saveState(storageKey, state, storage = localStorage) {
    storage.setItem(storageKey, JSON.stringify(state));
  }

  function findSpecies(state, speciesOptions) {
    return (
      speciesOptions.find((item) => item.id === state.species) || null
    );
  }

  function findVariant(state, species) {
    return (
      species?.variants?.find(
        (item) => item.id === state.speciesVariant
      ) || null
    );
  }

  function findClass(state, classOptions) {
    return classOptions.find((item) => item.id === state.class) || null;
  }

  function findBackground(state, backgroundOptions) {
    return (
      backgroundOptions.find((item) => item.id === state.background) ||
      null
    );
  }

  function getEffectiveAbilities(species, variant) {
    const replaced = new Set(variant?.replacesAbilities || []);
    const base = (species?.abilities || []).filter(
      (ability) => !replaced.has(ability.title)
    );

    return [...base, ...(variant?.abilities || [])];
  }

  function selectedOriginFeatEntries(state, featOptions) {
    const entries = [];
    const backgroundId =
      state.choices?.['background:originFeat']?.[0];
    const speciesId = state.choices?.['species:originFeat']?.[0];

    if (backgroundId) {
      const feat = featOptions.find((item) => item.id === backgroundId);
      if (feat) {
        entries.push({
          source: 'background',
          id: backgroundId,
          feat
        });
      }
    }

    if (speciesId) {
      const feat = featOptions.find((item) => item.id === speciesId);
      if (feat) {
        entries.push({
          source: 'species',
          id: speciesId,
          feat
        });
      }
    }

    return entries;
  }

  function selectedOriginFeats(state, featOptions) {
    const ids = [
      ...(state.choices?.['background:originFeat'] || []),
      ...(state.choices?.['species:originFeat'] || [])
    ];

    return ids
      .map((id) => featOptions.find((item) => item.id === id))
      .filter(Boolean);
  }

  function isHumanSpecies(state, species) {
    return (
      String(species?.id || state.species || '').toLowerCase() ===
        'human' ||
      /человек/i.test(String(species?.name || ''))
    );
  }

  function isCustomLineageSpecies(state, species) {
    const id = String(
      species?.id || state.species || ''
    ).toLocaleLowerCase('ru');
    const name = String(species?.name || '').toLocaleLowerCase('ru');
    const compactId = id.replace(/[^a-zа-я0-9]+/gi, '');

    return (
      compactId === 'customlineage' ||
      /сво[её]\s+происхождение/.test(name)
    );
  }

  function modifier(score) {
    return Math.floor((Number(score) - 10) / 2);
  }

  function totalScore(state, key) {
    const ability = state.abilities?.[key] || { base: 8, bonus: 0 };
    return Number(ability.base || 0) + Number(ability.bonus || 0);
  }

  function usedPointBuy(state, costTable) {
    return Object.values(state.abilities || {}).reduce(
      (sum, item) => sum + Number(costTable[item.base] || 0),
      0
    );
  }

  function usedBackgroundBonus(state) {
    return Object.values(state.abilities || {}).reduce(
      (sum, item) => sum + Number(item.bonus || 0),
      0
    );
  }

  // Бонус к отдельной проверке не меняет владение или компетентность.
  const checkBonuses = {
    'arcane-eloquence': { name: 'Гладкая речь', skills: ['Обман', 'Запугивание', 'Убеждение'] },
    'arcane-undertaker': { name: 'Знания мёртвых', skills: ['История', 'Медицина'] }
  };

  function featCheckBonuses(entries) {
    return entries.flatMap(({ id }) => checkBonuses[id] ? [checkBonuses[id]] : []);
  }

  // Число применений на первом уровне. Бонус мастерства равен двум.
  // События без расхода (например, переброс инициативы) не требуют счётчика.
  const limitedUses = {
    lucky: ['Очки удачи', 2],
    'squire-of-solamnia': ['Точный удар', 2],
    'strike-of-the-giants': ['Удар великанов', 2],
    'vampire-hunter': ['Оберег жизни', 1, 'short'],
    'vampires-plaything': ['Своевременное отступление', 2],
    survivor: ['Сдержанность', 1],
    'sharp-eye': ['Острый глаз', 2],
    'spellfire-spark': ['Огонь чаропламени', 2],
    'arcane-artist': ['Вдохновляющая магия', 1],
    'arcane-infiltrator': ['Хитрый отвлекающий манёвр', 2],
    'arcane-omens': ['Полезное предчувствие', 2],
    'arcane-overload': ['Всплеск силы', 1],
    'arcane-safeguard': ['Сопротивляемость бонусным действием', 2],
    'arcane-undertaker': ['Понимание смерти', 1],
    'familiar-friend': ['Полезный друг', 2],
    'portal-jumper': ['Портальный шаг', 2],
    'transmuted-anatomy': ['Устойчивая анатомия', 2]
  };

  function featResources(entries, sources, selected) {
    const result = [];
    for (const { id, source, feat } of entries) {
      const prefix = 'feat:' + source + ':' + id;
      if (limitedUses[id]) {
        const [name, maximum, rest = 'long'] = limitedUses[id];
        result.push({ id: prefix, name, maximum, rest });
      }
      const spellSourceId = {
        'magic-initiate': 'feat-' + source,
        'artificer-initiate': 'feat-artificer-initiate-' + source,
        'initiate-of-high-sorcery': 'feat-high-sorcery',
        'rune-shaper': 'feat-rune-shaper',
        'strixhaven-initiate': 'feat-strixhaven',
        'familiar-friend': 'feat-familiar-friend'
      }[id];
      if (!spellSourceId) continue;
      const list = sources.find(s => s.id === spellSourceId);
      if (!list) continue;
      const chosen = selected[spellSourceId]?.level1 || [];
      const spells = [...(list.fixed || []), ...list.options.filter(s => chosen.includes(s.id))];
      for (const spell of spells.filter(s => s.level === '1')) {
        result.push({ id: prefix + ':' + spell.id, name: spell.name + ' без ячейки (' + feat.name + ')', maximum: 1, rest: 'long' });
      }
    }
    return result;
  }

  // В таблице «Быстрое создание» инструменты портного соответствуют
  // инструментам ткача из общего справочника.
  const quickCraftTools = [
    'Инструменты плотника', 'Инструменты кожевника', 'Инструменты каменщика',
    'Инструменты гончара', 'Инструменты кузнеца', 'Инструменты ремонтника',
    'Инструменты ткача', 'Инструменты резчика по дереву'
  ];

  // Сначала расходуем владения конкретной категории. Остаток навыков и
  // инструментов распределяется между всеми экземплярами «Одарённого».
  function featProficiencies(ids, options, choices) {
    const copies = id => ids.filter(value => value === id).length;
    const flexible = copies('skilled') * 3;
    const skills = copies('skill-expert');
    const quickCraft = copies('crafter') * 3;
    const artisan = copies('artificer-initiate');
    const music = copies('musician') * 3;
    const fixed = [];
    if (ids.includes('chef')) fixed.push('Инструменты повара');
    if (ids.includes('poisoner')) fixed.push('Набор отравителя');
    const selected = [...new Set(choices['feat:tools'] || [])].filter(name => !fixed.includes(name));
    // Сначала считаем узкую категорию «Ремесленника», затем любые
    // ремесленные инструменты, а оставшиеся тратят выбор «Одарённого».
    const craftUsed = Math.min(quickCraft, selected.filter(name => quickCraftTools.includes(name)).length);
    const craftLeft = quickCraft - craftUsed;
    const artisanUsed = Math.min(artisan, selected.filter(name => options.artisanTools.includes(name)).length - craftUsed);
    const artLeft = artisan - artisanUsed;
    const musicLeft = Math.max(0, music - selected.filter(name => options.musicalTools.includes(name)).length);
    const flexTools = selected.length - craftUsed - artisanUsed - (music - musicLeft);
    const flexSkills = Math.max(0, new Set(choices['feat:skills'] || []).size - skills);
    const used = flexTools + flexSkills;
    const pool = (craft, art, instruments, any) => any ? options.allTools : [
      ...(craft && !art ? quickCraftTools : []),
      ...(art ? options.artisanTools : []),
      ...(instruments ? options.musicalTools : []),
      ...fixed
    ];
    return {
      flexible, skills, artisan, quickCraft, music, fixed, flexSkills, flexTools, used,
      tools: quickCraft + artisan + music + fixed.length,
      missingTools: craftLeft + artLeft + musicLeft + fixed.filter(name => !choices['feat:tools']?.includes(name)).length,
      allowed: pool(quickCraft, artisan, music, flexible),
      available: pool(craftLeft, artLeft, musicLeft, used < flexible)
    };
  }

  function normalizeFeatTraining(ids, options, choices) {
    const grants = featProficiencies(ids, options, choices);
    const skills = [...new Set(choices['feat:skills'] || [])].filter(name => options.allSkills.includes(name));
    const tools = [...new Set(choices['feat:tools'] || [])];
    choices['feat:skills'] = skills.slice(0, grants.skills + grants.flexible);
    choices['feat:tools'] = [...grants.fixed];
    for (const tool of tools) {
      if (grants.fixed.includes(tool)) continue;
      if (featProficiencies(ids, options, choices).available.includes(tool)) choices['feat:tools'].push(tool);
    }
  }

  globalScope.CharacterCreatorState = Object.freeze({
    normalizeFeatTraining,
    featCheckBonuses,
    featResources,
    featProficiencies,
    loadState,
    saveState,
    findSpecies,
    findVariant,
    findClass,
    findBackground,
    getEffectiveAbilities,
    selectedOriginFeatEntries,
    selectedOriginFeats,
    isHumanSpecies,
    isCustomLineageSpecies,
    modifier,
    totalScore,
    usedPointBuy,
    usedBackgroundBonus
  });
})(window);
