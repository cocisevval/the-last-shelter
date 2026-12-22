let preference;
try{preference=localStorage.getItem('coci-language')}catch{}
window.english=(location.hash==='#en'||location.hash!=='#tr'&&preference==='en');
window.answers=tales.map(t=>t[5]);
const langControl=document.getElementById('lang');
document.documentElement.lang=english?'en':'tr';
langControl.textContent=english?'TR':'EN';
langControl.title=english?'Türkçe':'English';
langControl.setAttribute('aria-label',langControl.title);
langControl.onclick=()=>{
 const selected=english?'tr':'en';
 try{localStorage.setItem('coci-language',selected)}catch{}
 location.hash=selected;
 location.reload();
};
if(english){
 document.title='The Last Shelter · Moonlight';
 document.getElementById('stamp').innerHTML='The Last <br>Shelter<em>MOONLIGHT</em>';
 document.querySelectorAll('.credit').forEach(el=>el.innerHTML='Original concept and game design by <b>COCI</b>');
}
const splash=document.getElementById('splash');
function dismiss(){splash.hidden=true}
splash.onclick=dismiss;window.setTimeout(dismiss,2900);
