// Tout dans l'ordre de la formation : cours, fiches, planning, pratique
const LV=[["Niveau 1","Coupe, diagnostic, cheveu",["cpointes","ccarres","chomme","termes","diag","cuir","cheveu","morpho","shamp","materiel","cfrange"]],
["Niveau 2","Coiffage, produits, vente",["sech","coifF","coifH","prod1","relation","vente","temp","durable","comm"]],
["Niveau 3","Couleur, hygiène, permanente",["avant","color","colorim","hyg","perm","prod2","decol"]],
["Niveau 4","Santé, peau, entreprise",["malpro","peau","anat","esp","pse","act"]]];
const LC=LV.flatMap(l=>l[2]),COUPES=["cpointes","ccarres","chomme","cfrange"];
{const p=K.coupe[1],q=K.coupe[2],f=(...i)=>i.map(x=>p[x]),g=r=>q.filter(x=>r.test(x[0])),T=[["cpointes","Coupe femme : pointes et dégradés",[...f(4,5,9),"**Pointes** : 0°, guide fixe, lignes de 1 cm, doigts parallèles au sol.","**Jonctions** : relier le plateau et la base à 135°."],/dégradé à 90|effil/],["ccarres","Coupe femme : les carrés",f(0,1,2,3),/carré/],["chomme","Coupe homme",[...f(6,7),"**Ordre** : plateau, liaison, côtés, nuque, contours, coiffage."],/homme|plateau|nuque\.|peigne-tondeuse/],["cfrange","La frange",[...f(8),"**Cheveux fins** : prendre la frange plus en arrière.","**Entretien** : retouche une fois par mois."],/frange/]];
for(const[k,t,pts,r]of T)K[k]=[t,pts,g(r).filter(x=>k!=="ccarres"||!/homme/.test(x[0])),true];
delete K.coupe;const o={...K};for(const k in K)delete K[k];for(const k of[...LC,"reflexe"])K[k]=o[k]}
{const R=PLAN.slice(16),c=(...k)=>["cours",...k];PLAN.length=0;PLAN.push(
[["Coupe femme : pointes et dégradés",1,c("cpointes")],["Coupe femme : les carrés",1,c("ccarres")]],
[["Coupe homme",1,c("chomme")],["Les termes techniques de la coupe",1,c("termes")]],
[["Le diagnostic",1,c("diag")],["Biologie du cuir chevelu",1,c("cuir")]],
[["Biologie des cheveux",1,c("cheveu")],["Morphologie de la tête, shampoing et soins",2,c("morpho","shamp")]],
[["Le matériel, la frange",2,c("materiel","cfrange")],["Évaluation niveau 1",1,["eval",LV[0][2]]]],
[["Séchage, coiffage femme, coiffage homme",3,c("sech","coifF","coifH")],["Produits 1",1,c("prod1")]],
[["Relation client",1,c("relation")],["Les étapes de la vente",1,c("vente")]],
[["Mise en forme temporaire",1,c("temp")],["Mise en forme durable, communication",2,c("durable","comm")]],
[["Évaluation niveau 2",1,["eval",LV[1][2]]],["Avant la coloration, coloration",2,c("avant","color")]],
[["La colorimétrie",1,c("colorim")],["Hygiène",1,c("hyg")]],
[["Technique de permanente",1,c("perm")],["Produits 2",1,c("prod2")]],
[["Technique de décoloration",1,c("decol")],["Évaluation niveau 3",1,["eval",LV[2][2]]]],
[["Maladies professionnelles",1,c("malpro")],["Biologie de la peau",1,c("peau")]],
[["Anatomie, espaces de travail",2,c("anat","esp")],["Prévention santé environnement, début",0,c("pse")]],
[["Prévention santé environnement, fin",1,c("pse")],["L'activité de l'entreprise",1,c("act")]],
[["Révision du niveau 4",0,["rev",["pse","anat","esp"]]],["Évaluation niveau 4",1,["eval",LV[3][2]]]],...R);TH.length=0;PLAN.forEach(p=>TH.push(p.map(x=>x[2])))}
FI[0]=["@cpointes","cpointes","@ccarres"];FI[1]=["ccarres","@chomme","chomme"];FI[2]=["termes","@diag","diag"];FI[3]=["cuir","@cheveu","cheveu"];
{const o=[...PR],d=[...o[3]];d[2]=d[2].map((x,i)=>i===4?[40,"Sécher aux doigts, puis regarder la forme à sec et corriger ce qui dépasse."]:x);
const N=[3,1,0,5,7,6,2,9,4,8,10,11,13,16,17,18,19,20,21].map(i=>o[i]);N[0]=d;
N.unshift(["Égaliser les pointes, ligne droite",FEM,[[20,"Préparer le poste, puis s'entraîner à tenir les ciseaux à vide."],[15,"Mouiller, démêler, partager en 4, mesurer la longueur de départ."],[60,"Couper 1 cm seulement, à 0°, de la nuque vers les côtés. Lentement."],[20,"Sécher et contrôler la ligne à sec, de dos et de face."],[45,"Recommencer en enlevant encore 1 cm, en corrigeant les erreurs."],[20,"Photo de dos, rangement, désinfection."]],"La ligne est droite de dos et les deux côtés finissent à la même hauteur."]);
N.splice(2,0,["Carré droit",FEM,[[15,"Préparer, mouiller, partager en 4."],[70,"Couper le carré à 0° sur un guide fixe, de la nuque vers les côtés."],[25,"Contrôler : raie au milieu, puis cheveux basculés de chaque côté."],[30,"Sécher à plat, sans brosse ronde, pour voir la vraie ligne."],[25,"Corriger à la pointe des ciseaux."],[15,"Photos de face et de dos, rangement."]],"Une seule ligne nette, sans trou aux oreilles, même longueur des deux côtés."]);
N.splice(4,0,["Shampoing au bac et frange","Une personne pour le shampoing, ou la tête sur étau. Shampoing, soin, 2 serviettes, peigne démêloir. Pour la frange : ciseaux droits, peigne, pinces.",[[10,"Préparer le bac, le linge et le diagnostic."],[25,"Shampoing complet et soin, en parlant à voix haute comme à un client."],[15,"Essorer, démêler, installer au poste."],[45,"Frange droite : triangle, milieu, côtés, symétrie."],[45,"La transformer en frange rideau ou arrondie, en piquetant."],[25,"Sécher à la brosse ronde et vérifier à sec."],[15,"Photos, nettoyage du bac et des outils."]],"Aucune eau sur le visage, frange symétrique, plus longue que prévu et jamais plus courte."]);
PR.length=0;PR.push(...N);
VID.length=0;VID.push("Égalisation des pointes","Le dégradé à 90°","Coupe au carré","Coupe homme","Le shampoing","Les différentes techniques de brushing","Coupe homme","Les différentes techniques de brushing",0,"La coloration","La coloration","La permanente classique","La permanente classique")}
const X4=["homme","coloration","application","enroulage","degrade90","brushing"];
const GP=[["pointes","ciseaux","poste"],["degrade90","pointes","effilage"],["carre","ciseaux"],["homme","nuque","poste"],["shampoing","frange"],["brushing"],["nuque","ciseaux"],["degrade90","ondule"],["homme","nuque"],["application"],["coloration","application"],["enroulage"],["enroulage"],["coloration","application","enroulage"],["degrade90","brushing"],["homme","nuque","effilage"],X4,X4,["coloration","application","enroulage","homme"],X4,["nuque","application","enroulage"],["brushing"]];
