// promesas
/*una promesa puede tener 3 estados:
pendiente: la operación aún no se ha compleetado
cumplida: la operación se completó co éxito
Rechazada: la operación falló*/

//Crear una nueva promesa.

let miPromesa = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false; // simula si huubo un error o no
        if (!error){
            resolve("¡la operación fue exitosa!"); // la promesa se cumple.
        }else {
            reject("!Hubo un error en la operación¡"); // la promesa se rechaza
        }
    },3000); // simula un retraso de 3 segundos antes de resolver o rechazar la promesa.
});

//uso de la promesa con "then" y "catch"
miPromesa
    .then(function(mensaje){
        console.log(mensaje);
    })
    .catch(function(error) {
        console.error(error);
    });
