const DATA_URL = 'info.json';
const FALLBACK_IMAGE = 'img/no_set.png';
const progressKey = 'lemwUnlockProgress';

const characterOrder = {
	normal: ['Lucas', 'Pandora'],
	tainted: ['Tainted Lucas', 'Tainted Pandora'],
	tarnished: ['Tarnished Lucas', 'Tarnished Pandora']
};

const characterImages = {
	Lucas: 'img/Unlocks/Characters/Lucas.png',
	Pandora: 'img/Unlocks/Characters/Pandora.png',
	'Tainted Lucas': 'img/Unlocks/Characters/Tainted_Lucas.png',
	'Tainted Pandora': 'img/Unlocks/Characters/Tainted_Pandora.png',
	'Tarnished Lucas': 'img/Search/Characters/Tarnished_Lucas.png',
	'Tarnished Pandora': 'img/Unlocks/Characters/Tarnished_Pandora.png'
};

const characterPortraits = {
	Lucas: 'img/Unlocks/Characters/Lucas.png',
	Pandora: 'img/Unlocks/Characters/Pandora.png',
	'Tainted Lucas': 'img/Unlocks/Characters/Tainted_Lucas.png',
	'Tainted Pandora': 'img/Unlocks/Characters/Tainted_Pandora.png',
	'Tarnished Lucas': 'img/Search/Characters/Tarnished_Lucas_Portrait.png',
	'Tarnished Pandora': 'img/Search/Characters/Tarnished_Pandora_Portrait.png'
};

const searchImageOverrides = {
	"Lucas' Birthright.": 'img/Search/Items/Lucas_Birthrightpng.png',
	"Tainted Lucas' Birthright.": 'img/Search/Items/Tainted_Lucas_Birthright.png',
	"Tarnished Lucas' Birthright.": 'img/Search/Items/Tarnished_Lucas_Birthright.png',
	'5.100.619.35': 'img/Search/Items/Lucas_Birthrightpng.png',
	'5.100.619.36': 'img/Search/Items/Tainted_Lucas_Birthright.png',
	'5.100.619.37': 'img/Search/Items/Tarnished_Lucas_Birthright.png'
};

const unlockScreenData = {
	Lucas: {
		name: 'Lucas',
		summary: 'The Joyful. Uses euphoria to turn positive choices into stronger tears and effects.',
		startingStats: { 'Red Hearts': '2', 'Eternal Hearts': '1', Damage: '3.50', 'Damage Multiplier': '1.00x', Euphoria: '2.80', 'Shot Speed': '1.10', Range: '6.00', Speed: '1.10', Luck: '0.50' },
		startingStuff: [{ name: 'Positive Mindset', image: 'img/Search/Items/Positive_Mindset.png' }],
		unlock: "Kill 3 bosses without taking damage while playing as Lucas."
	},
	Pandora: {
		name: 'Pandora',
		summary: 'The Spreader of Corruption. Corrupted pickups empower her demonic form and reshape her run.',
		startingStats: { 'Red Hearts': '2', 'Black Hearts': '1', Damage: '3.00', 'Damage Multiplier': '0.80x', Tears: '2.80', 'Shot Speed': '1.00', Range: '5.50', Speed: '1.25', Luck: '1.00' },
		startingStuff: [{ name: 'Corrupted Soul', image: 'img/Search/Items/Corrupted_Soul.png' }],
		unlock: 'Unlock Lucas first, then open the corrupted closet as Lucas.'
	},
	'Tainted Lucas': {
		name: 'Tainted Lucas',
		summary: 'The Melancholic. His draining hearts and sadness effects trade health for destructive power.',
		startingStats: { 'Red Hearts': '2', 'Soul Hearts': '1', 'Black Hearts': '1', Damage: '3.50', 'Damage Multiplier': '0.70x', Tears: '3.00', 'Tears Multiplier': '1.50x', 'Shot Speed': '0.90', Range: '5.50', Luck: '-0.50' },
		startingStuff: [{ name: 'Happiness Fragment', image: 'img/Search/Items/Happiness_Fragment.png' }, { name: "Lucas' Heart", image: "img/Search/Items/Lucas_Heart.png" }, { name: 'Problematic Mindset', image: 'img/Search/Items/Problematic_Mindset.png' }],
		unlock: "Open the Home closet with a Red Key effect while playing as Lucas."
	},
	'Tainted Pandora': {
		name: 'Tainted Pandora',
		summary: 'The Broken. Broken hearts become fuel for corruption, damage multipliers and unstable transformations.',
		startingStats: { 'Red Hearts': '2', 'Black Hearts': '1', Damage: '3.00', 'Damage Multiplier': '0.80x', Tears: '2.80', 'Shot Speed': '1.00', Range: '5.50', Speed: '1.25', Luck: '1.00' },
		startingStuff: [{ name: 'Corrupted Soul', image: 'img/Search/Items/Corrupted_Soul.png' }],
		unlock: "Open the Home closet with a Red Key effect while playing as Pandora."
	},
	'Tarnished Lucas': {
		name: 'Tarnished Lucas',
		summary: 'The Undecided. Switches between Body and Soul states through Uncertainty, changing health and power.',
		startingStats: { 'Red Hearts': '1', 'Black Hearts': '2', Damage: '4.00', 'Damage Multiplier': '1.10x', Tears: '2.70', 'Tears Multiplier': '0.70x', 'Shot Speed': '0.75', Range: '5.00', Speed: '1.01', Luck: '-0.50' },
		startingStuff: [{ name: 'Uncertainty', image: 'img/Unlocks/Items/Uncertainty.png' }, { name: 'Duality', image: 'img/Unlocks/Items/Duality.png' }, { name: "Lucas' Tongue", image: "img/Unlocks/Trinkets/Lucas_Tongue.png" }],
		unlock: 'Wait in the starting room as Tainted Lucas until his health drains, then complete the required run.'
	},
	'Tarnished Pandora': {
		name: 'Tarnished Pandora',
		summary: 'The Reconciled. Balances broken hearts and healing while turning corruption into controlled power.',
		startingStats: { 'Red Hearts': '2', 'Black Hearts': '1', Damage: '3.00', 'Damage Multiplier': '0.80x', Tears: '2.80', 'Shot Speed': '1.00', Range: '5.50', Speed: '1.25', Luck: '1.00' },
		startingStuff: [{ name: 'Corrupted Soul', image: 'img/Search/Items/Corrupted_Soul.png' }],
		unlock: 'Find and use the Corrupted Soul while playing as Pandora.'
	}
};

const bossImages = {
	'Boss Rush': 'Boss_Rush.png',
	Hush: 'Hush.png',
	Delirium: 'Delirium.png',
	Isaac: 'Isaac.png',
	Satan: 'Satan.png',
	'The Lamb': 'The_Lamb.png',
	'Mega Satan': 'Mega_Satan.png',
	'The Beast': 'The_Beast.png',
	Mother: 'Mother.png',
	'Mom\'s Heart/It Lives!': 'Mom_Heart.png',
	'Ultra Greed': 'Ultra_Greed.png',
	'Ultra Greedier': 'Ultra_Greedier.png'
};

const statIcons = {
	'Red Hearts': 'Red_Heart_Icon.png',
	'Black Hearts': 'Black_Heart_Icon.png',
	'Soul Hearts': 'Soul_Heart_Icon.png',
	'Eternal Hearts': 'Eternal_Heart_Icon.png',
	Damage: 'Damage_Icon.png',
	Tears: 'Tears_Icon.png',
	Euphoria: 'Tears_Icon.png',
	'Damage Multiplier': 'Damage_Icon.png',
	'Tears Multiplier': 'Tears_Icon.png',
	'Shot Speed': 'Shot_Speed_Icon.png',
	Range: 'Range_Icon.png',
	Speed: 'Speed_Icon.png',
	Luck: 'Luck_Stat.png'
};

const miscUnlocks = [
	['Communism', "Defeat the miniboss 'Corruption' as Lucas for the first time."],
	['Gratitude Certificate', "Unlock everything the 'Lucas' Extraordinary Mod!' has to offer."],
	['The Body?', 'Die for the first time while playing as Tainted Lucas.'],
	['The Soul?', 'Die for the first time while playing as Tarnished Lucas.'],
	['The Mind?', 'Die for the first time while playing as Lucas.'],
	['Certainty', "Use the 'Uncertainty' item in the 'Satan' boss battle."],
	['A Bucket', "Have the 'Ipecac', 'Dead Ringer' and 'The Conscientious Objector' items at the same time."],
	['Fragment of Envy', "Defeat the miniboss 'Envy' or 'Super Envy' as either Lucas or Tainted Lucas."],
	['Fragment of Gluttony', "Defeat the miniboss 'Gluttony' or 'Super Gluttony' as either Lucas or Tainted Lucas."],
	['Fragment of Greed', "Defeat the miniboss 'Greed' or 'Super Greed' as either Lucas or Tainted Lucas."],
	['Fragment of Lust', "Defeat the miniboss 'Lust' or 'Super Lust' as either Lucas or Tainted Lucas."],
	['Fragment of Pride', "Defeat the miniboss 'Pride' or 'Super Pride' as either Lucas or Tainted Lucas."],
	['Fragment of Wrath', "Defeat the miniboss 'Wrath' or 'Super Wrath' as either Lucas or Tainted Lucas."],
	['Fragment of Sloth', "Defeat the miniboss 'Sloth', 'Super Sloth' or 'Ultra Sloth' as either Lucas or Tainted Lucas."],
	['Fragment of Kindness', "Defeat the miniboss 'Envy' or 'Super Envy' as Tarnished Lucas."],
	['Fragment of Temperance', "Defeat the miniboss 'Gluttony' or 'Super Gluttony' as Tarnished Lucas."],
	['Fragment of Charity', "Defeat the miniboss 'Greed' or 'Super Greed' as Tarnished Lucas."],
	['Fragment of Chastity', "Defeat the miniboss 'Lust' or 'Super Lust' as Tarnished Lucas."],
	['Fragment of Humility', "Defeat the miniboss 'Pride' or 'Super Pride' as Tarnished Lucas."],
	['Fragment of Patience', "Defeat the miniboss 'Wrath' or 'Super Wrath' as Tarnished Lucas."],
	['Fragment of Diligence', "Defeat the miniboss 'Sloth', 'Super Sloth' or 'Ultra Sloth' as Tarnished Lucas."]
].map(([name, unlock], index) => ({ id: `misc_${index + 1}`, name, unlock }));

const state = {
	data: null,
	mode: 'normal',
	progress: JSON.parse(localStorage.getItem(progressKey) || '{}'),
	musicOn: true,
	sfxOn: true
};

const $ = id => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
const select = $('character-select');
const grid = $('unlock-grid');
const miscGrid = $('miscellaneous-grid');
const music = $('bg-music');
const musicSource = $('music-source');

function slug(value) {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function saveProgress() {
	localStorage.setItem(progressKey, JSON.stringify(state.progress));
}

function playSfx(id) {
	if (!state.sfxOn) return;
	const audio = $(id);
	if (!audio) return;
	audio.currentTime = 0;
	audio.play().catch(() => {});
}

function setMusic(mode) {
	const source = mode === 'tarnished' ? 'sound/Tarnished_Music.mp3' : mode === 'tainted' ? 'sound/Tainted_Music.mp3' : 'sound/Normal_Music.mp3';
	if (!musicSource.src.endsWith(source)) {
		musicSource.src = source;
		music.load();
	}
	if (state.musicOn) music.play().catch(() => {});
}

function setImage(img, source) {
	img.src = source || FALLBACK_IMAGE;
	img.onerror = () => {
		img.onerror = null;
		img.src = FALLBACK_IMAGE;
	};
}

function imageName(name) {
	const normalized = name.replace(/'s\b/g, '').replace(/[?'!.]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
	return `img/Search/Items/${normalized}.png`;
}

function getSearchImage(entry, name) {
	if (entry.type === 'Characters') return entry.portrait || entry.Portrait || entry.image || entry.Image || characterPortraits[name] || FALLBACK_IMAGE;
	return searchImageOverrides[entry.id] || searchImageOverrides[entry.name] || entry.image || entry.Image || imageName(entry.name);
}

function getBossName(unlockText) {
	const text = String(unlockText || '');
	const match = text.match(/(?:defeat|defeating) (?:the )?(?:boss(?:es)?|miniboss) ['"]?([^'".]+(?:['"][^.]*)?)/i);
	if (match) return match[1].replace(/['"]+/g, '').trim();
	if (/boss rush/i.test(text)) return 'Boss Rush';
	if (/die for the first time/i.test(text)) return 'Death';
	return 'Special condition';
}

function unlockMentionsCharacter(unlockText, character) {
	const text = String(unlockText || '').toLowerCase();
	const name = character.toLowerCase();
	const variant = name.startsWith('tainted ') ? 'tainted' : name.startsWith('tarnished ') ? 'tarnished' : 'normal';
	const baseName = name.replace(/^(tainted|tarnished) /, '');
	if (variant === 'normal') {
		return new RegExp(`\\b${baseName}\\b`).test(text) && !new RegExp(`\\b(?:tainted|tarnished)\\s+${baseName}\\b`).test(text);
	}
	return new RegExp(`\\b${variant}\\s+${baseName}\\b`).test(text);
}

function flattenEntries(data) {
	return Object.entries(data).flatMap(([type, entries]) => Array.isArray(entries) ? entries.filter(entry => entry && entry.name && entry.name !== '.').map(entry => ({ ...entry, type_value: entry.type || entry.type_item || '', type })) : []);
}

function characterUnlocks(character) {
	const entries = flattenEntries(state.data).filter(entry => {
		if (!entry.unlock || !isBossUnlock(entry.unlock) || !unlockMentionsCharacter(entry.unlock, character)) return false;
		const entryName = String(entry.name || '').toLowerCase();
		const otherVariants = character.startsWith('Tainted') ? ['tarnished'] : character.startsWith('Tarnished') ? ['tainted'] : ['tainted', 'tarnished'];
		return !otherVariants.some(variant => entryName.startsWith(`${variant} `));
	});
	const filteredEntries = entries.filter(entry => {
		if (character !== 'Lucas') return true;
		return entry.type !== 'Curses' && entry.type !== 'Blessings';
	});
	const unlocks = filteredEntries.map((entry, index) => ({
		id: `unlock_${slug(character)}_${entry.id || index}`,
		item: entry.name,
		boss: getBossName(entry.unlock),
		unlock: entry.unlock,
		image: getSearchImage(entry, entry.name)
	}));

	if (character === 'Lucas') {
		unlocks.push({
			id: 'unlock_lucas_extra_curses_blessings',
			item: 'Extra Curses + Blessings',
			boss: 'Boss Rush',
			unlock: "Defeat the Boss Rush while playing as Lucas.",
			image: 'img/Search/Blessings/Blessing_of_Abundance.png'
		});
		unlocks.push({
			id: 'unlock_lucas_blessings',
			item: 'Blessings',
			boss: "Mom's Heart/It Lives!",
			unlock: "Defeat Mom's Heart/It Lives! while playing as Lucas.",
			image: 'img/Search/Blessings/Blessing_of_the_Found.png'
		});
	}

	return unlocks;
}

function isBossUnlock(unlockText) {
	const text = String(unlockText || '');
	return !/miniboss/i.test(text) && (/(?:defeat|defeating) the boss(?:es)?/i.test(text) || /defeat(?:ing)? the ['"]?boss rush/i.test(text));
}

function showView(id) {
	screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
	if (id === 'unlocks-screen') renderCharacter();
	if (id === 'items-screen') renderSearch();
	if (id === 'miscellaneous-screen') renderMiscellaneous();
}

function escapeHtml(value) {
	return String(value ?? '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function showPopup(title, content, image) {
	const overlay = $('item-popup-overlay');
	const popup = $('item-popup-content');
	if (!overlay || !popup) return;
	popup.innerHTML = `<div class="item-popup-header"><img alt="${escapeHtml(title)}"><div><h2 id="item-popup-title">${escapeHtml(title)}</h2></div></div><div class="item-popup-details">${content}</div>`;
	setImage(popup.querySelector('.item-popup-header img'), image);
	overlay.classList.add('active');
	overlay.setAttribute('aria-hidden', 'false');
}

function closePopup() {
	$('item-popup-overlay')?.classList.remove('active');
	$('item-popup-overlay')?.setAttribute('aria-hidden', 'true');
}

function renderSelect() {
	const characters = characterOrder[state.mode];
	const previous = select.value;
	select.innerHTML = characters.map(name => `<option value="${name}">${name}</option>`).join('');
	select.value = characters.includes(previous) ? previous : characters[0];
	$('mode-message').textContent = state.mode === 'tarnished' ? 'Tarnished characters: corrupted unlock records.' : 'Press [E] to swap between Normal/Tainted characters!';
	$('tarnished-door').hidden = state.mode !== 'tainted';
	document.body.classList.toggle('tainted-mode', state.mode !== 'normal');
	document.body.classList.toggle('tarnished-mode', state.mode === 'tarnished');
}

function renderCharacter() {
	const name = select.value;
	const character = unlockScreenData[name];
	if (!character) return;
	$('char-name').textContent = name;
	$('char-desc').textContent = character.summary;
	$('char-stats').innerHTML = `<div class="stat-block"><div class="stat-owner">Starting Stats</div><div class="stat-list">${Object.entries(character.startingStats).map(([stat, value]) => `<div class="stat-row"><span><img src="img/Unlocks/Icons/${statIcons[stat] || 'Damage_Icon.png'}" alt="${escapeHtml(stat)}">${escapeHtml(stat)}</span><strong>${escapeHtml(value)}</strong></div>`).join('')}</div></div>`;
	$('char-lock-status').textContent = `Unlock method: ${character.unlock}`;
	const image = document.createElement('img');
	image.alt = name;
	setImage(image, characterImages[name]);
	$('char-image-container').replaceChildren(image);
	$('starting-items-list').innerHTML = character.startingStuff.map(item => `<li class="starting-item"><img class="item-icon" src="${item.image}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" alt="${escapeHtml(item.name)}"><span>${escapeHtml(item.name)}</span></li>`).join('');
	renderUnlocks(name);
}

function renderUnlocks(character) {
	const unlocks = characterUnlocks(character);
	grid.innerHTML = '';
	if (!unlocks.length) {
		grid.innerHTML = '<p class="empty-state">No unlock data registered for this character.</p>';
		return;
	}
	unlocks.forEach(unlock => {
		const card = document.createElement('article');
		const completed = Boolean(state.progress[unlock.id]);
		card.className = `unlock-card ${completed ? 'completed' : ''}`;
		card.title = unlock.unlock;
		card.innerHTML = `<div class="boss-name">${unlock.boss}</div><img class="boss-img" alt="${unlock.boss}"><img class="unlock-item-img" alt="${unlock.item}"><div class="item-name">${unlock.item}</div>`;
		const bossImage = card.querySelector('.boss-img');
		const normalizedBoss = unlock.boss.toLowerCase().trim();
		const bossKey = Object.keys(bossImages).find(key => key.toLowerCase() === normalizedBoss) || Object.keys(bossImages).sort((a, b) => b.length - a.length).find(key => normalizedBoss.includes(key.toLowerCase()));
		setImage(bossImage, bossKey ? `img/Bosses/${bossImages[bossKey]}` : FALLBACK_IMAGE);
		setImage(card.querySelector('.unlock-item-img'), unlock.image);
		card.addEventListener('click', () => toggleUnlock(unlock.id, unlocks));
		grid.appendChild(card);
	});
}

function toggleUnlock(id, unlocks) {
	const completing = !state.progress[id];
	state.progress[id] = completing;
	saveProgress();
	playSfx(completing ? 'sfx-mark-complete' : 'sfx-mark-incomplete');
	if (completing && unlocks.every(unlock => state.progress[unlock.id])) playSfx('sfx-all-complete');
	renderCharacter();
}

function renderMiscellaneous() {
	miscGrid.innerHTML = '';
	miscUnlocks.forEach(unlock => {
		const card = document.createElement('article');
		const completed = Boolean(state.progress[unlock.id]);
		card.className = `unlock-card secondary-unlock ${completed ? 'completed' : ''}`;
		card.innerHTML = `<div class="boss-name">${unlock.name}</div><img class="unlock-item-img" alt="${unlock.name}"><div class="item-name">${unlock.unlock}</div>`;
		setImage(card.querySelector('img'), imageName(unlock.name));
		card.addEventListener('click', () => {
			state.progress[unlock.id] = !state.progress[unlock.id];
			saveProgress();
			playSfx(state.progress[unlock.id] ? 'sfx-mark-complete' : 'sfx-mark-incomplete');
			renderMiscellaneous();
		});
		miscGrid.appendChild(card);
	});
}

function renderSearch() {
	const query = $('item-search-bar').value.trim().toLowerCase();
	const filter = $('item-filter-select').value;
	const subfilter = $('item-subfilter-select').value;
	const entries = flattenEntries(state.data).filter(entry => {
		const name = entry.name.toLowerCase();
		if (query && !name.includes(query)) return false;
		if (filter === 'all') return true;
		if (filter === 'effects') return entry.type === 'Effects';
		if (filter === 'curses') return entry.type === 'Curses' || entry.type === 'Blessings';
		if (filter === 'cards' || filter === 'pills' || filter === 'runes' || filter === 'soul_stones') return entry.type === 'Pickups' && pickupCategory(entry.type_value) === filter;
		if (filter === 'qualities') return qualityValue(entry) === subfilter;
		if (filter === 'pools') return itemPools(entry).some(pool => slug(pool) === subfilter);
		return entry.type.toLowerCase() === filter.toLowerCase();
	});
	$('items-search-count').textContent = `${entries.length} entries`;
	$('items-container').innerHTML = '';
	entries.forEach(entry => {
		const card = document.createElement('article');
		card.className = 'item-card visual-item-card';
		const name = entry.type === 'Characters' ? entry.name.replace(/\.$/, '') : entry.name;
		const image = getSearchImage(entry, name);
		card.innerHTML = `<img alt="${escapeHtml(name)}">`;
		setImage(card.querySelector('img'), image);
		card.addEventListener('click', () => {
			if (entry.type === 'Characters' && unlockScreenData[name]) {
				const character = unlockScreenData[name];
				const stats = Object.entries(character.startingStats).map(([stat, value]) => `<p><strong>${escapeHtml(stat)}:</strong> ${escapeHtml(value)}</p>`).join('');
				const stuff = character.startingStuff.map(item => `<p><img class="popup-inline-icon" src="${item.image}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" alt=""> ${escapeHtml(item.name)}</p>`).join('');
				showPopup(name, `<p><strong>Resumo:</strong> ${escapeHtml(character.summary)}</p><h3>Starting Stats</h3>${stats}<h3>Starting Stuff</h3>${stuff}<p><strong>Método de desbloqueio:</strong> ${escapeHtml(character.unlock)}</p>`, characterPortraits[name]);
				return;
			}
			showPopup(entry.name, `<p><strong>Description:</strong> ${escapeHtml(entry.description || 'No description.')}</p><p><strong>Unlock:</strong> ${escapeHtml(entry.unlock || 'None')}</p><p><strong>Type:</strong> ${escapeHtml(entry.type_value || entry.type)}</p><p><strong>Effect:</strong> ${escapeHtml(entry.effect || entry.functionality || entry.function || 'No effect.')}</p>`, image);
		});
		$('items-container').appendChild(card);
	});
}

function normalizePickupType(value) {
	return String(value || '').toLowerCase().replace(/soul stone/g, 'soul_stones').replace(/[^a-z_]/g, '_');
}

function pickupCategory(value) {
	const normalized = normalizePickupType(value);
	if (normalized.includes('card')) return 'cards';
	if (normalized.includes('pill')) return 'pills';
	if (normalized.includes('soul_stones') || normalized.includes('essence_stone')) return 'soul_stones';
	if (normalized.includes('rune')) return 'runes';
	return '';
}

function qualityValue(entry) {
	const match = String(entry.quality || '').match(/(?:quality)?\s*([0-4])/i);
	return match ? match[1] : '';
}

function itemPools(entry) {
	return String(entry.item_pools || entry.pool || '').split(/,|;/).map(pool => pool.trim()).filter(Boolean);
}

function updateSubfilterOptions() {
	const filter = $('item-filter-select').value;
	const subfilter = $('item-subfilter-select');
	const entries = flattenEntries(state.data);
	let options = [];
	if (filter === 'qualities') options = [...new Set(entries.map(qualityValue).filter(Boolean))].sort().map(value => [`Quality ${value}`, value]);
	if (filter === 'pools') options = [...new Set(entries.flatMap(itemPools).map(value => [value, slug(value)]).map(JSON.stringify))].map(JSON.parse).sort((a, b) => a[0].localeCompare(b[0]));
	subfilter.innerHTML = options.map(([label, value]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
	subfilter.style.display = options.length ? '' : 'none';
}

function bindEvents() {
	document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
	select.addEventListener('change', renderCharacter);
	$('swap-btn').addEventListener('click', () => {
		state.mode = state.mode === 'normal' ? 'tainted' : state.mode === 'tainted' ? 'normal' : 'tainted';
		renderSelect();
		setMusic(state.mode);
		renderCharacter();
	});
	$('tarnished-door').addEventListener('click', () => {
		state.mode = 'tarnished';
		renderSelect();
		setMusic('tarnished');
		renderCharacter();
	});
	$('music-toggle-btn').addEventListener('click', event => {
		state.musicOn = !state.musicOn;
		event.currentTarget.textContent = state.musicOn ? 'MUSIC ON' : 'MUSIC OFF';
		if (state.musicOn) setMusic(state.mode); else music.pause();
	});
	$('sfx-toggle-btn').addEventListener('click', event => {
		state.sfxOn = !state.sfxOn;
		event.currentTarget.textContent = state.sfxOn ? 'SFX ON' : 'SFX OFF';
	});
	$('item-search-bar').addEventListener('input', renderSearch);
	$('item-filter-select').addEventListener('change', () => { updateSubfilterOptions(); renderSearch(); });
	$('item-subfilter-select').addEventListener('change', renderSearch);
	$('item-popup-close').addEventListener('click', closePopup);
	$('item-popup-overlay').addEventListener('click', event => { if (event.target === $('item-popup-overlay')) closePopup(); });
	document.addEventListener('keydown', event => { if (event.key === 'Escape') closePopup(); });
	$('switch-mode-btn').addEventListener('click', () => document.body.classList.toggle('mobile-layout'));
	document.addEventListener('keydown', event => {
		if (event.target.matches('input, select, textarea')) return;
		if (event.key.toLowerCase() === 'e') $('swap-btn').click();
	});
	document.addEventListener('click', () => setMusic(state.mode), { once: true });
}

async function init() {
	try {
		const response = await fetch(DATA_URL);
		state.data = await response.json();
	} catch (error) {
		$('char-desc').textContent = 'Unable to load info.json. Run this folder from a local web server.';
		return;
	}
	bindEvents();
	renderSelect();
	updateSubfilterOptions();
	renderCharacter();
}

init();
