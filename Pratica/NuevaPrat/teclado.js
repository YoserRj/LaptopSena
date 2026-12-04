6/*evevntos del reclado: keypress, keydown y keyup
cada tecla tiene asignado un código ASCII, el cual es un núero que respresnta cada teclad.
*/

let texto1 = document.getElementById("mitexto");

function verNumero(event){
    //si eventKeycode es menor 48 o eventkeycode mayor 57 lanza el eventoPRevent
    if (event.keycode < 48 || event.keycode > 57) {
        // propiedad absoleta, no se recomiennda su uso, pero funciona en todos los nevegadores.
        event.preventDefault();
    };

};

texto1.addEventListener("keydown", verNumero);

let numeros = document.getElementById("mynumber");
function verificarNumero(event) {
    // crea una variable regex con 
    const regex = /^[0-9]$/;
    if(!regex.test(event.key) && event.key.length === 1){
        event.preventDefault();
    }
};

numeros.addEventListener("keydown", verificarNumero);
// función validar compos numéricos, permite borrar y mover el cursor con las flechas

let documentoNUIP = document.getElementById("identificacion");
function validarNUIP(event){
    //crea un arrays, una lista
    const teclasPermitidas = ["Backspace", "ArrowLeft", "ArrowRight", "Delete"];
    if ((event.key < `0` || event.key > `9`) && !teclasPermitidas.includes(event.key)) {
        event.preventDefault();
    }
}

documentoNUIP.addEventListener("keydown", validarNUIP);

//Función para verificar las teclas que oprimio el usuario.

documentoNUIP.addEventListener("keyup", function(event){
    console.log("Tecla Oprimida: ", event.target.value);
// con esto se obtine el valor del input en el momoento qeu se suelta la tecla
// es decir,despues de que se oprime y se suelta
});

documentoNUIP.addEventListener("keypress", function(event){
    console.log("Carácter Ingresado por el usuario: ", event.key);
// con esto se obtiene el carácter que se ingresó en el input, es decir, después de que se oprime
//la tecla y antes de que se suelte.
});

//FUUNCIONES PARA CAPTUERA LAS TECLAS PULSADAS POR EL USUUARIOS

let textArea = document.getElementById("catchkey");
let textUser = "";
let readonlyArea = document.getElementById("readkey");

function validarTexto(event) {
    const regex = /^[a-zA-Z\s]$/; // letras mayúsculas, minúsculas y espacios
    const teclasPermitidas = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Enter"];

    // bloquear la entrada de caracteres que no sean leteas, espacios o teclas permitidad
    if (!regex.test(event.key) && !teclasPermitidas.includes(event.key)) {
        event.preventDefault();
    }
}

//Esciuchar el evento keydonw para capturar las teclas pulsadas
textArea.addEventListener("keydown",validarTexto);

textArea.addEventListener("keyup", function(event){
    textUser = event.target.value; // almaacenar las entradd de teclas del usuario.
    console.log("Texto ingresado por el usuario: ", event.target.value);
    readonlyArea.value = textUser; // mostrar ek texto ingresado en el área d
});

//mostrar la tecla presionada en tiempo real
textArea.addEventListener("keypress", function(event){
    console.log("Carácter ingresado por el usuario: ", event.key);
});