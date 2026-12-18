/* ===== EDIT ME ===== */
var CONFIG={
 email:"santhosh.qc888@gmail.com",
 phone:"+91 822982016",
 linkedin:"https://www.linkedin.com/in/santhosh-kumar-scm007",
 resumeUrl:"", /* optional: paste a link to override the built-in resume PDF */
 skills:[["network","Supply Chain Operations"],["archive","Inventory Management"],["truck","Transportation Management"],["warehouse","Warehousing & Distribution"],["chart","MS Office (Word, Excel, PowerPoint)"],["users","Teamwork & Collaboration"],["timer","Time Management"],["phonecall","Coordination & Follow-up"],["refresh","Adaptability"]],
 jobs:[
  {when:"Nov 2025 – Jan 2026",dur:"3 months",role:"Social Media Marketing Intern",co:"Ayatiworks Technologies LLP, Chennai",pts:["Assisted in short-form video marketing analysis.","Conducted competitor and audience research.","Improved brand visibility through social media.","Followed up and coordinated with influencers for promotional activities."]},
  {when:"May 2025 – Jun 2025",dur:"2 months",role:"Digital Marketing Intern",co:"YRS Infotech, Chennai",pts:["Assisted in SEO, social media promotions and campaign analysis.","Created content for digital platforms to improve brand visibility.","Learned lead generation, keyword research and competitor analysis."]}
 ],
 projects:[
  {t:"Effectiveness of Short-Form Video Marketing",d:"Research on how Reels and Shorts help brand promotion, completed during my internship at Ayatiworks Technologies LLP.",tags:["Research","Social media","Brand promotion"],link:"#project-report",img:"project-cover.jpg",badge:"PDF report · 97 pages"},


 ],
 edu:[
  {i:"grad",l:"Master’s",y:"2024 – 2026",t:"Master of Business Administration (MBA)",s:"Alagappa Institute of Management"},
  {i:"book",l:"Bachelor’s",y:"2020 – 2023",t:"Bachelor of Business Administration (BBA)",s:"SASTRA Deemed University"},
  {i:"globe",l:"Certification",y:"Jul 2026 – Dec 2026",t:"International Diploma in Logistics and Supply Chain Management",s:"Transorze Solutions"}
 ]
};
/* ==================== */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var C=CONFIG;
var DEFAULT_IMG={};
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.k);toast.k=setTimeout(function(){t.classList.remove("show")},3200)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* render */
function ico(n){return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
$("#skillGrid").innerHTML=C.skills.map(function(s,i){return '<div class="card skill rv" style="--d:'+(i%5)*.07+'s"><i>'+ico(s[0])+'</i><h3>'+esc(s[1])+'</h3></div>'}).join("");
$("#tl").innerHTML=C.jobs.map(function(j,i){return '<div class="job card rv" style="--d:'+i*.12+'s"><span class="node">'+ico("briefcase")+'</span><div class="jh"><span class="when">'+ico("calendar")+esc(j.when)+'</span><span class="dur">'+esc(j.dur)+' · Internship</span></div><h3>'+esc(j.role)+'</h3><p class="co">'+ico("pin")+'<span>'+esc(j.co)+'</span></p><ul class="chk">'+j.pts.map(function(p){return '<li>'+ico("check")+'<span>'+esc(p)+'</span></li>'}).join("")+'</ul></div>'}).join("");
$("#pg").innerHTML=C.projects.map(function(p,i){return '<article class="card proj rv" style="--d:'+i*.1+'s"><div class="photo has" data-slot="proj'+i+'" data-fixed="1" style="cursor:default"><img alt="'+esc(p.t)+'" src="'+p.img+'" loading="lazy" decoding="async"><span class="pbadge">'+ico("file")+esc(p.badge)+'</span></div><div class="body"><h3>'+esc(p.t)+'</h3><p>'+esc(p.d)+'</p><div class="tags">'+p.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join("")+'</div><a class="more" href="#project-report" data-pdf="1">View project <span>→</span></a></div></article>'}).join("");
$("#eg").innerHTML=C.edu.map(function(e,i){return '<div class="card edu rv" style="--d:'+i*.1+'s"><div class="top"><i>'+ico(e.i)+'</i><span class="lv">0'+(i+1)+' · '+esc(e.l)+'</span></div><span class="yr">'+esc(e.y)+'</span><h3>'+esc(e.t)+'</h3><p class="ins">'+ico("building")+'<span>'+esc(e.s)+'</span></p></div>'}).join("");
/* links */
$$("[data-link]").forEach(function(a){var k=a.dataset.link;a.href=k==="mail"?"mailto:"+C.email:k==="tel"?"tel:"+C.phone.replace(/\s/g,""):C[k]});
$$("[data-t]").forEach(function(e){e.textContent=C[e.dataset.t]});
$("#yr").textContent=new Date().getFullYear();
/* photo slots (stored in this browser only, wrapped in try/catch) */
function store(k,v){try{v?localStorage.setItem("sk_"+k,v):localStorage.removeItem("sk_"+k)}catch(e){}}
function read(k){try{return localStorage.getItem("sk_"+k)}catch(e){return null}}
$$(".photo").forEach(function(box){
 if(box.dataset.fixed)return;
 var k=box.dataset.slot,img=$("img",box),inp=$("input",box);
 function set(src){if(src){img.src=src;box.classList.add("has")}else{img.removeAttribute("src");box.classList.remove("has")}}
 var saved=read(k)||DEFAULT_IMG[k];if(saved)set(saved);
 box.addEventListener("click",function(e){if(e.target.closest(".rm")){set(null);store(k,null);inp.value="";return}inp.click()});
 inp.addEventListener("click",function(e){e.stopPropagation()});
 inp.addEventListener("change",function(){
  var f=inp.files[0];if(!f)return;
  var u=URL.createObjectURL(f),im=new Image();
  im.onload=function(){var m=1000,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*s;c.height=im.height*s;c.getContext("2d").drawImage(im,0,0,c.width,c.height);var d=c.toDataURL("image/jpeg",.85);set(d);store(k,d);URL.revokeObjectURL(u)};
  im.onerror=function(){toast("That file could not be read. Choose a JPG or PNG image.")};
  im.src=u;
 });
});
/* project pdf viewer (pages are pre-rendered images, so it works without a browser PDF plugin) */
var PROJECT_URL="Santhosh_Kumar_Project_Report.pdf";
var PAGES=new Array(97).fill(0),PER=10;
function setPg(el,i){var s=Math.floor(i/PER),k=i%PER,n=Math.min(PER,PAGES.length-s*PER);el.style.backgroundImage="url(strip-"+("0"+(s+1)).slice(-2)+".webp)";el.style.backgroundSize="100% "+(n*100)+"%";el.style.backgroundPosition="0 "+(n>1?k/(n-1)*100:0)+"%"}
var pdfUrl=null;
function getPdf(){return PROJECT_URL}
var pv=$("#pv"),pvBody=$("#pvBody"),pvPages=$("#pvPages"),pvPg=$("#pvPg"),pvZoom=1,pvBuilt=false,pvIO=null;
function pvWidth(){var base=Math.min(900,window.innerWidth-24);pvPages.style.setProperty("--pw",Math.round(base*pvZoom)+"px")}
function pvBuild(){
 if(pvBuilt)return;pvBuilt=true;
 pvPages.innerHTML=PAGES.map(function(_,i){return '<div class="pgbox" data-i="'+i+'"><div class="pgimg" role="img" aria-label="Project report page '+(i+1)+'"></div></div>'}).join("");
 pvIO=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){var im=$(".pgimg",e.target);if(!im.style.backgroundImage){setPg(im,+e.target.dataset.i)}pvIO.unobserve(e.target)}})},{root:pvBody,rootMargin:"1500px 0px"});
 $$(".pgbox",pvPages).forEach(function(b){pvIO.observe(b)});
}
function pvCur(){var b=$(".pgbox",pvPages);if(!b)return;var step=b.offsetHeight+16,n=Math.min(PAGES.length,Math.max(1,Math.floor((pvBody.scrollTop-b.offsetTop+step/2+pvBody.clientHeight*.25)/step)+1));pvPg.textContent="Page "+n+" / "+PAGES.length}
pvBody.addEventListener("scroll",pvCur,{passive:true});
function openPv(){pvBuild();pvWidth();pv.hidden=false;document.body.style.overflow="hidden";pvBody.scrollTop=0;pvCur();requestAnimationFrame(function(){pv.classList.add("show")});$("#pvX").focus()}
function closePv(){pv.classList.remove("show");document.body.style.overflow="";setTimeout(function(){pv.hidden=true},350)}
document.addEventListener("click",function(e){var a=e.target.closest("[data-pdf]");if(a){e.preventDefault();openPv()}});
$("#pvX").onclick=closePv;
$("#pvZi").onclick=function(){pvZoom=Math.min(1.8,pvZoom*1.2);pvWidth()};
$("#pvZo").onclick=function(){pvZoom=Math.max(.5,pvZoom/1.2);pvWidth()};
window.addEventListener("resize",function(){if(!pv.hidden)pvWidth()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pv.hidden)closePv()});
$("#pvDl").onclick=function(){try{var a=document.createElement("a");a.href=getPdf();a.download="Santhosh_Kumar_Project_Report.pdf";document.body.appendChild(a);a.click();a.remove();toast("Downloading project report…")}catch(e){toast("Download is blocked here. Open the portfolio file in your browser.")}};
/* resume */
var RESUME_URL="Santhosh_Kumar_Resume.pdf";
$("#resume").onclick=function(){
 if(C.resumeUrl){window.open(C.resumeUrl,"_blank","noopener");return}
 try{
  var a=document.createElement("a");a.href=RESUME_URL;a.download="Santhosh_Kumar_Resume.pdf";document.body.appendChild(a);a.click();a.remove();toast("Downloading resume…");
 }catch(e){toast("Could not download the resume. Please contact me below.")}
};
/* contact form -> mailto */
$("#form").onsubmit=function(e){
 e.preventDefault();var f=e.target;
 var body="Hi Santhosh,\n\n"+f.m.value+"\n\nFrom: "+f.n.value+" ("+f.e.value+")";
 location.href="mailto:"+C.email+"?subject="+encodeURIComponent("Portfolio enquiry from "+f.n.value)+"&body="+encodeURIComponent(body);
 toast("Opening your email app…");
};
/* nav */
var nav=$("#nav"),links=$("#links");
var burger=$("#burger");
burger.setAttribute("aria-expanded","false");
function setMenu(o){links.classList.toggle("open",o);burger.setAttribute("aria-expanded",o?"true":"false")}
burger.onclick=function(){setMenu(!links.classList.contains("open"))};
addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});
addEventListener("resize",function(){if(innerWidth>820)setMenu(false)});
$$("a[href^='#']").forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});
addEventListener("scroll",function(){nav.classList.toggle("s",scrollY>30)},{passive:true});
var secs=$$("section[id]"),navA=$$(".links a");
var so=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)navA.forEach(function(a){a.classList.toggle("act",a.getAttribute("href")==="#"+x.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(function(s){so.observe(s)});
/* reveal, bars, counters */
function count(el){var to=+el.dataset.count,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
var ro=new IntersectionObserver(function(en){en.forEach(function(x){if(!x.isIntersecting)return;var el=x.target;el.classList.add("in");$$("[data-w]",el).forEach(function(b){b.style.width=b.dataset.w+"%"});$$("[data-count]",el).forEach(count);ro.unobserve(el)})},{threshold:.15});
$$(".rv").forEach(function(e){ro.observe(e)});
/* hero parallax */
var st=$("#stage");
addEventListener("mousemove",function(e){return;var x=(e.clientX/innerWidth-.5)*14,y=(e.clientY/innerHeight-.5)*10;st.style.transform="translate("+x+"px,"+y+"px)"},{passive:true});
st.style.transition="transform .4s ease-out";
var _ao=new IntersectionObserver(function(en){en.forEach(function(x){x.target.classList.toggle("off",!x.isIntersecting)})});document.querySelectorAll(".stage,.orbit").forEach(function(el){_ao.observe(el)});
requestAnimationFrame(function(){document.body.classList.add("on")});
