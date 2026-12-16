// French text for the guests. Loaded after guests.js on the French page:
// it replaces only the wording, so links, images and years stay in guests.js.
(function () {
  const FR = {
    barlow: {
      role: 'Écriture et réalisation',
      bio: [
        'Sam Barlow fabrique des mystères à partir de performances filmées et laisse au public le soin du montage. Her Story remettait aux joueurs et joueuses une archive policière et une barre de recherche. Telling Lies et Immortality ont poussé l’idée plus loin, avec des appels vidéo enregistrés en secret et trois longs métrages perdus.',
        'Avant de fonder Half Mermaid à Brooklyn, Barlow a été responsable de la conception et de l’écriture de Silent Hill: Origins et de Silent Hill: Shattered Memories chez Climax Studios. Immortality a remporté le BAFTA Games Award de la narration en 2023.'
      ],
      credit: 'Photo : Sam Barlow, Wikimedia Commons (CC BY-SA 3.0), recadrée et recolorée'
    },
    bourassa: {
      role: 'Direction créative et artistique, cofondation',
      bio: [
        'Chris Bourassa a cofondé Red Hook Studios à Vancouver avec Tyler Sigman. Ensemble, ils ont créé Darkest Dungeon, un jeu de rôle où les héros craquent sous le stress bien avant d’être à bout de forces.',
        'Bourassa donne le ton et l’allure de la série, conçoit ses héros et ses monstres, écrit le scénario et dessine une bonne partie de ce qu’on voit à l’écran. Darkest Dungeon II a transposé cet univers à l’encre épaisse en 3D, dans ce que son directeur appelle un road trip infernal.'
      ],
      credit: 'Photo : balado Void Signal, autorisation à confirmer'
    },
    thorson: {
      role: 'Conception et direction de jeux',
      bio: [
        'Maddy Thorson conçoit des jeux de plateforme où chaque saut est une décision. TowerFall a fait du tir à l’arc un duel de salon entre proches sur le même divan. Celeste a commencé comme un petit jeu créé en une fin de semaine avec Noel Berry, avant de devenir l’histoire d’une jeune femme qui gravit une montagne, accompagnée de son anxiété.',
        'Celeste a remporté les prix du meilleur jeu indépendant et Games for Impact aux Game Awards en 2018. Son mode Assistance permet d’ajuster le défi à sa mesure.'
      ],
      credit: 'Photo : Alison Newman, Wikimedia Commons (CC BY-SA 4.0), recadrée et recolorée'
    },
    berry: {
      role: 'Programmation et développement de jeux',
      bio: [
        'Noel Berry a cocréé la première version de Celeste avec Maddy Thorson en une seule fin de semaine en 2015, puis a dirigé la programmation du jeu complet. Berry écrit ouvertement sur le métier, de l’éclairage de Celeste à la création de jeux sans moteur prêt à l’emploi.',
        'Le prochain projet est City of None, une aventure de plateforme réalisée avec Liam Berry et annoncée pour 2027.'
      ],
      credit: 'Photo : GDC, Wikimedia Commons (CC BY 2.0), recadrée et recolorée'
    },
    desilets: {
      role: 'Direction créative, cofondation',
      bio: [
        'Patrice Désilets a appris à toute une génération à courir sur les murs et à sauter de toit en toit, en dirigeant Prince of Persia: The Sands of Time, puis les premiers Assassin’s Creed chez Ubisoft.',
        'À Montréal, Désilets a cofondé Panache Digital Games, dont le premier jeu, Ancestors: The Humankind Odyssey, suivait nos lointains ancêtres sur des millions d’années. 1666: Amsterdam, une histoire de sorcellerie imaginée lors d’un voyage dans cette ville des années plus tôt, est sorti en accès anticipé en août 2026.'
      ],
      credit: 'Photo : Panache Digital Games par Game Informer, autorisation à confirmer'
    },
    drozdowski: {
      role: 'Direction de la création',
      bio: [
        'Michał Drozdowski dirige la conception chez 11 bit studios, à Varsovie, depuis la série Anomaly. This War of Mine montrait la guerre à travers les civils qui tentent d’y survivre. Frostpunk demandait ce qu’une personne à la tête de la dernière ville sur Terre serait prête à sacrifier pour la garder au chaud.',
        'This War of Mine a remporté le prix du public à l’Independent Games Festival 2015 et fait maintenant partie de la collection du Museum of Modern Art de New York.'
      ]
    },
    marszal: {
      role: 'Direction générale, fondation et direction artistique',
      bio: [
        'Przemek Marszał a étudié l’architecture avant de participer à la fondation de 11 bit studios à Varsovie. L’esthétique au fusain de This War of Mine est l’œuvre de Marszał, et elle a autant contribué que l’écriture à donner au jeu l’allure d’un témoignage.',
        'Marszał et Michał Drozdowski ont codirigé les jeux du studio jusqu’à Frostpunk, un jeu de construction de ville organisé autour d’une seule fournaise, dans un hiver sans fin. Marszał dirige aujourd’hui le studio.'
      ],
      credit: 'Photo : 11 bit studios par CHIP.pl, autorisation à confirmer'
    },
    foddy: {
      role: 'Conception de jeux indépendants', studio: 'Brooklyn, New York',
      bio: [
        'Bennett Foddy crée des jeux sur le comique et la dignité de lutter avec un corps qui refuse de coopérer. QWOP rendait une simple course presque impossible. Getting Over It plaçait un homme dans un chaudron au pied d’une montagne et a remporté le prix Nuovo à l’Independent Games Festival 2018.',
        'Foddy a enseigné au NYU Game Center et a créé Ape Out et Baby Steps avec Gabe Cuzzillo et Maxi Boch.'
      ],
      credit: 'Photo : Game Developers Conference, Wikimedia Commons (CC BY 2.5), recadrée et recolorée'
    },
    cuzzillo: {
      role: 'Développement de jeux indépendants', studio: 'Brooklyn, New York',
      bio: [
        'Gabe Cuzzillo a lancé Ape Out comme prototype étudiant au NYU Game Center. Quatre ans plus tard, c’était l’évasion d’un gorille au rythme d’une batterie de jazz improvisée, avec l’allure d’une pochette de disque des années 1950.',
        'Baby Steps, créé avec Bennett Foddy et Maxi Boch, demande de lever chaque pied à la main pendant une très longue randonnée. Le jeu a mené l’Independent Games Festival 2026 avec cinq nominations et a remporté le prix d’excellence pour l’audio. Cuzzillo a aussi travaillé sur Despelote à la production et à la conception de niveaux.'
      ],
      credit: 'Photo : gabecuzzillo.com, autorisation à confirmer'
    },
    mechner: {
      role: 'Conception de jeux, écriture et bande dessinée', studio: 'Indépendant',
      bio: [
        'Jordan Mechner a écrit Karateka pendant ses études à Yale, en décalquant des films Super 8 de ses proches pour que ses combattants bougent comme de vraies personnes. Prince of Persia a suivi en 1989, avec son jeune frère comme modèle, puis The Last Express a fait de l’Orient-Express le décor d’un mystère en temps réel.',
        'Mechner a reçu le Pioneer Award aux Game Developers Choice Awards 2017. Il vit aujourd’hui en France, où son roman graphique autobiographique Replay a remporté le prix Château de Cheverny en 2023.'
      ],
      credit: 'Photo : Official GDC, Wikimedia Commons (CC BY 2.0), recadrée et recolorée'
    },
    roberts: {
      role: 'Conception, illustration et programmation',
      bio: [
        'Jason Roberts a travaillé plus de dix ans en génie logiciel avant de se tourner vers quelque chose de plus visuel. Le résultat : Gorogoa, un casse-tête sans paroles raconté en quatre panneaux illustrés qu’on déplace, superpose et traverse du regard jusqu’à ce que des mondes distincts s’alignent.',
        'Roberts a conçu le jeu et dessiné toutes ses illustrations à la main. Gorogoa est sorti en 2017 et a remporté le BAFTA Games Award du premier jeu le printemps suivant.'
      ],
      siteLabel: 'Gorogoa sur Steam',
      credit: 'Photo : PocketGamer.biz, autorisation à confirmer'
    },
    clayton: {
      role: 'Direction artistique',
      bio: [
        'Whitney Clayton a façonné l’allure de chaque jeu de Compulsion jusqu’ici : le cabaret d’ombres chinoises de Contrast, les sourires peints de We Happy Few et le Sud profond fait main de South of Midnight.',
        'Pour South of Midnight, le studio montréalais s’est inspiré du cinéma d’animation image par image pour donner à un monde numérique la texture d’un objet sculpté. Le jeu a remporté Games for Impact aux Game Awards en 2025, et son animation a été récompensée aux D.I.C.E. Awards.'
      ],
      credit: 'Photo : Video Games Chronicle, autorisation à confirmer'
    },
    shao: {
      role: 'Écriture et conception narrative', studio: 'Indépendant',
      bio: [
        'Karrie Shirou Shao a dirigé l’écriture et la conception narrative de Pacific Drive, un jeu de survie mettant en scène une vieille familiale, une zone interdite du nord-ouest du Pacifique et les voix qui parlent à sa radio. Le scénario a été finaliste au prix Nebula pour l’écriture de jeu.',
        'Shao a été parmi les premières personnes à écrire et à produire League of Legends, fait partie des talents BAFTA Breakthrough et a animé la remise des prix de l’Independent Games Festival en 2026. Elle a depuis écrit pour le prochain jeu de Warren Spector.'
      ],
      credit: 'Photo : karries.carrd.co, autorisation à confirmer'
    }
  };
  for (const g of window.GUESTS || []) {
    const f = FR[g.id];
    if (!f) continue;
    if (f.role) g.role = f.role;
    if (f.studio) g.studio = f.studio;
    if (f.bio) g.bio = f.bio;
    if (f.siteLabel && g.site) g.site.label = f.siteLabel;
    if (f.credit && g.credit) g.credit.text = f.credit;
  }
})();
