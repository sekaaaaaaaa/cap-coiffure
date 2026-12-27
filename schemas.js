// Schémas à compléter et grilles du carnet de pratique
{const T=(x,y,t,s=17)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700">${t}</text>`,G=(w,h,l,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}"><g font-family="sans-serif" text-anchor="middle" fill="#35111d">${b}</g></svg>`,I='#35111d';
const row=(y,n,w,h,f,r,nuc)=>Array.from({length:n},(_,i)=>`<rect x="${14+i*w}" y="${y}" width="${w-2}" height="${h}" rx="${r}" fill="${f}" stroke="${I}"/>${nuc?`<circle cx="${13+i*w+w/2}" cy="${y+h/2}" r="3.5" fill="${I}"/>`:''}`).join('');
FIG.epid=G(320,190,"Les quatre couches de l'épiderme numérotées",row(12,5,44,7,'#f3e2c8',3)+row(21,5,44,7,'#ecd3b4',3)+row(30,5,44,7,'#f3e2c8',3)+row(44,7,31,15,'#efcfd2',5,1)+row(66,9,24,22,'#e9b3b9',7,1)+row(91,9,24,22,'#e9b3b9',7,1)+row(121,11,20,28,'#c97a90',5,1)+`<path d="M10 154H236" stroke="${I}" stroke-width="3"/><g stroke="${I}">${[[25,1],[52,2],[88,3],[135,4]].map(([y])=>`<path d="M232 ${y}H272"/>`).join('')}</g>`+T(288,31,1)+T(288,58,2)+T(288,94,3)+T(288,141,4));
const foll=(x,d,top,bulb)=>`<path d="M${x-13} 50C${x-12} 80 ${x-13} ${d-24} ${x-14} ${d-10}Q${x} ${d+14} ${x+14} ${d-10}C${x+13} ${d-24} ${x+12} 80 ${x+13} 50Z" fill="#fbeee6" stroke="${I}"/><path d="M${x+4} ${top}Q${x-2} 60 ${x} ${bulb}" stroke="#4b0c25" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${bulb}" rx="7" ry="8" fill="#7a1f3d"/>`;
FIG.cycle=G(320,215,'Trois phases de la vie du cheveu numérotées',`<path d="M8 50H312V72H8Z" fill="#e9b9a8" stroke="${I}"/><path d="M8 72H312V178H8Z" fill="#efcfd2" stroke="${I}"/>${foll(60,166,10,160)}${foll(160,134,10,118)}${foll(260,108,14,86)}<path d="M53 172q7-12 14 0Z" fill="${I}"/><path d="M153 150q7-12 14 0Z" fill="${I}"/><path d="M253 128q7-12 14 0Z" fill="${I}"/>`+T(60,202,1)+T(160,202,2)+T(260,202,3));
FIG.visage=G(330,150,'Quatre formes de visage numérotées',[['M42 14C68 14 74 40 72 62C70 88 56 108 42 108C28 108 14 88 12 62C10 40 16 14 42 14Z',42],['M124 20C152 20 166 40 166 62C166 88 148 104 124 104C100 104 82 88 82 62C82 40 96 20 124 20Z',124],['M182 26Q184 18 192 18H234Q242 18 244 26V84Q240 102 228 104H198Q186 102 182 84Z',213],['M290 6C314 6 318 24 318 46V84C316 106 304 116 290 116C276 116 264 106 262 84V46C262 24 266 6 290 6Z',290]].map(([p,x],i)=>`<path d="${p}" fill="${i%2?'#dfe3d2':'#efcfd2'}" stroke="${I}" stroke-width="2"/><circle cx="${x-13}" cy="54" r="2.6"/><circle cx="${x+13}" cy="54" r="2.6"/><path d="M${x-9} 82Q${x} 89 ${x+9} 82" stroke="${I}" stroke-width="2" fill="none"/>`+T(x,140,i+1)).join(''));
FIG.profil=G(330,170,'Trois profils numérotés, tournés vers la gauche',['M28 14Q24 34 26 52L12 74Q20 78 27 78L22 88Q26 92 22 98Q28 102 25 124Q34 136 58 132V148H98V14Q62 4 28 14Z','M146 14Q132 34 134 52L116 72Q122 78 128 78L118 88Q122 92 118 98Q128 104 138 122Q150 134 170 132V148H210V14Q176 4 146 14Z','M238 14Q236 34 246 52L236 72Q242 78 250 78L246 88Q250 92 244 98Q246 104 230 122Q236 138 268 132V148H314V14Q276 4 238 14Z'].map((p,i)=>`<path d="${p}" fill="${['#efcfd2','#dfe3d2','#ecd3b4'][i]}" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><circle cx="${[40,150,258][i]}" cy="58" r="3"/>`+T([66,176,284][i],166,i+1)).join(''));
const C=['#17110f','#2b1c16','#3d281d','#523626','#6b4830','#8a623f','#a98050','#c49f68','#dcbd86','#efdcb0'],L=[1,3,4,6,7,9];
FIG.tons=G(330,96,'Échelle des hauteurs de ton de 1 à 10',C.map((c,i)=>`<path d="M${7+i*32} 8h29v50q-14 14-29 0Z" fill="${c}" stroke="${I}"/>`+(L.includes(i+1)?T(21+i*32,88,i+1):`<circle cx="${21+i*32}" cy="82" r="2.5"/>`)).join(''));
FIG.reflet=G(330,96,'Six reflets numérotés de 1 à 6',['#3f68b0','#75489c','#efc53d','#e07b2c','#7d2a35','#d3202f'].map((c,i)=>`<circle cx="${32+i*53}" cy="34" r="22" fill="${c}" stroke="${I}" stroke-width="1.6"/>`+T(32+i*53,82,i+1)).join(''));
const dia=x=>`<path d="M${x} 8L${x+48} 56L${x} 104L${x-48} 56Z" fill="#fff" stroke="#c4182b" stroke-width="6" stroke-linejoin="round"/>`;
FIG.picto=G(330,142,'Trois pictogrammes de danger numérotés',dia(58)+`<path d="M58 28C74 44 78 56 72 68C68 78 48 78 44 68C39 57 48 53 47 43C53 46 55 50 56 53C61 46 61 38 58 28Z" fill="#111"/><path d="M42 82H74" stroke="#111" stroke-width="4"/>`+dia(165)+`<g fill="none" stroke="#111" stroke-width="7"><path d="M146 34L160 42M184 34L170 42"/></g><g fill="#111"><path d="M157 50q3-6 5 0a3 3 0 0 1-5 0M169 50q3-6 5 0a3 3 0 0 1-5 0M156 61q3-6 5 0a3 3 0 0 1-5 0M170 61q3-6 5 0a3 3 0 0 1-5 0"/><path d="M137 72H156Q159 80 163 72H165V79H144ZM168 74Q180 66 193 72L186 80H168Z"/></g>`+dia(272)+`<path d="M265 28H279L276 66H268Z" fill="#111"/><circle cx="272" cy="79" r="6" fill="#111"/>`+T(58,134,1)+T(165,134,2)+T(272,134,3))}
// clé : [titre, réponses (variantes séparées par |), dessin]
const SCH={
tige:["La tige du cheveu",["cuticule","cortex","moelle|médulla"]],
couches:["Le cuir chevelu",["épiderme","derme","bulbe","hypoderme"]],
pilo:["L'appareil pilo-sébacé",["tige pilaire|tige|poil|cheveu","ostium|orifice","glande sébacée","muscle horripilateur|muscle arrecteur|muscle pilomoteur","follicule|follicule pileux","papille","glande sudoripare"]],
cycle:["La vie du cheveu",["anagène|croissance|pousse","catagène|transition|arrêt","télogène|repos|chute"]],
epid:["Les couches de l'épiderme",["cornée|couche cornée","granuleuse|couche granuleuse","épineuse|couche épineuse","basale|germinative|couche basale"]],
crane:["Les os du crâne",["frontal","pariétal","occipital","temporal","mandibule|mâchoire"]],
visage:["Les formes de visage",["ovale","rond","carré","allongé|rectangle|long|rectangulaire"]],
profil:["Les profils",["rectiligne|droit","convexe","concave"]],
cercle:["Les couleurs secondaires",["orange","violet","vert"]],
tons:["Les hauteurs de ton",["noir","châtain foncé","châtain","blond foncé","blond","blond très clair"],["1","3","4","6","7","9"]],
reflet:["Les reflets",["cendré|bleu","irisé|violet","doré|jaune","cuivré|orange","acajou","rouge"]],
code:["Lire un numéro de couleur",["hauteur de ton|hauteur","reflet principal|premier reflet|reflet primaire","reflet secondaire|deuxième reflet|second reflet"]],
tensio:["Le tensio-actif",["hydrophobe|lipophile|queue hydrophobe|queue lipophile|queue","hydrophile|tête hydrophile|tête|lipophobe"]],
micelle:["La micelle",["hydrophile|tête hydrophile|tête","lipophile|hydrophobe|queue lipophile|queue hydrophobe|queue","matière grasse|gras|sébum|saleté"]],
ph:["L'échelle de pH",["acide","neutre","basique|alcalin"]],
picto:["Les pictogrammes de danger",["inflammable|s'enflamme|feu","corrosif|ronge","irritant|nocif|allergie|allergisant"]],
com:["La communication",["émetteur","message","récepteur","feedback|retour|message en retour|réponse"]]};
const COM=["Poste propre du début à la fin","Temps tenu"],CRIT={
h:["Longueurs égales des deux côtés","Fondu sans marche","Contours nets","Coiffage terminé",...COM],
f:["Base droite et régulière","Dégradé sans trou ni marche","Longueur retirée respectée","Brushing et volume égaux",...COM],
c:["Sections nettes","Racines toutes couvertes","Peau et contour propres","Produit bien dosé et rincé",...COM],
e:["Séparations nettes","Bigoudis bien sur leur base","Tension régulière","Pointes bien à plat",...COM],
s:["Eau à bonne température, visage sec","Massage régulier","Frange symétrique","Longueur juste à sec",...COM],
b:["Mèches régulières","Racines décollées","Longueurs lisses ou bien ondulées","Pointes dans le même sens",...COM],
g:["Points faibles retravaillés","Geste plus régulier","Bonne posture, dos droit","Résultat net en photo",...COM]},
PT="fffhsbhfhcceecfhgggggb";
const GS=[["Le cheveu et la peau",["tige","couches","pilo","cycle","epid"]],["La tête et le visage",["crane","visage","profil"]],["Les produits",["tensio","micelle","ph","picto"]],["La couleur",["cercle","tons","reflet","code"]],["La vente",["com"]]];
