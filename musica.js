// Música: coloquen titulo.mp3 y partida.mp3 junto a index.html
const PISTAS={titulo:new Audio("titulo.mp3"),partida:new Audio("partida.mp3")};
for(const a of Object.values(PISTAS)){a.loop=true;a.volume=.3}
function musica(){
  const f=document.body.dataset.fondo,quiere=!f||f==="portada"?"titulo":"partida";
  for(const [n,a] of Object.entries(PISTAS)){
    if(n!==quiere||mudo)a.pause();else if(a.paused)a.play().catch(()=>{});
  }
}
// El navegador solo permite audio después de un toque o una tecla
["click","keydown"].forEach(e=>document.addEventListener(e,musica));
new MutationObserver(musica).observe(document.body,{attributes:true,attributeFilter:["data-fondo"]});
