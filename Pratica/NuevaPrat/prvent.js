/*Target prevent default

event. target
event.cuttrntTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrasMensaje(event) {
    alert(event.target);
    // event.target: es el elemento que disparó el evento, en este caso el botón.
}

boton.addEventListener("click", mostrasMensaje);
// el mensaje de alerta mostrará el elemento que disparó el evento, en este caso el botón.
// el mnensaje mostrará algo como: [object HTMLButtonElement].

let div = document.getElementById("divBtn2");
function readMessage(e){ //recibe el evento como parámetro
    alert(e.currentTargent);// Utiliza el parámetro del evento para acceder a currentTarget
    // event.currentTargent: es el elmento al que se lr asignó el evento, en este caso el div.
}

div.addEventListener("click", readMessage);
// el mensaje de aleta mostrará el elemnto al que se le asignó el Evento, en este caso el div
//el mnesaje mostrará algo como: [object HTMLDivElement]

let enlace = document.getElementById("link");
function blocklink(event){
    event.preventDefault();
    //Evita que se ejecute la acción predenterminada del enlace, que es redirigir a Google.
    alert("El enlace ha sido bloqueado. No se redirigirá a Google.");
}

enlace.addEventListener("click",blocklink);
//al dar click al enlace, se mostrará un mensaje de alerta indicando que el enlace ha sido bloqueado y no se redirigirá a 