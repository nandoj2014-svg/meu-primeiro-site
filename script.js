
function pedirorçamento(nome){
let numero = "5511973677314";
let mensagem = "Olá Bebel, quero um orçamento: " + nome;
let link = "https://wa.me/5511973677314?text="+ encodeURIComponent(mensagem);
window.location.href = link;
}