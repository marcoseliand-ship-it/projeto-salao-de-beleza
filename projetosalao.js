const form = document.getElementById("formAgendamento");

form.addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("mensagem").innerHTML =
"✅ Agendamento realizado com sucesso!";

form.reset();

});