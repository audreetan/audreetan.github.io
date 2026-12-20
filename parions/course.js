// A unit has a title, goal, language note, bilingual vocabulary, four cloze
// examples, and four answer-to-question exchanges with accepted variants.
const levels = ['French 1A', 'French 1B', 'French 2'];
const course = [];
function unit(title, topic, goal, note, terms, examples, exchanges) {
  const id = course.length;
  const words = terms.split('|').map((item, index) => {
    const [en, ...answers] = item.split('=');
    return {en, fr:answers[0], answers, key:id+'-'+index};
  });
  const rows = s => s.trim().split('\n').map(line => line.split('|'));
  const blanks = rows(examples).map(([sentence,en])=>{
    const [before,target,after] = sentence.split(/\[|\]/);
    return {before,after,en,answers:target.split('='),fr:before+target.split('=')[0]+after};
  });
  const questions = rows(exchanges).map(([fr,hint,...answers])=>({fr,hint,answers}));
  course.push({id,level:Math.floor(id/8),number:id%8+1,title,topic,goal,note,words,blanks,questions});
}

unit('Bonjour !','Greetings & introductions','Say hello, introduce yourself, and meet someone new.',
'Use « salut » with a friend and « bonjour » with a new teacher. Say « je m’appelle » before your name. To ask a classmate, switch from « je » to « tu » and use « t’appelles ».',
'Hello=bonjour|Hi (casual)=salut=coucou|Good evening=bonsoir|Goodbye=au revoir|See you soon=à bientôt|See you tomorrow=à demain|Good night=bonne nuit|My name is=je m’appelle|Nice to meet you=enchanté=enchantée|How’s it going?=ça va=comment ça va|Very well=très bien|So-so=comme ci, comme ça=comme ci comme ça|Thank you=merci|You’re welcome=de rien=je t’en prie=je vous en prie|Please (formal)=s’il vous plaît|Please (casual)=s’il te plaît|And you? (casual)=et toi|Yes=oui|No=non|First name=le prénom|Last name=le nom de famille=le nom|I live in=j’habite à|I am from=je viens de|Sorry=pardon=désolé=désolée',
`[Bonjour], madame Dupont !|Hello, Ms. Dupont!
Je [m’appelle] Léa.|My name is Léa.
Ça va très [bien], merci !|I’m doing very well, thanks!
À [demain], Lucas !|See you tomorrow, Lucas!`,
`Je m’appelle Camille.|Ask for my name.|Comment tu t’appelles ?|Comment t’appelles-tu ?|Tu t’appelles comment ?|Quel est ton prénom ?|Comment vous appelez-vous ?|Comment est-ce que tu t’appelles ?|Quel est ton nom ?
Ça va très bien, merci.|Ask how I’m doing.|Comment ça va ?|Ça va ?|Comment vas-tu ?|Comment allez-vous ?|Tu vas bien ?|Comment tu vas ?|Tu vas comment ?
J’habite à Bellevue.|Ask where I live.|Où habites-tu ?|Tu habites où ?|Où est-ce que tu habites ?|Où tu habites ?|Où habitez-vous ?
Je viens de Paris.|Ask where I come from.|D’où viens-tu ?|Tu viens d’où ?|D’où est-ce que tu viens ?|D’où tu viens ?|D’où venez-vous ?`);

unit('Les nombres','Numbers, dates & age','Count, share your age, and talk about birthdays.',
'French uses « avoir » (to have) for age. A twelve-year-old says « j’ai douze ans ». Write the day before the month. For the first of a month, use « premier ». Days and months normally start with lowercase letters.',
'Zero=zéro|One=un=une|Two=deux|Three=trois|Four=quatre|Five=cinq|Six=six|Seven=sept|Eight=huit|Nine=neuf|Ten=dix|Eleven=onze|Twelve=douze|Thirteen=treize|Fourteen=quatorze|Fifteen=quinze|Sixteen=seize|Seventeen=dix-sept|Eighteen=dix-huit|Nineteen=dix-neuf|Twenty=vingt|Thirty=trente|Forty=quarante|Fifty=cinquante|Sixty=soixante|Seventy=soixante-dix|Eighty=quatre-vingts|Ninety=quatre-vingt-dix|One hundred=cent|Birthday=l’anniversaire|Today=aujourd’hui|Monday=lundi|Tuesday=mardi|Wednesday=mercredi|Thursday=jeudi|Friday=vendredi|Saturday=samedi|Sunday=dimanche|January=janvier|February=février|March=mars|April=avril|May=mai|June=juin|July=juillet|August=août|September=septembre|October=octobre|November=novembre|December=décembre',
`J’ai [douze] ans.|I’m twelve years old.
Mon anniversaire est le cinq [mai].|My birthday is May fifth.
Samedi et [dimanche], c’est le week-end.|Saturday and Sunday make up the weekend.
Il y a [vingt] élèves.|There are twenty students.`,
`J’ai treize ans.|Ask my age.|Quel âge as-tu ?|Tu as quel âge ?|Quel âge est-ce que tu as ?|Quel âge tu as ?|Quel âge avez-vous ?
Mon anniversaire est le huit mars.|Ask when my birthday is.|C’est quand, ton anniversaire ?|Quand est ton anniversaire ?|Quelle est la date de ton anniversaire ?|Ton anniversaire, c’est quand ?
Nous sommes lundi.|Ask what day it is.|Quel jour sommes-nous ?|On est quel jour ?|Quel jour est-on ?|C’est quel jour aujourd’hui ?
Il y a dix élèves.|Ask how many students there are.|Combien d’élèves y a-t-il ?|Il y a combien d’élèves ?|Combien d’élèves est-ce qu’il y a ?`);

unit('Au collège','School & supplies','Name your school supplies and ask about classes.',
'« Un » and « une » mean “a.” Use « un » for masculine nouns and « une » for feminine nouns. Both become « des » in the plural. Learn each noun with its article. The command « écoutez » asks a group to listen.',
'Middle school=le collège|School=l’école|Classroom=la salle de classe=la classe|Teacher (male)=le professeur=le prof|Student (female)=une élève=l’élève|Backpack=le sac à dos|Book=le livre|Notebook=le cahier|Pen=le stylo|Pencil=le crayon|Eraser=la gomme|Ruler=la règle|Desk=le bureau|Chair=la chaise|Board=le tableau|Homework=les devoirs|Math=les maths=les mathématiques|History=l’histoire|Science=les sciences|French=le français|English=l’anglais|Class=le cours=la classe|Listen (to the class)=écoutez|Open (to the class)=ouvrez',
`Dans mon sac, il y a un [cahier].|There’s a notebook in my bag.
J’écris avec un [stylo].|I write with a pen.
Le livre est sur le [bureau].|The book is on the desk.
J’aime les [maths=mathématiques].|I like math.`,
`C’est un crayon.|Ask what this is.|Qu’est-ce que c’est ?|C’est quoi ?
Mon sac est sous la chaise.|Ask where my bag is.|Où est ton sac ?|Ton sac est où ?|Où se trouve ton sac ?
Ma matière préférée, c’est le français.|Ask my favorite school subject.|Quelle est ta matière préférée ?|C’est quoi, ta matière préférée ?|Tu préfères quelle matière ?
J’ai deux cahiers.|Ask how many notebooks I have.|Combien de cahiers as-tu ?|Tu as combien de cahiers ?|Combien de cahiers est-ce que tu as ?`);

unit('Ma famille','Family & pets','Introduce family members and describe your pets.',
'Choose « mon », « ma » or « mes » to match the thing or person that follows. Say « mon frère », « ma sœur » and « mes parents ». Before a vowel sound, use « mon » even for a feminine word, as in « mon amie ».',
'Family=la famille|Mother=la mère|Father=le père|Parents=les parents|Brother=le frère|Sister=la sœur|Grandfather=le grand-père|Grandmother=la grand-mère|Grandparents=les grands-parents|Aunt=la tante|Uncle=l’oncle|Cousin (female)=la cousine|Cousin (male)=le cousin|Child=l’enfant|Dog=le chien|Cat=le chat|Fish=le poisson|Rabbit=le lapin|Pet=l’animal de compagnie|Bird=l’oiseau',
`Ma [sœur] s’appelle Nina.|My sister’s name is Nina.
J’ai un [chien] et deux chats.|I have a dog and two cats.
Mes [parents] habitent ici.|My parents live here.
Mon [grand-père] adore les lapins.|My grandfather loves rabbits.`,
`C’est mon père.|Ask who this is.|Qui est-ce ?|C’est qui ?|Qui est-ce que c’est ?
J’ai deux frères.|Ask how many brothers I have.|Combien de frères as-tu ?|Tu as combien de frères ?|Combien de frères est-ce que tu as ?
Mon chat s’appelle Miso.|Ask my cat’s name.|Comment s’appelle ton chat ?|Ton chat s’appelle comment ?|Quel est le nom de ton chat ?
Oui, j’ai un chien.|Ask whether I have a dog.|Tu as un chien ?|As-tu un chien ?|Est-ce que tu as un chien ?`);

unit('Les portraits','Colors & descriptions','Describe how people look and what they’re like.',
'Adjectives agree with the noun. « Petit » becomes « petite » with a feminine noun. Most color words come after the noun and take an s in the plural, as in « les yeux verts ». Use « être » for traits and « avoir » for eyes and hair.',
'Red=rouge|Blue (masculine)=bleu|Green (masculine)=vert|Yellow=jaune|Pink=rose|Purple (masculine)=violet|Orange (color)=orange|White (masculine)=blanc|Black (masculine)=noir|Brown (color)=marron=brun|Gray (masculine)=gris|Tall (masculine)=grand|Short (feminine, height)=petite|Kind (feminine)=gentille|Funny=drôle|Shy=timide|Sporty (masculine)=sportif|Eyes=les yeux|Hair=les cheveux|Glasses=les lunettes',
`Elle a les yeux [bleus].|She has blue eyes.
Mon frère est [grand].|My brother is tall.
Lina est très [gentille].|Lina is very kind.
J’ai les cheveux [noirs].|I have black hair.`,
`Ma couleur préférée, c’est le vert.|Ask my favorite color.|Quelle est ta couleur préférée ?|C’est quoi, ta couleur préférée ?|Tu préfères quelle couleur ?
Il a les yeux marron.|Ask about the color of his eyes.|De quelle couleur sont ses yeux ?|Il a les yeux de quelle couleur ?|De quelle couleur a-t-il les yeux ?
Ma sœur est drôle et timide.|Ask what my sister is like.|Comment est ta sœur ?|Elle est comment, ta sœur ?|Ta sœur est comment ?
Oui, je porte des lunettes.|Ask if I wear glasses.|Est-ce que tu portes des lunettes ?|Portes-tu des lunettes ?|Tu portes des lunettes ?`);

unit('Mes loisirs','Hobbies & sports','Talk about what you like to do after school.',
'Use « jouer au » for a sport and « jouer du » or « jouer de la » for an instrument. After « j’aime », keep the next verb in the infinitive, as in « j’aime nager ». To say you dislike something, put « n’ » and « pas » around « aime ».',
'To play=jouer|To swim=nager|To dance=danser|To sing=chanter|To read=lire|To draw=dessiner|To listen=écouter|To watch=regarder|To run=courir|To ride a bike=faire du vélo|Soccer=le foot=le football|Basketball=le basket=le basket-ball|Tennis=le tennis|Piano=le piano|Guitar=la guitare|Music=la musique|Video games=les jeux vidéo|I like=j’aime|I love=j’adore|I hate=je déteste',
`Je joue [au] tennis.|I play tennis.
Tu joues de la [guitare].|You play guitar.
J’aime [lire] le soir.|I like to read in the evening.
Je n’aime [pas] courir.|I don’t like running.`,
`J’aime dessiner.|Ask what I like to do.|Qu’est-ce que tu aimes faire ?|Tu aimes faire quoi ?|Qu’aimes-tu faire ?
Je joue au foot.|Ask which sport I play.|À quel sport joues-tu ?|Tu joues à quel sport ?|Quel sport fais-tu ?|Tu fais quel sport ?
Oui, j’adore la musique.|Ask whether I like music.|Tu aimes la musique ?|Est-ce que tu aimes la musique ?|Aimes-tu la musique ?
Je joue du piano.|Ask what instrument I play.|De quel instrument joues-tu ?|Tu joues de quel instrument ?|De quel instrument est-ce que tu joues ?`);

unit('La météo','Weather & seasons','Describe the weather and choose a favorite season.',
'Many weather expressions start with « il fait », like « il fait froid ». Rain and snow have their own verbs, « il pleut » and « il neige ». Say « au printemps » but « en été », « en automne » and « en hiver ».',
'Weather forecast=la météo|Season=la saison|Spring=le printemps|Summer=l’été|Fall=l’automne|Winter=l’hiver|Sun=le soleil|Rain=la pluie|Wind=le vent|Snow=la neige|Cloud=le nuage|Sky=le ciel|It’s nice out=il fait beau|It’s hot=il fait chaud|It’s cold=il fait froid|It’s raining=il pleut|It’s snowing=il neige|It’s windy=il y a du vent|Tomorrow=demain|Umbrella=le parapluie',
`En hiver, il fait [froid].|In winter it’s cold.
Il [pleut], prends ton parapluie !|It’s raining, grab your umbrella!
Au [printemps], les fleurs poussent.|In spring, flowers grow.
Il y a du [vent] aujourd’hui.|It’s windy today.`,
`Il fait beau aujourd’hui.|Ask about today’s weather.|Quel temps fait-il aujourd’hui ?|Il fait quel temps aujourd’hui ?|Quel temps fait-il ?|Quel temps il fait ?
Ma saison préférée, c’est l’été.|Ask my favorite season.|Quelle est ta saison préférée ?|Tu préfères quelle saison ?|Quelle saison préfères-tu ?
Je fais du ski en hiver.|Ask when I ski.|Quand fais-tu du ski ?|Tu fais du ski quand ?|Quand est-ce que tu fais du ski ?
Oui, il neige à Québec.|Ask whether it’s snowing in Quebec City.|Est-ce qu’il neige à Québec ?|Il neige à Québec ?|Neige-t-il à Québec ?`);

unit('À table !','Food & drinks','Talk about meals and say what you want to eat.',
'For an unspecified amount, use « du » with masculine nouns, « de la » with feminine nouns, « de l’ » before a vowel sound and « des » for plurals. Use « le », « la » or « les » to talk about general likes, as in « j’aime le pain ».',
'Breakfast=le petit déjeuner=le petit-déjeuner|Lunch=le déjeuner|Dinner=le dîner|Bread=le pain|Butter=le beurre|Cheese=le fromage|Milk=le lait|Water=l’eau|Juice=le jus|Chocolate=le chocolat|Egg=un œuf=l’œuf|Apple=la pomme|Banana=la banane|Rice=le riz|Chicken=le poulet|Vegetables=les légumes|Salad=la salade|I’m hungry=j’ai faim|I’m thirsty=j’ai soif|To eat=manger|To drink=boire',
`Je bois de l’[eau].|I drink water.
Il mange [du] pain.|He eats some bread.
J’ai [faim], on déjeune ?|I’m hungry, shall we have lunch?
Elle adore le [fromage].|She loves cheese.`,
`Je mange une pomme.|Ask what I’m eating.|Qu’est-ce que tu manges ?|Tu manges quoi ?|Que manges-tu ?
Je bois du lait.|Ask what I’m drinking.|Qu’est-ce que tu bois ?|Que bois-tu ?|Tu bois quoi ?
Oui, j’ai faim.|Ask whether I’m hungry.|Tu as faim ?|As-tu faim ?|Est-ce que tu as faim ?
Je déjeune à midi.|Ask what time I eat lunch.|À quelle heure déjeunes-tu ?|Tu déjeunes à quelle heure ?|À quelle heure est-ce que tu déjeunes ?`);

unit('Ma journée','Time & daily routines','Tell the time and walk through your daily routine.',
'With a reflexive verb, the little word before the verb changes too. Compare « je me lève », « tu te lèves » and « elle se lève ». Use « à » for a specific time and « vers » for an approximate time.',
'To wake up=se réveiller|To get up=se lever|To get dressed=s’habiller|To go to bed=se coucher|To wash up=se laver|To brush your teeth=se brosser les dents|To have breakfast=prendre le petit déjeuner|To leave=partir|To sleep=dormir|Morning=le matin|Afternoon=l’après-midi|Evening=le soir|Noon=midi|Midnight=minuit|Early=tôt|Late=tard|Then=ensuite=puis|Every day=tous les jours=chaque jour',
`Je [me] lève à sept heures.|I get up at seven.
Elle se couche [tard].|She goes to bed late.
Il est huit heures et [demie].|It’s half past eight.
Je déjeune à [midi].|I eat lunch at noon.`,
`Je me lève à six heures.|Ask what time I get up.|À quelle heure te lèves-tu ?|Tu te lèves à quelle heure ?|À quelle heure est-ce que tu te lèves ?
Il est neuf heures.|Ask the time.|Quelle heure est-il ?|Il est quelle heure ?
Je me brosse les dents après le repas.|Ask when I brush my teeth.|Quand te brosses-tu les dents ?|Quand est-ce que tu te brosses les dents ?|Tu te brosses les dents quand ?
Oui, je me couche tôt.|Ask if I go to bed early.|Tu te couches tôt ?|Est-ce que tu te couches tôt ?|Te couches-tu tôt ?`);

unit('Chez moi','Home & chores','Describe your home and explain who does each chore.',
'Use « il y a » to say what is in a room. Place something « sur » (on), « sous » (under) or « devant » (in front of) something else. For “next to,” combine « à côté de » and « le » to get « à côté du ».',
'House=la maison|Apartment=l’appartement|Bedroom=la chambre|Living room=le salon|Kitchen=la cuisine|Bathroom=la salle de bains=la salle de bain|Garden=le jardin|Bed=le lit|Table=la table|Window=la fenêtre|Door=la porte|Under=sous|On=sur|In front of=devant|Behind=derrière|To tidy up=ranger|To do the dishes=faire la vaisselle|To set the table=mettre la table|To clean=nettoyer',
`Le chat dort [sous] le lit.|The cat sleeps under the bed.
Nous faisons la [vaisselle].|We do the dishes.
Je range ma [chambre].|I tidy my bedroom.
Il y a un arbre [devant] la maison.|There’s a tree in front of the house.`,
`Ma chambre est à côté du salon.|Ask where my bedroom is.|Où est ta chambre ?|Ta chambre est où ?|Où se trouve ta chambre ?
C’est moi qui mets la table.|Ask who sets the table.|Qui met la table ?|Qui est-ce qui met la table ?
Il y a trois chambres.|Ask how many bedrooms there are.|Combien de chambres y a-t-il ?|Il y a combien de chambres ?|Combien de chambres est-ce qu’il y a ?
J’habite dans un appartement.|Ask what type of home I live in.|Dans quel type de logement habites-tu ?|Tu habites dans une maison ou dans un appartement ?|Tu habites où ?|Où habites-tu ?`);


unit('Les vêtements','Clothes & shopping','Ask about a price, try something on, and describe an outfit.',
'Choose « ce » before a masculine noun, « cet » before a masculine vowel sound, « cette » before a feminine noun and « ces » before plurals. For example, « ce pull », « cet anorak », « cette veste », « ces chaussures ».',
'Clothes=les vêtements|Shirt=la chemise|Pants=le pantalon|Skirt=la jupe|Dress=la robe|Jacket=la veste|Coat=le manteau|Sweater=le pull|Shoes=les chaussures|Sneakers=les baskets|Hat=le chapeau|Size=la taille|Price=le prix|Expensive (masculine)=cher|To wear=porter|To buy=acheter|To try on=essayer|To cost=coûter|Store=le magasin|Sale (seasonal)=les soldes',
`J’aime [cette] robe bleue.|I like this blue dress.
Il porte un [pantalon] noir.|He’s wearing black pants.
Je peux [essayer] ce pull ?|Can I try on this sweater?
[Ces] chaussures coûtent trente euros.|These shoes cost thirty euros.`,
`Ce pull coûte vingt euros.|Ask the price of this sweater.|Combien coûte ce pull ?|Ce pull coûte combien ?|Combien est-ce que ce pull coûte ?|Quel est le prix de ce pull ?
Je porte une veste rouge.|Ask what I’m wearing.|Que portes-tu ?|Tu portes quoi ?|Qu’est-ce que tu portes ?
Je fais du trente-huit.|Ask my clothing size.|Quelle taille fais-tu ?|Tu fais quelle taille ?|Quelle est ta taille ?
Oui, tu peux essayer cette robe.|Ask if you can try on this dress.|Est-ce que je peux essayer cette robe ?|Je peux essayer cette robe ?|Puis-je essayer cette robe ?`);

unit('En ville','Places & directions','Find a place in town and give someone directions.',
'Use « aller » followed by « au », « à la », « à l’ » or « aux » for a destination. French combines « à » and « le » into « au ». For polite directions, use forms like « allez », « tournez » and « traversez ».',
'City=la ville|Street=la rue|Library=la bibliothèque|Bookstore=la librairie|Bakery=la boulangerie|Park=le parc|Movie theater=le cinéma|Museum=le musée|Post office=la poste|Train station=la gare|Bridge=le pont|Left (direction)=à gauche|Right (direction)=à droite|Straight ahead=tout droit|Near=près de|Far from=loin de|To turn=tourner|To cross=traverser|On foot=à pied',
`Nous allons [au] musée.|We’re going to the museum.
Tournez à [gauche] après le pont.|Turn left after the bridge.
Je vais au collège à [pied].|I walk to school.
La [bibliothèque] prête des livres.|The library lends books.`,
`La gare est en face du parc.|Ask where the train station is.|Où est la gare ?|Où se trouve la gare ?|La gare est où ?
Je vais à la boulangerie.|Ask where I am going.|Où vas-tu ?|Tu vas où ?|Où est-ce que tu vas ?
Je vais au collège à pied.|Ask how I get to school.|Comment vas-tu au collège ?|Tu vas au collège comment ?|Comment est-ce que tu vas au collège ?
Oui, le musée est près d’ici.|Ask whether the museum is nearby.|Le musée est près d’ici ?|Est-ce que le musée est près d’ici ?|Le musée est-il près d’ici ?`);

unit('Au marché','Groceries & recipes','Shop for ingredients and follow a simple recipe.',
'After a quantity use « de » or « d’ », as in « un kilo de pommes » and « un litre d’eau ». The same pattern usually follows a negative, as in « je n’ai pas de sucre ».',
'Market=le marché|Strawberry=la fraise|Peach=la pêche|Tomato=la tomate|Carrot=la carotte|Potato=la pomme de terre|Onion=l’oignon|Flour=la farine|Sugar=le sucre|Salt=le sel|Oil=l’huile|Recipe=la recette|A kilo of=un kilo de|A bottle of=une bouteille de|To cut=couper|To mix=mélanger|To add=ajouter|To cook (prepare food)=cuisiner|Enough of=assez de|Too much of=trop de',
`Il faut un kilo [de] fraises.|We need a kilogram of strawberries.
Ajoute un peu de [sel].|Add a little salt.
Il n’y a pas de [farine].|There isn’t any flour.
Je vais [couper] les tomates.|I’m going to cut the tomatoes.`,
`Il faut deux œufs.|Ask how many eggs are needed.|Combien d’œufs faut-il ?|Il faut combien d’œufs ?|Combien d’œufs est-ce qu’il faut ?
J’achète des fraises.|Ask what I’m buying.|Qu’est-ce que tu achètes ?|Tu achètes quoi ?|Qu’achètes-tu ?
Je fais les courses au marché.|Ask where I shop for groceries.|Où fais-tu les courses ?|Tu fais les courses où ?|Où est-ce que tu fais les courses ?
Oui, il reste du sucre.|Ask whether there is any sugar left.|Est-ce qu’il reste du sucre ?|Il reste du sucre ?|Reste-t-il du sucre ?`);

unit('Au café','Ordering at a café','Read a menu and place a polite order in French.',
'« Je voudrais » means “I would like.” It softens a request. Use « vous » with a server you’ve just met. In France, « une entrée » is a starter, and « le plat principal » is the main course.',
'Menu (list of dishes)=la carte=le menu|Starter=l’entrée|Main course=le plat principal|Dessert=le dessert|Bill=l’addition|Waiter=le serveur|Waitress=la serveuse|Sandwich=le sandwich|Fries=les frites|Ice cream=la glace|Tea=le thé|Coffee=le café|Sparkling water=l’eau gazeuse|Still water=l’eau plate|I would like=je voudrais|To order=commander|To choose=choisir|To pay=payer|Without=sans|With=avec',
`Je [voudrais] une glace, s’il vous plaît.|I would like an ice cream, please.
L’[addition], s’il vous plaît !|The bill, please!
Un thé [sans] sucre, merci.|A tea without sugar, thanks.
Nous allons [commander] le dessert.|We’re going to order dessert.`,
`Je voudrais un sandwich.|Ask what I would like, politely.|Que voudriez-vous ?|Qu’est-ce que vous voudriez ?|Vous voudriez quoi ?|Vous désirez ?|Que désirez-vous ?
Je prends un thé.|Ask what I’m having.|Que prends-tu ?|Tu prends quoi ?|Qu’est-ce que tu prends ?|Que prenez-vous ?
Nous sommes quatre.|Ask how many of us there are.|Vous êtes combien ?|Combien êtes-vous ?|Vous êtes combien de personnes ?
Oui, je voudrais un dessert.|Offer me dessert, using vous.|Vous voulez un dessert ?|Voulez-vous un dessert ?|Vous voudriez un dessert ?|Voudriez-vous un dessert ?|Est-ce que vous voulez un dessert ?`);

unit('La santé','Health & the body','Name body parts and explain how you feel.',
'To say what hurts, use « avoir mal » and a form of « à ». Compare « à la tête », « au dos », « à l’oreille » and « aux pieds ». Use the definite article here even when English uses “my.”',
'Head=la tête|Throat=la gorge|Back=le dos|Stomach (belly)=le ventre|Arm=le bras|Hand=la main|Leg=la jambe|Foot=le pied|Ear=l’oreille|Tooth=la dent|Nose=le nez|Knee=le genou|Fever=la fièvre|Sick=malade|Tired (feminine)=fatiguée|Doctor=le médecin|Pharmacy=la pharmacie|To rest=se reposer|To cough=tousser|To feel=se sentir',
`J’ai mal [aux] pieds.|My feet hurt.
Elle a mal à la [tête].|She has a headache.
Il a de la [fièvre].|He has a fever.
Tu dois te [reposer].|You need to rest.`,
`J’ai mal au dos.|Ask where it hurts.|Où as-tu mal ?|Tu as mal où ?|Où est-ce que tu as mal ?
Je me sens mieux.|Ask how I feel.|Comment te sens-tu ?|Tu te sens comment ?|Comment est-ce que tu te sens ?
Oui, j’ai de la fièvre.|Ask if I have a fever.|Tu as de la fièvre ?|As-tu de la fièvre ?|Est-ce que tu as de la fièvre ?
Je vais à la pharmacie.|Ask where I’m going.|Où vas-tu ?|Tu vas où ?|Où est-ce que tu vas ?`);

unit('En vacances','Travel & plans','Plan a trip and talk about what you’re going to do.',
'Make the near future with a present form of « aller » followed by an infinitive. « Nous allons voyager » means “We’re going to travel.” Destinations include « à Lyon », « en France », « au Canada » and « aux États-Unis ».',
'Vacation=les vacances|Trip=le voyage|Beach=la plage|Mountain=la montagne|Sea=la mer|Countryside=la campagne|Suitcase=la valise|Passport=le passeport|Plane=l’avion|Hotel=l’hôtel|By car=en voiture|By train=en train|To travel=voyager|To visit (a place)=visiter|To stay=rester|To go=aller|Next week=la semaine prochaine|This summer=cet été|With whom?=avec qui',
`Nous allons [voyager] en train.|We’re going to travel by train.
Je vais [au] Canada.|I’m going to Canada.
Ma [valise] est prête.|My suitcase is ready.
Ils vont à la [plage].|They’re going to the beach.`,
`Je vais partir samedi.|Ask when I’m going to leave.|Quand vas-tu partir ?|Tu vas partir quand ?|Quand est-ce que tu vas partir ?
Je vais à Nice.|Ask where I’m going.|Où vas-tu ?|Tu vas où ?|Où est-ce que tu vas ?
Je voyage avec mes parents.|Ask who I travel with.|Avec qui voyages-tu ?|Tu voyages avec qui ?|Avec qui est-ce que tu voyages ?
On va visiter le château.|Ask what we’re going to visit, using on.|Qu’est-ce qu’on va visiter ?|On va visiter quoi ?|Que va-t-on visiter ?`);


unit('Les amis','Friends & relationships','Introduce a friend and explain what makes you get along.',
'Use « qui » if the missing word does the action, as in « une amie qui écoute ». Use « que » if another subject does it, as in « une amie que je connais ». Before a vowel sound, « que » becomes « qu’ ».',
'Friend (female)=une amie=l’amie=une copine|Friend (male)=un ami=l’ami=un copain|Friendship=l’amitié|Neighbor (male)=le voisin|Team=l’équipe|Trust=la confiance|Honest=honnête|Patient (feminine)=patiente|Generous (male)=généreux|To help=aider|To share=partager|To get along with=s’entendre avec|To argue=se disputer|To know (a person)=connaître|To meet=rencontrer|Because=parce que=car|Together=ensemble|Often=souvent',
`C’est un ami [qui] écoute.|He’s a friend who listens.
Voici la fille [que] je connais.|Here’s the girl I know.
On travaille souvent [ensemble].|We often work together.
Je m’entends bien [avec] Paul.|I get along well with Paul.`,
`Ma meilleure amie s’appelle Zoé.|Ask my best friend’s name. She’s a girl.|Comment s’appelle ta meilleure amie ?|Ta meilleure amie s’appelle comment ?|Quel est le prénom de ta meilleure amie ?
Je l’aime bien parce qu’il est drôle.|Ask why I like him.|Pourquoi l’aimes-tu bien ?|Pourquoi est-ce que tu l’aimes bien ?|Pourquoi tu l’aimes bien ?
Je connais Léo depuis deux ans.|Ask how long I’ve known Léo.|Depuis quand connais-tu Léo ?|Depuis combien de temps connais-tu Léo ?|Tu connais Léo depuis combien de temps ?
Oui, on s’entend bien.|Ask if we get along, using vous.|Vous vous entendez bien ?|Est-ce que vous vous entendez bien ?|Vous entendez-vous bien ?`);

unit('En ligne','Technology & media','Explain your screen habits and discuss digital activities.',
'Replace a direct object with « le », « la » or « les » before the verb. « Je lis les messages » becomes « Je les lis ». Before a vowel sound, « le » and « la » shorten to « l’ ».',
'Computer=l’ordinateur|Phone=le téléphone|Screen=l’écran|Keyboard=le clavier|Headphones=le casque=les écouteurs|Message=le message|Photo=la photo|Video=la vidéo|App=l’application|Website=le site web=le site internet|Social media=les réseaux sociaux|To send=envoyer|To receive=recevoir|To download=télécharger|To use=utiliser|To turn off=éteindre|To read=lire|Online=en ligne',
`Tes messages ? Je [les] lis le soir.|Your messages? I read them at night.
Tu peux [envoyer] la photo ?|Can you send the photo?
Cet [écran] est très grand.|This screen is very big.
Cette vidéo, je [la] regarde demain.|That video, I’m watching it tomorrow.`,
`J’utilise mon ordinateur pour étudier.|Ask why I use my computer.|Pourquoi utilises-tu ton ordinateur ?|Pourquoi est-ce que tu utilises ton ordinateur ?|Tu utilises ton ordinateur pour quoi faire ?
J’envoie un message à ma sœur.|Ask who I’m sending a message to.|À qui envoies-tu un message ?|Tu envoies un message à qui ?|À qui est-ce que tu envoies un message ?
Je les lis le soir.|Ask when I read my messages.|Quand lis-tu tes messages ?|Tu lis tes messages quand ?|Quand est-ce que tu lis tes messages ?
Oui, je joue en ligne.|Ask if I play online.|Tu joues en ligne ?|Joues-tu en ligne ?|Est-ce que tu joues en ligne ?`);

unit('Le week-end','Weekend stories','Tell a friend what happened last weekend.',
'Use the passé composé for a completed event. Put a present form of « avoir » before a past participle. For regular -er verbs, change -er to -é. Some participles are irregular, like « fait », « vu » and « pris ».',
'Yesterday=hier|The day before yesterday=avant-hier|Last night=hier soir|Last weekend=le week-end dernier|Movie=le film|Show=le spectacle|Ticket=le billet|Concert=le concert|First (in sequence)=d’abord|Afterwards=ensuite=après=puis|Finally=enfin=finalement|To see=voir|To do=faire|To take=prendre|To finish=finir|To wait for=attendre|To watch=regarder|To lose=perdre',
`Hier, j’ai [vu] un film.|Yesterday I saw a movie.
On a [pris] le bus.|We took the bus.
Le concert a [fini] à dix heures.|The concert ended at ten.
Nous avons joué au foot [hier].|We played soccer yesterday.`,
`J’ai vu un film hier soir.|Ask what I did last night.|Qu’est-ce que tu as fait hier soir ?|Qu’as-tu fait hier soir ?|Tu as fait quoi hier soir ?
On a pris le bus.|Ask how we got there, using vous.|Comment êtes-vous arrivés ?|Comment êtes-vous arrivées ?|Vous y êtes allés comment ?|Comment y êtes-vous allés ?
J’ai regardé le match avec Léa.|Ask who watched the game with me.|Avec qui as-tu regardé le match ?|Tu as regardé le match avec qui ?|Avec qui est-ce que tu as regardé le match ?
Oui, j’ai fini mes devoirs.|Ask whether I finished my homework.|As-tu fini tes devoirs ?|Tu as fini tes devoirs ?|Est-ce que tu as fini tes devoirs ?`);

unit('Mon enfance','Childhood & memories','Talk about things you used to do.',
'The imparfait describes past routines and background. Take the present « nous » form, remove -ons and add -ais, -ais, -ait, -ions, -iez or -aient. « Nous jouons » gives « je jouais ». The stem for « être » is ét-.',
'Childhood=l’enfance|Memory (a recollection)=le souvenir|Playground=l’aire de jeux|Swing=la balançoire|Toy=le jouet|Story=l’histoire|Village=le village|Schoolyard=la cour de récréation|In the past=autrefois=avant|Always=toujours|Sometimes=parfois=quelquefois|Every summer=chaque été=tous les étés|When=quand=lorsque|To remember=se souvenir=se rappeler|To live (reside)=habiter=vivre|To believe=croire|To love=aimer=adorer|To play=jouer',
`Quand j’[étais] petit, je lisais beaucoup.|When I was little, I read a lot.
Nous [habitions] dans un village.|We used to live in a village.
Elle jouait [souvent] dehors.|She often played outside.
Mon [jouet] préféré était un train.|My favorite toy was a train.`,
`J’habitais à Lyon.|Ask where I used to live.|Où habitais-tu ?|Tu habitais où ?|Où est-ce que tu habitais ?
Je jouais au parc après l’école.|Ask what I used to do after school.|Que faisais-tu après l’école ?|Tu faisais quoi après l’école ?|Qu’est-ce que tu faisais après l’école ?
Mon jouet préféré était un train.|Ask what my favorite toy was.|Quel était ton jouet préféré ?|C’était quoi, ton jouet préféré ?|Ton jouet préféré, c’était quoi ?
J’avais huit ans.|Ask how old I was.|Quel âge avais-tu ?|Tu avais quel âge ?|Quel âge est-ce que tu avais ?`);

unit('Le voyage','Trains & journeys','Ask about a train and describe where you went.',
'Some verbs of movement, including « aller », « venir », « partir » and « arriver », use « être » in the passé composé. The past participle agrees with the subject. Compare « il est parti » and « elles sont parties ».',
'Platform=le quai|Train station=la gare|Schedule=l’horaire|Departure=le départ|Arrival=l’arrivée|Delay=le retard|One-way ticket=un aller simple|Round trip=un aller-retour|Seat=la place=le siège|Luggage=les bagages|Connection (train)=la correspondance|To reserve=réserver|To arrive=arriver|To leave=partir|To go back=retourner=rentrer|To come=venir|To miss (a train)=rater=manquer|On time=à l’heure',
`Elles sont [parties] à midi.|They left at noon. (all girls)
Le train a dix minutes de [retard].|The train is ten minutes late.
Lina est [arrivée] ce matin.|Lina arrived this morning.
Nous avons raté la [correspondance].|We missed the connection.`,
`Le train part à huit heures.|Ask the departure time.|À quelle heure part le train ?|Le train part à quelle heure ?|À quelle heure le train part-il ?
Elle est partie hier.|Ask when she left.|Quand est-elle partie ?|Elle est partie quand ?|Quand est-ce qu’elle est partie ?
Ils sont allés à Paris.|Ask where they went.|Où sont-ils allés ?|Où est-ce qu’ils sont allés ?|Ils sont allés où ?
Oui, j’ai réservé une place.|Ask if I reserved a seat.|As-tu réservé une place ?|Tu as réservé une place ?|Est-ce que tu as réservé une place ?`);

unit('En fête','Holidays & traditions','Describe a celebration and tell a story about it.',
'Use the imparfait for what was already happening and the passé composé for the event that interrupted it. « On dansait quand le téléphone a sonné » means “We were dancing when the phone rang.”',
'Celebration=la fête|Gift=le cadeau|Candle=la bougie|Cake=le gâteau|Fireworks display=le feu d’artifice|Parade=le défilé|Guest (male)=l’invité|Invitation=l’invitation|Midnight=minuit|New Year’s Day=le jour de l’an=le nouvel an|To celebrate=fêter=célébrer|To invite=inviter|To give (a gift)=offrir|To dance=danser|To blow out=souffler=éteindre|To decorate=décorer|Suddenly=tout à coup=soudain|While=pendant que',
`On [dansait] quand Luc est arrivé.|We were dancing when Luc arrived.
J’ai reçu un [cadeau].|I received a gift.
Elle a soufflé les [bougies].|She blew out the candles.
Il faisait nuit quand le spectacle a [commencé].|It was dark when the show began.`,
`On fêtait mon anniversaire.|Ask what we were celebrating, using vous.|Que fêtiez-vous ?|Qu’est-ce que vous fêtiez ?|Vous fêtiez quoi ?
J’ai invité mes cousins.|Ask who I invited.|Qui as-tu invité ?|Qui est-ce que tu as invité ?|Tu as invité qui ?
Le défilé a commencé à midi.|Ask what time the parade started.|À quelle heure a commencé le défilé ?|Le défilé a commencé à quelle heure ?|À quelle heure le défilé a-t-il commencé ?
Il pleuvait pendant la fête.|Ask about the weather during the party.|Quel temps faisait-il pendant la fête ?|Il faisait quel temps pendant la fête ?|Quel temps est-ce qu’il faisait pendant la fête ?`);

unit('La planète','Nature & conservation','Explain what people can do to protect the planet.',
'Use a form of « pouvoir » (can) or « devoir » (must) with an infinitive. « Nous pouvons recycler » means “We can recycle.” The expression « il faut » also takes an infinitive and expresses a general need.',
'Environment=l’environnement|Planet=la planète|Forest=la forêt|River=la rivière=le fleuve|Ocean=l’océan|Tree=l’arbre|Waste=les déchets|Trash can=la poubelle|Plastic=le plastique|Air=l’air|Energy=l’énergie|To protect=protéger|To save (resources)=économiser|To recycle=recycler|To sort=trier|To reduce=réduire|To be able to=pouvoir|To have to=devoir|To throw away=jeter',
`Il faut [protéger] les forêts.|We need to protect forests.
Nous pouvons [recycler] le papier.|We can recycle paper.
Ils trient les [déchets].|They sort the waste.
Tu dois [économiser] l’eau.|You have to save water.`,
`On peut recycler le verre.|Ask what we can recycle, using on.|Que peut-on recycler ?|On peut recycler quoi ?|Qu’est-ce qu’on peut recycler ?
Je marche pour réduire la pollution.|Ask why I walk.|Pourquoi marches-tu ?|Pourquoi est-ce que tu marches ?|Pourquoi tu marches ?
Il faut économiser l’eau.|Ask what we need to save, using il faut.|Que faut-il économiser ?|Il faut économiser quoi ?|Qu’est-ce qu’il faut économiser ?
Oui, nous trions nos déchets.|Ask whether we sort our waste.|Est-ce que vous triez vos déchets ?|Vous triez vos déchets ?|Triez-vous vos déchets ?`);

unit('Mon avenir','Careers & the future','Share a dream and describe your future plans.',
'For the futur simple, start with the infinitive, drop the final e of -re verbs and add -ai, -as, -a, -ons, -ez or -ont. Some verbs have special stems. « Être » uses ser-, « avoir » uses aur- and « aller » uses ir-.',
'Future=l’avenir=le futur|Dream=le rêve|Career=la carrière|Profession=le métier=la profession|Job=l’emploi=le travail|Doctor=le médecin|Engineer (female)=une ingénieure=l’ingénieure|Artist=un artiste=une artiste=l’artiste|Teacher (female)=une professeure=la professeure|University=l’université|To study=étudier|To become=devenir|To work=travailler|To succeed=réussir|To hope=espérer|Later=plus tard|Next year=l’année prochaine|One day=un jour|In ten years=dans dix ans',
`Un jour, je [serai] médecin.|One day I’ll be a doctor.
Tu [iras] à l’université.|You’ll go to university.
Elle veut [devenir] ingénieure.|She wants to become an engineer.
Nous voyagerons l’année [prochaine].|We’ll travel next year.`,
`Je serai artiste.|Ask what I’ll be later in life.|Que seras-tu plus tard ?|Qu’est-ce que tu seras plus tard ?|Tu seras quoi plus tard ?|Quel métier feras-tu ?
J’étudierai à Montréal.|Ask where I’ll study.|Où étudieras-tu ?|Tu étudieras où ?|Où est-ce que tu étudieras ?
Je veux devenir médecin.|Ask what I want to become.|Que veux-tu devenir ?|Tu veux devenir quoi ?|Qu’est-ce que tu veux devenir ?
Je commencerai l’année prochaine.|Ask when I’ll start.|Quand commenceras-tu ?|Tu commenceras quand ?|Quand est-ce que tu commenceras ?`);


// Definition prompts for the first eight vocabulary cards of each unit.
const clues=`A polite daytime greeting|A casual greeting for a friend|A greeting after night falls|A standard farewell|A farewell suggesting you’ll meet again soon|A farewell when you’ll meet the next day|A wish before someone goes to sleep|Words you say before giving your name
The number of corners on a circle|The number that comes before two|The number in a pair|The number of sides of a triangle|The number of seasons in a year|Half of ten|The number of faces on a cube|The number of days in a week
A school between elementary and high school|A general word for a place of education|The room where a lesson happens|A man who teaches a class|A girl attending class|A bag carried on your back|Bound pages you read|Bound pages for taking notes
A group of related people|A female parent|A male parent|People who raise you as their child|A male sibling|A female sibling|A parent’s father|A parent’s mother
The color of a ripe strawberry|The color of a clear daytime sky|The color of fresh grass|The color of a ripe lemon|A light shade of red|The color of lavender|The color of a pumpkin|The color of fresh snow
Take part in a game|Move through water using your arms and legs|Move your body to music|Make music with your voice|Understand words on a page|Make a picture with a pencil|Pay attention to a sound|Look at something on purpose
A report predicting the weather|One of four parts of a year|The season after winter|The hottest season in France|The season when many leaves fall|The coldest season in France|The star that lights the Earth|Water falling from clouds
The first meal of the day|A meal around noon|An evening meal|A food made by baking dough|A spread made from churned cream|A dairy food such as brie|A white drink from a cow|A clear liquid you drink when thirsty
Stop sleeping|Get out of bed|Put clothes on|Go to bed for the night|Wash yourself|Clean your teeth with a brush|Eat the morning meal|Leave a place
A house for a household|A home in a building with other homes|A room for sleeping|A room for sitting together|A room where meals are cooked|A room with a tub or shower|An outdoor area for growing plants|A piece of furniture for sleeping
A general word for things you wear|A top with a collar and buttons|A garment with two separate legs|A garment hanging from the waist without separate legs|One garment with a top and skirt|A short outer layer over a shirt|Heavy outerwear for cold days|A knitted top pulled over your head
An urban area with many neighborhoods|A road lined with buildings|A place to borrow books|A place to buy books|A shop that sells fresh bread|A public green space|A place to see a movie|A building with exhibits
A place with stalls selling produce|A red berry with seeds on the outside|A fuzzy fruit with a hard pit|A red fruit often used in pasta sauce|An orange root vegetable|A vegetable used for fries|A layered bulb that can make your eyes water|A powder made by grinding grain
A list of dishes and prices|A small first course|The central course of a meal|A sweet course at the end|A slip showing what you owe|A man who takes your order|A woman who takes your order|A filling between slices of bread
The part of the body containing the brain|The passage behind your mouth|The part of your torso along the spine|The front of your body below your chest|The limb from shoulder to hand|The part with fingers|The limb used for walking|The part that goes inside a shoe
Time away from school for a break|A journey from one place to another|A sandy area beside the sea|A very high natural peak|A large body of salt water near land|Rural land outside cities|A case for packing clothes|An official document for international travel
A female friend|A male friend|The bond between friends|A man who lives nearby|A group that plays together|Belief that someone is reliable|Truthful and sincere|Able to wait calmly, describing a girl
A device that runs programs|A device for making calls|The display you look at|A set of keys for typing|A headset worn over the ears|A note sent to someone|A still image from a camera|A recording of moving images
The day before today|Two days before today|The evening before today|The most recent Saturday and Sunday in the past|A movie you can see at a cinema|A performance on stage|Proof of admission to an event|A live music performance
The early years of someone’s life|An event you recall from the past|An area set up with play equipment|A hanging seat that moves back and forth|An object a child plays with|A tale someone tells|A small community in the countryside|An outdoor space used at recess
The platform where passengers board|The station where trains stop|A list of scheduled times|The act of leaving|Reaching a destination|Extra time spent waiting past schedule|A ticket to a destination only|A ticket for both directions
A gathering to celebrate|Something given as a present|A stick of wax with a wick|A baked birthday treat|A display of colorful explosions in the sky|A procession through the streets|A man invited to a gathering|A request to attend an event
The natural world around us|A body like Earth orbiting a star|A large area full of trees|A natural stream of flowing water|A vast expanse of salt water|A tall plant with a trunk|Things people throw away|A container for trash
The time still to come|A hope or ambition|A path through working life|A trade or profession|A paid position|A professional who treats patients|A woman who designs technical solutions|A person who makes art`.split('\n');
course.forEach((u,id)=>clues[id].split('|').forEach((clue,i)=>u.words[i].clue=clue));

