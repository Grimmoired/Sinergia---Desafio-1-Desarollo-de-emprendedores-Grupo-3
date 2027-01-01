// Arte: todos los iconos comparten trazo, grosor y paleta
const TRAZOS={
moneda:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9h-4.500a1.500 1.500 0 000 3h3a1.500 1.500 0 010 3H9"/>',
corazon:'<path d="M12 20S3 14.500 3 8.500C3 4 9.500 3 12 7c2.500-4 9-3 9 1.500C21 14.500 12 20 12 20z"/>',
barras:'<path d="M4 20V13h4v7zM10 20V8h4v12zM16 20V4h4v16z"/>',
megafono:'<path d="M3 10v4h4l9 5V5l-9 5zM19 9q2 3 0 6"/>',
codigo:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
equipo:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.500"/><path d="M2 20c0-8 12-8 12 0zM14 14q7-2 8 6h-6"/>',
foco:'<path d="M9 17c0-3-3-4-3-8a6 6 0 0112 0c0 4-3 5-3 8zM9 21h6"/>',
cohete:'<path d="M12 2c5 4 5 10 3 14H9C7 12 7 6 12 2zM9 12l-4 4v3l4-3M15 12l4 4v3l-4-3M12 19v3"/><circle cx="12" cy="9" r="2"/>',
trofeo:'<path d="M7 3h10v6a5 5 0 01-10 0zM7 5H3q0 6 5 6M17 5h4q0 6-5 6M12 14v4M8 21h8l-1-3H9z"/>',
globo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3q-8 9 0 18 8-9 0-18"/>',
rayo:'<path d="M13 2L4 14h6l-1 8 11-13h-7z"/>',
hoja:'<path d="M5 2h10l4 4v16H5zM8 10h8M8 14h8M8 18q2-3 4 0t4 0"/>',
reloj:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
bicho:'<path d="M8 9h8v7a4 4 0 01-8 0zM9 9a3 3 0 016 0M8 12H3M16 12h5M8 16l-4 4M16 16l4 4"/>'};
const icono=(n,fondo="none")=>`<svg class="ic" viewBox="0 0 24 24" fill="${fondo}" aria-hidden="true">${TRAZOS[n]}</svg>`;
const CARGO=[["barras","#ffc83d"],["megafono","#ff8a7a"],["codigo","#2ed3c6"],["equipo","#b9a4ff"]];
const RETO=["foco","equipo","globo","rayo","foco","hoja","reloj","bicho"];
const LOGO=`<svg class="logo" viewBox="0 0 160 130" aria-hidden="true" stroke="#1d1540" stroke-width="4" stroke-linejoin="round"><rect x="8" y="6" width="144" height="98" rx="12" fill="#fff8e8"/><rect x="18" y="28" width="124" height="66" rx="5" fill="#23185c"/><path d="M68 104h24l8 20H60z" fill="#b9bed0"/><circle cx="23" cy="17" r="4" fill="#ff8a7a"/><circle cx="37" cy="17" r="4" fill="#ffc83d"/><circle cx="51" cy="17" r="4" fill="#2ed3c6"/><path d="M52 44h56q18 0 20 28 0 20-18 8l-10-8H60l-10 8q-18 12-18-8 2-28 20-28z" fill="#fff8e8"/><path d="M52 58h16M60 50v16"/>${[[100,50],[92,58],[108,58],[100,66]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" stroke-width="2" fill="${CARGO[i][1]}"/>`).join("")}</svg>`;
const dado=n=>`<svg class="dado" viewBox="0 0 60 60" role="img" aria-label="Dado: ${n}"><rect x="3" y="3" width="54" height="54" rx="12" fill="#fff" stroke="#1d1540" stroke-width="4"/>${["4","08","048","0268","02468","023568"][n-1].split("").map(k=>`<circle cx="${15+k%3*15}" cy="${15+(k/3|0)*15}" r="5" fill="#1d1540"/>`).join("")}</svg>`;

// Sonido: generado en el navegador, sin archivos externos
let ac,mudo=false;try{mudo=localStorage.getItem("mudo")==="1"}catch{}
const SON={clic:[500],voto:[440,660],reto:[330,440,550],bien:[523,659,784,1047],mal:[300,230,170],dado:[200,500,280,620,350,700],tic:[900],gana:[523,523,523,659,784,659,784,1047],pierde:[392,330,262,196]};
function sonar(n){
  if(mudo)return;ac=ac||new AudioContext();ac.resume();
  SON[n].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*(n==="dado"?.06:.11);o.type=n==="mal"||n==="pierde"?"sawtooth":"triangle";o.frequency.value=f;g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.2)});
}
function silencio(b){mudo=!mudo;try{localStorage.setItem("mudo",mudo?1:0)}catch{}b.textContent=mudo?"Activar sonido":"Silenciar"}
