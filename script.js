(function(){
'use strict';
var burger=document.getElementById('burger'),menu=document.getElementById('menu');
function setMenu(open){
  menu.classList.toggle('open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
}
burger.addEventListener('click',function(){setMenu(!menu.classList.contains('open'))});
menu.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});

// Imagens que falharem ganham fundo alternativo (o container ja tem gradiente)
document.querySelectorAll('img').forEach(function(img){
  img.addEventListener('error',function(){img.style.visibility='hidden'});
});

// Revelar secoes ao rolar
var items=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.15});
  items.forEach(function(el){io.observe(el)});
}else{items.forEach(function(el){el.classList.add('in')})}

// Formulario demonstrativo: valida, mas nao envia
var form=document.getElementById('form'),status=document.getElementById('status');
function setErr(id,msg){
  var f=document.getElementById(id),e=document.getElementById('e-'+id);
  e.textContent=msg;f.classList.toggle('invalid',!!msg);
  f.setAttribute('aria-invalid',msg?'true':'false');
  return !msg;
}
function validate(){
  var nome=document.getElementById('nome').value.trim(),
      tel=document.getElementById('tel').value.replace(/\D/g,''),
      serv=document.getElementById('serv').value;
  var a=setErr('nome',nome.length<3?'Informe seu nome completo.':'');
  var b=setErr('tel',(tel.length<10||tel.length>11)?'Informe um telefone com DDD.':'');
  var c=setErr('serv',serv?'':'Escolha um serviço.');
  return a&&b&&c;
}
form.addEventListener('submit',function(e){
  e.preventDefault();
  if(validate()){
    status.textContent='Dados válidos. Este formulário é demonstrativo e nada foi enviado.';
    form.reset();
  }else{
    status.textContent='';
    var first=form.querySelector('.invalid');if(first)first.focus();
  }
});
['nome','tel','serv'].forEach(function(id){
  document.getElementById(id).addEventListener('input',function(){
    if(document.getElementById(id).classList.contains('invalid'))validate();
  });
});
})();
