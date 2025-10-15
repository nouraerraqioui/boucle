const prompt = require("prompt-sync")();
let compteur=0
let puiss=1
let a = prompt("entrer la base ")
let e= prompt("entrer l'exposant")
while(compteur<e){
    puiss*=a
    compteur++
}
console.log(puiss)