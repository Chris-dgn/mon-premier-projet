console.log(
"je suis de retour"
)

const prenom = "chris";
let age = 24;
console.log(`moi c'est ${prenom} et j'ai ${age} ans`);

let note = 4;
 
if (note >=16) {
    console.log("exellent");
}
else if(note >=12) {
    console.log("bien");
}

else if(note >=10) {
    console.log("passable");
}
else {
    console.log("insuffisant");
}

const languages = ["HTML", "CSS", "JAVASCRIPT"];
for (const language of languages){
    console.log(language);
}

for (let i=1; i<=10; i++){
    console.log(i);
}

function saluer(prenom) {
    console.log( `bonjour ${prenom} bienvenu !`);
}

saluer("chris");
saluer("junior");

function multiplier(a, b) {
return(a*b);
}
 
function additionner(a,b) {
    return(a+b);
}
const resultat = (3+4)
    console.log(resultat);

const bouton = document.querySelector("#bouton");
const titre = document.querySelector("h1");

bouton.addEventListener("click", function(){
    titre.textContent = "le bouton es cliquer";
    titre.style.color = "green";
});

const produit = {
    nom: "orange",
    prix: 150,
    enStock: true
};

console.log (produit.nom);
console.log (produit.prix);
console.log(produit.enstock);

const produits = [
    {nom: "banane", prix: 100, enStock: true},
    {nom: "orange", prix: 50, enStock: false},
    {nom: "fraise", prix: 500, enStock: true},
];

 for(const produit of produits){
     console.log(`${produit.nom} coûte ${produit.prix}` );

     if (produit.enStock === true){
    console.log("c'est disponible");
    }
    else{
        console.log("rupture de stock");
    }
 }

 const formulaire = document.querySelector("#formulaire");
 formulaire.addEventListener("submit", function(event){
         event.preventDefault();

    const champNom = document.querySelector("#champNom");
    const texteEcris = champNom.value ;
    console.log(`tu as ecris ${texteEcris}`);

    const phrase = document.querySelector("#resultat");
    phrase.textContent = `tu as ecris ${texteEcris}`;
 })
   
const salutatiion = (prenom) =>
 console.log(`bonjour ${prenom}`);
 
salutatiion("chris");

const multiplication = (a, b) => a*b ;
console.log(multiplication(4, 5));

const prixx = [2, 4, 6];
const prixxDouble = prixx.map( p => p*2);
console.log(prixxDouble);

const product =  [
    {nom:"banane", enStock:true},
    {nom:"orange", enStock:false},
    {nom:"coco", enStock:true}
]
const productdisponible =product.filter(p=> p.enStock ===true);
console.log(productdisponible);