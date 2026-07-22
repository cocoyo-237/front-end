const btninf50 = document.querySelector("#inf50") ;
const btntout = document.querySelector("#tout") ;
const btninf150 = document.querySelector("#inf150") ;
const tbBody = document.querySelector("#tbBody");

const total = document.querySelector("#total");
const quantite = document.querySelector("#quantite");
const pu= document.querySelector("#prix unitaire");



const nomP = document.querySelector("#nomP");
const prixP = document.querySelector("#prixP");
const soumission = document.querySelector("#soumission");

let produits = [
    {
        id: 1,
        produit: "Pomme",
        prix: 50,
        qte: 3,
        total:0

    },

    {
        id: 23,
        produit: "Orange",
        prix: 3400,
        qte: 4,
        total: 0
    },
]

let produitsFiltres = produits;

function initialisation() {
    let montantTotal = 0;
    
    


    tbBody.textContent="";
    produitsFiltres.forEach( p => {
        let ligne = document.createElement("tr");
        ligne.innerHTML = `<td>${p.id}</td>
        <td>${p.produit}</td>
        <td>${p.prix}</td>
        <td>${p.qte}</td><td
        td>${p.prix*p.qte}</td>
        <td><button type="button" onclick = "supprimer(${p.id})" class="suppr"> <i class="fa-solid fa-trash"></i> </button></td>`;
        tbBody.appendChild(ligne);
        montantTotal +=p.prix  * p.qte; 

    }); 
    

        

    total.textContent = montantTotal;
};

const supprimer = (id)=> {
    produits = produits.filter(p=> p.id !==id);
    produitsFiltres = produitsFiltres.filter(p=> p.id !==id);
    initialisation ();
}

const ajouter = (e) => {
    
    e.preventDefault();
    if (nomP.value.trim().length===0 || prixP.value  <= 0) return;

    let newProduit = {
        id: Date.now(),
        produit: nomP.value,
        prix: +prixP.value,
        qte : +quantite.value
        

    }
    produits.push(newProduit);
    initialisation();
    nomP.value ="";
    prixP.value ="";
    nomP.focus();
    quantite.focus();


}

btntout.addEventListener("click", function(){
    produitsFiltres = produits;
    initialisation()
})

btninf150.addEventListener("click", function(){
    produitsFiltres = produitsFiltres.filter(p => p.prix<150);
    initialisation()
})

btninf50.addEventListener("click", function(){
    produitsFiltres = produitsFiltres.filter(p => p.prix<50);
    initialisation()
})


soumission.addEventListener("click",ajouter);
initialisation();