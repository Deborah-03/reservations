
function reserver(){

alert("Aller à la page réservation");

window.location="reservation.html";

}



function valider(){


var nom=document.getElementById("nom").value;

var email=document.getElementById("email").value;


if(nom=="" || email==""){

alert("Remplir les champs");

return false;

}


alert("Réservation envoyée");

return true;


}
