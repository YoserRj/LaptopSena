function avanzarFila(callback0){
    //setTimeout simula un reteaso de 3 segundo antes de ejecutar la funcion de callback
    setTimeout(function(){
        console.log("Tu turno ha llegdo");//imprimir en mensaje al usuario
        callback0();// se ejecuta la funcion de callback proporcianada despues del retraso
    }, 3000); //tiempo de espera de 3 segudno (3000 milisegundp)
}

// función de "llamada"

function llamada(){
    console.log("Reclama tu pepido");
}

console.log("Toma tu turno");

avanzarFila(llamada); //llama a la funcion "avanzarFila" pesando "llamada" como callback

console.log("Compraste un cafe"); // imprime un mnesaje indicado