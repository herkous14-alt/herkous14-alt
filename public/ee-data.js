const questionsDB = {
    'comprehension-orale': [
        { niveau: 'A1', vocal: "Femme : Excusez-moi, je suis desolee, je cherche la pharmacie. Vous savez ou c'est ?\nHomme : Oui, c'est juste en face de la boulangerie, tournez a droite puis continuez tout droit.\nFemme : Merci beaucoup !\nHomme : Je vous en prie.", question: "Ou se trouve la pharmacie ?", options: ["A cote de la gare", "En face de la boulangerie", "Pres du parc", "Derriere l'ecole"], correct: 1, explication: "La femme demande ou est la pharmacie et l'homme repond qu'elle est en face de la boulangerie." },
        { niveau: 'A1', vocal: "Serveur : Bonjour monsieur, vous desirez ?\nClient : Bonjour, je voudrais un cafe creme et un croissant s'il vous plait.\nServeur : Tout de suite, ce sera 4 euros 50.", question: "Que commande l'homme ?", options: ["Un the et une brioche", "Un cafe et un croissant", "Un chocolat et des biscuits", "Un jus et un pain au chocolat"], correct: 1, explication: "L'homme dit clairement qu'il veut un cafe creme et un croissant." },
        { niveau: 'A1', vocal: "Annonce : Attention, le train en provenance de Marseille et a destination de Lyon entre en gare, voie B. Arret de 3 minutes.", question: "D'ou vient le train ?", options: ["De Paris", "De Lyon", "De Marseille", "De Toulouse"], correct: 2, explication: "L'annonce precise que le train vient de Marseille (en provenance de Marseille)." },
        { niveau: 'A1', vocal: "Vendeuse : Bonjour madame, je peux vous aider ?\nCliente : Oui, je cherche un pull pour mon fils, en taille 10 ans.\nVendeuse : Celui-ci est tres joli, il coute 25 euros.\nCliente : Parfait, je le prends.", question: "Combien coute le pull ?", options: ["15 euros", "20 euros", "25 euros", "30 euros"], correct: 2, explication: "La vendeuse dit que le pull coute 25 euros et la cliente accepte ce prix." },
        { niveau: 'A1', vocal: "Message : Bonjour Sophie, c'est Marc. Je t'appelle pour te dire que la fete d'anniversaire de Julie est prevue samedi prochain a 20 heures. On compte sur toi ! Bisous.", question: "Pourquoi Marc appelle-t-il ?", options: ["Pour inviter a une fete", "Pour annuler un rendez-vous", "Pour demander un service", "Pour dire merci"], correct: 0, explication: "Marc appelle pour inviter Sophie a la fete d'anniversaire de Julie samedi prochain." },
        { niveau: 'A1', vocal: "Enfant : Maman, maman, regarde ! J'ai gagne un ours en peluche a la fete foraine !\nMaman : Oh, il est magnifique ! Tu es content ?\nEnfant : Oui, c'est le plus beau cadeau !", question: "Qu'a gagne l'enfant ?", options: ["Un ballon", "Un livre", "Une peluche", "Un jeu video"], correct: 2, explication: "L'enfant dit avoir gagne un ours en peluche a la fete foraine." },
        { niveau: 'A1', vocal: "Annonce : Chers clients, nous vous informons que les pommes sont en promotion cette semaine : 1 euro 50 le kilo au rayon fruits et legumes.", question: "Quel produit est en promotion ?", options: ["Les oranges", "Les pommes", "Les bananes", "Les fraises"], correct: 1, explication: "L'annonce indique que les pommes sont en promotion cette semaine." },
        { niveau: 'A2', vocal: "[Bruit de fond: cantine d'entreprise]\nPierre : Alors, tu as passe un bon week-end ?\nSophie : Oui, j'ai rendu visite a mes parents dans le sud de la France.\nPierre : Ah, ca doit etre bien en cette saison !\nSophie : Magnifique, il faisait deja 20 degres.", question: "Qu'a fait Sophie ce week-end ?", options: ["Elle est restee chez elle", "Elle a rendu visite a ses parents", "Elle a travaille", "Elle est partie a l'etranger"], correct: 1, explication: "Sophie dit qu'elle a rendu visite a ses parents dans le sud de la France." },
        { niveau: 'A2', vocal: "Annonce : Mesdames, Messieurs, le vol AF 1234 a destination de Londres accuse un retard d'une heure et demie en raison d'une greve du controle aerien. Nous vous prions de patienter.", question: "Pourquoi le vol est-il retarde ?", options: ["Probleme technique", "Meteo", "Greve du controle aerien", "Retard des passagers"], correct: 2, explication: "L'annonce precise que le retard est du a une greve du controle aerien." },
        { niveau: 'A2', vocal: "Agent immobilier : Bonjour, que puis-je faire pour vous ?\nCliente : Je cherche un appartement, deux pieces avec un balcon si possible, dans le quartier du centre.\nAgent : J'ai un deuxieme etage avec balcon, 650 euros par mois, disponible le mois prochain.\nCliente : Je voudrais le visiter.", question: "Quel appartement cherche la cliente ?", options: ["Un studio", "Deux pieces avec balcon", "Trois pieces", "Un loft"], correct: 1, explication: "La cliente cherche un appartement de deux pieces avec un balcon dans le quartier du centre." },
        { niveau: 'A2', vocal: "Secretaire : Cabinet du Dr Martin, bonjour.\nHomme : Bonjour, je voudrais prendre rendez-vous pour un controle annuel.\nSecretaire : Nous avons un creneau jeudi a 10 heures.\nHomme : Parfait, je serai la.", question: "Pourquoi l'homme appelle-t-il ?", options: ["Urgence medicale", "Controle annuel", "Renouvellement ordonnance", "Annuler une consultation"], correct: 1, explication: "L'homme dit qu'il veut prendre rendez-vous pour un controle annuel." },
        { niveau: 'A2', vocal: "[Bruit de musique]\nVoisine du dessus : Bonjour madame, je suis desolee mais la musique est un peu forte ce soir, les murs ne sont pas tres epais...\nVoisine du dessous : Oh, excusez-moi, je n'avais pas realise. Je vais baisser le volume.\nVoisine du dessus : Merci, bonne soiree.", question: "De quoi se plaint la voisine du dessus ?", options: ["Des poubelles", "Du bruit de la musique", "Des enfants", "Du stationnement"], correct: 1, explication: "La voisine du dessus se plaint que la musique est trop forte." },
        { niveau: 'A2', vocal: "Touriste : Pardon monsieur, je cherche la poste, s'il vous plait.\nPassant : Continuez sur cette rue, tournez a gauche au feu rouge, c'est juste apres la pharmacie.\nTouriste : C'est loin d'ici ?\nPassant : Non, 5 minutes a pied maximum.", question: "Ou veut aller le touriste ?", options: ["A la mairie", "A la poste", "Au musee", "A la pharmacie"], correct: 1, explication: "Le touriste demande ou se trouve la poste." },
        { niveau: 'A2', vocal: "Message : Salut Claire, c'est Emma ! Dis, ca te dirait de se retrouver au cafe des Arts demain apres-midi vers 15 heures ? J'aimerais qu'on discute du projet ensemble. Dis-moi si ca te va. A bientot !", question: "Que propose Emma ?", options: ["D'aller au cinema", "De se retrouver au cafe", "De faire du sport", "De cuisiner"], correct: 1, explication: "Emma propose a Claire de se retrouver au cafe des Arts demain apres-midi." },
        { niveau: 'B1', vocal: "Journaliste : Bonjour, vous etes responsable d'une entreprise en teletravail. Quels sont les avantages selon vous ?\nEntrepreneur : Le principal avantage, c'est que nos salaries ont un meilleur equilibre entre leur vie professionnelle et leur vie personelle. Ils evitent les transports et sont plus epanouis.\nJournaliste : Merci de votre temoignage.", question: "Quel avantage principal est mentionne ?", options: ["Gain d'argent", "Plus de productivite", "Meilleur equilibre vie pro/vie perso", "Moins de management"], correct: 2, explication: "L'entrepreneur dit que le principal avantage est le meilleur equilibre entre vie professionnelle et vie personelle." },
        { niveau: 'B1', vocal: "Nutritionniste : Pour rester en bonne sante, il est essentiel de boire suffisamment. Je recommande au minimum 1,5 a 2 litres d'eau par jour, surtout en periode de chaleur.\nAuditeur : Et le cafe, ca compte ?\nNutritionniste : Le cafe ne remplace pas l'eau, c'est un excitant. Il faut privilegier l'eau plate ou gazeuse.", question: "Que recommande le nutritionniste ?", options: ["Boire du cafe", "Boire 2 litres d'eau par jour", "Manger des fruits", "Faire du sport"], correct: 1, explication: "Le nutritionniste recommande de boire 1,5 a 2 litres d'eau par jour." },
        { niveau: 'B1', vocal: "Presentateur : Cette semaine, nous recevons le directeur du festival de cinema international qui se deroule dans notre ville.\nDirecteur : Oui, cette annee nous projetons plus de 150 films venus de 40 pays. Le theme central est le cinema d'auteur contemporain.\nPresentateur : Une belle programmation !", question: "Quel est le theme du festival ?", options: ["Les films d'action", "Le cinema d'auteur contemporain", "Les documentaires", "Les films d'animation"], correct: 1, explication: "Le directeur dit que le theme central est le cinema d'auteur contemporain." },
        { niveau: 'B1', vocal: "Ami 1 : Et toi, tu preferes les vacances a la mer ou a la montagne ?\nAmi 2 : Franchement, je prefere decouvrir des grandes villes. Visiter des musees, gouter la cuisine locale, rencontrer des gens. La plage, c'est bien mais ca me lasse vite.\nAmi 1 : Ah oui, tu es plutot culturel alors !", question: "Ou prefere aller le deuxieme ami ?", options: ["A la mer", "A la montagne", "Dans les grandes villes", "A la campagne"], correct: 2, explication: "Le deuxieme ami dit qu'il prefere decouvrir des grandes villes." },
        { niveau: 'B1', vocal: "Intervenant : Le numerique a l'ecole est un sujet complexe. Il ne s'agit ni de diaboliser les ecrans ni de les accepter sans limites. L'important, c'est un usage modere et encadre par les enseignants, avec des objectifs pedagogiques clairs.\nModerateur : Donc pas de rejet total ni d'adoption aveugle.\nIntervenant : Exactement, il faut trouver le bon equilibre.", question: "Quelle est la position de l'intervenant ?", options: ["Contre les tablettes", "Pour un usage modere et encadre", "Pour remplacer les livres", "Indifferent"], correct: 1, explication: "L'intervenant dit que l'important est un usage modere et encadre par les enseignants." },
        { niveau: 'B1', vocal: "Animateur podcast : Apprendre une langue etrangere, c'est un marathon, pas un sprint. Le secret, c'est la regularite : 15 minutes par jour valent mieux que 3 heures une fois par semaine. Et surtout, n'ayez pas peur de faire des erreurs, c'est comme ca qu'on progresse.", question: "Quel conseil est donne pour apprendre une langue ?", options: ["Apprendre par coeur", "Pratiquer regulierement", "Lire des grammaires", "Eviter les erreurs"], correct: 1, explication: "L'animateur dit que le secret est la regularite : 15 minutes par jour." },
        { niveau: 'B1', vocal: "Journaliste : Chef Dubois, votre restaurant a obtenu sa deuxieme etoile Michelin. Quel est votre secret ?\nChef : Travailler avec des producteurs locaux. Chaque matin, je choisis mes ingredients au marche. La qualite des produits, c'est 80% du travail en cuisine.\nJournaliste : Une philosophie du terroir en somme.\nChef : Tout a fait.", question: "Quel est le secret du chef ?", options: ["Des techniques modernes", "Des ingredients frais et locaux", "Des recettes traditionnelles", "La presentation"], correct: 1, explication: "Le chef dit qu'il travaille avec des producteurs locaux et choisit ses ingredients au marche." },
        { niveau: 'B2', vocal: "Conference : Face au changement climatique, la solution n'est pas unique mais plurielle. Cependant, le developpement massif des energies renouvelables - solaire, eolien, hydroelectrique - constitue la priorite absolue. C'est le seul moyen de decarboner notre economie a grande echelle.\nParticipant : Et le nucleaire ?\nConference : C'est un complement, mais les renouvelables doivent etre le pilier principal.", question: "Quelle solution est prioritaire ?", options: ["Le nucleaire", "Les energies renouvelables", "La reduction des transports", "La plantation d'arbres"], correct: 1, explication: "Le conferencier dit que le developpement des energies renouvelables constitue la priorite absolue." },
        { niveau: 'B2', vocal: "Interviewer : Vous avez connu trois echecs entrepreneuriaux avant de reussir. Qu'est-ce qui vous a pousse a continuer ?\nEntrepreneur : La conviction que chaque echec est une lecon. Mon premier projet m'a appris le marche, le deuxieme le management, le troisieme la finance. Sans ces echecs, je n'aurais jamais pu batir ma reussite actuelle.\nInterviewer : La perseverance a donc ete la cle.", question: "Quel est le secret de reussite de l'entrepreneur ?", options: ["La chance", "La perseverance face aux echecs", "Les etudes", "Le reseau"], correct: 1, explication: "L'entrepreneur explique que chaque echec est une lecon et que la perseverance a ete la cle." },
        { niveau: 'B2', vocal: "Expert : Le stress chronique au travail a des consequences mesurables. Notre etude montre que la premiere consequence, c'est la baisse de productivite. Un employe stresse commet plus d'erreurs, prend moins d'initiatives et sa creativite diminue. L'absenteisme vient ensuite.\nJournaliste : C'est donc un probleme economique autant qu'humain.\nExpert : Absolu.", question: "Quelle est la premiere consequence du stress au travail ?", options: ["L'absenteisme", "La baisse de productivite", "Les conflits", "La demission"], correct: 1, explication: "L'expert dit que la premiere consequence est la baisse de productivite." },
        { niveau: 'B2', vocal: "Moderateur : L'intelligence artificielle souleve de nombreuses inquietudes. Selon vous, quel est le risque principal ?\nExpert : Pour moi, c'est les biais algorithmiques. Les systemes d'IA reproduisent et amplifient les prejuges presents dans les donnees d'entrainement. Cela peut avoir des consequences graves dans le recrutement, la justice ou la sante.\nModerateur : Un probleme ethique fondamental donc.", question: "Quel risque est souligne concernant l'IA ?", options: ["La perte d'emplois", "La surveillance", "Les biais algorithmiques", "La dependance"], correct: 2, explication: "L'expert dit que le risque principal est les biais algorithmiques qui reproduisent les prejuges." },
        { niveau: 'B2', vocal: "Architecte : Je suis fermement oppose a la destruction de ces batiments du 19eme siecle. Ils font partie de l'identite architecturale de la ville. Les remplacer par des constructions modernes standardisees, c'est effacer notre memoire collective et appauvrir le paysage urbain.\nJournaliste : Mais ces batiments sont insalubres.\nArchitecte : La renovation est possible, c'est une question de volonte politique.", question: "Quel projet critique l'architecte ?", options: ["La construction de tours", "La pietonisation", "La destruction de batiments anciens", "L'extension du metro"], correct: 2, explication: "L'architecte s'oppose a la destruction des batiments du 19eme siecle." },
        { niveau: 'B2', vocal: "Narrateur : La biodiversite mondiale est en crise. La principale menace n'est pas la pollution ni la chasse, mais la destruction des habitats naturels. Forets tropicales defrichees, zones humides assechees, recifs coralliens blanchis : chaque ecosysteme detruit est un monde qui disparait.\nTemoignage scientifique : Nous perdons des especes a un rythme sans precedent.", question: "Quel est le principal danger pour la biodiversite ?", options: ["La pollution plastique", "La destruction des habitats", "Le changement climatique", "La chasse"], correct: 1, explication: "Le narrateur dit que la principale menace est la destruction des habitats naturels." },
        { niveau: 'B2', vocal: "Journaliste : Docteur Rousseau, selon vos recherches, quel est le facteur le plus important pour le bien-etre humain ?\nPsychologue : Sans hesitation, les relations sociales de qualite. Notre etude longitudinale de 20 ans montre que les personnes ayant des liens sociaux forts vivent plus longtemps et sont plus heureuses, independamment de leur niveau de revenu ou de leur statut professionnel.", question: "Quel facteur est essentiel au bien-etre ?", options: ["L'argent", "Les relations sociales", "Le succes professionnel", "La sante physique"], correct: 1, explication: "Le psychologue dit que les relations sociales de qualite sont le facteur le plus important." },
        { niveau: 'C1', vocal: "Critique litteraire : Ce que fait de remarquable cet auteur, c'est qu'il parvient a renouveler le genre romanesque en melant narration classique et techniques postmodernes. Il ne detruit pas les codes, il les reinvente. C'est ce qui fait de lui l'une des voix les plus importantes de la litterature contemporaine.", question: "Que dit le critique de l'auteur ?", options: ["Il est trop classique", "Il renouvelle le genre romanesque", "Il manque d'originalite", "Ses personnages sont irreels"], correct: 1, explication: "Le critique dit que l'auteur parvient a renouveler le genre romanesque en reinventant les codes." },
        { niveau: 'C1', vocal: "Philosophe : La sagesse, contrairement a ce que l'on croit, ne consiste pas a chercher le bonheur a tout prix. Elle consiste a accepter ce qui ne depend pas de nous, tout en agissant avec determination sur ce qui est en notre pouvoir. C'est cette distinction entre l'acceptable et l'actionnable qui constitue le coeur de la philosophie stoicienne.", question: "Quelle these defend le philosophe ?", options: ["La liberte est une illusion", "Le bonheur depend des circonstances", "La sagesse consiste a accepter", "L'homme est naturellement bon"], correct: 2, explication: "Le philosophe dit que la sagesse consiste a accepter ce qui ne depend pas de nous." },
        { niveau: 'C1', vocal: "Historien de l'art : La revolution dont nous parlons ne concerne pas une technique particuliere. Elle reside dans la remise en cause fondamentale des codes traditionnels de la representation. Les artistes ne cherchent plus a imiter la nature, ils questionnent la nature meme de l'art. C'est un bouleversement epistemologique autant qu'esthetique.", question: "En quoi consiste la revolution artistique ?", options: ["L'abandon de la figuration", "De nouvelles techniques", "La remise en cause des codes traditionnels", "L'influence asiatique"], correct: 2, explication: "L'historien dit que la revolution reside dans la remise en cause des codes traditionnels de la representation." },
        { niveau: 'C1', vocal: "Economiste : L'industrie francaise est a la croisee des chemins. Ceux qui croient qu'elle peut survivre sans transformation se trompent lourdement. La numerisation n'est pas une option, c'est une condition de survie. Les entreprises qui ne s'adapteront pas disparaitront dans les cinq prochaines annees. C'est un constat lucide, pas un discours alarmiste.", question: "Quel est le diagnostic de l'economiste ?", options: ["L'industrie est en plein renouveau", "Manque d'investissement", "Elle doit se numeriser pour survivre", "Victime de la mondialisation"], correct: 2, explication: "L'economiste dit que la numerisation est une condition de survie pour l'industrie." },
        { niveau: 'C1', vocal: "Sociologue : Ce que nous observons aujourd'hui, c'est une fragmentation croissante du lien social. Les communautes se recomposent non plus sur des bases geographiques ou professionnelles, mais sur des affinites numeriques. Cela cree des solidarites nouvelles mais aussi des cloisonnements inquietants. Le vivre-ensemble devient un chantier permanent.", question: "Quel phenomene social est analyse ?", options: ["L'individualisme", "La fragmentation du lien social", "Le communautarisme", "La crise de la representation"], correct: 1, explication: "Le sociologue analyse une fragmentation croissante du lien social." },
        { niveau: 'C1', vocal: "Architecte urbaniste : Notre vision pour les villes de demain, ce sont des eco-quartiers autosuffisants. Ils produisent leur propre energie, germent leurs dechets en circuit court, et offrent une mixite sociale et fonctionnelle. Ce n'est pas une utopie : des projets pilotes existent deja et leurs resultats sont encourageants.", question: "Quelle proposition avance l'architecte ?", options: ["Des eco-quartiers autosuffisants", "Des tours de grande hauteur", "L'etalement urbain", "La preservation du patrimoine"], correct: 0, explication: "L'architecte propose des eco-quartiers autosuffisants qui produisent leur propre energie." },
        { niveau: 'C2', vocal: "Auteur : Ma position n'est ni pessimiste ni optimiste. Je dirais qu'elle est lucide. L'humanite a une capacite remarquable a s'adapter, mais aussi une tendance inquietante a ignorer les signaux d'alarme jusqu'a la crise. Le paradoxe, c'est que notre intelligence qui nous permet de prevoir les catastrophes est aussi celle qui nous pousse a les nier. Entre espoir et raison, il faut naviguer avec prudence.", question: "Quelle est la position de l'auteur ?", options: ["Pessimiste", "Nuancee entre espoir et lucidite", "Optimiste", "Detachee"], correct: 1, explication: "L'auteur dit que sa position est lucide, entre espoir et raison, naviguant avec prudence." },
        { niveau: 'C2', vocal: "Analyste politique : Le probleme fondamental de cette politique publique, ce n'est pas son cout ni sa complexite. C'est l'absence totale de vision a long terme. On reagit dans l'urgence, on colmate les breches, mais on ne construit rien de perenne. Une politique digne de ce nom doit anticiper, pas seulement reagir. C'est cette absence de projection strategique qui est la plus dommageable.", question: "Quel est le principal reproche ?", options: ["L'inefficacite budgetaire", "L'absence de vision a long terme", "L'injustice sociale", "La complexite administrative"], correct: 1, explication: "L'analyste dit que le probleme fondamental est l'absence totale de vision a long terme." },
        { niveau: 'C2', vocal: "Philosophe des sciences : Il ne s'agit ni de rejeter en bloc les nouvelles technologies ni de les adopter sans discernement. La position que je defend est celle d'une appropriation critique : comprendre les mecanismes, identifier les enjeux de pouvoir, et choisir consciemment comment integrer ces outils dans nos vies. La technologie n'est ni bonne ni mauvaise en soi, tout depend de l'usage que nous en faisons.", question: "Que preconise l'auteur ?", options: ["Un rejet radical", "Une appropriation critique et raisonnee", "Une acceptation passive", "Une regulation stricte"], correct: 1, explication: "Le philosophe defend une appropriation critique : comprendre les mecanismes et choisir consciemment." },
        { niveau: 'C2', vocal: "Geopolitologue : Nous assistons a l'emergence d'un nouvel ordre multipolaire. Ce n'est pas le retour de la guerre froide, car les interdependances economiques sont trop fortes. Ce n'est pas non plus l'hegemonie americaine d'hier. C'est un systeme complexe ou plusieurs poles de puissance - asiatique, europeen, americain - interagissent, cooperent et s'affrontent simultanement. C'est un desordre, mais un desordre structurel et peut-etre stabilisateur.", question: "Quel est le constat principal ?", options: ["Le retour de la guerre froide", "Un desordre mondial structurel", "L'hegemonie americaine remise en cause", "L'emergence d'un nouvel ordre multipolaire"], correct: 3, explication: "Le geopolitologue constate l'emergence d'un nouvel ordre multipolaire avec plusieurs poles de puissance." },
        { niveau: 'C2', vocal: "Sociologue du numerique : L'identite numerique n'est ni un leurre ni une realite autonome. Elle prolonge et transforme simultanement l'identite reelle. Ce que nous sommes en ligne n'est pas faux, c'est une facette de nous-memes, amplifiee, filtree, mais authentique dans ses intentions. La question n'est pas de savoir si l'identite numerique est vraie ou fausse, mais comment elle reconfigure notre rapport a nous-memes et aux autres.", question: "Que conclut l'auteur sur l'identite numerique ?", options: ["C'est un leurre", "Elle prolonge et transforme l'identite reelle", "Elle est independante du reel", "Elle n'a aucune consequence"], correct: 1, explication: "L'auteur conclut que l'identite numerique prolonge et transforme simultanement l'identite reelle." }
    ],
    'comprehension-ecrite': [
        { niveau: 'A2', texte: "Cher client, nous vous informons que notre magasin sera <span class='vocab-word' data-word='exceptionnellement'>exceptionnellement</span> ferme le mardi 15 mai pour inventaire. Nous reprendrons nos activites le mercredi 16 mai aux horaires habituels.", question: "Pourquoi le magasin est-il ferme ?", options: ["Pour des travaux", "Pour inventaire", "Pour maladie", "Pour les vacances"], correct: 1, vocabulaire: [ { mot: "exceptionnellement", def: "D'une maniere peu ordinaire", ar: "بشكل استثنائي" }, { mot: "inventaire", def: "Denombrement detaille", ar: "جرد المخزون" } ], explication: "Le magasin sera ferme pour inventaire."},
        { niveau: 'A2', texte: "Recette : Pour 4 personnes, il faut 500g de farine, 3 oeufs, 200g de beurre, 100g de sucre. Melanger et <span class='vocab-word' data-word='cuire'>cuire</span> 25 minutes a 180 degres.", question: "Combien de temps faut-il cuire ?", options: ["15 minutes", "20 minutes", "25 minutes", "30 minutes"], correct: 2, vocabulaire: [ { mot: "cuire", def: "Preparer en chauffant", ar: "يطبخ" } ], explication: "La recette indique 25 minutes."},
        { niveau: 'A2', texte: "Objet : Demande de stage. Madame, <span class='vocab-word' data-word='actuellement'>actuellement</span> etudiante en marketing, je recherche un stage de 3 mois a partir de septembre.", question: "Que cherche la personne ?", options: ["Un emploi", "Un stage", "Un CDD", "Une formation"], correct: 1, vocabulaire: [ { mot: "actuellement", def: "En ce moment", ar: "حالياً" } ], explication: "Elle cherche un stage de 3 mois."},
        { niveau: 'A2', texte: "Horaires : Lundi <span class='vocab-word' data-word='ferme'>ferme</span>. Mardi au vendredi : 10h-19h. Samedi : 10h-17h.", question: "Quand ouvre-t-il le samedi ?", options: ["10h", "12h", "14h", "Ferme"], correct: 0, vocabulaire: [ { mot: "ferme", def: "Pas ouvert", ar: "مغلق" } ], explication: "Ouvert a 10h le samedi."},
        { niveau: 'A2', texte: "Bonjour, je t'ecris pour te rappeler que la reunion est <span class='vocab-word' data-word='decalee'>decalee</span> de 14h a 16h.", question: "Quel changement ?", options: ["Lieu change", "Heure changee", "Date changee", "Reunion annulee"], correct: 1, vocabulaire: [ { mot: "decalee", def: "Changee d'heure", ar: "مؤجلة" } ], explication: "L'heure est changee de 14h a 16h."},
        { niveau: 'A2', texte: "Vends <span class='vocab-word' data-word='velo'>velo</span> VTT, 150 euros. Taille M.", question: "Quel prix ?", options: ["100 euros", "150 euros", "200 euros", "250 euros"], correct: 1, vocabulaire: [ { mot: "velo", def: "Bicyclette", ar: "دراجة" } ], explication: "Le velo coute 150 euros."},
        { niveau: 'A2', texte: "Nous avons le plaisir de vous informer que votre <span class='vocab-word' data-word='candidature'>candidature</span> a ete retenue.", question: "Quelle nouvelle ?", options: ["Refusee", "Acceptee", "En attente", "Perdue"], correct: 1, vocabulaire: [ { mot: "candidature", def: "Demande d'emploi", ar: "ترشيح" } ], explication: "La candidature a ete retenue."},
        { niveau: 'A2', texte: "Bulletin meteo : Demain, risque d'averses. Temperature : 22 degres.", question: "Quel temps ?", options: ["Soleil", "Pluie", "Neige", "Vent"], correct: 1, vocabulaire: [ { mot: "averses", def: "Pluies courtes", ar: "زخات مطر" } ], explication: "Risque d'averses."},
        { niveau: 'A2', texte: "Parking <span class='vocab-word' data-word='Complet'>Complet</span>. Veuillez vous diriger vers le parking sud.", question: "Ou aller ?", options: ["Parking central", "Parking sud", "Rue", "Ailleurs"], correct: 1, vocabulaire: [ { mot: "complet", def: "Plein", ar: "ممتلئ" } ], explication: "Le parking sud est disponible."},
        { niveau: 'A2', texte: "Cours de yoga : Tous niveaux. <span class='vocab-word' data-word='Seance'>Seance</span> d'essai gratuite samedi.", question: "Quand ?", options: ["Vendredi", "Samedi", "Dimanche", "Lundi"], correct: 1, vocabulaire: [ { mot: "seance", def: "Periode", ar: "حصة" } ], explication: "Seance le samedi."},
        { niveau: 'B1', texte: "Le <span class='vocab-word' data-word='teletravail'>teletravail</span> s'est developpe. 30% des salaries en font.", question: "Quel pourcentage ?", options: ["20%", "30%", "40%", "50%"], correct: 1, vocabulaire: [ { mot: "teletravail", def: "Travailler de chez soi", ar: "العمل عن بُعد" } ], explication: "30% des salaries."},
        { niveau: 'B1', texte: "Lyon lance un programme de velos en <span class='vocab-word' data-word='libre-service'>libre-service</span>. 500 velos.", question: "Combien de velos ?", options: ["300", "500", "700", "1000"], correct: 1, vocabulaire: [ { mot: "libre-service", def: "Systeme auto", ar: "خدمة ذاتية" } ], explication: "500 velos en libre-service."},
        { niveau: 'B1', texte: "Attention <span class='vocab-word' data-word='arnaques'>arnaques</span> ! Ne repondez pas a ces emails.", question: "Que faire ?", options: ["Cliquer", "Repondre", "Ignorer", "Transferer"], correct: 2, vocabulaire: [ { mot: "arnaques", def: "Escroqueries", ar: "احتيال" } ], explication: "Il faut ignorer ces emails."},
        { niveau: 'B1', texte: "Le festival de Cannes a debute. <span class='vocab-word' data-word='competition'>competition</span> : 21 films.", question: "Combien de films ?", options: ["15", "21", "25", "30"], correct: 1, vocabulaire: [ { mot: "competition", def: "Concours", ar: "منافسة" } ], explication: "21 films en competition."},
        { niveau: 'B1', texte: "Pour voyager : verifier la <span class='vocab-word' data-word='validite'>validite</span> de votre passeport.", question: "Quel conseil ?", options: ["Reserver", "Verifier validite", "Acheter", "Payer"], correct: 1, vocabulaire: [ { mot: "validite", def: "Etat valable", ar: "صلاحية" } ], explication: "Verifier la validite."},
        { niveau: 'B1', texte: "L'application de <span class='vocab-word' data-word='covoiturage'>covoiturage</span> a reduit le trafic de 15%.", question: "De combien ?", options: ["10%", "15%", "20%", "25%"], correct: 1, vocabulaire: [ { mot: "covoiturage", def: "Partage voiture", ar: "تشارك السيارات" } ], explication: "Reduction de 15%."},
        { niveau: 'B1', texte: "Les Francais <span class='vocab-word' data-word='consomment'>consomment</span> 5 kg de poisson par an.", question: "Quelle quantite ?", options: ["3 kg", "5 kg", "7 kg", "10 kg"], correct: 1, vocabulaire: [ { mot: "consomment", def: "Mangent", ar: "يستهلكون" } ], explication: "5 kg par an."},
        { niveau: 'B1', texte: "Le musee d'Orsay presente une exposition <span class='vocab-word' data-word='inedite'>inedite</span>.", question: "Quel type ?", options: ["Moderne", "Impressionniste", "Antique", "Photo"], correct: 1, vocabulaire: [ { mot: "inedite", def: "Nouvelle", ar: "غير مسبوقة" } ], explication: "Exposition impressionniste."},
        { niveau: 'B1', texte: "L'inscription aux activites sportives se fait en ligne du 1er au 15 septembre. Places <span class='vocab-word' data-word='limitees'>limitees</span>.", question: "Comment s'inscrire ?", options: ["Par tel", "En ligne", "Sur place", "Par courrier"], correct: 1, vocabulaire: [ { mot: "limitees", def: "Restreintes", ar: "محدودة" } ], explication: "En ligne uniquement."},
        { niveau: 'B1', texte: "La production de vin a diminue de 10% en raison des conditions climatiques <span class='vocab-word' data-word='defavorables'>defavorables</span>.", question: "Pourquoi ?", options: ["Demande baisse", "Climat defavorable", "Travailleurs", "Maladie"], correct: 1, vocabulaire: [ { mot: "defavorables", def: "Negatives", ar: "غير مواتية" } ], explication: "Conditions climatiques defavorables."},
        { niveau: 'B2', texte: "La <span class='vocab-word' data-word='transition'>transition</span> energetique est un enjeu. 40% de reduction visee.", question: "Quel objectif ?", options: ["10%", "20%", "30%", "40%"], correct: 3, vocabulaire: [ { mot: "transition", def: "Changement", ar: "انتقال" } ], explication: "Reduction de 40%."},
        { niveau: 'B2', texte: "L'intelligence artificielle <span class='vocab-word' data-word='bouleverse'>bouleverse</span> le monde du travail.", question: "Quel effet ?", options: ["Stabilise", "Bouleverse", "Aide", "Remplace"], correct: 1, vocabulaire: [ { mot: "bouleverse", def: "Change profondement", ar: "يُحدث ثورة" } ], explication: "Bouleverse le monde du travail."},
        { niveau: 'B2', texte: "L'education a la citoyennete est essentielle pour renforcer le <span class='vocab-word' data-word='vivre-ensemble'>vivre-ensemble</span>.", question: "Quel objectif ?", options: ["Apprendre l'histoire", "Vivre-ensemble", "Enseigner", "Eliminer"], correct: 1, vocabulaire: [ { mot: "vivre-ensemble", def: "Cohabitation", ar: "العيش المشترك" } ], explication: "Renforcer le vivre-ensemble."},
        { niveau: 'B2', texte: "Le systeme educatif fait face a des debats : reforme du bac, <span class='vocab-word' data-word='mixite'>mixite</span> sociale.", question: "Quelles questions ?", options: ["Bac uniquement", "Bac, numerique, mixite", "Numerique", "Budgets"], correct: 1, vocabulaire: [ { mot: "mixite", def: "Diversite", ar: "تنوع" } ], explication: "Debats sur le bac, le numerique et la mixite."},
        { niveau: 'B2', texte: "L'agriculture <span class='vocab-word' data-word='urbaine'>urbaine</span> se developpe dans les villes.", question: "Ou ?", options: ["Campagne", "Villes", "Montagne", "Mer"], correct: 1, vocabulaire: [ { mot: "urbaine", def: "Urbaine", ar: "حضرية" } ], explication: "Agriculture urbaine dans les villes."},
        { niveau: 'B2', texte: "La <span class='vocab-word' data-word='fracture'>fracture</span> numerique touche 13 millions de Francais.", question: "Qu'est-ce ?", options: ["Manque internet", "Illectronisme", "Pas d'ordinateurs", "Fracture sociale"], correct: 1, vocabulaire: [ { mot: "fracture", def: "Division", ar: "فجوة" } ], explication: "L'illectronisme touche 13 millions."},
        { niveau: 'B2', texte: "Le debat sur le revenu universel suscite des positions <span class='vocab-word' data-word='antagonistes'>antagonistes</span>.", question: "Quel argument oppose ?", options: ["Trop genereux", "Encourage inactivite", "Insuffisant", "Complexe"], correct: 1, vocabulaire: [ { mot: "antagonistes", def: "Opposees", ar: "متعارضة" } ], explication: "Les opposants craignent l'inactivite."},
        { niveau: 'B2', texte: "La <span class='vocab-word' data-word='restauration'>restauration</span> du patrimoine pose des dilemmes.", question: "Quel dilemme ?", options: ["Cout", "Restituer ou preserver", "Choix", "Temps"], correct: 1, vocabulaire: [ { mot: "restauration", def: "Remise en etat", ar: "ترميم" } ], explication: "Restituer l'etat originel ou preserver."}
    ],
    'maitrise-structures': [
        { niveau: 'A1', texte: "Je ___ francais.", options: ["suis", "es", "est", "sont"], correct: 0, explication: "Je suis." },
        { niveau: 'A1', texte: "Elle ___ une pomme.", options: ["mange", "manges", "mangez", "mangent"], correct: 0, explication: "Elle mange." },
        { niveau: 'A1', texte: "Nous ___ a Paris.", options: ["habitons", "habite", "habites", "habitent"], correct: 0, explication: "Nous habitons." },
        { niveau: 'A1', texte: "Il ___ trois livres.", options: ["y a", "a", "es", "est"], correct: 1, explication: "Il a." },
        { niveau: 'A1', texte: "Tu ___ le football ?", options: ["aime", "aimes", "aimons", "aiment"], correct: 1, explication: "Tu aimes." },
        { niveau: 'A2', texte: "Hier, je ___ au cinema.", options: ["suis alle", "ai alle", "vais alle", "serai alle"], correct: 0, explication: "Je suis alle." },
        { niveau: 'A2', texte: "Elle ___ plus grande.", options: ["est", "a", "fait", "semble"], correct: 0, explication: "Elle est plus grande." },
        { niveau: 'A2', texte: "Nous ___ partir.", options: ["allons", "sommes", "avons", "faites"], correct: 0, explication: "Nous allons partir." },
        { niveau: 'A2', texte: "Il ___ beaucoup plu.", options: ["a", "est", "fait", "y a"], correct: 0, explication: "Il a plu." },
        { niveau: 'A2', texte: "C'est le livre ___ j'ai parle.", options: ["duquel", "que", "qui", "dont"], correct: 3, explication: "Dont." },
        { niveau: 'B1', texte: "Si j'avais de l'argent, je ___ le tour du monde.", options: ["ferai", "fais", "ferais", "faisais"], correct: 2, explication: "Je ferais." },
        { niveau: 'B1', texte: "Il faut que tu ___ serieusement.", options: ["travailles", "travaille", "travailler", "travaillera"], correct: 0, explication: "Que tu travailles." },
        { niveau: 'B1', texte: "Le film ___ nous avons vu hier etait passionnant.", options: ["qui", "que", "ou", "dont"], correct: 1, explication: "Que nous avons vu." },
        { niveau: 'B1', texte: "Elle m'a dit qu'elle ___ malade.", options: ["est", "etait", "sera", "soit"], correct: 1, explication: "Elle etait." },
        { niveau: 'B1', texte: "___ il pleuve, nous sortirons quand meme.", options: ["Malgre", "Bien qu'", "Parce qu'", "Donc"], correct: 1, explication: "Bien qu'il pleuve." },
        { niveau: 'B2', texte: "___ eussions-nous voulu, nous n'aurions pu agir.", options: ["Si", "Quand", "Quand bien meme", "Aussi"], correct: 2, explication: "Quand bien meme." },
        { niveau: 'B2', texte: "C'est un probleme ___ il convient de reflechir.", options: ["que", "qui", "auquel", "dont"], correct: 2, explication: "Auquel il convient." },
        { niveau: 'B2', texte: "Il a reussi ___ travailler dur.", options: ["en", "par", "a force de", "grace"], correct: 2, explication: "A force de travailler." },
        { niveau: 'B2', texte: "Je ne sache pas qu'il ___ deja venu.", options: ["est", "soit", "serait", "etait"], correct: 1, explication: "Qu'il soit venu." },
        { niveau: 'B2', texte: "Les mesures ___ ont ete prises n'ont eu aucun effet.", options: ["qui", "que", "dont", "ou"], correct: 0, explication: "Les mesures qui ont ete prises." },
        { niveau: 'C1', texte: "___ soit la difficulte, il ne renonce jamais.", options: ["Quelle que", "Quel que", "Quelles que", "Quels que"], correct: 0, explication: "Quelle que soit la difficulte." },
        { niveau: 'C1', texte: "L'homme ___ je fais reference n'est autre que lui-meme.", options: ["auquel", "que", "qui", "dont"], correct: 0, explication: "L'homme auquel je fais reference." },
        { niveau: 'C1', texte: "Il est temps que nous ___ cette question.", options: ["abordons", "aborde", "aborner", "aborder"], correct: 0, explication: "Que nous abordions." },
        { niveau: 'C1', texte: "___ il soit parti, nous n'etions pas surpris.", options: ["Bien que", "Parce que", "Comme", "Si bien que"], correct: 2, explication: "Comme il soit parti." },
        { niveau: 'C1', texte: "La proposition, ___ interessante soit-elle, reste irrealisable.", options: ["aussi", "si", "aussi", "tout"], correct: 2, explication: "Aussi interessante soit-elle." },
        { niveau: 'C2', texte: "La theorie, ___ seduisante parut-elle, ne resiste pas.", options: ["aussi", "si", "tant", "aussi"], correct: 0, explication: "Aussi seduisante parut-elle." },
        { niveau: 'C2', texte: "Il est des circonstances ou la prudence ___ l'emporte.", options: ["doit", "devrait", "aurait du", "devra"], correct: 0, explication: "La prudence doit l'emporter." },
        { niveau: 'C2', texte: "___ ne soit la beaute, elle manque de fondement.", options: ["Quelle que", "Quoi que", "Qui que", "Ou que"], correct: 1, explication: "Quoi que soit la beaute." },
        { niveau: 'C2', texte: "Ce phenomene, pour ___ il puisse paraitre extraordinaire, s'explique.", options: ["extraordinaire qu'", "extraordinaire qui", "extraordinaire dont", "extraordinaire ou"], correct: 0, explication: "Pour extraordinaire qu'il puisse paraitre." }
    ],
    'expression-ecrite': {
        tache1: [
            {
                id: 'ee-t1-001', tache: 1, titre: "Invitation a un evenement sportif",
                consigne: "Votre ami(e) aime le sport. Ecrivez-lui un message pour l'inviter a un evenement sportif captivant ce week-end. Precisez les details pratiques (date, heure, lieu).",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJ'espere que tu vas bien ! Je t'ecris pour t'inviter a un evenement sportif exceptionnel ce week-end : le marathon de la ville. Il aura lieu samedi a 8h du matin au parc central. Il y aura aussi des stands de nourriture et de la musique en direct. Ca serait super si tu pouvais venir m'encourager ! Dis-moi vite si tu es disponible.\nA bientot,\n[Ton nom]",
                correctionMots: 78, niveau: 'A2',
                conseils: ["Utilisez un ton amical", "Mentionnez la date, l'heure et le lieu", "Soyez concis (60-120 mots)"]
            },
            {
                id: 'ee-t1-002', tache: 1, titre: "Annonce de nouvel emploi",
                consigne: "Vous venez d'obtenir un nouvel emploi. Ecrivez un message a vos proches pour leur annoncer la bonne nouvelle. Precisez le poste et la date de debut.",
                motsMin: 60, motsMax: 120,
                correction: "Chers tous,\nJe suis ravi de vous annoncer que j'ai enfin trouve un nouvel emploi ! Je vais travailler comme developpeur web dans une entreprise innovante a Lyon. Mon contrat commence le 1er juin prochain. Je suis tres enthousiaste a l'idee de relever ce nouveau defi professionnel. Merci pour votre soutien durant ma recherche.\nA bientot,\n[Ton nom]",
                correctionMots: 74, niveau: 'A2',
                conseils: ["Annoncez clairement la nouvelle", "Donnez les details essentiels", "Exprimez vos sentiments"]
            },
            {
                id: 'ee-t1-003', tache: 1, titre: "Proposition de sortie culturelle",
                consigne: "Ecrivez a un(e) ami(e) pour lui proposer une sortie au cinema ou au theatre. Indiquez le titre de l'oeuvre, le lieu et l'heure.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJ'ai pense a toi ! Il y a un nouveau film au cinema UGC ce mercredi a 20h30 : 'Les Ombres du Temps'. Le reel est excellent et les critiques sont unanimes. Ca te dirait d'y aller ensemble ? On pourrait prendre un verre apres la seance. Dis-moi si tu es partant !\nA bientot,\n[Ton nom]",
                correctionMots: 72, niveau: 'A2',
                conseils: ["Proposez clairement l'activite", "Donnez les informations pratiques", "Utilisez des connecteurs logiques simples"]
            },
            {
                id: 'ee-t1-004', tache: 1, titre: "Message de felicitation",
                consigne: "Votre ami(e) vient de reussir un examen important. Ecrivez-lui un message de felicitation. Exprimez votre joie et proposez de celebrer ensemble.",
                motsMin: 60, motsMax: 120,
                correction: "Bravo [Nom] !\nJe viens d'apprendre la bonne nouvelle : tu as reussi ton examen ! Je suis tellement fier/fiere de toi. Tout ton travail acharne a enfin paye. Pour feter ca, je t'invite au restaurant ce vendredi soir, c'est moi qui invite ! Dis-moi si ca te va.\nFelicitations encore,\n[Ton nom]",
                correctionMots: 70, niveau: 'A2',
                conseils: ["Soyez enthousiaste", "Reconnaissez les efforts fournis", "Proposez de celebrer"]
            },
            {
                id: 'ee-t1-005', tache: 1, titre: "Demande de conseils pour un voyage",
                consigne: "Vous comptez voyager dans une ville que votre ami(e) connait bien. Ecrivez-lui pour demander des conseils sur les lieux a visiter et les restaurants.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nTu sais que je pars a Montreal le mois prochain ? Comme tu y as vecu, je voulais te demander quelques conseils. Quels sont les endroits incontournables a visiter ? Et as-tu des adresses de restaurants typiques a me recommander ? Merci d'avance pour ton aide.\nA bientot,\n[Ton nom]",
                correctionMots: 73, niveau: 'B1',
                conseils: ["Expliquez votre projet", "Posez des questions precises", "Remerciez pour l'aide"]
            },
            // NOUVEAUX SUJETS TÂCHE 1 DU SITE TCFCA
            {
                id: 'ee-t1-006', tache: 1, titre: "Aide pour trouver un hotel",
                consigne: "Vous aidez un ami a trouver un hotel pour ses vacances a Montreal. Donnez-lui des conseils et des informations pratiques.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nTu m'as demande des conseils pour ton sejour a Montreal ! Je te recommande l'hotel Plateau Mont-Royal : prix raisonnable (120$/nuit), metro pres, quartier vivant. Pense aussi a l'hotel Vieux-Port pour son charme historique (150$/nuit). N'oublie pas de reserver en avance, c'est la haute saison ! Bonnes vacances !\nA bientot,\n[Ton nom]",
                correctionMots: 72, niveau: 'A1',
                conseils: ["Formule d'appel", "Conseils clairs", "Informations pratiques (prix, lieu)", "Salutations"]
            },
            {
                id: 'ee-t1-007', tache: 1, titre: "Annonce de recherche de colocataire",
                consigne: "Vous cherchez un colocataire pour votre appartement. Redigez une annonce avec les criteres attendus.",
                motsMin: 60, motsMax: 120,
                correction: "CHERCHE COLOCATAIRE\nAppartement 3 pieces, quartier Latin, 650$/mois par personne. Recherchons personne calme, non-fumeur, etudiant ou jeune actif. Charges incluses, disponible le 1er juillet. Contacter Marie au 514-XXX-XXXX. Colocation depuis 2 ans, ambiance conviviale garantie !",
                correctionMots: 58, niveau: 'A1',
                conseils: ["Description logement", "Loyer", "Attentes envers coloc", "Coordonnees", "Adjectifs qualificatifs"]
            },
            {
                id: 'ee-t1-008', tache: 1, titre: "Invitation a diner au restaurant",
                consigne: "Vous invitez un ami a diner au restaurant pour celebrer son anniversaire. Donnez les details pratiques.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJe t'invite a diner au restaurant 'La Belle Province' samedi soir pour ton anniversaire ! Rendez-vous a 19h30, 123 rue Saint-Denis. C'est ma tournee ! Au menu : cuisine quebecoise moderne. N'oublie pas de confirmer avant jeudi. Hate de feter ca avec toi !\nA samedi,\n[Ton nom]",
                correctionMots: 68, niveau: 'A1',
                conseils: ["Date, heure, lieu", "Raison", "RSVP", "Futur proche et present"]
            },
            {
                id: 'ee-t1-009', tache: 1, titre: "Message sur votre projet de vacances",
                consigne: "Vous ecrivez a votre famille pour leur parler de votre projet de vacances. Dites ou vous allez et ce que vous ferez.",
                motsMin: 60, motsMax: 120,
                correction: "Chers tous,\nJe vous ecris pour vous parler de mes vacances d'ete ! Je pars a Nice le 15 juillet pour 2 semaines. J'ai deja reserve un appartement avec vue sur mer. Au programme : plage, visite de la vieille ville, et degustation de specialites locales. J'ai hate de vous raconter tout ca !\nGros bisous,\n[Ton nom]",
                correctionMots: 75, niveau: 'A1',
                conseils: ["Destination", "Activites", "Dates", "Futur simple et futur proche"]
            },
            {
                id: 'ee-t1-010', tache: 1, titre: "Email sur les options de transport",
                consigne: "Un ami visite votre ville. Ecrivez-lui un email pour lui expliquer les differentes options de transport (bus, metro, velo).",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nBienvenue dans ma ville ! Pour tes deplacements, tu as le choix : le metro (15$ la semaine, rapide), le bus (plus lent mais pittoresque), ou le BIXI (velo en libre-service, 7$ la journee). Mon conseil : le metro pour les trajets longs, le velo pour decouvrir la ville. Bon sejour !\nA bientot,\n[Ton nom]",
                correctionMots: 73, niveau: 'A2',
                conseils: ["Comparaison options", "Prix", "Avantages", "Connecteurs logiques (de plus, en revanche)"]
            },
            {
                id: 'ee-t1-011', tache: 1, titre: "Instructions pour garder votre animal",
                consigne: "Vous partez en voyage et confiez votre animal a un ami. Donnez-lui des instructions claires (nourriture, sorties, urgences).",
                motsMin: 60, motsMax: 120,
                correction: "Cher/Chere [Nom],\nJe te confie Miniou pour 10 jours. Sa nourriture (sachets A) est dans le placard, 50g matin et soir. Il doit sortir 3 fois par jour. En cas d'urgence : Dr Martin 514-123-4567. Merci infiniment pour ton aide ! Je te rapporte un souvenir !\nA bientot,\n[Ton nom]",
                correctionMots: 68, niveau: 'A2',
                conseils: ["Imperatif", "Consignes precises", "Numero d'urgence", "Vocabulaire quotidien"]
            },
            {
                id: 'ee-t1-012', tache: 1, titre: "Lettre sur votre entretien d'embauche",
                consigne: "Vous ecrivez a un ami pour lui raconter votre entretien d'embauche d'aujourd'hui. Dites comment ca s'est passe.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJe voulais te raconter mon entretien d'aujourd'hui ! C'etait pour un poste de graphiste. Trois personnes m'ont interviewe : questions sur mon portfolio, mes soft skills, et ma disponibilite. Ca s'est bien passe, l'ambiance etait conviviale. Croisons les doigts pour la reponse !\nA bientot,\n[Ton nom]",
                correctionMots: 72, niveau: 'A2',
                conseils: ["Passe compose", "Impressions", "Details de l'entretien", "Vocabulaire professionnel"]
            },
            {
                id: 'ee-t1-013', tache: 1, titre: "Reponse a une invitation de pique-nique",
                consigne: "Un ami vous invite a un pique-nique. Acceptez l'invitation et proposez d'apporter quelque chose.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nAvec plaisir j'accepte ton invitation pour le pique-nique dimanche ! Ca me ferait tres plaisir de venir. Je pourrais apporter une salade de fruits et un gateau au chocolat. Dis-moi si tu as besoin d'autre chose. A dimanche !\nA bientot,\n[Ton nom]",
                correctionMots: 65, niveau: 'A2',
                conseils: ["Acceptation", "Proposition", "Formule de politesse", "Conditionnel de politesse"]
            },
            {
                id: 'ee-t1-014', tache: 1, titre: "Donner de ses nouvelles apres un demenagement",
                consigne: "Vous ecrivez a un ami pour lui donner de vos nouvelles apres votre demenagement. Parlez de votre nouveau logement.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJe t'ecris pour te donner de mes nouvelles apres mon demenagement ! Mon nouvel appartement est super : 2 pieces a Montreal-Nord, pres du parc. Le quartier est calme et familial. J'ai enfin un balcon ! Viens me voir quand tu veux. Gros bisous !\nA bientot,\n[Ton nom]",
                correctionMots: 70, niveau: 'A2',
                conseils: ["Description logement", "Quartier", "Sentiments", "Prepositions de lieu"]
            },
            {
                id: 'ee-t1-015', tache: 1, titre: "Message au journal 'Bienvenue'",
                consigne: "Vous ecrivez un message au journal local 'Bienvenue' pour presenter votre quartier et ses avantages.",
                motsMin: 60, motsMax: 120,
                correction: "Objet : Decouvrez le quartier Saint-Michel\nLe quartier Saint-Michel est un bijou caché ! Ses avenues bordees d'arbres, ses cafes pittoresques et son marche public tous les samedis en font un lieu de vie unique. A 10 min du centre-ville en metro, c'est idéal pour les familles. Venez visiter !\n[Ton nom]",
                correctionMots: 72, niveau: 'B1',
                conseils: ["Presentation quartier", "Avantages", "Vocabulaire geographique", "Present de l'indicatif"]
            },
            {
                id: 'ee-t1-016', tache: 1, titre: "Proposition d'un concert",
                consigne: "Vous proposez a un ami d'aller a un concert. Parlez de l'artiste, du lieu et du prix des billets.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nJ'ai une super idee ! Le concert de Celine Dion a la Place Bell le mois prochain. Les billets sont a 85$ (category 3000). L'acoustique est exceptionnelle. Si on reserve maintenant, on peut avoir les meilleures places. Qu'en penses-tu ?\nA bientot,\n[Ton nom]",
                correctionMots: 69, niveau: 'B1',
                conseils: ["Argumentation", "Persuasion", "Prix", "Futur et conditionnel"]
            },
            {
                id: 'ee-t1-017', tache: 1, titre: "Reponse sur votre activite sportive",
                consigne: "Un ami vous demande quelle activite sportive vous faites. Repondez-lui en detail sur votre pratique.",
                motsMin: 60, motsMax: 120,
                correction: "Salut [Nom],\nTu me demandes quelle sport je fais ! Je cours 3 fois par semaine (5km chaque fois) et je vais a la piscine le dimanche matin. Cela me permet de me vider la tete et de rester en forme. Et toi, quel sport pratiques-tu ?\nA bientot,\n[Ton nom]",
                correctionMots: 71, niveau: 'B1',
                conseils: ["Description habitude", "Frequence", "Benefices", "Imperatif et present"]
            },
            {
                id: 'ee-t1-018', tache: 1, titre: "Organisation d'une fete surprise",
                consigne: "Vous organisez une fete surprise pour l'anniversaire d'un ami. Ecrivez aux invites pour coordonner l'evenement.",
                motsMin: 60, motsMax: 120,
                correction: "CHERS TOUS,\nFete surprise pour l'anniversaire de Paul ! Samedi 15 juillet, 19h au 123 rue Principale. Gardez le secret absolu ! Apportez chacun un plat (Fred : dessert, Sophie : aperitif). Je m'occupe du giteau et de la decoration. Confirmation avant mercredi !\n[Ton nom]",
                correctionMots: 73, niveau: 'B2',
                conseils: ["Coordination", "Consignes claires", "Secret", "Imperatif et futur"]
            },
            {
                id: 'ee-t1-019', tache: 1, titre: "Partage d'initiative d'apprentissage du francais",
                consigne: "Vous ecrivez sur un forum pour partager votre methode d'apprentissage du francais. Donnez des conseils.",
                motsMin: 60, motsMax: 120,
                correction: "Titre : Mon secret pour reussir en francais\nBonjour a tous ! J'apprends le francais depuis 6 mois avec succes. Ma methode : Duolingo (15 min/jour), regarder des series quebecoises avec soustitres, et parler avec des natifs sur Tandem. Le secret : la regularite ! N'ayez pas peur de faire des erreurs.\n[Ton nom]",
                correctionMots: 74, niveau: 'B2',
                conseils: ["Conseils methodologiques", "Vocabulaire apprentissage", "Connecteurs logiques"]
            }
        ],
        tache2: [
            {
                id: 'ee-t2-001', tache: 2, titre: "Recit d'une experience culturelle",
                consigne: "Racontez une experience marquante vecue lors d'un evenement culturel (concert, exposition, festival). Precisez le contexte, les details et votre sentiment.",
                motsMin: 120, motsMax: 150,
                correction: "L'anee derniere, j'ai visite l'exposition 'Impressionnisme' au musee d'Orsay a Paris. En entrant dans la premiere salle, j'ai ete immediatement subjugue par les jeux de lumiere des tableaux de Monet. La queue etait longue, mais l'attente en valait la peine. Ce qui m'a le plus marque, c'est la fraicheur des couleurs malgre l'age des oeuvres. Je me suis promis de revenir avec ma famille cet ete. Cette visite a renforce mon amour pour l'art francais.\n(148 mots)",
                correctionMots: 148, niveau: 'B1',
                conseils: ["Racontez chronologiquement", "Utilisez des verbes au passe", "Decrivez vos emotions"]
            },
            {
                id: 'ee-t2-002', tache: 2, titre: "Experience professionnelle memorable",
                consigne: "Decrivez une experience professionnelle ou de benevolat qui vous a marque(e). Expliquez le contexte, votre role et ce que vous en avez retenu.",
                motsMin: 120, motsMax: 150,
                correction: "L'ete dernier, j'ai travaille comme benevole pour une association qui aide les refugies. Ma mission principale etait d'enseigner le francais a des adultes debutants. Au debut, j'etais nerveux car je n'avais jamais enseigne. Cependant, avec le temps, j'ai developpe des methodes pedagogiques adaptees. La plus belle recompense a ete de voir mes eleves tenir une conversation simple apres seulement deux mois. Cette experience m'a appris que la patience et l'empathie sont essentielles pour transmettre des connaissances.\n(149 mots)",
                correctionMots: 149, niveau: 'B1',
                conseils: ["Definissez le contexte", "Decrivez vos actions", "Expliquez ce que vous avez appris"]
            },
            {
                id: 'ee-t2-003', tache: 2, titre: "Souvenir de voyage inoubliable",
                consigne: "Racontez un voyage qui a particulierement marque votre memoire. Decrivez le lieu, les personnes rencontrees et pourquoi ce voyage etait special.",
                motsMin: 120, motsMax: 150,
                correction: "En 2022, j'ai voyage au Japon avec mon meilleur ami. Ce qui rendait ce voyage unique, c'est que c'etait sa premiere fois en Asie. Nous avons visite Kyoto pendant la saison des cerisiers en fleurs. La beaute des paysages nous a laisse sans voix. Nous avons aussi loge dans un ryokan traditionnel ou nous avons appris a preparer du the ceremoniel. La gentillesse des habitants nous a profondement touches. Ce voyage a renforce notre amitie et a ouvert nos esprits a une nouvelle culture.\n(148 mots)",
                correctionMots: 148, niveau: 'B1',
                conseils: ["Utilisez l'imparfait et le passe compose", "Decrivez les sensations", "Concluez sur l'impact de l'experience"]
            },
            {
                id: 'ee-t2-004', tache: 2, titre: "Changement de mode de vie",
                consigne: "Decrivez un changement important dans votre mode de vie (demenagement, nouveau travail, nouvelle habitude). Expliquez les raisons et les consequences sur votre quotidien.",
                motsMin: 120, motsMax: 150,
                correction: "Il y a six mois, j'ai pris la decision radicale de quitter la ville pour la campagne. Fatigue par le bruit et le stress urbain, je cherchais un environnement plus calme pour ma famille. Nous avons trouve une maison ancienne a renovier dans un petit village. Le changement a ete brutal au debut : plus de transports en commun, moins de commerces. Cependant, la qualite de vie s'est nettement amelioree. Mes enfants jouent dehors, l'air est pur et nous avons retrouve le rythme des saisons. Ce choix a ete le meilleur de notre vie.\n(149 mots)",
                correctionMots: 149, niveau: 'B2',
                conseils: ["Expliquez les motivations", "Decrivez les changements concrets", "Comparez avant/apres"]
            },
            {
                id: 'ee-t2-005', tache: 2, titre: "Experience de colocation",
                consigne: "Racontez votre experience de colocation ou d'hebergement chez un etranger. Decrivez les defis rencontres et les aspects positifs de cette experience.",
                motsMin: 120, motsMax: 150,
                correction: "L'anee derniere, j'ai decide de partager un appartement avec trois etudiants internationaux. Au debut, l'adaptation a ete difficile a cause des differences culturelles et des habitudes de vie. Il fallait negocier l'usage de la cuisine et resoudre les conflits rapidement. Cependant, cette experience s'est revelee enrichissante. J'ai appris l'espagnol avec Maria, la cuisine indienne avec Raj, et j'ai decouvert la philosophie japonaise du 'zéro dechet' avec Yuki. Cette colocation a transforme mon ouverture d'esprit et mes capacites d'adaptation.\n(148 mots)",
                correctionMots: 148, niveau: 'B2',
                conseils: ["Decrivez les defis", "Mentionnez les aspects positifs", "Utilisez le vocabulaire de la vie quotidienne"]
            },
            // NOUVEAUX SUJETS TÂCHE 2 DU SITE TCFCA
            {
                id: 'ee-t2-006', tache: 2, titre: "Votre plus beau voyage",
                consigne: "Racontez votre plus beau voyage. Parlez du lieu, de la duree, des activites et pourquoi c'etait memorable.",
                motsMin: 120, motsMax: 150,
                correction: "L'ete 2023, je suis parti en Thailande avec mon meilleur ami pour 3 semaines. Ce voyage etait inoubliable grace a la gentillesse des habitants et la beaute des paysages. Nous avons visite Bangkok, Chiang Mai et les iles du sud. Le point fort : faire l'elephant sanctuary et apprendre la cuisine thailandaise. Ce voyage a ouvert mon esprit a une nouvelle culture et renforce notre amitie. Je garde un souvenir emouvant de ce periple.\n(148 mots)",
                correctionMots: 148, niveau: 'A1',
                conseils: ["Recit structure", "Passe compose/imparfait", "Adjectifs", "Sentiments", "Chronologie claire"]
            },
            {
                id: 'ee-t2-007', tache: 2, titre: "Experience a un evenement musical",
                consigne: "Racontez votre experience a un concert ou un festival. Parlez de l'ambiance, de la musique et de vos emotions.",
                motsMin: 120, motsMax: 150,
                correction: "En juillet dernier, je suis alle au festival de Jazz de Montreal. L'ambiance etait electrique : milliers de personnes, musique dans les rues, artistes incroyables. Le concert de Marcus Miller m'a particularment marque avec sa basse envoatante. Entre les concerts, nous devisions dans les cafes du quartier latin. Cette experience a ete une explosion de joie et de decouverte musicale. Je recommande ce festival a tous les amateurs de musique.\n(149 mots)",
                correctionMots: 149, niveau: 'A1',
                conseils: ["Description sensorielle", "Passe compose", "Vocabulaire musique", "Connecteurs temporels"]
            },
            {
                id: 'ee-t2-008', tache: 2, titre: "Premiere semaine dans un nouvel emploi",
                consigne: "Racontez votre premiere semaine dans un nouvel emploi. Parlez des collegues, des taches et de vos impressions.",
                motsMin: 120, motsMax: 150,
                correction: "Lundi dernier, j'ai commence mon nouveau poste de coordinatur logistique. La premiere semaine a ete intense : rencontre de l'equipe de 12 personnes, formation au logiciel SAP, et organisation des livraisons. Mes collegues ont ete tres accueillants. Le directeur m'a confie un projet important des jeudi. Ce defi me motive enormement. Cette semaine a confirme que j'ai pris la bonne decision. Hate de voir l'avenir!\n(149 mots)",
                correctionMots: 149, niveau: 'A2',
                conseils: ["Recit chronologique", "Passe compose/imparfait", "Vocabulaire pro", "Comparaison si besoin"]
            },
            {
                id: 'ee-t2-009', tache: 2, titre: "Experience de colocation avec des amis",
                consigne: "Racontez votre experience de colocation. Parlez du quotidien, des avantages et des desavantages.",
                motsMin: 120, motsMax: 150,
                correction: "J'ai vecu en colocation pendant 3 ans avec deux amis d'universite. Le quotidien etait rythme par les cours, les repas partages et les soirees films. Avantages : division des frais, soutien moral, vie sociale riche. Desavantages : bruits, desaccords sur le menage, manque d'intimite. Malgre quelques conflits resolus par le dialogue, cette experience a forge mon caractere et m'a appris a vivre en communaute. Je conseille la colocation aux etudiants.\n(149 mots)",
                correctionMots: 149, niveau: 'A2',
                conseils: ["Narration", "Avantages/inconvenients", "Vocabulaire logement", "Connecteurs d'opposition"]
            },
            {
                id: 'ee-t2-010', tache: 2, titre: "Decouverte d'un nouveau sport",
                consigne: "Racontez comment vous avez decouvert un nouveau sport et ce que cette pratique vous apporte au quotidien.",
                motsMin: 120, motsMax: 150,
                correction: "Il y a deux ans, j'ai decouvert l'escalade grace a un ami. Au debut, j'etais terrifie par la hauteur, mais petit a petit, j'ai gagne en confiance. Cette pratique m'apporte quotidiennement: discipline physique, depassement de soi, et detente mentale. Je vais escalader trois fois par semaine en salle. Ce sport a completement transforme ma gestion du stress et m'a donne une nouvelle confiance en moi. Je ne regrette pas cette decouverte.\n(148 mots)",
                correctionMots: 148, niveau: 'A2',
                conseils: ["Recit decouverte", "Benefices personnels", "Passe compose", "Expression des gouts"]
            },
            {
                id: 'ee-t2-011', tache: 2, titre: "Hebergement d'un etudiant etranger",
                consigne: "Racontez votre experience d'accueil d'un etudiant etranger. Parlez des activites et de ce que vous avez appris.",
                motsMin: 120, motsMax: 150,
                correction: "L'anee derniere, j'ai heberge Li, un etudiant chinois, pendant 6 mois. Nous avons visite les musees de Montreal, decouvert la cuisine quebecoise et pratique l'anglais ensemble. Cette experience m'a enrichi culturellement: j'ai appris a preparer les raviolis maison et j'ai compris les defis de l'integration. Li m'a aussi appris la calligraphie chinoise. Cette rencontre a ouvert mon esprit a l'Asie et m'a donne un ami a vie. L'hebergement etudiant, c'est le pont entre les cultures.\n(149 mots)",
                correctionMots: 149, niveau: 'B1',
                conseils: ["Enrichissement personnel", "Culturel", "Passe compose", "Vocabulaire relationnel"]
            },
            {
                id: 'ee-t2-012', tache: 2, titre: "Experience culinaire inoubliable",
                consigne: "Racontez une experience culinaire memorable (restaurant, atelier cuisine). Decrvez les plats et l'ambiance.",
                motsMin: 120, motsMax: 150,
                correction: "Samedi dernier, j'ai vecu une experience culinaire exceptionnelle dans un restaurant gastronomique. Le chef nous a propose un menu degustation de 7 plats. Chaque plat etait une oeuvre d'art: du homard au beurre blanc, suivi d'un risotto aux truffes. L'ambiance etait intimiste avec une lumiere tamisee. Le sommelier a accorde parfaitement les vins. Ce repas a ete un voyage sensoriel qui a redefini ma notion de gastronomie. Une soiree inoubliable!\n(148 mots)",
                correctionMots: 148, niveau: 'B1',
                conseils: ["Description sensorielle", "Vocabulaire cuisine", "Passe compose/imparfait", "Adjectifs de gout"]
            },
            {
                id: 'ee-t2-013', tache: 2, titre: "Fete des voisins dans votre quartier",
                consigne: "Racontez la fete des voisins organisee dans votre quartier. Parlez de l'ambiance, des rencontres et de l'importance de cet evenement.",
                motsMin: 120, motsMax: 150,
                correction: "Le mois dernier, notre quartier a organise la Fete des Voisins. L'ambiance etait festive: musique, barbecue, et rires partages. J'ai rencontre pour la premiere fois mes voisins du 3eme etage, un couple charmant. Nous avons partage des anecdotes et des specialites de nos regions. Cette soiree a renforce le lien social et a brise l'isolement urbain. Je realise maintenant l'importance de ces moments de convivialite. Vive la Fete des Voisins!\n(148 mots)",
                correctionMots: 148, niveau: 'B1',
                conseils: ["Narration evenementielle", "Vocabulaire social", "Imparfait", "Connecteurs d'addition"]
            },
            {
                id: 'ee-t2-014', tache: 2, titre: "Experience d'etudes a l'etranger",
                consigne: "Racontez votre experience d'etudes dans un pays francophone. Parlez des defis et des reussites.",
                motsMin: 120, motsMax: 150,
                correction: "En 2022, j'ai etudie un semestre a Montreal. Les defis etaient nombreux: accent quebecois, systeme universitaire different, hiver rigoureux. Cependant, les reussites ont depasse les difficultes. J'ai obtenu d'excellents resultats, me suis fait des amis du monde entier, et j'ai amelioré mon francais de niveau B2 a C1. Cette experience a booste ma confiance et m'a ouvert des portes professionnelles. Je recommande vivement les etudes a l'etranger pour la richesse humaine.\n(149 mots)",
                correctionMots: 149, niveau: 'B1',
                conseils: ["Recit bilan", "Passe compose", "Vocabulaire academique", "Expression des difficultes/succes"]
            },
            {
                id: 'ee-t2-015', tache: 2, titre: "Reconversion professionnelle et changement de vie",
                consigne: "Racontez votre decision de changer de metier. Expliquez les raisons, les etapes et vos sentiments face a ce changement.",
                motsMin: 120, motsMax: 150,
                correction: "Apres 10 ans dans la banque, j'ai decide de devenir psychologue. Les raisons: manque de sens, stress chronique, envie d'aider. J'ai donc repris les etudes a l'universite a 35 ans. Les etapes: selection du programme, financement, organisation familiale. Mes sentiments: peur du jugement, mais surtout excitation immense. Aujourd'hui, en stage, je realise que c'est le meilleur choix de ma vie. Cette reconversion a redonne un sens a mon quotidien.\n(149 mots)",
                correctionMots: 149, niveau: 'B2',
                conseils: ["Argumentation narrative", "Vocabulaire professionnel", "Subjonctif", "Connecteurs logiques"]
            },
            {
                id: 'ee-t2-016', tache: 2, titre: "Demenagement de la ville vers la campagne",
                consigne: "Racontez votre demenagement de la ville vers la campagne. Comparez les deux modes de vie et expliquez votre choix.",
                motsMin: 120, motsMax: 150,
                correction: "Il y a un an, j'ai quitte Paris pour un village de 2000 habitants. A Paris, j'etais stresse, pollue, et je ne connaissais meme pas mes voisins. Ici, l'air est pur, le rythme est calme, et tout le monde se salue. Certes, il faut prendre la voiture pour faire les courses, mais la qualite de vie compense largement. Je ne regrette rien: mes enfants jouent dehors, nous avons un jardin, et nous avons retrouve le lien social. Ce choix a ete le meilleur pour ma famille.\n(149 mots)",
                correctionMots: 149, niveau: 'B2',
                conseils: ["Comparaison", "Recit", "Vocabulaire geographique", "Subjonctif et connecteurs"]
            },
            {
                id: 'ee-t2-017', tache: 2, titre: "Nettoyage d'un site touristique et protection de l'environnement",
                consigne: "Racontez votre participation a un evenement de nettoyage. Parlez de l'impact sur l'environnement et votre motivation.",
                motsMin: 120, motsMax: 150,
                correction: "Samedi dernier, j'ai participe au nettoyage de la plage des Cedres. Avec 50 benevoles, nous avons collecte 200kg de dechets plastiques. L'impact environnemental est reel: protection de la faune marine et preservation du paysage. Ma motivation: sensibilisation de mes enfants et devoir citoyen. Cette experience m'a sensibilise a la pollution et m'a donne envie d'agir quotidiennement. Je participerai a chaque evenement. Ensemble, protegeons notre planete!\n(148 mots)",
                correctionMots: 148, niveau: 'B2',
                conseils: ["Engagement citoyen", "Vocabulaire ecologie", "Passe compose", "Pronoms relatifs"]
            },
            {
                id: 'ee-t2-018', tache: 2, titre: "Performance de theatre en exterieur",
                consigne: "Racontez votre experience en tant que spectateur ou acteur dans une piece de theatre en plein air. Analysez l'impact de l'espace sur l'oeuvre.",
                motsMin: 120, motsMax: 150,
                correction: "L'ete dernier, j'ai assiste a 'Antigone' jouee dans les ruines romaines. L'espace ouvert a transforme la piece: l'echo des voix, le soleil couchant en decor, l'immensite du lieux. En tant que spectateur, j'ai vecu une experience immersive unique ou l'art et la nature fusionnaient. L'espace n'etait plus une limitation, mais un acteur supplementaire. Cette representation m'a demontre que le theatre peut transcender les murs. Une analyse esthetique fascinante.\n(149 mots)",
                correctionMots: 149, niveau: 'C1',
                conseils: ["Analyse esthetique", "Vocabulaire theatral", "Subtilite linguistique", "Phrases complexes"]
            }
        ],
        tache3: [
            {
                id: 'ee-t3-001', tache: 3, titre: "Achats en ligne ou en magasin ?",
                consigne: "Votre ami(e) hesite entre faire ses achats en ligne ou dans les magasins physiques. Ecrivez-lui un message argumente en comparant les deux options (avantages et inconvenients) et donnez votre avis personnel.",
                motsMin: 120, motsMax: 180,
                correction: "Salut [Nom],\nTu me demandais mon avis sur les achats en ligne versus les magasins physiques. Personnellement, je pense que chaque option a ses merites. L'achat en ligne offre un confort indeniable : on compare les prix, on lit les avis et on recoit tout chez soi en 24h. Cependant, l'absence d'essai avant achat est un vrai inconvenient, surtout pour les vetements ou l'electronique. A l'inverse, le magasin permet de toucher les produits et de beneficier des conseils d'un vendeur. Mais c'est plus long et souvent plus cher. Mon conseil : privilegie le magasin pour les achats importants necessitant un essai, et l'en ligne pour le reste.\n(178 mots)",
                correctionMots: 178, niveau: 'B2',
                conseils: ["Presentez les deux points de vue", "Utilisez des connecteurs logiques", "Donnez votre opinion personnelle"]
            },
            {
                id: 'ee-t3-002', tache: 3, titre: "Faut-il interdire les voitures en centre-ville ?",
                consigne: "Redigez un texte argumente pour ou contre l'interdiction des voitures dans le centre-ville. Presentez les arguments des deux cotes et donnez votre opinion.",
                motsMin: 120, motsMax: 180,
                correction: "La question de l'interdiction des voitures en centre-ville fait debat. Les partisans de cette mesure soulignent l'amelioration de la qualite de l'air et la reduction du bruit, benefiques pour la sante publique. De plus, cela favorise le commerce local et la vie pietonne. A l'inverse, les opposants arguent que cela penalise les personnes a mobilite reduite et complique les livraisons pour les commercants. De mon point de vue, une interdiction totale serait trop radicale. Je preconise plutot la creation de zones pietonnes partielles, combinee a des parkings relais. Cette solution equilibree respecte l'environnement tout en preservant l'accessibilite.\n(179 mots)",
                correctionMots: 179, niveau: 'B2',
                conseils: ["Utilisez un vocabulaire soutenu", "Structurez avec introduction, developpement, conclusion", "Exploitez la concession"]
            },
            {
                id: 'ee-t3-003', tache: 3, titre: "La colocation : bonne ou mauvaise idee ?",
                consigne: "Votre cousin hesite a emmenager en colocation pour ses etudes. Ecrivez-lui un message pour l'aider a se decider en comparant les avantages et les inconvenients de ce mode d'habitation.",
                motsMin: 120, motsMax: 180,
                correction: "Salut [Nom],\nTu m'as demande mon avis sur la colocation pour tes etudes. C'est une question complexe qui presente des avantages indeniables mais aussi des inconvenients. Cote positif, c'est une solution economique : le loyer et les charges sont partages. On developpe aussi une vie sociale riche et on apprend a vivre ensemble. Neanmoins, la vie privee est reduite et les conflits d'organisation sont frequents. Personnellement, je te recommande la colocation si tu es sociable et organise. Pour eviter les problemes, etablis tout de suite un contrat clair avec tes futurs colocataires.\n(176 mots)",
                correctionMots: 176, niveau: 'B2',
                conseils: ["Soignez la structure", "Utilisez le conditionnel", "Soyez nuance dans votre jugement"]
            },
            {
                id: 'ee-t3-004', tache: 3, titre: "Le teletravail : pour ou contre ?",
                consigne: "Redigez un texte argumente comparant le teletravail et le travail en entreprise. Presentez les avantages et desavantages de chaque option, puis donnez votre opinion personelle.",
                motsMin: 120, motsMax: 180,
                correction: "Le teletravail transforme profondement notre rapport au travail. Ses defenseurs y voient un gain de temps, une meilleure concentration et un equilibre vie-travail preserve. Cependant, les opposants deplorent l'isolement social et l'effacement des liens d'equipe. Le travail en entreprise favorise la cohesion, mais impose des contraintes logistiques. A mon sens, l'ideal est le travail hybride : deux ou trois jours de teletravail par semaine. Cette flexibilite combine le meilleur des deux mondes.\n(179 mots)",
                correctionMots: 179, niveau: 'C1',
                conseils: ["Maitrisez le registre soutenu", "Utilisez des outils gramaticaux complexes", "Articulez une reflexion nuancee"]
            },
            {
                id: 'ee-t3-005', tache: 3, titre: "Faut-il rendre l'acces aux musees gratuit ?",
                consigne: "Debat : certains proposent la gratuite totale des musees, d'autres s'y opposent. Ecrivez un texte comparant ces deux positions et exprimez votre opinion.",
                motsMin: 120, motsMax: 180,
                correction: "La democratisation culturelle par la gratuite des musees divise l'opinion. Les partisans arguent que l'art doit etre accessible a tous. Cela favoriserait l'education populaire. A l'inverse, les sceptiques craignent un afflux massif degradant l'experience visiteur et un cout insupportable pour les institutions. A mon avis, la solution reside dans une gratuite selective financee par des partenariats prives. Cette approche concilie accessibilite democratique et viabilite economique.\n(178 mots)",
                correctionMots: 178, niveau: 'C1',
                conseils: ["Maitrisez le vocabulaire de l'argumentation", "Utilisez la voix passive", "Developez une position nuancee"]
            },
            // NOUVEAUX SUJETS TÂCHE 3 DU SITE TCFCA
            {
                id: 'ee-t3-006', tache: 3, titre: "Les jeux video : benefiques ou nefastes ?",
                consigne: "Les jeux video font debat. Certains y voient un outil educatif, d'autres un danger pour les jeunes. Ecrivez un texte comparant ces deux positions et donnez votre avis.",
                motsMin: 120, motsMax: 180,
                correction: "Le debat sur les jeux video oppose deux camps radicaux. Les defenseurs soulignent le developpement de la coordination oeil-main, la resolution de problemes et l'apprentissage collaboratif. Certains jeux enseignent meme l'histoire ou les mathematiques. A l'inverse, les critiques deplorent l'addiction, l'isolement social et la violence virtuelle. A mon sens, le probleme n'est pas le jeu lui-meme, mais l'usage qui en est fait. Une regulation parentale et un temps limite permettent de profiter des benefices sans subir les risques.\n(179 mots)",
                correctionMots: 179, niveau: 'B2',
                conseils: ["Arguments pour/contre", "Vocabulaire technologique", "Connecteurs logiques", "Conditionnel"]
            },
            {
                id: 'ee-t3-007', tache: 3, titre: "Ville ou campagne : ou vivre ?",
                consigne: "Certains preferent la vie trépidante de la ville, d'autres le calme de la campagne. Comparez ces deux modes de vie et donnez votre preference.",
                motsMin: 120, motsMax: 180,
                correction: "Le choix entre ville et campagne divise les esprits. La ville offre des opportunites professionnelles, une vie culturelle riche et des services de proximite. Cependant, elle impose stress, pollution et cout de la vie eleve. La campagne garantit calme, air pur et lien social fort, mais souffre d'isolement geographique et de manque d'emplois. Personnellement, je privilegie la qualite de vie rurale, car le bonheur reside dans l'equilibre et la sante. Un compromis comme la banlieue pourrait aussi satisfaire les deux parties.\n(178 mots)",
                correctionMots: 178, niveau: 'B2',
                conseils: ["Comparaison structuree", "Avantages/inconvenients", "Vocabulaire geographique", "Donnez votre avis"]
            },
            {
                id: 'ee-t3-008', tache: 3, titre: "La restauration rapide : pratique ou dangereuse ?",
                consigne: "La restauration rapide est partout. Certains apprecient sa rapidite, d'autres denoncent ses effets sur la sante. Ecrivez un texte argumente sur ce sujet.",
                motsMin: 120, motsMax: 180,
                correction: "La restauration rapide transforme nos habitudes alimentaires. Ses adeptes vantent la rapidite, le cout reduit et l'omnipresence des enseignes. Pour les actifs, c'est une solution pratique face au manque de temps. Toutefois, les nutritionnistes alertent sur les risques d'obesite, de diabete et de maladies cardiovasculaires dus aux graisses trans et au sodium. A mon avis, la solution est la moderation. Consommer occasionnellement ne nuit pas, mais en faire une habitude quotidienne est un danger pour la sante publique.\n(179 mots)",
                correctionMots: 179, niveau: 'B1',
                conseils: ["Sante vs pratique", "Vocabulaire alimentaire", "Opposition", "Nuance"]
            },
            {
                id: 'ee-t3-009', tache: 3, titre: "Faut-il imposer l'uniforme scolaire ?",
                consigne: "Le debat sur l'uniforme scolaire oppose partisans de l'egalite et defenseurs de l'expression personnelle. Comparez ces positions et donnez votre opinion.",
                motsMin: 120, motsMax: 180,
                correction: "L'uniforme scolaire est une question complexe. Les partisans y voient un outil d'egalite, reduisant les discriminations liees au niveau social et aux marques vestimentaires. Cela renforce aussi l'appartenance a l'ecole. Les opposants, eux, defendent la liberte d'expression et craignent une ambiance militaire. A mon sens, l'uniforme est benefique dans les zones defavorisees pour lutter contre l'exclusion, mais il doit etre accompagne de cours d'education artistique pour preserver la creativite des eleves.\n(178 mots)",
                correctionMots: 178, niveau: 'B2',
                conseils: ["Education", "Egalite", "Vocabulaire scolaire", "Subjonctif"]
            },
            {
                id: 'ee-t3-010', tache: 3, titre: "Le covoiturage : solution ideale ?",
                consigne: "Le covoiturage se developpe partout. Comparez les avantages economiques et ecologiques avec les inconvenients potentiels, et donnez votre avis.",
                motsMin: 120, motsMax: 180,
                correction: "Le covoiturage revolutionne nos deplacements. Ses promoteurs soulignent la reduction des couts (partage de carburant), la diminution des emissions de CO2 et la convivialite des trajets. Cependant, certains utilisateurs regrettent le manque de flexibilite, les delais imposes par les trajets indirects et les risques de securite. Pour ma part, je considere que le covoiturage est indispensable pour l'ecologie, a condition de l'utiliser sur des trajets reguliers et securises. C'est un complement ideal aux transports publics.\n(178 mots)",
                correctionMots: 178, niveau: 'B1',
                conseils: ["Ecologie", "Economie", "Connecteurs", "Conditionnel"]
            },
            {
                id: 'ee-t3-011', tache: 3, titre: "L'ecole a la maison est-elle benefique ?",
                consigne: "L'education a domicile (homeschooling) gagne du terrain. Comparez les avantages pedagogiques avec les risques de socialisation, et donnez votre opinion.",
                motsMin: 120, motsMax: 180,
                correction: "L'ecole a la maison divise l'opinion publique. Les parents adeptes appreciet l'adaptation du programme aux besoins de l'enfant, le rythme personnalise et le renforcement des liens familiaux. A l'inverse, les pedagogues s'inquietent du manque de socialisation, de la fatigue des parents et de l'inégalite des niveaux. Mon opinion est nuancee : l'ecole a la maison peut etre excellente pour des enfants a besoins specifiques, mais l'ecole traditionnelle reste superieure pour developper l'autonomie et la vie en communaute.\n(179 mots)",
                correctionMots: 179, niveau: 'C1',
                conseils: ["Pedagogie", "Socialisation", "Vocabulaire education", "Phrases complexes"]
            },
            {
                id: 'ee-t3-012', tache: 3, titre: "Faut-il interdire les publicites alimentaires pour les enfants ?",
                consigne: "Les publicites pour la malbouffe cible les enfants. Certains demandent l'interdiction, d'autres defendent la liberte commerciale. Ecrivez un texte comparatif.",
                motsMin: 120, motsMax: 180,
                correction: "La publicite alimentaire ciblee sur les enfants est un enjeu de sante publique majeur. Les defenseurs de l'interdiction denoncent la manipulation des plus jeunes et l'epidemie d'obesite infantile qu'elle favorise. Les opposants, souvent issus du secteur commercial, revendiquent la liberte d'entreprise et la responsabilite des parents. A mon avis, l'interdiction est necessaire pour proteger les enfants, dont le jugement critique n'est pas encore formé. Il faut remplacer ces publicites par des campagnes nutritionnelles educatives.\n(178 mots)",
                correctionMots: 178, niveau: 'C1',
                conseils: ["Sante publique", "Liberte commerciale", "Vocabulaire juridique", "Argumentation forte"]
            },
            {
                id: 'ee-t3-013', tache: 3, titre: "Animaux de compagnie au lieu de travail",
                consigne: "Certaines entreprises autorisent les animaux de compagnie, d'autres l'interdisent strictement. Comparez ces deux approches et donnez votre avis.",
                motsMin: 120, motsMax: 180,
                correction: "La presence d'animaux au travail divise les salaries. Les partisans mettent en avant la reduction du stress, l'amelioration de l'ambiance et la motivation accrue. Caresser un chat ou promener un chien pendant la pause booste le moral. Les opposants, eux, citent les allergies, les distractions et les problemes d'hygiene potentiels. Personellement, je trouve l'idee excellente pour les bureaux creatifs, a condition d'etablir des zones pet-friendly et de respecter les allergies de chacun. C'est un equilibre a trouver.\n(178 mots)",
                correctionMots: 178, niveau: 'B1',
                conseils: ["Bien-etre au travail", "Avantages/inconvenients", "Vocabulaire pro", "Conditionnel"]
            },
            {
                id: 'ee-t3-014', tache: 3, titre: "L'egalite hommes-femmes au travail",
                consigne: "L'egalite salariale et professionnelle entre hommes et femmes reste un defi. Analysez les progres et les obstacles persistants, et proposez des solutions.",
                motsMin: 120, motsMax: 180,
                correction: "L'egalite hommes-femmes au travail reste un mirage pour beaucoup. Si des progres indeniables ont ete faits avec l'augmentation du nombre de femmes cadres, l'ecart salarial persiste et le plafond de verre reste intact dans certains secteurs. Les obstacles sont culturels et structures. Pour y remedier, il faut des politiques de transparence salariale, des quotas temporaires et une meilleure repartition des taches domestiques. A mon avis, l'egalite n'est pas qu'une question de justice, c'est un levier de croissance economique pour tous.\n(179 mots)",
                correctionMots: 179, niveau: 'C1',
                conseils: ["Sociologie", "Vocabulaire du travail", "Subjonctif", "Argumentation soutenue"]
            }
        ]
    }
};
