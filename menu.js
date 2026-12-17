const m=document.querySelector('.menu-hp');
document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});
addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.querySelector('summary').focus()}});
