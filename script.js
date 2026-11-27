// Update these details before publishing. Use international format without + or spaces.
const TTOUCH_PHONE = "254735285117"; // Public business contact
const TTOUCH_EMAIL = "testimonialtouch@gmail.com"; // Confirm before publishing

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.href = TTOUCH_PHONE ? `https://wa.me/${TTOUCH_PHONE}?text=${encodeURIComponent("Hello T.touch, I would like to enquire about an event.")}` : "#contact";
  if (!TTOUCH_PHONE) link.addEventListener("click", e => {
    e.preventDefault(); alert("Please add the T.touch WhatsApp number in script.js before publishing.");
  });
});
document.querySelectorAll("[data-phone-link]").forEach(link => {
  link.href = TTOUCH_PHONE ? `tel:+${TTOUCH_PHONE}` : "#contact";
  if (!TTOUCH_PHONE) link.addEventListener("click", e => {
    e.preventDefault(); alert("Please add the T.touch phone number in script.js before publishing.");
  });
});
document.querySelectorAll("[data-phone-display]").forEach(el => el.textContent = TTOUCH_PHONE ? `+${TTOUCH_PHONE}` : "Contact number to be confirmed");
document.querySelectorAll("[data-email-display]").forEach(el => el.textContent = TTOUCH_EMAIL || "Email address to be confirmed");
document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "☰";
}));
document.querySelectorAll("[data-email-link]").forEach(a => { a.href = `mailto:${TTOUCH_EMAIL}`; });
const qf = document.getElementById("quote-form");
if (qf) qf.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value || "-";
  const text = "Hello T.touch, I would like a quote.\n" +
    `Name: ${v("q-name")}\nEvent: ${v("q-type")}\nDate: ${v("q-date")}\nGuests: ${v("q-guests")}\nDetails: ${v("q-msg")}`;
  window.open(`https://wa.me/${TTOUCH_PHONE}?text=${encodeURIComponent(text)}`, "_blank");
});

const lb=document.createElement("div");lb.className="lightbox";lb.innerHTML="<img alt=''>";document.body.appendChild(lb);
document.querySelectorAll(".gallery-grid img").forEach(img=>img.addEventListener("click",()=>{lb.firstChild.src=img.src;lb.firstChild.alt=img.alt;lb.classList.add("open");}));
lb.addEventListener("click",()=>lb.classList.remove("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.classList.remove("open");});

(function(){
  const box=document.getElementById("hero-slider"); if(!box) return;
  const list=(window.TTOUCH_PHOTOS||[]).slice();
  if(!list.length) return;
  for(let k=list.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[list[k],list[j]]=[list[j],list[k]];}
  box.innerHTML="";
  const a=document.createElement("img"),b=document.createElement("img");
  [a,b].forEach(im=>{im.className="slide";im.alt="T.touch event photo";box.appendChild(im);});
  let pos=0,cur=a,timer=null;
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const src=n=>"assets/gallery/"+list[((n%list.length)+list.length)%list.length];
  a.src=src(0);a.classList.add("active");b.src=src(1);
  function show(n){
    pos=n;const nxt=cur===a?b:a;
    const go=()=>{nxt.classList.add("active");cur.classList.remove("active");cur=nxt;(cur===a?b:a).src=src(pos+1);};
    if(nxt.src.indexOf(list[((pos%list.length)+list.length)%list.length])===-1){nxt.onload=go;nxt.src=src(pos);}else go();
  }
  function start(){if(reduce||timer)return;timer=setInterval(()=>show(pos+1),4000);}
  function stop(){clearInterval(timer);timer=null;}
  box.addEventListener("mouseenter",stop);box.addEventListener("mouseleave",start);
  let x0=null;
  box.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;},{passive:true});
  box.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){show(pos+(dx<0?1:-1));stop();start();}x0=null;});
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  start();
})();

document.querySelectorAll(".fb-card").forEach(card=>{
  const btn=card.querySelector(".fb-play"); if(!btn) return;
  btn.addEventListener("click",()=>{
    const url=card.dataset.fb, frame=card.querySelector(".fb-frame");
    const f=document.createElement("iframe");
    f.src="https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(url)+"&show_text=false&autoplay=true&width=560";
    f.allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
    f.allowFullscreen=true; f.title="T.touch event video";
    frame.innerHTML=""; frame.appendChild(f);
  });
});

// Gallery filter tabs + show more
(function(){
  var grid=document.querySelector('.gallery-grid'); if(!grid) return;
  var figs=[].slice.call(grid.querySelectorAll('figure'));
  var tabs=[].slice.call(document.querySelectorAll('.gtab'));
  var more=document.getElementById('gallery-more'), wrap=document.querySelector('.gallery-more');
  var filter='all', limit=9999, STEP=12;
  function render(){
    var shown=0,total=0;
    figs.forEach(function(f){
      var ok=filter==='all'||f.dataset.cat===filter;
      if(ok) total++;
      var vis=ok&&shown<limit; if(vis) shown++;
      f.hidden=!vis;
    });
    wrap.hidden=shown>=total;
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.remove('active')}); t.classList.add('active');
    filter=t.dataset.filter; limit=9999; render();
  })});
  more.addEventListener('click',function(){limit+=STEP;render()});
  render();
})();
