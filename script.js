const DATA_URL = 'info.json';
const FALLBACK_IMAGE = 'img/no_set.png';
const SEARCH_PLACEHOLDER_IMAGE = 'img/WIP.png';
const progressKey = 'lemwUnlockProgress';

// Edit this object in the code to update the Progression Bar.
const PROGRESSION_DATA = {
	percentage: 0.15,
	notes: [
		{ date: '2026/10/19', title: 'Pc counter + warning', content: 'I alread have all the pieces to make my PC, now I only need to build the thing up, something I will do tomorrow. Then (if everything is correctly done) I will start developing the mod.' },
		{ date: '2026/10/14', title: 'Placeholder images update + PC counter', content: 'I added some more placeholder images. I also need to say that I have 2/9 pieces for the PC (only the SSD and monitor).' },
		{ date: '2026/10/13', title: 'PC warning', content: 'I finnaly bought the pieces to build a PC. For now, I only got the monitor and the SSD, but until next week (2026/10/21, I think) everything will arrive.' },
		{ date: '2026/10/01', title: 'Placeholder images warning', content: 'I add some images to serve as placeholders to characters and items, so if you see any character and/or item images, be warned that it will change in the future. Also, if any image is using the Curse of the Blind icon, is because the image that should be there do not exist yet, serving as an placeholder for how the image will be used.' },
		{ date: '2026/09/28', title: 'First Update', content: 'I did not start developing the mod itself because I am waiting for a better PC to do all the programming, so by now all I need to do is wait until I get a new and better PC (by the way, I am the one programming everything else, like this website and other stuff, but I am doing this on a really weak laptop).' } 
		// { date: '####/##/##', title: 'NULL', content: 'Describe the progress made here.' },
	]
};

const searchImageOverrides = {
	'Gratitude Certificate': 'img/Items/Gratitude_Certificate.png',
	'Fragment of Envy': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Gluttony': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Greed': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Lust': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Pride': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Wrath': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Sloth': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Kindness': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Temperance': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Charity': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Chastity': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Humility': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Pacience': SEARCH_PLACEHOLDER_IMAGE,
	'Fragment of Diligence': SEARCH_PLACEHOLDER_IMAGE,
	"Lucas' Birthright": 'img/Items/Lucas_Birthrightpng.png',
	"Tainted Lucas' Birthright": 'img/Items/Tainted_Lucas_Birthright.png',
	"Tarnished Lucas' Birthright": 'img/Items/Tarnished_Lucas_Birthright.png',
	'5.100.619.35': 'img/Items/Lucas_Birthrightpng.png',
	'5.100.619.36': 'img/Items/Tainted_Lucas_Birthright.png',
	'5.100.619.37': 'img/Items/Tarnished_Lucas_Birthright.png',
	'5.2010.8': 'img/Items/The_Goldenfication_Ray_2000.png',
	'5.2010.37': 'img/Items/Polarity_Switcher.png',
	'5.2010.63': 'img/Items/Bob_Thoughts.png',
	'5.2010.67': SEARCH_PLACEHOLDER_IMAGE,
	'5.2010.69': 'img/Items/No_Thanks.png',
	'5.2010.77': 'img/Items/Broken_pendulum.png',
	'5.2010.79': 'img/Items/Time_Saver.png',
	'5.2010.84': 'img/Items/Temporal_paradox.png',
	'5.2010.87': 'img/Items/Snad_of_time.png',
	'5.2010.108': 'img/Items/Dusty_Sibling.png',
	'5.2010.116': 'img/Items/Clockwork_MOsquito.png',
	'5.2010.128': 'img/Items/Guppy_Little_Bed.png',
	'5.2010.147': 'img/Items/Happily_Ever_after.png',
	'5.2010.166': 'img/Items/Temporal_Magazine.png',
	'5.2010.168': 'img/Items/Temporal_Pockets.png',
	'5.2010.169': 'img/Items/Pandora_Locket.png',
	'5.2010.2': SEARCH_PLACEHOLDER_IMAGE,
	'5.2010.4': SEARCH_PLACEHOLDER_IMAGE,
	'5.2010.33': 'img/Items/Schrodinger_Scat.png',
	'5.100.619.38': SEARCH_PLACEHOLDER_IMAGE,
	'5.100.619.39': SEARCH_PLACEHOLDER_IMAGE,
	'5.100.619.40': SEARCH_PLACEHOLDER_IMAGE,
	'5.100.619.41': SEARCH_PLACEHOLDER_IMAGE,
	'5.100.619.42': SEARCH_PLACEHOLDER_IMAGE,
	'5.100.619.43': SEARCH_PLACEHOLDER_IMAGE,
	'5.2010.118': SEARCH_PLACEHOLDER_IMAGE,
	'5.2010.160': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.7': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.8': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.9': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.10': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.11': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.12': SEARCH_PLACEHOLDER_IMAGE,
	'5.2013.13': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.7': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.8': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.9': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.10': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.11': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.12': SEARCH_PLACEHOLDER_IMAGE,
	'5.2014.13': SEARCH_PLACEHOLDER_IMAGE,
	'The Conscientious Objector.': 'img/Items/Conscientious_Objector.png',
	"Lucas' Contacts.": 'img/Items/Lucas_Contact.png',
	'Melancholy Serum.': 'img/Items/Melancholic_Serum.png',
	'Depressing Pile.': 'img/Items/Depresing_Pile.png',
	"The Goldenfication Ray 2010™.": 'img/Items/The_Goldenfication_Ray_2000.png',
	'The Mind?.': 'img/Items/Reverse_Mind.png',
	'The Body?.': 'img/Items/Reverse_Body.png',
	'The Soul?': 'img/Items/Reverse_Soul.png',
	'Schrödinger Scat.': 'img/Items/Schrodinger_Scat.png',
	'Over-Used Battery.': 'img/Items/Overused_Battery.png',
	'Sealed Box.': 'img/Items/Seale_Box.png',
	'Repaired Soul.': 'img/Items/Reapaired_Soul.png',
	"Pandora's Box 2.0.": 'img/Items/Pandora_Box_2.png',
	"Pandoras' Curse.": 'img/Items/Pandora_Curse.png',
	'Borowed Time.': 'img/Items/Borrowed_Time.png',
	'Time = Power.': 'img/Items/Time_EgualsPPower.png',
	'Joyful Baby.': 'img/Items/Joy_Baby.png',
	"Appolyon's Blessing.": 'img/Items/Apollyon_Blessing.png',
	'Sticky Equilibrium.': 'img/Items/icky_Equilibrium.png',
	'The Two-Sided Tome.': 'img/Items/Two_Sided_Tome.png',
	'Dust-Bound Ledger.': 'img/Items/Dust_Bound_Legder.png',
	'Blessing of Sighted.': 'img/Blessings/Blessing_of_the_Sighed.png',
	'Blessing of Known.': 'img/Blessings/Blessing_of_the_Known.png',
	'Blessing of Light.': 'img/Blessings/Blessing_of_the_Light.png',
	'Blessing of Straighness.': 'img/Blessings/Blessing_of_Straightness.png',
	'Curse of Curse of Swiftness.': 'img/Curses/Curse_of_Swiftness.png'
};

const bossImages = {
	'Boss Rush': 'Boss_Rush.png',
	'Boss Rush & Hush': 'boss_rush_and_hush.png',
	'Isaac, ???, Satan & The Lamb': 'four_bosses_at_once.png',
	'All Hard Modes Marks': 'All_Marks.png',
	'All Hard Mode Marks': 'All_Marks.png',
	'???': 'Blue_Baby.png',
	'Hush': 'Hush.png',
	'Delirium': 'Delirium.png',
	'Isaac': 'Isaac.png',
	'Satan': 'Satan.png',
	'The Lamb': 'The_Lamb.png',
	'Mega Satan': 'Mega_Satan.png',
	'The Beast': 'The_Beast.png',
	'Mother': 'Mother.png',
	'Mom': 'Mom.png',
	"Mom's Heart/It Lives!": 'heart_bosses.png',
	'Ultra Greed': 'Ultra_Greed.png',
	'Ultra Greedier': 'Ultra_Greedier.png'
};

const miscUnlocks = [
	['Communism', "Defeat the miniboss 'Corruption' as Lucas for the first time."],
	['The Body?', 'Die for the first time while playing as Tainted Lucas.'],
	['The Soul?', 'Die for the first time while playing as Tarnished Lucas.'],
	['The Mind?', 'Die for the first time while playing as Lucas.'],
	['Certainty', "Use the 'Uncertainty' item in the 'Satan' boss battle."],
	['A Bucket', "Have the 'Ipecac', 'Dead Ringer' and 'The Conscientious Objector' items at the same time."],
	['Gratitude Certificate', "Unlock everything the 'TBOI: Autism Edition' has to offer."],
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
	['Fragment of Pacience', "Defeat the miniboss 'Envy' or 'Super Envy' as Tarnished Lucas."],
	['Fragment of Diligence', "Defeat the miniboss 'Sloth', 'Super Sloth' or 'Ultra Sloth' as Tarnished Lucas."]
].map(([name, unlock], index) => ({ id: `misc_${index + 1}`, name, unlock }));

const state = {
	data: null,
	mode: 'normal',
	progress: loadProgress(),
	musicOn: true,
	sfxOn: true
};

const $ = id => document.getElementById(id);
const music = $('bg-music');
const musicSource = $('music-source');

function loadProgress() {
	try {
		const saved = JSON.parse(localStorage.getItem(progressKey) || '{}');
		return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
	} catch {
		return {};
	}
}

function cleanName(value) {
	return String(value || '').trim().replace(/\.+$/g, '');
}

function slug(value) {
	return cleanName(value).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function escapeHtml(value) {
	return String(value ?? '').replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
}

function saveProgress() {
	localStorage.setItem(progressKey, JSON.stringify(state.progress));
}

function setImage(img, source, fallback = FALLBACK_IMAGE) {
	if (!img) return;
	img.src = source || fallback;
	img.onerror = () => {
		img.onerror = null;
		img.src = fallback;
	};
}

function musicPath(mode = state.mode) {
	if (document.body.dataset.music) return document.body.dataset.music;
	if (mode === 'tarnished') return 'sound/Tarnished_Music.mp3';
	if (mode === 'tainted') return 'sound/Tainted_Music.mp3';
	return 'sound/Normal_Music.mp3';
}

function setMusic(mode = state.mode) {
	if (!music || !musicSource) return;
	const source = musicPath(mode);
	if (musicSource.getAttribute('src') !== source) {
		musicSource.setAttribute('src', source);
		music.load();
	}
	if (state.musicOn) music.play().catch(() => {});
}

function bindMusicToggle() {
	const button = $('music-toggle-btn');
	if (!button || !music) return;
	button.addEventListener('click', () => {
		state.musicOn = !state.musicOn;
		button.textContent = state.musicOn ? 'MUSIC ON' : 'MUSIC OFF';
		if (state.musicOn) setMusic(); else music.pause();
	});
	const startMusic = () => setMusic();
	document.addEventListener('pointerdown', startMusic, { once: true });
	document.addEventListener('keydown', startMusic, { once: true });
}

function playSfx(id) {
	if (!state.sfxOn) return;
	const audio = $(id);
	if (!audio) return;
	audio.currentTime = 0;
	audio.play().catch(() => {});
}

function showPopup(title, content, image = null, imageFallback = FALLBACK_IMAGE) {
	const overlay = $('item-popup-overlay');
	const popup = $('item-popup-content');
	if (!overlay || !popup) return;
	const headerImage = image ? `<img alt="${escapeHtml(title)}">` : '';
	popup.innerHTML = `<div class="item-popup-header ${image ? '' : 'without-image'}">${headerImage}<div><h2 id="item-popup-title">${escapeHtml(title)}</h2></div></div><div class="item-popup-details">${content}</div>`;
	if (image) setImage(popup.querySelector('.item-popup-header img'), image, imageFallback);
	overlay.classList.add('active');
	overlay.setAttribute('aria-hidden', 'false');
}

function closePopup() {
	const overlay = $('item-popup-overlay');
	if (!overlay) return;
	overlay.classList.remove('active');
	overlay.setAttribute('aria-hidden', 'true');
	document.body.classList.remove('about-square-popup');
}

function bindPopupEvents() {
	$('item-popup-close')?.addEventListener('click', closePopup);
	$('item-popup-overlay')?.addEventListener('click', event => {
		if (event.target === $('item-popup-overlay')) closePopup();
	});
	document.addEventListener('keydown', event => {
		if (event.key === 'Escape') closePopup();
	});
}

function flattenEntries(data) {
	return Object.entries(data || {}).flatMap(([category, entries]) => Array.isArray(entries)
		? entries.filter(entry => entry && entry.name && entry.name !== '.').map((entry, index) => ({
			...entry,
			type: category,
			type_value: entry.type || entry.type_item || '',
			entryKey: `${category}_${index}`
		}))
		: []);
}

function characterEntries() {
	return (state.data?.Characters || []).filter(entry => entry && entry.name && entry.name !== '.');
}

function characterName(entry) {
	return cleanName(entry?.name);
}

function charactersForMode() {
	const all = characterEntries();
	if (state.mode === 'tainted') return all.filter(entry => /^Tainted\s+/i.test(characterName(entry)));
	if (state.mode === 'tarnished') return all.filter(entry => /^Tarnished\s+/i.test(characterName(entry)));
	return all.filter(entry => !/^(Tainted|Tarnished)\s+/i.test(characterName(entry)));
}

function imageName(name) {
	const normalized = imageStem(name);
	return `img/Items/${normalized}.png`;
}

function characterImage(name, portrait = false) {
	const normalized = cleanName(name).replace(/[^a-zA-Z0-9]+/g, '_');
	return `img/Characters/${normalized}${portrait ? '_Portrait' : ''}.png`;
}

function imageStem(value) {
	return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/'s\b/gi, '').replace(/[?'!]/g, '').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
}

function getSearchImage(entry, name = entry.name) {
	if (entry.type === 'Characters') return entry.portrait || entry.Portrait || entry.image || entry.Image || characterImage(name, true);
	if (/^The Goldenfication Ray/i.test(cleanName(name))) return 'img/Items/The_Goldenfication_Ray_2000.png';
	if (entry.type === 'Trinkets' || entry.type === 'Pickups') return SEARCH_PLACEHOLDER_IMAGE;
	const normalizedName = cleanName(name);
	const imageOverride = searchImageOverrides[entry.id] || searchImageOverrides[normalizedName] || searchImageOverrides[`${normalizedName}.`];
	if (imageOverride || entry.image || entry.Image) return imageOverride || entry.image || entry.Image;
	const folders = { Items: 'Items', Trinkets: 'Trinkets', Pickups: 'Pickups', Blessings: 'Blessings', Curses: 'Curses' };
	return folders[entry.type] ? `img/${folders[entry.type]}/${imageStem(name)}.png` : SEARCH_PLACEHOLDER_IMAGE;
}

function getBossLabel(unlockText) {
	const text = String(unlockText || '').toLowerCase();
	if (/all hard mode marks?/i.test(text)) return 'All Hard Modes Marks';
	if (/mom.*heart|it lives/i.test(text)) return "Mom's Heart/It Lives!";
	if (/isaac/.test(text) && /\?\?\?/.test(text) && /satan/.test(text) && /the lamb/.test(text)) return 'Isaac, ???, Satan & The Lamb';
	if (/boss rush/.test(text) && /hush/.test(text)) return 'Boss Rush & Hush';
	if (/boss rush/.test(text)) return 'Boss Rush';
	if (/ultra greedier|utra greedier/.test(text)) return 'Ultra Greedier';
	if (/ultra greed|utra greed/.test(text)) return 'Ultra Greed';
	if (/mega satan/.test(text)) return 'Mega Satan';
	if (/delirium/.test(text)) return 'Delirium';
	if (/the beast/.test(text)) return 'The Beast';
	if (/mother/.test(text)) return 'Mother';
	if (/the lamb/.test(text)) return 'The Lamb';
	if (/\?\?\?/.test(text)) return '???';
	if (/isaac/.test(text)) return 'Isaac';
	if (/hush/.test(text)) return 'Hush';
	if (/satan/.test(text)) return 'Satan';
	if (/\bmom\b/.test(text)) return 'Mom';
	return 'Special condition';
}

function getBossImage(label) {
	return bossImages[label] ? `img/Bosses/${bossImages[label]}` : FALLBACK_IMAGE;
}

function isBossUnlock(unlockText) {
	const text = String(unlockText || '');
	return /defeat(?:ing)?/i.test(text) && /(boss|mom.*heart|it lives|ultra greed|mega satan|delirium|isaac|satan|the lamb|the beast|mother|\?\?\?)/i.test(text) && !/miniboss/i.test(text);
}

function unlockMentionsCharacter(unlockText, character) {
	const text = String(unlockText || '').toLowerCase();
	const name = cleanName(character).toLowerCase();
	if (/^(tainted|tarnished)\s+/.test(name)) return text.includes(name);
	const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
	return new RegExp(`\\b${escaped}\\b`, 'i').test(text) && !new RegExp(`\\b(?:tainted|tarnished)\\s+${escaped}\\b`, 'i').test(text);
}

function isMiscellaneousFragment(entry) {
	return entry.type === 'Pickups' && /^Fragment of\b/i.test(cleanName(entry.name));
}

function entryToUnlock(entry, character) {
	return {
		id: `unlock_${slug(character)}_${slug(entry.entryKey)}`,
		item: cleanName(entry.name),
		boss: getBossLabel(entry.unlock),
		unlock: entry.unlock,
		image: getSearchImage(entry),
		sourceType: entry.type,
		sourceSubtype: entry.type_value,
		sourceNames: [cleanName(entry.name)]
	};
}

function mergeUnlocks(unlocks, predicate, merged) {
	const sources = unlocks.filter(predicate);
	if (!sources.length) return unlocks;
	return [
		...unlocks.filter(unlock => !sources.includes(unlock)),
		{
			...merged,
			unlock: merged.unlock || sources.map(source => source.unlock).join(' '),
			sourceNames: sources.flatMap(source => source.sourceNames || [source.item])
		}
	];
}

function characterUnlocks(character) {
	const entries = flattenEntries(state.data).filter(entry => (
		entry.type !== 'Characters' && entry.type !== 'Effects' && !isMiscellaneousFragment(entry) && entry.unlock && isBossUnlock(entry.unlock) && unlockMentionsCharacter(entry.unlock, character)
	));
	let unlocks = entries.map(entry => entryToUnlock(entry, character));

	if (character === 'Tainted Lucas') {
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === "Mom's Heart/It Lives!" && /^Corrupted\s+/i.test(unlock.item), {
			id: 'unlock_tainted_lucas_corrupted_pickups',
			item: 'Corrupted Pick-ups',
			boss: "Mom's Heart/It Lives!",
			image: null
		});
		const corruptedPickups = flattenEntries(state.data)
			.filter(entry => entry.type === 'Pickups' && /corrupted pick-up/i.test(entry.type_value))
			.map(entry => cleanName(entry.name));
		const corruptedGroup = unlocks.find(unlock => unlock.id === 'unlock_tainted_lucas_corrupted_pickups');
		if (corruptedGroup) corruptedGroup.sourceNames = corruptedPickups;
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === 'Mega Satan' && /^(Damage Down|Depression Up)$/i.test(unlock.item), {
			id: 'unlock_tainted_lucas_damage_down_depression_up',
			item: 'Damage Down & Depression Up pills',
			boss: 'Mega Satan',
			image: null
		});
	}

	if (character === 'Lucas') {
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === 'Mega Satan' && /^(Damage Up|Anti-depressants)$/i.test(unlock.item), {
			id: 'unlock_lucas_damage_up_antidepressants',
			item: 'Damage Up & Anti-depressants pills',
			boss: 'Mega Satan',
			image: null
		});
	}

	if (character === 'Tarnished Lucas') {
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === 'Ultra Greedier' && /bitter pill/i.test(String(unlock.sourceSubtype)), {
			id: 'unlock_tarnished_lucas_bitter_pills',
			item: 'Bitter Pills',
			boss: 'Ultra Greedier',
			image: null
		});
	}

	if (character === 'Lucas') {
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === "Mom's Heart/It Lives!" && unlock.sourceType === 'Blessings', {
			id: 'unlock_lucas_the_blessings',
			item: 'The Blessings',
			boss: "Mom's Heart/It Lives!",
			image: null
		});
		unlocks = mergeUnlocks(unlocks, unlock => unlock.boss === 'Boss Rush' && ['Blessings', 'Curses'].includes(unlock.sourceType), {
			id: 'unlock_lucas_more_curses_blessings',
			item: 'More Curses + Blessings',
			boss: 'Boss Rush',
			image: null
		});
	}

	const hardModeRewards = {
		Lucas: { item: "Lucas' D6", image: 'img/Items/Lucas_D6.png' },
		'Tainted Lucas': { item: 'White Candle', image: 'img/Items/White_Candle.png' },
		'Tarnished Lucas': { item: 'Dementia', image: 'img/Items/Dementia.png' },
		Hezekiah: { item: 'Rock Top', image: 'img/Items/Rock_Top.png' }
	};
	const hardModeReward = hardModeRewards[character];
	const hardModeUnlocks = unlocks.filter(unlock => /all hard mode marks?/i.test(unlock.unlock));
	unlocks = unlocks.filter(unlock => !hardModeUnlocks.includes(unlock));
	unlocks.push({
		id: `unlock_${slug(character)}_all_hard_modes_marks`,
		item: hardModeReward?.item || 'All Hard Mode Marks',
		boss: 'All Hard Modes Marks',
		unlock: `Complete every hard mode mark while playing as ${character}.`,
		image: null,
		completedImage: hardModeReward?.image || null,
		sourceNames: hardModeUnlocks.flatMap(unlock => unlock.sourceNames || [unlock.item])
	});

	return unlocks;
}

function showView(id) {
	document.querySelectorAll('.screen').forEach(screen => screen.classList.toggle('active', screen.id === id));
	if (id === 'unlocks-screen') renderCharacter();
	if (id === 'items-screen') renderSearch();
	if (id === 'miscellaneous-screen') renderMiscellaneous();
	if (id === 'progression-screen') renderProgression();
	if (id === 'save-screen') renderSaveData();
}

function renderSelect() {
	const select = $('character-select');
	if (!select) return;
	const characters = charactersForMode();
	const previous = select.value;
	select.innerHTML = characters.map(entry => `<option value="${escapeHtml(characterName(entry))}">${escapeHtml(characterName(entry))}</option>`).join('');
	select.value = characters.some(entry => characterName(entry) === previous) ? previous : characterName(characters[0]);
	$('mode-message').textContent = state.mode === 'tarnished' ? 'Tarnished characters: corrupted unlock records.' : 'Press [E] to swap between Normal and Tainted characters!';
	$('tarnished-door').hidden = state.mode !== 'tainted';
	document.body.classList.toggle('tainted-mode', state.mode !== 'normal');
	document.body.classList.toggle('tarnished-mode', state.mode === 'tarnished');
}

function popupSection(title, value) {
	if (!value || value === '.') return '';
	return `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(value)}</p>`;
}

function renderCharacter() {
	const select = $('character-select');
	const name = cleanName(select?.value);
	const character = characterEntries().find(entry => characterName(entry) === name);
	if (!character) return;
	$('char-name').textContent = [character.nickname, name].filter(Boolean).join(' - ');
	$('char-desc').textContent = character.description || 'No description registered.';
	$('char-lock-status').textContent = `Unlock method: ${character.unlock || 'Not registered.'}`;
	$('char-stats').innerHTML = popupSection('Starting Stats', character.starting_stats);
	$('starting-items-list').innerHTML = character.starting_stuff && character.starting_stuff !== '.' ? `<li class="starting-item starting-text">${escapeHtml(character.starting_stuff)}</li>` : '<li class="starting-item starting-text">No starting items registered.</li>';
	$('char-effects').innerHTML = popupSection('Hints', character.hints);
	const image = document.createElement('img');
	image.alt = name;
	setImage(image, characterImage(name));
	$('char-image-container').replaceChildren(image);
	renderUnlocks(name);
}

function renderUnlocks(character) {
	const grid = $('unlock-grid');
	if (!grid) return;
	const unlocks = characterUnlocks(character);
	grid.replaceChildren();
	unlocks.forEach(unlock => {
		const card = document.createElement('article');
		const completed = Boolean(state.progress[unlock.id]);
		const specialHardMark = Boolean(unlock.completedImage);
		card.className = `unlock-card ${completed ? 'completed' : ''}`;
		card.title = `${unlock.unlock}${unlock.sourceNames?.length ? `\nUnlocks: ${unlock.sourceNames.join(', ')}` : ''}`;
		card.innerHTML = `<div class="boss-name">${escapeHtml(unlock.boss)}</div><img class="boss-img" alt="${escapeHtml(unlock.boss)}">${unlock.image && !specialHardMark ? '<img class="unlock-item-img" alt="">' : ''}<div class="item-name">${escapeHtml(cleanName(unlock.item))}</div>`;
		setImage(card.querySelector('.boss-img'), specialHardMark && completed ? unlock.completedImage : getBossImage(unlock.boss));
		if (unlock.image) setImage(card.querySelector('.unlock-item-img'), unlock.image);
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
	const grid = $('miscellaneous-grid');
	if (!grid) return;
	grid.replaceChildren();
	miscUnlocks.forEach(unlock => {
		const card = document.createElement('article');
		const completed = Boolean(state.progress[unlock.id]);
		const name = cleanName(unlock.name);
		card.className = `unlock-card secondary-unlock ${completed ? 'completed' : ''}`;
		card.innerHTML = `<div class="boss-name">${escapeHtml(name)}</div><img class="unlock-item-img" alt="${escapeHtml(name)}"><div class="item-name">${escapeHtml(unlock.unlock)}</div>`;
		setImage(card.querySelector('img'), getSearchImage({ name, type: 'Items' }, name), SEARCH_PLACEHOLDER_IMAGE);
		card.addEventListener('click', () => {
			state.progress[unlock.id] = !state.progress[unlock.id];
			saveProgress();
			playSfx(state.progress[unlock.id] ? 'sfx-mark-complete' : 'sfx-mark-incomplete');
			renderMiscellaneous();
		});
		grid.appendChild(card);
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

function qualityImageMarkup(value, className) {
	const quality = qualityValue({ quality: value });
	if (!quality) return '';
	return `<img class="${className}" src="img/Quality/Quality${quality}.png" alt="Quality ${quality}" title="Quality ${quality}">`;
}

function qualitySection(value) {
	const image = qualityImageMarkup(value, 'quality-popup-image');
	return image ? `<div class="quality-popup-section"><h3>Quality</h3>${image}</div>` : '';
}

function itemTypeVisual(value) {
	const type = String(value || '');
	const normalized = type.toLowerCase();
	let image = '';
	let tooltip = type;
	if (/useless pocket-active item/.test(normalized)) {
		image = 'Useless_pocket_active_item.png';
		tooltip = 'Useless Pocket-Active Item';
	} else if (/passive item/.test(normalized)) {
		image = 'Passive_item.png';
		tooltip = 'Passive Item';
	} else if (/3 times per floor/.test(normalized)) {
		image = '3_uses_per_floor.png';
	} else if (/single use|only be used once/.test(normalized)) {
		image = 'One_time_use.png';
	} else if (/infinite|inifinite|unlimited/.test(normalized)) {
		image = 'Unlimited_charge.png';
	} else if (/variable.*charge/.test(normalized)) {
		image = 'Variable_charge.gif';
	} else {
		const chargeCount = Number(normalized.match(/\b(\d+)\s+charges?\b/)?.[1]);
		if ([1, 2, 3, 4, 6, 8, 12].includes(chargeCount)) image = chargeCount === 12 ? '12_chrge.png' : `${chargeCount}_charge.png`;
	}
	if (!image) return popupSection('Type', type);
	return `<div class="item-type-visual-row"><img src="img/Items/Active_Item_Charges/${image}" alt="${escapeHtml(tooltip)}" title="${escapeHtml(tooltip)}"></div>`;
}

function reusableItemChargeImage(value) {
	if (!value || /^(?:none|null)\.?$/i.test(String(value).trim())) return '';
	const tooltip = String(value).trim();
	return `<div class="reusable-charge-visual-row"><img src="img/Items/Active_Item_Charges/Variable_charge.gif" alt="Reusable item charge" title="${escapeHtml(tooltip)}"></div>`;
}

function itemPools(entry) {
	return String(entry.item_pools || entry.pool || '').split(/,|;/).map(pool => pool.trim()).filter(Boolean);
}

function imageListSection(title, images) {
	return `<section class="item-popup-image-list"><h3>${escapeHtml(title)}</h3><div class="item-popup-image-list-images">${images.map(image => `<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.label)}" title="${escapeHtml(image.label)}">`).join('')}</div></section>`;
}

function transformationImages(entry) {
	const text = String(entry.transformation || '');
	if (/^(?:none|null)\.?$/i.test(text.trim()) || /doesn't contribute|does not contribute/i.test(text)) return [{ src: 'img/Transformations/None.png', label: 'None' }];
	const names = [...text.matchAll(/'([^']+)'/g)].map(match => match[1]);
	const available = new Set(['Adult', 'Beelzebub', 'Bob', 'Bookworm', 'Cojoined', 'Fun Guy', 'Guppy', 'Leviathan', 'None', 'Oh Crap!', 'Seraphin', 'Spider Baby', 'Spun', 'Stompy', 'Yes Mother?']);
	return names.length
		? names.map(name => available.has(name) ? { src: `img/Transformations/${imageStem(name)}.png`, label: name } : { src: SEARCH_PLACEHOLDER_IMAGE, label: name })
		: [{ src: SEARCH_PLACEHOLDER_IMAGE, label: 'Transformation' }];
}

function itemPoolImages(entry) {
	const aliases = {
		'angel room': 'Angel_Room',
		'any item pool': 'no_set',
		'baby shop pool': 'Baby_Shop',
		'beggar pool': 'Beggar_pool',
		'bomb beggar pool': 'Bomb_Beggar_pool',
		'boss room': 'Boss_Room',
		'crane game': 'Crane_Game',
		'curse room': 'Curse_Room',
		'devil beeggar pool': 'Devil_Beggar_pool',
		'devil beggar pool': 'Devil_Beggar_pool',
		'devil room': 'Devil_Room',
		'golden chest pool': 'Golden_Chest',
		'golden chest pool pool': 'Golden_Chest',
		'hell game': 'no_set',
		'key master pool': 'Key_Master_pool',
		'none': 'no_set',
		'none?': 'no_set',
		'null': 'no_set',
		'old chest pool': 'Old_Chest',
		'planetarium': 'Planetarium',
		'possible drop when killing the wrath mini-boss': null,
		'red chest pool': 'Red_Chest',
		'red chest pool pool': 'Red_Chest',
		'rotten beggar pool': 'Rotten_Beggar_pool',
		'secret room': 'Secret_Room',
		'shell game': 'Shell_Game',
		'shell game pool': 'Shell_Game',
		'shop': 'Shop',
		'treasuer room': 'Treasure_Room',
		'treasure room': 'Treasure_Room',
		'ultra secret room': 'Ultra_Secret_Room',
		'wooden chest pool': 'Wooden_Chest'
	};
	const pools = itemPools(entry).map(pool => {
	const key = pool.toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
		const stem = Object.prototype.hasOwnProperty.call(aliases, key) ? aliases[key] : imageStem(pool);
		return stem ? { src: `img/Items_pool/${stem}.png`, label: pool } : null;
	}).filter(Boolean);
	return pools.length ? pools : [{ src: FALLBACK_IMAGE, label: 'No item pool' }];
}

function updateSubfilterOptions() {
	const filter = $('item-filter-select')?.value;
	const subfilter = $('item-subfilter-select');
	if (!subfilter) return;
	const entries = flattenEntries(state.data);
	let options = [];
	if (filter === 'qualities') options = [...new Set(entries.map(qualityValue).filter(Boolean))].sort().map(value => [`Quality ${value}`, value]);
	if (filter === 'pools') options = [...new Map(entries.flatMap(itemPools).map(pool => [slug(pool), pool])).entries()].map(([value, label]) => [label, value]).sort((a, b) => a[0].localeCompare(b[0]));
	subfilter.innerHTML = options.map(([label, value]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
	subfilter.style.display = options.length ? '' : 'none';
}

function matchesFilter(entry, filter, subfilter) {
	if (filter === 'all') return true;
	if (filter === 'items') return entry.type === 'Items';
	if (filter === 'passive_items') return /passive/i.test(entry.type_value);
	if (filter === 'active_items') return /active/i.test(entry.type_value);
	if (filter === 'transformations') return entry.type === 'Items' && /contribute/i.test(entry.transformation || '');
	if (filter === 'trinkets') return entry.type === 'Trinkets';
	if (filter === 'effects') return entry.type === 'Effects';
	if (filter === 'curses') return entry.type === 'Curses' || entry.type === 'Blessings';
	if (filter === 'characters') return entry.type === 'Characters';
	if (['cards', 'pills', 'runes', 'soul_stones'].includes(filter)) return entry.type === 'Pickups' && pickupCategory(entry.type_value) === filter;
	if (filter === 'qualities') return qualityValue(entry) === subfilter;
	if (filter === 'pools') return itemPools(entry).some(pool => slug(pool) === subfilter);
	if (filter === 'search_by_id') return Boolean(entry.id);
	return false;
}

function entryPopup(entry, image) {
	if (entry.type === 'Characters') {
		return `${popupSection('Nickname', entry.nickname)}${popupSection('Description', entry.description)}${popupSection('Starting Stats', entry.starting_stats)}${popupSection('Starting Stuff', entry.starting_stuff)}${popupSection('Mechanic', entry.mechanic)}${popupSection('Hints', entry.hints)}${popupSection('Unlock Method', entry.unlock)}`;
	}
	const effect = entry.effect || entry.functionality || entry.function || entry.mechanic;
	const greedModeDetails = entry.type === 'Items'
		? `${greedModeAvailability(entry.greed_mode_treasure_room, 'Treasure_Room.png', 'Greed/Greedier modes treasure room')}${greedModeAvailability(entry.greed_mode_shop, 'Shop.png', 'Greed/Greedier modes shop')}${greedModeAvailability(entry.greed_mode_all, 'At_all.png', 'Greed/Greedier modes at all, either by angel/devil deals, curse rooms, secret room or by the effect of the Chaos item')}`
		: '';
	const typeDetails = entry.type === 'Items' ? itemTypeVisual(entry.type_value || entry.type) : popupSection('Type', entry.type_value || entry.type);
	const reusableChargeDetails = entry.type === 'Pickups' ? reusableItemChargeImage(entry.reusable_item_charge) : '';
	const itemVisualDetails = entry.type === 'Items'
		? `${imageListSection('Transformation', transformationImages(entry))}${imageListSection('Item Pools', itemPoolImages(entry))}`
		: `${popupSection('Transformation', entry.transformation)}${popupSection('Item Pools', entry.item_pools)}`;
	return `${popupSection('Description', entry.description)}${popupSection('Unlock', entry.unlock)}${typeDetails}${reusableChargeDetails}${popupSection('Effect', effect)}${qualitySection(entry.quality)}${itemVisualDetails}${greedModeDetails}`;
}

function greedModeAvailability(value, roomIcon, tooltip) {
	const status = value === 'yes' ? 'yes' : 'no';
	const symbol = status === 'yes' ? '&#10003;' : '&#10005;';
	const label = escapeHtml(`Allowed in ${tooltip}`);
	return `<div class="greed-mode-status"><span class="greed-mode-icons"><img src="img/Items_pool/Greed_Modes.png" alt="${label}" title="${label}"><img src="img/Items_pool/${roomIcon}" alt="${label}" title="${label}"></span><span class="greed-mode-indicator ${status}" role="img" aria-label="${status}">${symbol}</span></div>`;
}

function isNullPlaceholder(entry) {
	return Object.values(entry).some(value => typeof value === 'string' && /^null\.?$/i.test(value.trim()));
}

function renderSearch() {
	const container = $('items-container');
	if (!container || !state.data) return;
	renderQualityCounter();
	const query = $('item-search-bar').value.trim().toLowerCase();
	const filter = $('item-filter-select').value;
	const subfilter = $('item-subfilter-select').value;
	const entries = flattenEntries(state.data).filter(entry => {
		const idSearch = filter === 'search_by_id';
		const searchValue = idSearch ? String(entry.id || '') : cleanName(entry.name);
		const matchedQuery = idSearch ? Boolean(query) && searchValue.toLowerCase().includes(query) : searchValue.toLowerCase().includes(query);
		const matchedNullById = idSearch && matchedQuery;
		return matchedQuery && (!isNullPlaceholder(entry) || matchedNullById) && matchesFilter(entry, filter, subfilter);
	});
	$('items-search-count').textContent = `${entries.length} entries`;
	container.replaceChildren();
	entries.forEach(entry => {
		const name = cleanName(entry.name);
		const image = getSearchImage(entry, name);
		const card = document.createElement('article');
		card.className = `item-card visual-item-card item-card-${slug(entry.type)} ${qualityValue(entry) ? `quality-${qualityValue(entry)}` : ''}`;
		card.innerHTML = `<img alt="${escapeHtml(name)}"><h3 class="item-card-name">${escapeHtml(name)}</h3>${qualityImageMarkup(entry.quality, 'item-quality-icon')}`;
		setImage(card.querySelector('img'), image, SEARCH_PLACEHOLDER_IMAGE);
		card.addEventListener('click', () => showPopup(name, entryPopup(entry, image), image, SEARCH_PLACEHOLDER_IMAGE));
		container.appendChild(card);
	});
}

function renderQualityCounter() {
	const counter = $('quality-counter');
	if (!counter || !state.data) return;
	const counts = new Map(['0', '1', '2', '3', '4'].map(quality => [quality, 0]));
	(state.data.Items || []).forEach(entry => {
		const quality = qualityValue(entry);
		if (counts.has(quality)) counts.set(quality, counts.get(quality) + 1);
	});
	counter.innerHTML = `<h3>Quality Counter™</h3><div class="quality-counter-values">${[...counts].map(([quality, count]) => `<div class="quality-counter-value">${qualityImageMarkup(quality, 'quality-counter-icon')}<span>${count}</span></div>`).join('')}</div>`;
}

function renderProgression() {
	if (!$('progression-percent') || !$('progression-fill')) return;
	const rawPercentage = Number(PROGRESSION_DATA.percentage);
	const percentage = Math.min(100, Math.max(0, Number.isFinite(rawPercentage) ? rawPercentage : 0));
	const formattedPercentage = percentage.toFixed(2);
	$('progression-percent').textContent = `${formattedPercentage}%`;
	$('progression-fill').style.width = `${formattedPercentage}%`;
	const notes = $('progression-notes');
	if (!notes) return;
	if (!PROGRESSION_DATA.notes.length) {
		notes.innerHTML = '<p class="empty-state">No progression notes yet. Add them to PROGRESSION_DATA in script.js.</p>';
		return;
	}
	notes.innerHTML = PROGRESSION_DATA.notes.map(note => `<article class="progression-note"><time>${escapeHtml(note.date || '')}</time><h3>${escapeHtml(note.title || '')}</h3><p>${escapeHtml(note.content || '')}</p></article>`).join('');
}

function renderSaveData() {
	const area = $('save-textarea');
	if (area) area.value = JSON.stringify(state.progress, null, 2);
}

function bindSaveControls() {
	$('export-save-btn')?.addEventListener('click', async () => {
		const area = $('save-textarea');
		const data = JSON.stringify(state.progress, null, 2);
		if (area) {
			area.value = data;
			area.focus();
			area.select();
		}
		try { await navigator.clipboard?.writeText(data); } catch {}
	});
	$('download-save-btn')?.addEventListener('click', () => {
		const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json' });
		const link = document.createElement('a');
		link.href = URL.createObjectURL(blob);
		link.download = 'lemw-progress.json';
		link.click();
		URL.revokeObjectURL(link.href);
	});
	$('import-save-btn')?.addEventListener('click', () => {
		try {
			const imported = JSON.parse($('save-textarea').value);
			if (!imported || typeof imported !== 'object' || Array.isArray(imported)) throw new Error('Invalid save');
			state.progress = imported;
			saveProgress();
			renderCharacter();
			renderMiscellaneous();
		} catch {
			window.alert('This save file is not valid JSON progress data.');
		}
	});
	$('clear-save-btn')?.addEventListener('click', () => {
		if (!window.confirm('Clear all saved unlock progress?')) return;
		state.progress = {};
		saveProgress();
		renderSaveData();
		renderCharacter();
		renderMiscellaneous();
	});
}

function bindWikiEvents() {
	document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
	$('character-select').addEventListener('change', renderCharacter);
	$('swap-btn').addEventListener('click', () => {
		state.mode = state.mode === 'normal' ? 'tainted' : 'normal';
		renderSelect();
		setMusic(state.mode);
		renderCharacter();
	});
	$('tarnished-door').addEventListener('click', () => {
		state.mode = 'tarnished';
		renderSelect();
		setMusic(state.mode);
		renderCharacter();
	});
	$('sfx-toggle-btn').addEventListener('click', event => {
		state.sfxOn = !state.sfxOn;
		event.currentTarget.textContent = state.sfxOn ? 'SFX ON' : 'SFX OFF';
	});
	$('item-search-bar').addEventListener('input', renderSearch);
	$('item-filter-select').addEventListener('change', () => {
		updateSubfilterOptions();
		renderSearch();
	});
	$('item-subfilter-select').addEventListener('change', renderSearch);
	document.addEventListener('keydown', event => {
		if (event.target.matches('input, select, textarea')) return;
		if (event.key.toLowerCase() === 'e') $('swap-btn').click();
	});
	bindSaveControls();
}

function initAboutPage() {
	bindMusicToggle();
	bindPopupEvents();
	renderProgression();
	document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
		if (button.dataset.view === 'creator-screen') $('creator-content').innerHTML = $('about-lucas-template').innerHTML;
		showView(button.dataset.view);
	}));
	document.querySelectorAll('[data-about-popup]').forEach(button => button.addEventListener('click', () => {
		const id = button.dataset.aboutPopup;
		const template = $(`${id}-template`);
		if (template) {
			document.body.classList.toggle('about-square-popup', id === 'objectives' || id === 'future-stuff');
			showPopup(button.textContent, template.innerHTML);
		}
	}));
}

async function initWiki() {
	try {
		const response = await fetch(DATA_URL);
		if (!response.ok) throw new Error(`HTTP ${response.status}`);
		state.data = await response.json();
	} catch {
		const description = $('char-desc');
		if (description) description.textContent = 'Unable to load info.json. Run this folder from a local web server.';
		return;
	}
	bindMusicToggle();
	bindPopupEvents();
	bindWikiEvents();
	renderSelect();
	updateSubfilterOptions();
	renderCharacter();
}

if (document.body.dataset.page === 'about') initAboutPage();
else initWiki();
