const simbolos=[
'M3 10a9 7 0 0 1 18 0H3ZM3 14l3-1 4 2 4-2 4 1h3M3 17h18q0 4-4 4H7q-4 0-4-4ZM9 7h.1M14 6h.1',
'M10 20H4Q2 20 2 18V5Q2 3 4 3H20Q22 3 22 5V13M2 8H22M6 5.5H6.2M12 11L15 22L17 18L22 16Z',
'M2 21H22M5 21V3H15V21M15 9H20V21M8 7H9M11 7H12M8 11H9M11 11H12M9 21V16H11V21',
'M4 7H20L21 19Q21 21 19 21H5Q3 21 3 19ZM8 9V6A4 4 0 0 1 16 6V9',
'M4 3H20Q22 3 22 5V15Q22 17 20 17H11L5 22V17H4Q2 17 2 15V5Q2 3 4 3ZM7 9H17M7 12H13',
'M4 3L10 21L13 14L21 11ZM14 15L20 21M14 5L16 2M18 8L22 7',
'M3 11L22 2L15 22L11 14ZM11 14L22 2'
]
function icon(i){return '<span class="symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+simbolos[i]+'"/></svg></span>'}
document.querySelectorAll('#passos h3').forEach((el,i)=>el.insertAdjacentHTML('beforebegin',icon(i+4)))
const $=s=>document.querySelector(s),dlg=$('dialog'),content=$('article')
$('#plans').innerHTML=ofertas.map(([title,price,desc],i)=>'<div class="plan">'+icon(ofertas[i][3])+'<h3>'+title+'</h3><p>'+desc+'</p><span>'+(i===2?'Promoção ':'A partir de ')+'<b>R$ '+price.toLocaleString('pt-BR',{minimumFractionDigits:i===2?2:0})+'</b></span><button data-q="'+i+'">Pedir orçamento ↗</button></div>').join('')
function openBox(title,html){
 $('dialog strong').textContent=title
 content.innerHTML=html
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>content.replaceChildren()
function quote(i){
 const name=ofertas[i]?.[0]||'Projeto personalizado'
 openBox('Orçamento · '+name,'<h3>Vamos conversar?</h3><label>Edite sua mensagem<textarea></textarea></label><p>'+(whatsapp?'Confira a mensagem antes de enviar.':'Prévia sem número configurado. O WhatsApp pedirá que você escolha um contato.')+'</p><a class="btn" target="_blank" rel="noopener">Abrir WhatsApp ↗</a>')
 const t=$('textarea')
 t.value='Olá, Plugari! Gostaria de um orçamento para '+name.toLowerCase()+'. Meu negócio é '
 t.oninput=()=>$('article a').href='https://wa.me/'+whatsapp+'?text='+encodeURIComponent(t.value)
 t.oninput()
}

const groups=['Todos',...new Set(modelos.map(x=>x[5]))]
function filterGroup(group){
 $('#segments').innerHTML=groups.map((n,i)=>'<button aria-pressed="'+(group===i)+'" data-group="'+i+'">'+n+'</button>').join('')
 $('#projects').innerHTML=modelos.map(([name,type,url,plan,cls,category],i)=>group&&groups[group]!==category?'':'<button class="tile '+cls+'" data-demo="'+i+'"><span>'+name+'</span>'+type+' ↗</button>').join('')
}
filterGroup(0)
function demo(i){
 const [nome,,url,id]=modelos[i]
 openBox(nome,'<div class="preview"><iframe title="'+nome+'"></iframe><div class="demoBar"><a target="_blank" rel="noopener" href="'+url+'">Tela cheia ↗</a><button data-q="'+id+'">Quero um modelo assim ↗</button></div></div>')
 $('iframe').src=url
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.group!==undefined)filterGroup(+d.group);if(d.q!==undefined)quote(d.q);if(d.demo!==undefined)demo(+d.demo)})
