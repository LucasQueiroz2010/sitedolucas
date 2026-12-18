const DATA_URL = 'info.json';
const PT_TRANSLATIONS_URL = 'info.pt.json';
const MISC_IMAGE_PATH = 'img/Miscellaneous/';
const FALLBACK_IMAGE = `${MISC_IMAGE_PATH}no_set.png`;
const SEARCH_PLACEHOLDER_IMAGE = `${MISC_IMAGE_PATH}WIP.png`;
const progressKey = 'lemwUnlockProgress';
const languageKey = 'wikiLanguage';

const translations = {
	en: {
	siteTitle: 'TBOI: Autism Edition', aboutPageTitle: 'Meet the Creator', musicOn: 'MUSIC ON', musicOff: 'MUSIC OFF',
	sfxOn: 'SFX ON', sfxOff: 'SFX OFF', toggleMusic: 'Toggle music', toggleSfx: 'Toggle sound effects',
	changeLanguage: 'Change language', filterItems: 'Filter items', subfilter: 'Subfilter', close: 'Close',
	qualityCounter: 'Quality counter', qualityCounterTitle: 'Quality Counter', qualityValueLabel: 'Quality',
	no: 'No', yes: 'Yes', none: 'None', noItemPool: 'No item pool',
	reusableCharge: 'Reusable item charge', creatorInformation: 'Creator information', siteProgression: 'Site progression',
	secretSwap: 'Secret swap', enterTarnished: 'Enter the Tarnished characters', tarnishedDoor: 'Tarnished Door',
		aboutCreator: 'About the Creator', wikiSubtitle: 'Official Wiki of the "TBOI: Autism Edition" mod',
		wipNotice: "Everything is a 'W.I.P.', so expect changes!", unlocks: 'Unlocks',
		itemSearchMore: 'Item Search (and more!)', miscellaneous: 'Miscellaneous', saveLoad: 'Save & Load',
		back: 'Back', startingItems: 'Starting Items', itemSearch: 'Item Search',
		modeSwap: 'Press [E] to swap between Normal and Tainted characters!',
		modeTarnished: 'Tarnished characters: corrupted unlock records.',
		searchPlaceholder: 'Search items, trinkets, characters...', all: 'All', items: 'Items',
		passiveItems: 'Passive Items', activeItems: 'Active Items', transformations: 'Transformations',
		trinkets: 'Trinkets', pills: 'Pills', cards: 'Cards', runes: 'Runes', soulStones: 'Soul Stones',
		cursesBlessings: 'Curses/Blessings', characters: 'Characters', statusEffects: 'Status Effects',
		qualities: 'Qualities', itemPools: 'Item Pools', characterBasedItems: 'Character-based Items', searchById: 'Search by ID',
		saveLoadProgress: 'Save and Load Progress', saveHelp: 'Use the controls below to export or import your save. You can copy the JSON, download it, or paste a previously exported save to restore progress.',
		exportSave: 'Export Save (Copy)', downloadSave: 'Download Save', importSave: 'Import Save (Paste & Load)',
		clearSave: 'Clear Saved Data', backToWiki: 'Back to the Wiki page', creatorTitle: "Meet the creator of the 'TBOI: Autism Edition' mod",
		creatorSubtitle: 'Official page that explains some stuff about the creator, his objectives and future goals.',
		meetCreator: 'Meet the Creator', objectives: 'Objectives', progressionBar: 'Progression Bar',
		futureStuff: 'Future Stuff', progressionNotes: 'Progression Notes', description: 'Description',
		unlock: 'Unlock', type: 'Type', typeOfItem: 'Type of item:', passiveItem: 'Passive item', activeItem: 'Active item',
		charges: 'charges', transformation: 'Transformation', itemPoolsLabel: 'Item Pools',
		quality: 'Quality', entries: 'entries', noDescription: 'No description registered.',
		nickname: 'Nickname', startingStats: 'Starting Stats', startingStuff: 'Starting Stuff',
		mechanic: 'Mechanic', hints: 'Hints', unlockMethod: 'Unlock Method', effect: 'Effect',
		unlockMethodLabel: 'Unlock method:', notRegistered: 'Not registered.', noStartingItems: 'No starting items registered.',
		creatorBio: 'The creator of the "TBOI: Autism Edition" is a 16-year-old Brazilian guy named Lucas (insert comically ironic joke here) who is autistic (Boo-Hoo). My favorite games are TBOI, Pizza Tower, Mario, Undertale/Deltarune, Baldi\'s Basics, etc. I have social anxiety (I am highly afraid and believe that people I know judge every minor detail about me, and even if I want to, I can\'t start a conversation), but I still love talking and making new friends, even though I find it difficult.',
		devNoteLabel: 'DEV Note:', devNote: 'I\'m creating this mod simply as a teenager making a mod for his favorite game. The mod itself is a huge Work In Progress (W.I.P.), so don\'t expect things to stay as they are right now, including this website. I have expectations, hopes and dreams (an unintentional Undertale reference, lol) for this mod, so feel free to send feedback about mistakes, programming, and much more. I am planning a feedback website or a Discord server for the future. I don\'t have a team to help me program because money is still tight. I\'m genuinely happy to start a mod, even though I don\'t know much about mod programming, so this is both a labor of love for the game and a tough challenge!',
		warningLabel: 'Warning:', creatorWarning: 'If my code looks unorganized and/or AI-generated, know that I usually focus on getting it working. I do not use AI bots during creation; AI is only used to help fix bugs and/or minor things. This mod will be MADE BY MAN! (I know it has bugs, and I LIKE IT!).',
		credits: 'Credits', creditCatinsuredBefore: 'YouTuber ', creditCatinsuredAfter: ' and her wonderful ',
		youtubePlaylist: 'YouTube playlist', creditCatinsuredEnd: ' for helping me learn how to create a mod.',
		creditYouTubersBefore: 'YouTubers ', creditYouTubersMiddle: ' and ',
		creditYouTubersEnd: ' reminded me that this game exists and inspired me to create the mod.',
		creditEpiphanyBefore: 'All ', creditEpiphanyAfter: ' creators and supporters for inspiring the concept of the Tarnished characters.',
		creditBirthrightBefore: 'All ', creditBirthrightAfter: ' creators and supporters.',
		creditMurilo: 'Murilo (the best lad in the world) for the concepts of the Conscientious Objector, Dead Ringer, and A Bucket items.',
		creditRafael: 'Rafael (friend from work 1) for the concepts of Moses\' Staff and The D-Death items, and the Red Sea Canteen trinket.',
		creditArthur: 'Arthur (friend from work 2) for the concept of the Quadruple Minory item.',
		objectiveCharacters: 'Add Lucas, Pandora, and Hezekiah, each with unique mechanics.',
		objectiveVariants: 'Add Tainted variants for Lucas and Pandora and, if possible, Tarnished variants for all three characters.',
		objectiveApprovalBefore: 'Get approval from the ', objectiveApprovalAfter: ' creators to use Tarnished characters in the mod.',
		objectiveWatchBefore: 'See ', objectiveWatchAfter: ' play the mod.',
		objectiveWorkshop: 'Appear on the Steam Workshop popular page at least once.',
		objectiveModder: 'Become a respected TBOI modder.',
		objectiveTalkBefore: 'Talk to my two favorite TBOI-related YouTubers at least once in my life (',
		objectiveTalkMiddle: ' and ', objectiveFun: 'Have fun creating my mod.',
		futureDevelopMod: 'Start developing the mod itself.',
		futureFinishContent: 'Finish the remaining character mechanics and content currently marked as W.I.P.',
		futureFeedback: 'Add a place for player feedback, such as a website or a Discord server.',
		futureExpandWiki: 'Expand the wiki with new items, pickups, unlocks, and pages as the mod grows.',
		futureFinalArt: 'Replace placeholder images and other missing images with final assets.',
		noProgressionNotes: 'No progression notes yet. Add them to PROGRESSION_DATA in script.js.',
		invalidSave: 'This save file is not valid JSON progress data.',
		clearSaveConfirm: 'Clear all saved unlock progress?'
	},
	pt: {
	siteTitle: 'TBOI: Autism Edition', aboutPageTitle: 'Conheça o criador', musicOn: 'MÚSICA LIGADA', musicOff: 'MÚSICA DESLIGADA',
	sfxOn: 'EFEITOS LIGADOS', sfxOff: 'EFEITOS DESLIGADOS', toggleMusic: 'Alternar música', toggleSfx: 'Alternar efeitos sonoros',
	changeLanguage: 'Alterar idioma', filterItems: 'Filtrar itens', subfilter: 'Subfiltro', close: 'Fechar',
	qualityCounter: 'Contador de qualidade', qualityCounterTitle: 'Contador de qualidade', qualityValueLabel: 'Qualidade',
	no: 'Não', yes: 'Sim', none: 'Nenhum', noItemPool: 'Nenhum pool de itens',
	reusableCharge: 'Carga de item reutilizável', creatorInformation: 'Informações sobre o criador', siteProgression: 'Progresso do site',
	secretSwap: 'Troca secreta', enterTarnished: 'Entrar nos personagens Tarnished', tarnishedDoor: 'Porta Tarnished',
		aboutCreator: 'Sobre o criador', wikiSubtitle: 'Wiki oficial do mod "TBOI: Autism Edition"',
		wipNotice: "Tudo está em 'W.I.P.', então espere mudanças!", unlocks: 'Desbloqueios',
		itemSearchMore: 'Pesquisa de itens (e mais!)', miscellaneous: 'Diversos', saveLoad: 'Salvar e carregar',
		back: 'Voltar', startingItems: 'Itens iniciais', itemSearch: 'Pesquisa de itens',
		modeSwap: 'Pressione [E] para alternar entre personagens normais e Tainted!',
		modeTarnished: 'Personagens Tarnished: registros de desbloqueio corrompidos.',
		searchPlaceholder: 'Pesquisar itens, berloques, personagens...', all: 'Todos', items: 'Itens',
		passiveItems: 'Itens passivos', activeItems: 'Itens ativos', transformations: 'Transformações',
		trinkets: 'Berloques', pills: 'Pílulas', cards: 'Cartas', runes: 'Runas', soulStones: 'Pedras da alma',
		cursesBlessings: 'Maldições/Bênçãos', characters: 'Personagens', statusEffects: 'Efeitos de status',
		qualities: 'Qualidades', itemPools: 'Pools de itens', characterBasedItems: 'Itens específicos de personagens', searchById: 'Pesquisar por ID',
		saveLoadProgress: 'Salvar e carregar progresso', saveHelp: 'Use os controles abaixo para exportar ou importar seu salvamento. Você pode copiar o JSON, baixá-lo ou colar um salvamento exportado anteriormente para restaurar o progresso.',
		exportSave: 'Exportar salvamento (copiar)', downloadSave: 'Baixar salvamento', importSave: 'Importar salvamento (colar e carregar)',
		clearSave: 'Limpar dados salvos', backToWiki: 'Voltar para a página da Wiki', creatorTitle: "Conheça o criador do mod 'TBOI: Autism Edition'",
		creatorSubtitle: 'Página oficial que explica um pouco sobre o criador, seus objetivos e metas futuras.',
		meetCreator: 'Conheça o criador', objectives: 'Objetivos', progressionBar: 'Barra de progresso',
		futureStuff: 'Planos futuros', progressionNotes: 'Notas de progresso', description: 'Descrição',
		unlock: 'Desbloqueio', type: 'Tipo', typeOfItem: 'Tipo de item:', passiveItem: 'Item passivo', activeItem: 'Item ativo',
		charges: 'cargas', transformation: 'Transformação', itemPoolsLabel: 'Pools de itens',
		quality: 'Qualidade', entries: 'resultados', noDescription: 'Nenhuma descrição registrada.',
		nickname: 'Apelido', startingStats: 'Atributos iniciais', startingStuff: 'Itens iniciais',
		mechanic: 'Mecânica', hints: 'Dicas', unlockMethod: 'Método de desbloqueio', effect: 'Efeito',
		unlockMethodLabel: 'Método de desbloqueio:', notRegistered: 'Não registrado.', noStartingItems: 'Nenhum item inicial registrado.',
		creatorBio: 'O criador de "TBOI: Autism Edition" é Lucas, um brasileiro de 16 anos (insira aqui uma piada ironicamente cômica), que é autista (Boo-Hoo). Meus jogos favoritos são TBOI, Pizza Tower, Mario, Undertale/Deltarune, Baldi\'s Basics etc. Tenho ansiedade social (tenho muito medo e acredito que as pessoas que conheço julgam cada pequeno detalhe sobre mim e, mesmo quando quero, não consigo iniciar uma conversa), mas ainda adoro conversar e fazer novas amizades, embora tenha dificuldade.',
		devNoteLabel: 'Nota do DEV:', devNote: 'Estou criando este mod simplesmente como um adolescente que faz um mod para seu jogo favorito. O mod ainda está em um enorme desenvolvimento (W.I.P.), então não espere que as coisas continuem como estão agora, incluindo este site. Tenho expectativas, esperanças e sonhos (uma referência não intencional a Undertale, haha) para este mod; fique à vontade para enviar comentários sobre erros, programação e muito mais. Planejo criar um site para receber comentários ou um servidor no Discord no futuro. Ainda não tenho uma equipe para me ajudar a programar porque o dinheiro está curto. Estou genuinamente feliz por começar um mod, mesmo sem saber muito sobre programação de mods; este é tanto um projeto feito por amor ao jogo quanto um grande desafio!',
		warningLabel: 'Aviso:', creatorWarning: 'Se meu código parecer desorganizado e/ou feito por IA, saiba que geralmente priorizo fazê-lo funcionar. Não uso bots de IA durante a criação; a IA só é usada para ajudar a corrigir bugs e/ou detalhes menores. Este mod será FEITO POR UM HUMANO! (Sei que tem bugs e ADORO ISSO!).',
		credits: 'Agradecimentos', creditCatinsuredBefore: 'A YouTuber ', creditCatinsuredAfter: ' e sua maravilhosa ',
		youtubePlaylist: 'playlist no YouTube', creditCatinsuredEnd: ' me ajudaram a aprender a criar um mod.',
		creditYouTubersBefore: 'Os YouTubers ', creditYouTubersMiddle: ' e ',
		creditYouTubersEnd: ' me lembraram que este jogo existe e me inspiraram a criar o mod.',
		creditEpiphanyBefore: 'A todos os criadores e apoiadores de ', creditEpiphanyAfter: ', pela inspiração para o conceito dos personagens Tarnished.',
		creditBirthrightBefore: 'A todos os criadores e apoiadores de ', creditBirthrightAfter: '.',
		creditMurilo: 'Murilo (o melhor cara do mundo), pelos conceitos dos itens Conscientious Objector, Dead Ringer e A Bucket.',
		creditRafael: 'Rafael (amigo do trabalho 1), pelos conceitos dos itens Moses\' Staff e The D-Death e do berloque Red Sea Canteen.',
		creditArthur: 'Arthur (amigo do trabalho 2), pelo conceito do item Quadruple Minory.',
		objectiveCharacters: 'Adicionar Lucas, Pandora e Hezekiah, cada um com mecânicas únicas.',
		objectiveVariants: 'Adicionar variantes Tainted para Lucas e Pandora e, se possível, variantes Tarnished para os três personagens.',
		objectiveApprovalBefore: 'Obter aprovação dos criadores de ', objectiveApprovalAfter: ' para usar personagens Tarnished no mod.',
		objectiveWatchBefore: 'Ver ', objectiveWatchAfter: ' jogando o mod.',
		objectiveWorkshop: 'Aparecer pelo menos uma vez na página de popularidade da Steam Workshop.',
		objectiveModder: 'Tornar-me um criador de mods respeitado de TBOI.',
		objectiveTalkBefore: 'Conversar pelo menos uma vez na vida com meus dois YouTubers favoritos relacionados a TBOI (',
		objectiveTalkMiddle: ' e ', objectiveFun: 'Me divertir criando meu mod.',
		futureDevelopMod: 'Começar a desenvolver o próprio mod.',
		futureFinishContent: 'Concluir as mecânicas restantes dos personagens e o conteúdo ainda marcado como W.I.P.',
		futureFeedback: 'Criar um espaço para comentários dos jogadores, como um site ou servidor no Discord.',
		futureExpandWiki: 'Expandir a wiki com novos itens, coletáveis, desbloqueios e páginas conforme o mod crescer.',
		futureFinalArt: 'Substituir imagens provisórias e outras imagens ausentes pelos recursos finais.',
		noProgressionNotes: 'Ainda não há notas de progresso. Adicione-as a PROGRESSION_DATA em script.js.',
		invalidSave: 'Este arquivo não contém dados de progresso JSON válidos.',
		clearSaveConfirm: 'Limpar todo o progresso de desbloqueios salvo?'
	}
};

let language = localStorage.getItem(languageKey) === 'pt' ? 'pt' : 'en';
const t = key => translations[language][key] || translations.en[key] || key;

function translatePage() {
	document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
	document.title = document.body.dataset.page === 'about' ? t('aboutPageTitle') : t('siteTitle');
	const roots = [document, ...Array.from(document.querySelectorAll('template'), template => template.content)];
	roots.forEach(root => {
		root.querySelectorAll('[data-i18n]').forEach(element => {
			const value = translations[language][element.dataset.i18n];
			if (value) element.textContent = value;
		});
		root.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
			const value = translations[language][element.dataset.i18nPlaceholder];
			if (value) element.placeholder = value;
		});
		['aria-label', 'title', 'alt'].forEach(attribute => {
			const dataKey = `i18n${attribute.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()).replace(/^([a-z])/, (_, letter) => letter.toUpperCase())}`;
			root.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
				const value = translations[language][element.dataset[dataKey]];
				if (value) element.setAttribute(attribute, value);
			});
		});
	});
	const toggle = $('language-toggle-btn');
	if (toggle) toggle.textContent = language === 'pt' ? 'EN' : 'PT-BR';
	const musicToggle = $('music-toggle-btn');
	if (musicToggle) musicToggle.textContent = state.musicOn ? t('musicOn') : t('musicOff');
	const sfxToggle = $('sfx-toggle-btn');
	if (sfxToggle) sfxToggle.textContent = state.sfxOn ? t('sfxOn') : t('sfxOff');
	const modeMessage = $('mode-message');
	if (modeMessage) modeMessage.textContent = t(state.mode === 'tarnished' ? 'modeTarnished' : 'modeSwap');
}

function bindLanguageToggle() {
	const toggle = $('language-toggle-btn');
	if (!toggle) return;
	translatePage();
	toggle.addEventListener('click', () => {
		language = language === 'en' ? 'pt' : 'en';
		localStorage.setItem(languageKey, language);
		refreshLocalizedContent();
	});
	window.addEventListener('storage', event => {
		if (event.key !== languageKey) return;
		language = event.newValue === 'pt' ? 'pt' : 'en';
		refreshLocalizedContent();
	});
}

function refreshLocalizedContent() {
	translatePage();
	if (!state.data) {
		renderProgression();
		return;
	}
	renderSelect();
	updateSubfilterOptions();
	renderCharacter();
	renderSearch();
	renderMiscellaneous();
	state.popupRefresh?.();
}

// Edit this object in the code to update the Progression Bar.
const PROGRESSION_DATA = {
	percentage: 0.15,
	notes: [
		{ date: '2026/10/19', title: 'PC counter + warning', titlePt: 'Contador do PC + aviso', content: 'I already have all the parts for my PC. Now I only need to assemble it, which I plan to do tomorrow. Then, if everything goes well, I will start developing the mod.', contentPt: 'Já tenho todas as peças do meu PC. Agora só preciso montá-lo, o que pretendo fazer amanhã. Então, se tudo der certo, começarei a desenvolver o mod.' },
		{ date: '2026/10/14', title: 'Placeholder images update + PC counter', titlePt: 'Atualização das imagens provisórias + contador do PC', content: 'I added some more placeholder images. I also want to mention that I have 2 of the 9 PC parts so far: the SSD and monitor.', contentPt: 'Adicionei mais algumas imagens provisórias. Também quero dizer que já tenho 2 das 9 peças do PC: o SSD e o monitor.' },
		{ date: '2026/10/13', title: 'PC warning', titlePt: 'Aviso sobre o PC', content: 'I finally bought the parts to build a PC. So far, I have only received the monitor and SSD, but everything should arrive by next week (2026/10/21, I think).', contentPt: 'Finalmente comprei as peças para montar um PC. Por enquanto, só recebi o monitor e o SSD, mas tudo deve chegar até a próxima semana (21/10/2026, eu acho).' },
		{ date: '2026/10/01', title: 'Placeholder images warning', titlePt: 'Aviso sobre imagens provisórias', content: 'I added some images as placeholders for characters and items. If you see any character or item images, please note that they may change in the future. If an image uses the Curse of the Blind icon, the intended image does not exist yet; the icon is a placeholder showing where it will go.', contentPt: 'Adicionei algumas imagens provisórias para personagens e itens. Se você encontrar alguma imagem de personagem ou item, saiba que ela poderá mudar no futuro. Se uma imagem usar o ícone de Curse of the Blind, é porque a imagem desejada ainda não existe; o ícone indica onde ela ficará.' },
		{ date: '2026/09/28', title: 'First Update', titlePt: 'Primeira atualização', content: 'I have not started developing the mod itself because I am waiting for a better PC to do the programming. For now, I just need to wait until I get one. I am doing everything else, including this website, on a very weak laptop.', contentPt: 'Ainda não comecei a desenvolver o mod porque estou esperando um PC melhor para programar. Por enquanto, só preciso aguardar até conseguir um. Estou fazendo todo o resto, incluindo este site, em um notebook bem fraco.' }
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
	"Lucas' Birthright": 'img/Items/Lucas_Birthright.png',
	"Tainted Lucas' Birthright": 'img/Items/Tainted_Lucas_Birthright.png',
	"Tarnished Lucas' Birthright": 'img/Items/Tarnished_Lucas_Birthright.png',
	'5.100.619.35': 'img/Items/Lucas_Birthright.png',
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
	'Depressing Pile.': 'img/Items/Depressing_Pile.png',
	"The Goldenfication Ray 2010™.": 'img/Items/The_Goldenfication_Ray_2000.png',
	'The Mind?.': 'img/Items/Reverse_Mind.png',
	'The Body?.': 'img/Items/Reverse_Body.png',
	'The Soul?': 'img/Items/Reverse_Soul.png',
	'Schrödinger Scat.': 'img/Items/Schrodinger_Scat.png',
	'Over-Used Battery.': 'img/Items/Overused_Battery.png',
	'Sealed Box.': 'img/Items/Seale_Box.png',
	'Repaired Soul.': 'img/Items/Repaired_Soul.png',
	"Pandora's Box 2.0.": 'img/Items/Pandora_Box_2.png',
	"Pandoras' Curse.": 'img/Items/Pandora_Curse.png',
	'Borowed Time.': 'img/Items/Borrowed_Time.png',
	'Time = Power.': 'img/Items/Time_Eguals_Power.png',
	'Joyful Baby.': 'img/Items/Joy_Baby.png',
	"Apollyon's Blessing.": 'img/Items/Apollyon_Blessing.png',
	'Sticky Equilibrium.': 'img/Items/Sticky_Equilibrium.png',
	'The Two-Sided Tome.': 'img/Items/Two_Sided_Tome.png',
	'Dust-Bound Ledger.': 'img/Items/Dust_Bound_Legder.png',
	'Blessing of the Sighted.': 'img/Blessings/Blessing_of_the_Sighed.png',
	'Blessing of Known.': 'img/Blessings/Blessing_of_the_Known.png',
	'Blessing of Light.': 'img/Blessings/Blessing_of_the_Light.png',
	'Blessing of Straighness.': 'img/Blessings/Blessing_of_Straightness.png',
	'Curse of Swiftness.': 'img/Curses/Curse_of_Swiftness.png'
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
	['Communism', "Defeat the miniboss 'Corruption' as Lucas for the first time.", "Derrote o minichefe 'Corruption' como Lucas pela primeira vez."],
	['The Body?', 'Die for the first time while playing as Tainted Lucas.', 'Morra pela primeira vez jogando como Tainted Lucas.'],
	['The Soul?', 'Die for the first time while playing as Tarnished Lucas.', 'Morra pela primeira vez jogando como Tarnished Lucas.'],
	['The Mind?', 'Die for the first time while playing as Lucas.', 'Morra pela primeira vez jogando como Lucas.'],
	['Certainty', "Use the 'Uncertainty' item in the 'Satan' boss battle.", "Use o item 'Uncertainty' na batalha contra o chefe 'Satan'."],
	['A Bucket', "Have the 'Ipecac', 'Dead Ringer' and 'The Conscientious Objector' items at the same time.", "Tenha os itens 'Ipecac', 'Dead Ringer' e 'The Conscientious Objector' ao mesmo tempo."],
	['Gratitude Certificate', "Unlock everything the 'TBOI: Autism Edition' has to offer.", "Desbloqueie tudo o que 'TBOI: Autism Edition' tem a oferecer."],
	['Fragment of Envy', "Defeat the miniboss 'Envy' or 'Super Envy' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Envy' ou 'Super Envy' como Lucas ou Tainted Lucas."],
	['Fragment of Gluttony', "Defeat the miniboss 'Gluttony' or 'Super Gluttony' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Gluttony' ou 'Super Gluttony' como Lucas ou Tainted Lucas."],
	['Fragment of Greed', "Defeat the miniboss 'Greed' or 'Super Greed' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Greed' ou 'Super Greed' como Lucas ou Tainted Lucas."],
	['Fragment of Lust', "Defeat the miniboss 'Lust' or 'Super Lust' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Lust' ou 'Super Lust' como Lucas ou Tainted Lucas."],
	['Fragment of Pride', "Defeat the miniboss 'Pride' or 'Super Pride' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Pride' ou 'Super Pride' como Lucas ou Tainted Lucas."],
	['Fragment of Wrath', "Defeat the miniboss 'Wrath' or 'Super Wrath' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Wrath' ou 'Super Wrath' como Lucas ou Tainted Lucas."],
	['Fragment of Sloth', "Defeat the miniboss 'Sloth', 'Super Sloth' or 'Ultra Sloth' as either Lucas or Tainted Lucas.", "Derrote o minichefe 'Sloth', 'Super Sloth' ou 'Ultra Sloth' como Lucas ou Tainted Lucas."],
	['Fragment of Kindness', "Defeat the miniboss 'Envy' or 'Super Envy' as Tarnished Lucas.", "Derrote o minichefe 'Envy' ou 'Super Envy' como Tarnished Lucas."],
	['Fragment of Temperance', "Defeat the miniboss 'Gluttony' or 'Super Gluttony' as Tarnished Lucas.", "Derrote o minichefe 'Gluttony' ou 'Super Gluttony' como Tarnished Lucas."],
	['Fragment of Charity', "Defeat the miniboss 'Greed' or 'Super Greed' as Tarnished Lucas.", "Derrote o minichefe 'Greed' ou 'Super Greed' como Tarnished Lucas."],
	['Fragment of Chastity', "Defeat the miniboss 'Lust' or 'Super Lust' as Tarnished Lucas.", "Derrote o minichefe 'Lust' ou 'Super Lust' como Tarnished Lucas."],
	['Fragment of Humility', "Defeat the miniboss 'Pride' or 'Super Pride' as Tarnished Lucas.", "Derrote o minichefe 'Pride' ou 'Super Pride' como Tarnished Lucas."],
	['Fragment of Pacience', "Defeat the miniboss 'Envy' or 'Super Envy' as Tarnished Lucas.", "Derrote o minichefe 'Envy' ou 'Super Envy' como Tarnished Lucas."],
	['Fragment of Diligence', "Defeat the miniboss 'Sloth', 'Super Sloth' or 'Ultra Sloth' as Tarnished Lucas.", "Derrote o minichefe 'Sloth', 'Super Sloth' ou 'Ultra Sloth' como Tarnished Lucas."]
].map(([name, unlock, unlockPt], index) => ({ id: `misc_${index + 1}`, name, unlock, unlockPt }));

const state = {
	data: null,
	localizedData: null,
	popupRefresh: null,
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
		button.textContent = state.musicOn ? t('musicOn') : t('musicOff');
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

function showPopup(title, content, image = null, imageFallback = FALLBACK_IMAGE, titleKey = '', refresh = null) {
	const overlay = $('item-popup-overlay');
	const popup = $('item-popup-content');
	if (!overlay || !popup) return;
	state.popupRefresh = refresh;
	const headerImage = image ? `<img alt="${escapeHtml(title)}">` : '';
	const titleTranslation = titleKey ? ` data-i18n="${escapeHtml(titleKey)}"` : '';
	popup.innerHTML = `<div class="item-popup-header ${image ? '' : 'without-image'}">${headerImage}<div><h2 id="item-popup-title"${titleTranslation}>${escapeHtml(title)}</h2></div></div><div class="item-popup-details">${content}</div>`;
	if (image) setImage(popup.querySelector('.item-popup-header img'), image, imageFallback);
	overlay.classList.add('active');
	overlay.setAttribute('aria-hidden', 'false');
}

function closePopup() {
	const overlay = $('item-popup-overlay');
	if (!overlay) return;
	state.popupRefresh = null;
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
		? entries.map((entry, entryIndex) => ({ entry, entryIndex })).filter(({ entry }) => entry && entry.name && entry.name !== '.').map(({ entry, entryIndex }, index) => ({
			...entry,
			type: category,
			type_value: entry.type || entry.type_item || '',
			entryIndex,
			entryKey: `${category}_${index}`
		}))
		: []);
}

function characterEntries() {
	return (state.data?.Characters || []).map((entry, entryIndex) => ({ ...entry, type: 'Characters', entryIndex })).filter(entry => entry && entry.name && entry.name !== '.');
}

function localizedField(entry, field) {
	const source = entry?.[field];
	if (language !== 'pt' || !Number.isInteger(entry?.entryIndex)) return source;
	const localized = state.localizedData?.categories?.[entry.type]?.[entry.entryIndex]?.[field];
	return typeof localized === 'string' ? localized : source;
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
	if (entry.type === 'Trinkets') return `${MISC_IMAGE_PATH}Trinket.png`;
	if (entry.type === 'Pickups') {
		const category = pickupCategory(entry.type_value);
		const pickupPlaceholders = {
			pills: `${MISC_IMAGE_PATH}Pill.png`,
			cards: `${MISC_IMAGE_PATH}Card.gif`,
			runes: `${MISC_IMAGE_PATH}Rune.png`,
			soul_stones: /essence/i.test(entry.type_value || '') ? `${MISC_IMAGE_PATH}Essence.png` : `${MISC_IMAGE_PATH}Soul_Stone.png`
		};
		return pickupPlaceholders[category] || SEARCH_PLACEHOLDER_IMAGE;
	}
	const normalizedName = cleanName(name);
	const imageOverride = searchImageOverrides[entry.id] || searchImageOverrides[normalizedName] || searchImageOverrides[`${normalizedName}.`];
	if (imageOverride || entry.image || entry.Image) return imageOverride || entry.image || entry.Image;
	const folders = { Items: 'Items', character_based_items: 'Items', Trinkets: 'Trinkets', Pickups: 'Pickups', Blessings: 'Blessings', Curses: 'Curses' };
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
		unlock: localizedField(entry, 'unlock'),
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
	$('mode-message').textContent = t(state.mode === 'tarnished' ? 'modeTarnished' : 'modeSwap');
	$('tarnished-door').hidden = state.mode !== 'tainted';
	document.body.classList.toggle('tainted-mode', state.mode !== 'normal');
	document.body.classList.toggle('tarnished-mode', state.mode === 'tarnished');
}

function popupSection(title, value) {
	if (!value || value === '.') return '';
	return `<h3>${escapeHtml(title)}</h3><p>${escapeHtml(value).replace(/\r?\n/g, '<br>')}</p>`;
}

function renderCharacter() {
	const select = $('character-select');
	const name = cleanName(select?.value);
	const character = characterEntries().find(entry => characterName(entry) === name);
	if (!character) return;
	$('char-name').textContent = [character.nickname, name].filter(Boolean).join(' - ');
	$('char-desc').textContent = localizedField(character, 'description') || t('noDescription');
	$('char-lock-status').textContent = `${t('unlockMethodLabel')} ${localizedField(character, 'unlock') || t('notRegistered')}`;
	$('char-stats').innerHTML = popupSection(t('startingStats'), character.starting_stats);
	$('starting-items-list').innerHTML = character.starting_stuff && character.starting_stuff !== '.' ? `<li class="starting-item starting-text">${escapeHtml(character.starting_stuff)}</li>` : `<li class="starting-item starting-text">${escapeHtml(t('noStartingItems'))}</li>`;
	$('char-effects').innerHTML = popupSection(t('hints'), character.hints);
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
		card.innerHTML = `<div class="boss-name">${escapeHtml(name)}</div><img class="unlock-item-img" alt="${escapeHtml(name)}"><div class="item-name">${escapeHtml(language === 'pt' ? unlock.unlockPt : unlock.unlock)}</div>`;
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
	const label = `${t('quality')} ${quality}`;
	return `<img class="${className}" src="img/Quality/Quality${quality}.png" alt="${escapeHtml(label)}" title="${escapeHtml(label)}">`;
}

function qualitySection(value) {
	const image = qualityImageMarkup(value, 'quality-popup-image');
	return image ? `<div class="quality-popup-section"><h3>${escapeHtml(t('quality'))}</h3>${image}</div>` : '';
}

function itemTypeVisual(value) {
	const type = String(value || '');
	const normalized = type.toLowerCase();
	const isPassive = /passive item/.test(normalized);
	const isActive = /active item|acive item/.test(normalized);
	if (!isPassive && !isActive) return popupSection(t('type'), type);
	const image = isPassive ? 'Passive_item.png' : 'Active_item.png';
	let chargeCount = normalized.match(/\b(\d+)\s+charges?\b/)?.[1];
	if (!chargeCount && /single use|only be used once|one use/.test(normalized)) chargeCount = '1';
	if (!chargeCount && /3 times per floor/.test(normalized)) chargeCount = '3';
	if (!chargeCount && /infinite|inifinite|unlimited/.test(normalized)) chargeCount = '∞';
	const chargeMarkup = isActive
		? `<span class="item-charge-count" title="${escapeHtml(`${chargeCount || '?'} ${t('charges')}`)}">${escapeHtml(chargeCount || '?')} ${escapeHtml(t('charges'))}</span>`
		: '';
	const tooltip = isPassive ? t('passiveItem') : t('activeItem');
	return `<div class="item-type-visual-row"><span class="item-popup-label">${escapeHtml(t('typeOfItem'))}</span><span class="item-type-visual"><img src="img/Items/Active_Item_Charges/${image}" alt="${escapeHtml(tooltip)}" title="${escapeHtml(tooltip)}">${chargeMarkup}</span></div>`;
}

function reusableItemChargeImage(value) {
	if (!value || /^(?:none|null)\.?$/i.test(String(value).trim())) return '';
	const tooltip = String(value).trim();
	return `<div class="reusable-charge-visual-row"><img src="img/Items/Active_Item_Charges/Variable_charge.gif" alt="${escapeHtml(t('reusableCharge'))}" title="${escapeHtml(tooltip)}"></div>`;
}

function itemPools(entry) {
	return String(entry.item_pools || entry.pool || '').split(/,|;/).map(pool => pool.trim()).filter(Boolean);
}

function localizedPoolName(pool) {
	if (language !== 'pt') return pool;
	const labels = {
		'angel room': 'Sala do anjo',
		'any item pool': 'Qualquer pool de itens',
		'baby shop pool': 'Pool da loja de bebês',
		'battery bum pool': 'Pool do mendigo de baterias',
		'beggar pool': 'Pool do mendigo',
		'bomb beggar pool': 'Pool do mendigo de bombas',
		'boss room': 'Sala do chefe',
		'crane game': 'Máquina de garra',
		'curse room': 'Sala da maldição',
		'devil beeggar pool': 'Pool do mendigo demoníaco',
		'devil beggar pool': 'Pool do mendigo demoníaco',
		'devil room': 'Sala do diabo',
		'golden chest pool': 'Pool do baú dourado',
		'golden chest pool pool': 'Pool do baú dourado',
		'hell game': 'Jogo do inferno',
		'hell game pool': 'Pool do jogo do inferno',
		'key master pool': 'Pool do mestre das chaves',
		'library': 'Biblioteca',
		'mom chest pool': 'Pool do baú da Mamãe',
		"mom's chest pool": 'Pool do baú da Mamãe',
		'none': 'Nenhum',
		'none?': 'Nenhum?',
		'null': 'Nulo',
		'old chest pool': 'Pool do baú antigo',
		'planetarium': 'Planetário',
		'possible drop when killing the wrath mini-boss': 'Possível recompensa ao derrotar o minichefe Ira',
		'red chest pool': 'Pool do baú vermelho',
		'red chest pool pool': 'Pool do baú vermelho',
		'rotten beggar pool': 'Pool do mendigo podre',
		'secret room': 'Sala secreta',
		'shell game pool': 'Pool do jogo das conchas',
		'shell_game': 'Jogo das conchas',
		'shop': 'Loja',
		'treasure room': 'Sala do tesouro',
		'ultra secret room': 'Sala ultra secreta',
		'wooden chest pool': 'Pool do baú de madeira'
	};
	return labels[pool.toLowerCase().replace(/\.$/, '')] || pool;
}

function imageListSection(title, images) {
	return `<section class="item-popup-image-list"><h3>${escapeHtml(title)}</h3><div class="item-popup-image-list-images">${images.map(image => `<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.label)}" title="${escapeHtml(image.label)}">`).join('')}</div></section>`;
}

function transformationImages(entry) {
	const text = String(entry.transformation || '');
	if (/^(?:none|null)\.?$/i.test(text.trim()) || /doesn't contribute|does not contribute/i.test(text)) return [{ src: 'img/Transformations/None.png', label: t('none') }];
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
	return pools.length ? pools.map(pool => ({ ...pool, label: localizedPoolName(pool.label) })) : [{ src: FALLBACK_IMAGE, label: t('noItemPool') }];
}

function updateSubfilterOptions() {
	const filter = $('item-filter-select')?.value;
	const subfilter = $('item-subfilter-select');
	if (!subfilter) return;
	const entries = flattenEntries(state.data);
	let options = [];
	if (filter === 'qualities') options = [...new Set(entries.map(qualityValue).filter(Boolean))].sort().map(value => [`${t('qualityValueLabel')} ${value}`, value]);
	if (filter === 'pools') options = [...new Map(entries.flatMap(itemPools).map(pool => [slug(pool), pool])).entries()].map(([value, label]) => [localizedPoolName(label), value]).sort((a, b) => a[0].localeCompare(b[0]));
	subfilter.innerHTML = options.map(([label, value]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('');
	subfilter.style.display = options.length ? '' : 'none';
}

function matchesFilter(entry, filter, subfilter) {
	if (filter === 'all') return true;
	if (filter === 'items') return entry.type === 'Items';
	if (filter === 'passive_items') return /^passive item\b/i.test(entry.type_value);
	if (filter === 'active_items') return /^active item\b/i.test(entry.type_value);
	if (filter === 'transformations') {
		const transformation = String(entry.transformation || '');
		return ['Items', 'character_based_items'].includes(entry.type)
			&& /contribute/i.test(transformation)
			&& !/doesn't contribute|does not contribute/i.test(transformation);
	}
	if (filter === 'trinkets') return entry.type === 'Trinkets';
	if (filter === 'effects') return entry.type === 'Effects';
	if (filter === 'curses') return entry.type === 'Curses' || entry.type === 'Blessings';
	if (filter === 'characters') return entry.type === 'Characters';
	if (['cards', 'pills', 'runes', 'soul_stones'].includes(filter)) return entry.type === 'Pickups' && pickupCategory(entry.type_value) === filter;
	if (filter === 'qualities') return qualityValue(entry) === subfilter;
	if (filter === 'pools') return itemPools(entry).some(pool => slug(pool) === subfilter);
	if (filter === 'character_based_items') return entry.type === 'character_based_items';
	if (filter === 'search_by_id') return Boolean(entry.id);
	return false;
}

function entryPopup(entry, image) {
	if (entry.type === 'Characters') {
		return `${popupSection(t('nickname'), entry.nickname)}${popupSection(t('description'), localizedField(entry, 'description'))}${popupSection(t('startingStats'), entry.starting_stats)}${popupSection(t('startingStuff'), entry.starting_stuff)}${popupSection(t('mechanic'), entry.mechanic)}${popupSection(t('hints'), entry.hints)}${popupSection(t('unlockMethod'), localizedField(entry, 'unlock'))}`;
	}
	const effectField = entry.effect ? 'effect' : entry.functionality ? 'functionality' : entry.function ? 'function' : 'mechanic';
	const effect = localizedField(entry, effectField);
	const isItem = ['Items', 'character_based_items'].includes(entry.type);
	const typeDetails = isItem ? itemTypeVisual(entry.type_value || entry.type) : popupSection(t('type'), popupTypeLabel(entry));
	const reusableChargeDetails = entry.type === 'Pickups' ? reusableItemChargeImage(entry.reusable_item_charge) : '';
	const itemVisualDetails = isItem
		? `${imageListSection(t('transformation'), transformationImages(entry))}${imageListSection(t('itemPoolsLabel'), itemPoolImages(entry))}`
		: `${popupSection(t('transformation'), entry.transformation)}${popupSection(t('itemPoolsLabel'), entry.item_pools)}`;
	return `${popupSection(t('description'), localizedField(entry, 'description'))}${popupSection(t('unlock'), localizedField(entry, 'unlock'))}${typeDetails}${reusableChargeDetails}${popupSection(t('effect'), effect)}${qualitySection(entry.quality)}${itemVisualDetails}`;
}

function showEntryPopup(entry, image) {
	const name = cleanName(entry.name);
	showPopup(name, entryPopup(entry, image), image, SEARCH_PLACEHOLDER_IMAGE, '', () => showEntryPopup(entry, image));
}

function popupTypeLabel(entry) {
	if (entry.type === 'Pickups') {
		const categoryKeys = { cards: 'cards', pills: 'pills', runes: 'runes', soul_stones: 'soulStones' };
		const key = categoryKeys[pickupCategory(entry.type_value)];
		if (key) return t(key);
	}
	const categoryKeys = {
		Trinkets: 'trinkets',
		Blessings: 'cursesBlessings',
		Curses: 'cursesBlessings',
		Effects: 'statusEffects'
	};
	return categoryKeys[entry.type] ? t(categoryKeys[entry.type]) : entry.type_value || entry.type;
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
	$('items-search-count').textContent = `${entries.length} ${t('entries')}`;
	container.replaceChildren();
	entries.forEach(entry => {
		const name = cleanName(entry.name);
		const image = getSearchImage(entry, name);
		const card = document.createElement('article');
		card.className = `item-card visual-item-card item-card-${slug(entry.type)} ${qualityValue(entry) ? `quality-${qualityValue(entry)}` : ''}`;
		card.innerHTML = `<img alt="${escapeHtml(name)}"><h3 class="item-card-name">${escapeHtml(name)}</h3>${qualityImageMarkup(entry.quality, 'item-quality-icon')}`;
		setImage(card.querySelector('img'), image, SEARCH_PLACEHOLDER_IMAGE);
		card.addEventListener('click', () => showEntryPopup(entry, image));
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
	counter.innerHTML = `<h3>${escapeHtml(t('qualityCounterTitle'))}™</h3><div class="quality-counter-values">${[...counts].map(([quality, count]) => `<div class="quality-counter-value">${qualityImageMarkup(quality, 'quality-counter-icon')}<span>${count}</span></div>`).join('')}</div>`;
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
		notes.innerHTML = `<p class="empty-state">${escapeHtml(t('noProgressionNotes'))}</p>`;
		return;
	}
	notes.innerHTML = PROGRESSION_DATA.notes.map(note => {
		const title = language === 'pt' ? note.titlePt : note.title;
		const content = language === 'pt' ? note.contentPt : note.content;
		return `<article class="progression-note"><time>${escapeHtml(note.date || '')}</time><h3>${escapeHtml(title || '')}</h3><p>${escapeHtml(content || '')}</p></article>`;
	}).join('');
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
			window.alert(t('invalidSave'));
		}
	});
	$('clear-save-btn')?.addEventListener('click', () => {
		if (!window.confirm(t('clearSaveConfirm'))) return;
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
		event.currentTarget.textContent = state.sfxOn ? t('sfxOn') : t('sfxOff');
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
	bindLanguageToggle();
	bindPopupEvents();
	renderProgression();
	document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
		if (button.dataset.view === 'creator-screen') $('creator-content').innerHTML = $('about-lucas-template').innerHTML;
		showView(button.dataset.view);
	}));
	document.querySelectorAll('[data-about-popup]').forEach(button => button.addEventListener('click', () => {
		const id = button.dataset.aboutPopup;
		const showAboutPopup = () => {
			const template = $(`${id}-template`);
			if (!template) return;
			document.body.classList.toggle('about-square-popup', id === 'objectives' || id === 'future-stuff');
			showPopup(button.textContent, template.innerHTML, null, FALLBACK_IMAGE, id === 'future-stuff' ? 'futureStuff' : id, showAboutPopup);
		};
		showAboutPopup();
	}));
}

async function initWiki() {
	try {
		const [response, translationsResponse] = await Promise.all([fetch(DATA_URL), fetch(PT_TRANSLATIONS_URL)]);
		if (!response.ok) throw new Error(`Unable to load info.json (HTTP ${response.status})`);
		if (!translationsResponse.ok) throw new Error(`Unable to load ${PT_TRANSLATIONS_URL} (HTTP ${translationsResponse.status})`);
		state.data = await response.json();
		state.localizedData = await translationsResponse.json();
	} catch (error) {
		const description = $('char-desc');
		if (description) description.textContent = `${error.message}. Run this folder from a local web server.`;
		return;
	}
	bindMusicToggle();
	bindLanguageToggle();
	bindPopupEvents();
	bindWikiEvents();
	renderSelect();
	updateSubfilterOptions();
	renderCharacter();
}

if (document.body.dataset.page === 'about') initAboutPage();
else initWiki();