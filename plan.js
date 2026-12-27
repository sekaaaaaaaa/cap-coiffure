// Planning en partant de zéro : théorie du 28 décembre au 25 avril, puis cinq semaines de révision.
// [mercredi après-midi, dimanche matin], nombre de cours validés par chaque séance
const PLAN=[
[["Biologie du cheveu",1,["cours","cheveu"]],["Biologie du cuir chevelu",1,["cours","cuir"]]],
[["Le diagnostic et la morphologie de la tête",2,["cours","diag","morpho"]],["Le matériel",1,["cours","materiel"]]],
[["Les termes techniques de la coupe",1,["cours","termes"]],["Shampoing et soins capillaires",1,["cours","shamp"]]],
[["Coupes femme : pointes et dégradés, carrés, frange",3,["cours","coupe"]],["Coupe homme",1,["cours","coupe"]]],
[["Évaluation niveau 1",1,["eval",["cheveu","cuir","diag","morpho","termes","shamp","materiel","coupe"]]],["Séchage, coiffage femme, coiffage homme",3,["cours","sech","coifF","coifH"]]],
[["Mise en forme temporaire",1,["cours","temp"]],["Produits 1",1,["cours","prod1"]]],
[["Mise en forme durable",1,["cours","durable"]],["Relation client",1,["cours","relation"]]],
[["Les étapes de la vente",1,["cours","vente"]],["Communication, puis évaluation niveau 2",2,["eval",["sech","temp","durable","prod1","relation","vente","comm","coifF"],"Communication de l'entreprise"]]],
[["La colorimétrie",1,["cours","colorim"]],["Avant la coloration et techniques de coloration",2,["cours","avant","color"]]],
[["Hygiène",1,["cours","hyg"]],["Technique de permanente",1,["cours","perm"]]],
[["Technique de décoloration",1,["cours","decol"]],["Produits 2",1,["cours","prod2"]]],
[["Évaluation niveau 3",1,["eval",["colorim","avant","color","hyg","perm","decol","prod2"]]],["Maladies professionnelles",1,["cours","malpro"]]],
[["Biologie de la peau",1,["cours","peau"]],["Anatomie",1,["cours","anat"]]],
[["Les espaces de travail",1,["cours","esp"]],["Prévention santé environnement, début",0,["cours","pse"]]],
[["Prévention santé environnement, fin",1,["cours","pse"]],["L'activité de l'entreprise",1,["cours","act"]]],
[["Prévention santé environnement, révision complète",0,["rev",["pse","anat","esp"]]],["Fin du niveau 4 et évaluation",0,["eval",["malpro","peau","anat","esp","pse","act"],"les fiches du niveau 4"]]],
[["Rattraper une séance",0,["retard"]],["Écrit blanc, tout le programme",0,["ecrit"]]],
[["Révision cheveu, cuir chevelu, shampoing",0,["rev",["cheveu","cuir","shamp"]]],["Révision et exercices de couleur",0,["exo"]]],
[["Révision permanente, hygiène, décoloration",0,["rev",["perm","hyg","decol"]]],["Oral de vente",0,["oral",0]]],
[["Points faibles de l'examen blanc",0,["bilan"]],["Écrit blanc, tout le programme",0,["ecrit"]]],
[["Révision peau, santé, entreprise",0,["rev",["malpro","peau","pse","act"]]],["Oral complet",0,["oral",1]]],
[["Relecture des fiches",0,["rev",["colorim","cheveu","perm"]]],["Préparer la mallette, confirmer les modèles",0,["mallette"]]]];
TH.length=0;PLAN.forEach(p=>TH.push(p.map(x=>x[2])));
[["diag","cheveu","materiel"],["cheveu","cuir","morpho"],["materiel","diag","termes"],["shamp","coupe","termes"],...Array.from({length:12},(_,i)=>[0,1,2].map(p=>`#${i}.${p}`)),["malpro","peau","anat"],["pse","act","esp"],["colorim","color","decol"],["perm","hyg","prod1"],["cheveu","cuir","diag"],["vente","relation","colorim"]].forEach((f,i)=>FI[i]=f);
// La première vraie coloration vient après le cours de coloration
[PR[6],PR[9]]=[PR[9],PR[6]];
const VID=["Les différentes techniques de brushing","Coupe homme","La coloration","Le dégradé à 90°","La permanente classique","Coupe homme",0,"Le brushing bouclé",0,"La coloration"];
