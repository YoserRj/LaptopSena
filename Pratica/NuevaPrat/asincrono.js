/* puede ser sincronico o asincronico y toma su tiempo
*/
//ejemplo sinconica lo da una vez
console.log("Inicio del código sincrónico");

// un cilco inmedianto
for (let f=0; f<10; f++){
    console.log(f);
}

console.log("Fin del codigo sincronico");

//Ejemplo de Asincronico

console.log("Incio del codigo asicronico");

setTimeout(Function(){
    for (let f=0; f<10; f++) {
        console.log(f);
    }
},3000);
console.log("Fin del codigo asincronico")
