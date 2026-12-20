// Each verb supplies all six persons. Past participles with être agree with
// the named subject. A slash in the stem below separates the subject frame.
const forms = {};
function verb(label, paradigm, time='Présent') {
  forms[label]={time,inf:label.split(':')[0],values:paradigm.split('|')};
}
verb('être','suis|es|est|sommes|êtes|sont');
verb('avoir','ai|as|a|avons|avez|ont');
verb('aller','vais|vas|va|allons|allez|vont');
verb('faire','fais|fais|fait|faisons|faites|font');
verb('boire','bois|bois|boit|buvons|buvez|boivent');
verb('mettre','mets|mets|met|mettons|mettez|mettent');
verb('prendre','prends|prends|prend|prenons|prenez|prennent');
verb('écrire','écris|écris|écrit|écrivons|écrivez|écrivent');
verb('s’appeler','m’appelle|t’appelles|s’appelle|nous appelons|vous appelez|s’appellent');
verb('se lever','me lève|te lèves|se lève|nous levons|vous levez|se lèvent');
verb('se coucher','me couche|te couches|se couche|nous couchons|vous couchez|se couchent');
verb('se sentir','me sens|te sens|se sent|nous sentons|vous sentez|se sentent');
verb('acheter','achète|achètes|achète|achetons|achetez|achètent');
verb('choisir','choisis|choisis|choisit|choisissons|choisissez|choisissent');
verb('connaître','connais|connais|connaît|connaissons|connaissez|connaissent');
verb('envoyer','envoie|envoies|envoie|envoyons|envoyez|envoient');
verb('lire','lis|lis|lit|lisons|lisez|lisent');
verb('pouvoir','peux|peux|peut|pouvons|pouvez|peuvent');
verb('devoir','dois|dois|doit|devons|devez|doivent');
verb('manger','mange|manges|mange|mangeons|mangez|mangent');
verb('ranger','range|ranges|range|rangeons|rangez|rangent');
for(const inf of ['habiter','parler','travailler','aimer','jouer','adorer','porter','tourner','couper','aider','regarder']) {
  verb(inf,['e','es','e','ons','ez','ent'].map(e=>inf.slice(0,-2)+e).join('|'));
}
for(const [inf,pp] of Object.entries({voir:'vu',faire:'fait',prendre:'pris',inviter:'invité',finir:'fini'})){
  verb(inf+':pc',forms.avoir.values.map(a=>a+' '+pp).join('|'),'Passé composé');
}
for(const [inf,pp] of Object.entries({partir:'parti',arriver:'arrivé',aller:'allé'})) {
  verb(inf+':pc',forms.être.values.map(a=>a+' '+pp).join('|'),'Passé composé');
}
for(const [inf,stem] of Object.entries({être:'ét',jouer:'jou',habiter:'habit',danser:'dans'})){
  verb(inf+':imp',['ais','ais','ait','ions','iez','aient'].map(e=>stem+e).join('|'),'Imparfait');
}
for(const [inf,stem] of Object.entries({être:'ser',aller:'ir',travailler:'travailler',avoir:'aur'})){
  verb(inf+':fut',['ai','as','a','ons','ez','ont'].map(e=>stem+e).join('|'),'Futur simple');
}
const targets = [
  'être/à Bellevue|habiter/à Paris|parler/français',
  'avoir/douze ans|être/en sixième',
  'écrire/avec un stylo|avoir/un cahier|travailler/en classe',
  'avoir/un frère|aimer/les chats',
  'être/timide*|avoir/les yeux bleus|porter/des lunettes',
  'jouer/au tennis|faire/du vélo|adorer/la musique',
  'faire/du ski en hiver|aimer/le soleil',
  'manger/du pain|boire/du lait|prendre/le petit déjeuner',
  'se lever/à sept heures|se coucher/tôt|prendre/le bus',
  'mettre/la table|faire/la vaisselle|ranger/le salon',
  'porter/un pull|choisir/une veste|acheter/des baskets',
  'aller/au parc|tourner/à gauche',
  'acheter/des fraises|couper/les tomates|faire/les courses',
  'prendre/un dessert|choisir/un plat|boire/de l’eau',
  'avoir/mal au dos|se sentir/mieux|devoir/se reposer',
  'aller/visiter Lyon|faire/les valises|prendre/l’avion',
  'connaître/bien Zoé|aider/un ami',
  'envoyer/une photo|lire/les messages|regarder/une vidéo',
  'faire:pc/du sport hier|voir:pc/un film samedi|finir:pc/le dessin hier soir',
  'habiter:imp/à Lyon à cette époque|jouer:imp/dehors tous les soirs|être:imp/souvent au parc',
  'arriver:pc/hier soir|partir:pc/à huit heures|aller:pc/à la gare|prendre:pc/le train',
  'danser:imp/quand Paul est arrivé|inviter:pc/des amis hier|être:imp/à la fête quand il a commencé à pleuvoir',
  'pouvoir/recycler le verre|devoir/protéger la forêt',
  'être:fut/à Montréal dans dix ans|aller:fut/à l’université|travailler:fut/à Paris|avoir:fut/un métier intéressant'
];
const people = ['Je','Tu','Lina','Mon ami et moi','Ta sœur et toi','Mes amis'];
const altPeople = ['Je','Tu','Mon frère','Nous','Vous','Lina et Zoé'];
const personNames = ['je','tu','il / elle','nous','vous','ils / elles'];
course.forEach(u=>{
  u.verbs = targets[u.id].split('|').map(str=>{
    const [key,end]=str.split('/');
    const f=forms[key];
    return {...f,key,end};
  });
  u.grammar = u.verbs.flatMap(({inf,time,values,end,key},v)=>values.map((value,i)=>{
    let subject=(v%2?altPeople:people)[i];
    let answers=[value];
    const accord=key.endsWith(':pc') && ['aller','arriver','partir'].includes(inf);
    if(accord){
      // Avoid ambiguous number and gender with vous and unnamed speakers.
      if(i===4)subject='Paul et toi';
      if(i===2&&subject==='Lina')answers=[value+'e'];
      if(i>=3)answers=[value+(subject==='Lina et Zoé'?'es':'s')];
      if(i<2)answers.push(value+'e');
    }
    if(i===0&&/^[aeéêhiouy]/i.test(value))subject='J’';
    const before=subject+(subject==='J’'?'':' ');
    let after=' '+end.replace('*',i>=3?'s':'')+'.';
    if(end==='se reposer')after=' '+['me','te','se','nous','vous','se'][i]+' reposer.';
    const reason=subject+' → '+personNames[i]+' · '+inf+' · '+time;
    return {inf,time,subject,reason,before,after,answers,fr:before+answers[0]+after,key,person:i};
  }));
});
