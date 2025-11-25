import { create } from 'zustand';

export type Language = 'en' | 'es' | 'fr' | 'it' | 'zh';

export const LANGUAGES = {
  en: { name: 'English', flag: '🇬🇧' },
  es: { name: 'Español', flag: '🇪🇸' },
  fr: { name: 'Français', flag: '🇫🇷' },
  it: { name: 'Italiano', flag: '🇮🇹' },
  zh: { name: '中文', flag: '🇨🇳' }
};

const translations = {
  en: {
    // Menu
    ecoRunner: 'EcoRunner',
    helpCleanStreets: 'Help clean the streets by sorting trash correctly!',
    controls: 'Controls:',
    changeLane: 'Change lane',
    jumpAndClassify: 'Jump and classify',
    restart: 'Restart',
    correctRecycling: 'Correct Recycling:',
    plastic: 'Plastic (yellow)',
    glass: 'Glass (green)',
    organic: 'Organic (brown)',
    paper: 'Paper (blue)',
    howToPlay: 'How to Play:',
    moveBetweenLanes: 'Move between lanes with',
    positionCorrectBin: 'Position yourself in the correct bin lane',
    jumpWithSpace: 'Jump with SPACE to classify',
    avoidTrash: 'Avoid hitting unsorted trash',
    tutorial: 'Tutorial',
    playNow: 'Play Now!',
    
    // Device selection
    selectDevice: 'Select your Device',
    howToPlay2: 'How do you want to play?',
    computer: 'Computer',
    mobile: 'Mobile',
    back: 'Back',
    
    // Tutorial
    tutorialEcoRunner: 'EcoRunner Tutorial',
    continue: 'Continue',
    skipTutorial: 'Skip Tutorial',
    
    // Tutorial steps
    welcomeTitle: 'Welcome to EcoRunner!',
    welcomeDesc: 'You will learn to sort trash to help the environment.',
    welcomeInstr: 'Read the information and click "Continue"',
    movementTitle: 'Lane Movement',
    movementDesc: 'Use arrow keys or A/D to move between lanes.',
    movementInstr: 'Try moving your character to the left',
    movementComplete: 'Good! Now try moving to the right',
    jumpingTitle: 'Jumping and Sorting',
    jumpingDesc: 'Press SPACE to jump over obstacles and sort trash.',
    jumpingInstr: 'Press SPACE to jump',
    jumpingComplete: 'Excellent! Jumping also helps you sort trash.',
    trashTypesTitle: 'Trash Types and Colors',
    trashTypesDesc: 'There are 4 types of trash: Plastic (yellow), Glass (green), Organic (brown), and Paper (blue).',
    trashTypesInstr: 'Memorize the correct colors for each trash type',
    classificationTitle: 'Correct Sorting',
    classificationDesc: 'Move to the correct bin lane and jump to sort. From left to right: Glass=green, Organic=brown, Paper=blue, Plastic=yellow.',
    classificationInstr: 'Sort the trash that appears correctly',
    classificationComplete: 'Perfect! You have learned to recycle correctly.',
    
    // Game Over
    gameOver: 'Game Over!',
    finalScore: 'Final Score:',
    record: 'Record:',
    coins: 'Coins:',
    revive: 'Revive',
    playAgain: 'Play Again',
    needCoinsToRevive: 'You need at least 150 coins to revive',
    
    // HUD
    score: 'Score:',
    lives: 'Lives:',
    combo: 'Combo x',
    instructions: 'Use ← → to change lane • SPACE to jump and sort',
    
    // Pause
    pause: 'PAUSE',
    resume: 'RESUME',
    gamePaused: 'GAME PAUSED',
    gamePausedDesc: 'The game is paused. Click "Resume" to continue playing',
    resumeGame: 'Resume Game',
    
    // Mobile controls
    jump: 'JUMP',
    move: 'MOVE',
    
    // Waste card
    classifyThis: 'Classify this',
    
    // Shop
    shop: 'SHOP',
    store: 'Store',
    yourCoins: 'Your Coins',
    promoCodes: 'Promo Codes',
    enterCode: 'Enter your 24-digit code',
    redeemCode: 'Redeem Code',
    pleaseEnterCode: 'Please enter a code',
    themeMaps: 'Theme Maps',
    free: 'FREE',
    buy: 'Buy',
    locked: 'Locked',
    equipped: 'Equipped',
    equip: 'Equip',
    powerups: 'Bonus and Power-ups',
    
    // Themes
    themeNormal: 'Normal',
    themeNormalDesc: 'The classic game map',
    themeHalloween: 'Halloween',
    themeHalloweenDesc: 'Night Halloween map with pumpkins and spider webs',
    themeChristmas: 'Christmas',
    themeChristmasDesc: 'Snowy Christmas map with colorful gifts',
    
    // Skins
    skinClassic: 'Classic',
    skinRedFire: 'Red Fire',
    skinBlueOcean: 'Blue Ocean',
    skinGreenForest: 'Green Forest',
    skinPurpleMystic: 'Purple Mystic',
    skinPinkPastel: 'Pink Pastel',
    skinSummer: 'Summer Mode',
    skinSanta: 'Santa Claus',
    skinHalloween: 'Halloween',
    skinGolden: 'Premium Golden',
    
    // Power-ups
    powerupCoin2x: 'Coins x2',
    powerupCoin2xDesc: 'Doubles coins earned for 30 seconds',
    powerupCoin5x: 'Coins x5',
    powerupCoin5xDesc: 'Multiplies coins earned by 5 for 30 seconds',
    powerupExtraLife: 'Extra Life',
    powerupExtraLifeDesc: 'Adds an extra life to the current game',
    
    // Messages
    correct: 'Correct!',
    incorrect: 'Incorrect!',
    well: 'Good!',
    excellent: 'Excellent!',
    //Items de clasificaciónm

    
  },
  
  es: {
    // Menu
    ecoRunner: 'EcoRunner',
    helpCleanStreets: '¡Ayuda a limpiar las calles clasificando la basura correctamente!',
    controls: 'Controles:',
    changeLane: 'Cambiar carril',
    jumpAndClassify: 'Saltar y clasificar',
    restart: 'Reiniciar',
    correctRecycling: 'Reciclaje Correcto:',
    plastic: 'Plástico (amarillo)',
    glass: 'Vidrio (verde)',
    organic: 'Orgánico (marrón)',
    paper: 'Papel (azul)',
    howToPlay: 'Cómo Jugar:',
    moveBetweenLanes: 'Muévete entre carriles con',
    positionCorrectBin: 'Colócate en el carril del cubo correcto',
    jumpWithSpace: 'Salta con ESPACIO para clasificar',
    avoidTrash: 'Evita chocar con la basura sin clasificar',
    tutorial: 'Tutorial',
    playNow: '¡Jugar Ahora!',
    
    // Device selection
    selectDevice: 'Selecciona tu Dispositivo',
    howToPlay2: '¿Cómo quieres jugar?',
    computer: 'Ordenador',
    mobile: 'Móvil',
    back: 'Volver',
    
    // Tutorial
    tutorialEcoRunner: 'Tutorial EcoRunner',
    continue: 'Continuar',
    skipTutorial: 'Saltar Tutorial',
    
    // Tutorial steps
    welcomeTitle: '¡Bienvenido a EcoRunner!',
    welcomeDesc: 'Aprenderás a clasificar basura para ayudar al medio ambiente.',
    welcomeInstr: 'Lee la información y haz clic en "Continuar"',
    movementTitle: 'Movimiento por Carriles',
    movementDesc: 'Usa las teclas de flecha o A/D para moverte entre carriles.',
    movementInstr: 'Prueba mover tu personaje a la izquierda',
    movementComplete: '¡Bien! Ahora prueba mover a la derecha',
    jumpingTitle: 'Saltar y Clasificar',
    jumpingDesc: 'Presiona ESPACIO para saltar sobre obstáculos y clasificar basura.',
    jumpingInstr: 'Presiona ESPACIO para saltar',
    jumpingComplete: '¡Excelente! El salto también sirve para clasificar basura.',
    trashTypesTitle: 'Tipos de Basura y Colores',
    trashTypesDesc: 'Hay 4 tipos de basura: Plástico (amarillo), Vidrio (verde), Orgánico (marrón), y Papel (azul).',
    trashTypesInstr: 'Memoriza los colores correctos para cada tipo de basura',
    classificationTitle: 'Clasificación Correcta',
    classificationDesc: 'Muévete al carril del cubo correcto y salta para clasificar. De izquierda a derecha: Vidrio=verde, Orgánico=marrón, Papel=azul, Plástico=amarillo.',
    classificationInstr: 'Clasifica correctamente la basura que aparece',
    classificationComplete: '¡Perfecto! Has aprendido a reciclar correctamente.',
    
    // Game Over
    gameOver: '¡Juego Terminado!',
    finalScore: 'Puntuación Final:',
    record: 'Récord:',
    coins: 'Monedas:',
    revive: 'Revivir',
    playAgain: 'Jugar de Nuevo',
    needCoinsToRevive: 'Necesitas al menos 150 monedas para revivir',
    
    // HUD
    score: 'Puntuación:',
    lives: 'Vidas:',
    combo: '¡Combo x',
    instructions: 'Usa ← → para cambiar carril • ESPACIO para saltar y clasificar',
    
    // Pause
    pause: 'PAUSA',
    resume: 'REANUDAR',
    gamePaused: 'JUEGO PAUSADO',
    gamePausedDesc: 'El juego está en pausa. Haz clic en "Reanudar" para continuar jugando',
    resumeGame: 'Reanudar Juego',
    
    // Mobile controls
    jump: 'SALTAR',
    move: 'MOVER',
    
    // Waste card
    classifyThis: 'Clasifica esto',
    
    // Shop
    shop: 'TIENDA',
    store: 'Tienda',
    yourCoins: 'Tus Monedas',
    promoCodes: 'Códigos Promocionales',
    enterCode: 'Ingresa tu código de 24 dígitos',
    redeemCode: 'Canjear Código',
    pleaseEnterCode: 'Por favor ingresa un código',
    themeMaps: 'Mapas Temáticos',
    free: 'GRATIS',
    buy: 'Comprar',
    locked: 'Bloqueado',
    equipped: 'Equipado',
    equip: 'Equipar',
    powerups: 'Bonus y Power-ups',
    
    // Themes
    themeNormal: 'Normal',
    themeNormalDesc: 'El mapa clásico del juego',
    themeHalloween: 'Halloween',
    themeHalloweenDesc: 'Mapa nocturno de Halloween con calabazas y telarañas',
    themeChristmas: 'Navidad',
    themeChristmasDesc: 'Mapa nevado de Navidad con regalos coloridos',
    
    // Skins
    skinClassic: 'Clásico',
    skinRedFire: 'Rojo Fuego',
    skinBlueOcean: 'Azul Océano',
    skinGreenForest: 'Verde Bosque',
    skinPurpleMystic: 'Morado Místico',
    skinPinkPastel: 'Rosa Pastel',
    skinSummer: 'Modo Verano',
    skinSanta: 'Papá Noel',
    skinHalloween: 'Halloween',
    skinGolden: 'Dorado Premium',
    
    // Power-ups
    powerupCoin2x: 'Monedas x2',
    powerupCoin2xDesc: 'Duplica las monedas ganadas durante 30 segundos',
    powerupCoin5x: 'Monedas x5',
    powerupCoin5xDesc: 'Multiplica por 5 las monedas ganadas durante 30 segundos',
    powerupExtraLife: 'Vida Extra',
    powerupExtraLifeDesc: 'Añade una vida extra al juego actual',
    
    // Messages
    correct: '¡Correcto!',
    incorrect: '¡Incorrecto!',
    well: '¡Bien!',
    excellent: '¡Excelente!',
  },
  
  fr: {
    // Menu
    ecoRunner: 'EcoRunner',
    helpCleanStreets: 'Aidez à nettoyer les rues en triant correctement les déchets !',
    controls: 'Contrôles :',
    changeLane: 'Changer de voie',
    jumpAndClassify: 'Sauter et trier',
    restart: 'Recommencer',
    correctRecycling: 'Recyclage Correct :',
    plastic: 'Plastique (jaune)',
    glass: 'Verre (vert)',
    organic: 'Organique (marron)',
    paper: 'Papier (bleu)',
    howToPlay: 'Comment Jouer :',
    moveBetweenLanes: 'Déplacez-vous entre les voies avec',
    positionCorrectBin: 'Positionnez-vous dans la voie de la bonne poubelle',
    jumpWithSpace: 'Sautez avec ESPACE pour trier',
    avoidTrash: 'Évitez les déchets non triés',
    tutorial: 'Tutoriel',
    playNow: 'Jouer Maintenant !',
    
    // Device selection
    selectDevice: 'Sélectionnez votre Appareil',
    howToPlay2: 'Comment voulez-vous jouer ?',
    computer: 'Ordinateur',
    mobile: 'Mobile',
    back: 'Retour',
    
    // Tutorial
    tutorialEcoRunner: 'Tutoriel EcoRunner',
    continue: 'Continuer',
    skipTutorial: 'Passer le Tutoriel',
    
    // Tutorial steps
    welcomeTitle: 'Bienvenue à EcoRunner !',
    welcomeDesc: 'Vous apprendrez à trier les déchets pour aider l\'environnement.',
    welcomeInstr: 'Lisez les informations et cliquez sur "Continuer"',
    movementTitle: 'Mouvement entre les Voies',
    movementDesc: 'Utilisez les flèches ou A/D pour vous déplacer entre les voies.',
    movementInstr: 'Essayez de déplacer votre personnage vers la gauche',
    movementComplete: 'Bien ! Maintenant essayez de vous déplacer vers la droite',
    jumpingTitle: 'Sauter et Trier',
    jumpingDesc: 'Appuyez sur ESPACE pour sauter par-dessus les obstacles et trier les déchets.',
    jumpingInstr: 'Appuyez sur ESPACE pour sauter',
    jumpingComplete: 'Excellent ! Le saut sert également à trier les déchets.',
    trashTypesTitle: 'Types de Déchets et Couleurs',
    trashTypesDesc: 'Il y a 4 types de déchets : Plastique (jaune), Verre (vert), Organique (marron) et Papier (bleu).',
    trashTypesInstr: 'Mémorisez les bonnes couleurs pour chaque type de déchet',
    classificationTitle: 'Tri Correct',
    classificationDesc: 'Déplacez-vous dans la voie de la bonne poubelle et sautez pour trier. De gauche à droite : Verre=vert, Organique=marron, Papier=bleu, Plastique=jaune.',
    classificationInstr: 'Triez correctement les déchets qui apparaissent',
    classificationComplete: 'Parfait ! Vous avez appris à recycler correctement.',
    
    // Game Over
    gameOver: 'Jeu Terminé !',
    finalScore: 'Score Final :',
    record: 'Record :',
    coins: 'Pièces :',
    revive: 'Revivre',
    playAgain: 'Rejouer',
    needCoinsToRevive: 'Vous avez besoin d\'au moins 150 pièces pour revivre',
    
    // HUD
    score: 'Score :',
    lives: 'Vies :',
    combo: 'Combo x',
    instructions: 'Utilisez ← → pour changer de voie • ESPACE pour sauter et trier',
    
    // Pause
    pause: 'PAUSE',
    resume: 'REPRENDRE',
    gamePaused: 'JEU EN PAUSE',
    gamePausedDesc: 'Le jeu est en pause. Cliquez sur "Reprendre" pour continuer à jouer',
    resumeGame: 'Reprendre le Jeu',
    
    // Mobile controls
    jump: 'SAUTER',
    move: 'BOUGER',
    
    // Waste card
    classifyThis: 'Triez ceci',
    
    // Shop
    shop: 'BOUTIQUE',
    store: 'Boutique',
    yourCoins: 'Vos Pièces',
    promoCodes: 'Codes Promotionnels',
    enterCode: 'Entrez votre code de 24 chiffres',
    redeemCode: 'Échanger le Code',
    pleaseEnterCode: 'Veuillez entrer un code',
    themeMaps: 'Cartes Thématiques',
    free: 'GRATUIT',
    buy: 'Acheter',
    locked: 'Verrouillé',
    equipped: 'Équipé',
    equip: 'Équiper',
    powerups: 'Bonus et Power-ups',
    
    // Themes
    themeNormal: 'Normal',
    themeNormalDesc: 'La carte classique du jeu',
    themeHalloween: 'Halloween',
    themeHalloweenDesc: 'Carte nocturne d\'Halloween avec citrouilles et toiles d\'araignées',
    themeChristmas: 'Noël',
    themeChristmasDesc: 'Carte enneigée de Noël avec cadeaux colorés',
    
    // Skins
    skinClassic: 'Classique',
    skinRedFire: 'Rouge Feu',
    skinBlueOcean: 'Bleu Océan',
    skinGreenForest: 'Vert Forêt',
    skinPurpleMystic: 'Violet Mystique',
    skinPinkPastel: 'Rose Pastel',
    skinSummer: 'Mode Été',
    skinSanta: 'Père Noël',
    skinHalloween: 'Halloween',
    skinGolden: 'Doré Premium',
    
    // Power-ups
    powerupCoin2x: 'Pièces x2',
    powerupCoin2xDesc: 'Double les pièces gagnées pendant 30 secondes',
    powerupCoin5x: 'Pièces x5',
    powerupCoin5xDesc: 'Multiplie par 5 les pièces gagnées pendant 30 secondes',
    powerupExtraLife: 'Vie Supplémentaire',
    powerupExtraLifeDesc: 'Ajoute une vie supplémentaire au jeu actuel',
    
    // Messages
    correct: 'Correct !',
    incorrect: 'Incorrect !',
    well: 'Bien !',
    excellent: 'Excellent !',
  },
  
  it: {
    // Menu
    ecoRunner: 'EcoRunner',
    helpCleanStreets: 'Aiuta a pulire le strade differenziando correttamente i rifiuti!',
    controls: 'Controlli:',
    changeLane: 'Cambia corsia',
    jumpAndClassify: 'Salta e differenzia',
    restart: 'Ricomincia',
    correctRecycling: 'Riciclaggio Corretto:',
    plastic: 'Plastica (giallo)',
    glass: 'Vetro (verde)',
    organic: 'Organico (marrone)',
    paper: 'Carta (blu)',
    howToPlay: 'Come Giocare:',
    moveBetweenLanes: 'Muoviti tra le corsie con',
    positionCorrectBin: 'Posizionati nella corsia del cestino corretto',
    jumpWithSpace: 'Salta con SPAZIO per differenziare',
    avoidTrash: 'Evita di scontrarti con i rifiuti non differenziati',
    tutorial: 'Tutorial',
    playNow: 'Gioca Ora!',
    
    // Device selection
    selectDevice: 'Seleziona il tuo Dispositivo',
    howToPlay2: 'Come vuoi giocare?',
    computer: 'Computer',
    mobile: 'Cellulare',
    back: 'Indietro',
    
    // Tutorial
    tutorialEcoRunner: 'Tutorial EcoRunner',
    continue: 'Continua',
    skipTutorial: 'Salta Tutorial',
    
    // Tutorial steps
    welcomeTitle: 'Benvenuto a EcoRunner!',
    welcomeDesc: 'Imparerai a differenziare i rifiuti per aiutare l\'ambiente.',
    welcomeInstr: 'Leggi le informazioni e clicca su "Continua"',
    movementTitle: 'Movimento tra le Corsie',
    movementDesc: 'Usa le frecce o A/D per muoverti tra le corsie.',
    movementInstr: 'Prova a muovere il tuo personaggio a sinistra',
    movementComplete: 'Bene! Ora prova a muoverti a destra',
    jumpingTitle: 'Saltare e Differenziare',
    jumpingDesc: 'Premi SPAZIO per saltare gli ostacoli e differenziare i rifiuti.',
    jumpingInstr: 'Premi SPAZIO per saltare',
    jumpingComplete: 'Eccellente! Il salto serve anche per differenziare i rifiuti.',
    trashTypesTitle: 'Tipi di Rifiuti e Colori',
    trashTypesDesc: 'Ci sono 4 tipi di rifiuti: Plastica (giallo), Vetro (verde), Organico (marrone) e Carta (blu).',
    trashTypesInstr: 'Memorizza i colori corretti per ogni tipo di rifiuto',
    classificationTitle: 'Differenziazione Corretta',
    classificationDesc: 'Muoviti nella corsia del cestino corretto e salta per differenziare. Da sinistra a destra: Vetro=verde, Organico=marrone, Carta=blu, Plastica=giallo.',
    classificationInstr: 'Differenzia correttamente i rifiuti che appaiono',
    classificationComplete: 'Perfetto! Hai imparato a riciclare correttamente.',
    
    // Game Over
    gameOver: 'Gioco Terminato!',
    finalScore: 'Punteggio Finale:',
    record: 'Record:',
    coins: 'Monete:',
    revive: 'Rianima',
    playAgain: 'Gioca di Nuovo',
    needCoinsToRevive: 'Hai bisogno di almeno 150 monete per rianimare',
    
    // HUD
    score: 'Punteggio:',
    lives: 'Vite:',
    combo: 'Combo x',
    instructions: 'Usa ← → per cambiare corsia • SPAZIO per saltare e differenziare',
    
    // Pause
    pause: 'PAUSA',
    resume: 'RIPRENDI',
    gamePaused: 'GIOCO IN PAUSA',
    gamePausedDesc: 'Il gioco è in pausa. Clicca su "Riprendi" per continuare a giocare',
    resumeGame: 'Riprendi il Gioco',
    
    // Mobile controls
    jump: 'SALTA',
    move: 'MUOVI',
    
    // Waste card
    classifyThis: 'Differenzia questo',
    
    // Shop
    shop: 'NEGOZIO',
    store: 'Negozio',
    yourCoins: 'Le tue Monete',
    promoCodes: 'Codici Promozionali',
    enterCode: 'Inserisci il tuo codice da 24 cifre',
    redeemCode: 'Riscatta Codice',
    pleaseEnterCode: 'Per favore inserisci un codice',
    themeMaps: 'Mappe Tematiche',
    free: 'GRATIS',
    buy: 'Acquista',
    locked: 'Bloccato',
    equipped: 'Equipaggiato',
    equip: 'Equipaggia',
    powerups: 'Bonus e Power-up',
    
    // Themes
    themeNormal: 'Normale',
    themeNormalDesc: 'La mappa classica del gioco',
    themeHalloween: 'Halloween',
    themeHalloweenDesc: 'Mappa notturna di Halloween con zucche e ragnatele',
    themeChristmas: 'Natale',
    themeChristmasDesc: 'Mappa innevata di Natale con regali colorati',
    
    // Skins
    skinClassic: 'Classico',
    skinRedFire: 'Rosso Fuoco',
    skinBlueOcean: 'Blu Oceano',
    skinGreenForest: 'Verde Foresta',
    skinPurpleMystic: 'Viola Mistico',
    skinPinkPastel: 'Rosa Pastello',
    skinSummer: 'Modalità Estate',
    skinSanta: 'Babbo Natale',
    skinHalloween: 'Halloween',
    skinGolden: 'Dorato Premium',
    
    // Power-ups
    powerupCoin2x: 'Monete x2',
    powerupCoin2xDesc: 'Raddoppia le monete guadagnate per 30 secondi',
    powerupCoin5x: 'Monete x5',
    powerupCoin5xDesc: 'Moltiplica per 5 le monete guadagnate per 30 secondi',
    powerupExtraLife: 'Vita Extra',
    powerupExtraLifeDesc: 'Aggiunge una vita extra al gioco attuale',
    
    // Messages
    correct: 'Corretto!',
    incorrect: 'Sbagliato!',
    well: 'Bene!',
    excellent: 'Eccellente!',
  },
  
  zh: {
    // Menu
    ecoRunner: '生态跑者',
    helpCleanStreets: '通过正确分类垃圾帮助清洁街道！',
    controls: '控制：',
    changeLane: '更换车道',
    jumpAndClassify: '跳跃和分类',
    restart: '重新开始',
    correctRecycling: '正确回收：',
    plastic: '塑料（黄色）',
    glass: '玻璃（绿色）',
    organic: '有机物（棕色）',
    paper: '纸张（蓝色）',
    howToPlay: '如何玩：',
    moveBetweenLanes: '使用左右箭头在车道间移动',
    positionCorrectBin: '定位到正确的垃圾桶车道',
    jumpWithSpace: '按空格键跳跃以分类',
    avoidTrash: '避免撞上未分类的垃圾',
    tutorial: '教程',
    playNow: '立即开始！',
    
    // Device selection
    selectDevice: '选择您的设备',
    howToPlay2: '您想如何玩？',
    computer: '电脑',
    mobile: '手机',
    back: '返回',
    
    // Tutorial
    tutorialEcoRunner: '生态跑者教程',
    continue: '继续',
    skipTutorial: '跳过教程',
    
    // Tutorial steps
    welcomeTitle: '欢迎来到生态跑者！',
    welcomeDesc: '您将学习如何分类垃圾以帮助环境。',
    welcomeInstr: '阅读信息并点击"继续"',
    movementTitle: '车道移动',
    movementDesc: '使用方向键或 A/D 在车道间移动。',
    movementInstr: '尝试向左移动您的角色',
    movementComplete: '很好！现在尝试向右移动',
    jumpingTitle: '跳跃和分类',
    jumpingDesc: '按空格键跳过障碍物并分类垃圾。',
    jumpingInstr: '按空格键跳跃',
    jumpingComplete: '太棒了！跳跃也用于分类垃圾。',
    trashTypesTitle: '垃圾类型和颜色',
    trashTypesDesc: '有4种垃圾类型：塑料（黄色）、玻璃（绿色）、有机物（棕色）和纸张（蓝色）。',
    trashTypesInstr: '记住每种垃圾类型的正确颜色',
    classificationTitle: '正确分类',
    classificationDesc: '移动到正确的垃圾桶车道并跳跃以分类。从左到右：玻璃=绿色，有机物=棕色，纸张=蓝色，塑料=黄色。',
    classificationInstr: '正确分类出现的垃圾',
    classificationComplete: '完美！您已经学会了如何正确回收。',
    
    // Game Over
    gameOver: '游戏结束！',
    finalScore: '最终得分：',
    record: '记录：',
    coins: '金币：',
    revive: '复活',
    playAgain: '再玩一次',
    needCoinsToRevive: '您需要至少150个金币才能复活',
    
    // HUD
    score: '得分：',
    lives: '生命：',
    combo: '连击 x',
    instructions: '使用 ← → 更换车道 • 空格键跳跃和分类',
    
    // Pause
    pause: '暂停',
    resume: '继续',
    gamePaused: '游戏已暂停',
    gamePausedDesc: '游戏已暂停。点击"继续"继续游玩',
    resumeGame: '继续游戏',
    
    // Mobile controls
    jump: '跳跃',
    move: '移动',
    
    // Waste card
    classifyThis: '分类此物',
    
    // Shop
    shop: '商店',
    store: '商店',
    yourCoins: '您的金币',
    promoCodes: '促销代码',
    enterCode: '输入您的24位代码',
    redeemCode: '兑换代码',
    pleaseEnterCode: '请输入代码',
    themeMaps: '主题地图',
    free: '免费',
    buy: '购买',
    locked: '锁定',
    equipped: '已装备',
    equip: '装备',
    powerups: '奖励和增强道具',
    
    // Themes
    themeNormal: '普通',
    themeNormalDesc: '游戏的经典地图',
    themeHalloween: '万圣节',
    themeHalloweenDesc: '万圣节夜间地图，带有南瓜和蜘蛛网',
    themeChristmas: '圣诞节',
    themeChristmasDesc: '圣诞节雪地地图，带有彩色礼物',
    
    // Skins
    skinClassic: '经典',
    skinRedFire: '火红',
    skinBlueOcean: '海洋蓝',
    skinGreenForest: '森林绿',
    skinPurpleMystic: '神秘紫',
    skinPinkPastel: '粉色柔和',
    skinSummer: '夏日模式',
    skinSanta: '圣诞老人',
    skinHalloween: '万圣节',
    skinGolden: '黄金高级',
    
    // Power-ups
    powerupCoin2x: '金币 x2',
    powerupCoin2xDesc: '30秒内获得的金币翻倍',
    powerupCoin5x: '金币 x5',
    powerupCoin5xDesc: '30秒内获得的金币增加5倍',
    powerupExtraLife: '额外生命',
    powerupExtraLifeDesc: '为当前游戏增加一条额外生命',
    
    // Messages
    correct: '正确！',
    incorrect: '错误！',
    well: '很好！',
    excellent: '太棒了！',
  }
};

const LANGUAGE_STORAGE_KEY = 'ecorunner_language';

function loadLanguageFromStorage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (saved as Language) || 'en';
  } catch (error) {
    console.warn('Failed to load language from localStorage:', error);
    return 'en';
  }
}

function saveLanguageToStorage(language: Language) {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.warn('Failed to save language to localStorage:', error);
  }
}

interface I18nState {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations.en) => string;
}

export const useI18n = create<I18nState>((set, get) => ({
  language: loadLanguageFromStorage(),
  
  setLanguage: (language: Language) => {
    set({ language });
    saveLanguageToStorage(language);
  },
  
  t: (key: keyof typeof translations.en) => {
    const { language } = get();
    return translations[language][key] || translations.en[key] || key;
  }
}));

export function getTranslation(key: keyof typeof translations.en): string {
  const language = useI18n.getState().language;
  return translations[language][key] || translations.en[key] || key;
}

export function getTutorialSteps() {
  const t = (key: keyof typeof translations.en) => getTranslation(key);
  
  return [
    {
      id: 'welcome',
      title: t('welcomeTitle'),
      description: t('welcomeDesc'),
      instruction: t('welcomeInstr'),
    },
    {
      id: 'movement',
      title: t('movementTitle'),
      description: t('movementDesc'),
      instruction: t('movementInstr'),
      targetAction: 'move-left' as const,
      completionMessage: t('movementComplete'),
    },
    {
      id: 'jumping',
      title: t('jumpingTitle'),

      description: t('jumpingDesc'),
      instruction: t('jumpingInstr'),
      targetAction: 'jump' as const,
      completionMessage: t('jumpingComplete'),
    },
    {
      id: 'trash-types',
      title: t('trashTypesTitle'),
      description: t('trashTypesDesc'),
      instruction: t('trashTypesInstr'),
    },
    {
      id: 'classification',
      title: t('classificationTitle'),
      description: t('classificationDesc'),
      instruction: t('classificationInstr'),
      targetAction: 'classify-correct' as const,
      completionMessage: t('classificationComplete'),
    }
  ];
}
