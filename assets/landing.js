(()=>{"use strict";const c=window.discography;if(!c)return;const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)],es=document.documentElement.lang==="es",a=c.audio;let shuffle=false,repeat=false;
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
$("skip-intro").onclick=()=>$("intro").classList.add("is-skipped");
const skip=()=>{$("intro").classList.add("is-skipped")};document.addEventListener("keydown",e=>{if(e.key==="Escape")skip()});
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;$("scroll-progress").style.width=(max>0?Math.min(100,scrollY/max*100):0)+"%"};addEventListener("scroll",updateProgress,{passive:true});addEventListener("resize",updateProgress);updateProgress();
all(".card").forEach(el=>{el.addEventListener("pointermove",e=>{if(reduced.matches||e.pointerType==="touch")return;const r=el.getBoundingClientRect();el.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*8+"deg");el.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*8+"deg")});el.addEventListener("pointerleave",()=>{el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")})});
const albums=all(".album"),search=$("search"),filter=$("filter");function filterAlbums(){let visible=0;albums.forEach(el=>{const ok=el.dataset.search.includes(search.value.trim().toLowerCase())&&(!filter.value||el.dataset.stack.split(" · ").includes(filter.value));el.hidden=!ok;if(ok)visible++});$("result-count").textContent=visible+" / "+albums.length}search.oninput=filterAlbums;filter.onchange=filterAlbums;$("reset-filter").onclick=()=>{search.value="";filter.value="";filterAlbums()};filterAlbums();
const surfaces=all(".album-surface");let pinned=null;const hover=matchMedia("(hover:hover) and (pointer:fine)");
function show(surface,on){const panel=surface.querySelector(".liner-panel"),button=surface.querySelector("[data-note]");panel.hidden=!on;button.setAttribute("aria-expanded",String(on));surface.classList.toggle("note-open",on)}
function closeAll(except=null){surfaces.forEach(x=>{if(x!==except)show(x,false)})}
surfaces.forEach(surface=>{const button=surface.querySelector("[data-note]"),close=surface.querySelector(".close-note");
surface.addEventListener("pointerenter",e=>{if(hover.matches&&e.pointerType!=="touch"&&!pinned){closeAll(surface);show(surface,true)}});
surface.addEventListener("pointerleave",()=>{if(pinned!==surface)show(surface,false)});
button.addEventListener("click",()=>{if(pinned===surface){pinned=null;show(surface,false)}else{pinned=surface;closeAll(surface);show(surface,true);close.focus({preventScroll:true})}});
close.addEventListener("click",()=>{if(pinned===surface)pinned=null;show(surface,false);button.focus({preventScroll:true})});
});
document.addEventListener("pointerdown",e=>{if(pinned&&!pinned.contains(e.target)){show(pinned,false);pinned=null}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const open=pinned||surfaces.find(x=>x.classList.contains("note-open"));pinned=null;closeAll();open?.querySelector("[data-note]").focus({preventScroll:true})}});
const progress=$("music-progress"),timeLabel=$("time-label"),nowTitle=$("now-title");function clock(t){t=Number.isFinite(t)?Math.floor(t):0;return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")}
function syncTime(){const duration=Number.isFinite(a.duration)?a.duration:0;const pct=duration>0?100*a.currentTime/duration:0;progress.value=Math.round(pct*10);progress.style.setProperty("--progress",pct+"%");timeLabel.textContent=clock(a.currentTime)+" / "+clock(duration);nowTitle.textContent=c.select.options[c.getIndex()]?.textContent||""}
["timeupdate","loadedmetadata","loadstart","durationchange","seeked"].forEach(n=>a.addEventListener(n,syncTime));progress.addEventListener("input",()=>{if(Number.isFinite(a.duration))a.currentTime=Number(progress.value)/1000*a.duration;syncTime()});syncTime();
$("deck").onclick=()=>a.paused?c.play():a.pause();
function setPressed(id,v){$(id).setAttribute("aria-pressed",String(v))}
$("shuffle").onclick=()=>{shuffle=!shuffle;setPressed("shuffle",shuffle)};
$("repeat").onclick=()=>{repeat=!repeat;setPressed("repeat",repeat)};
$("mute").onclick=()=>{a.muted=!a.muted;setPressed("mute",a.muted)};
$("playlist-toggle").onclick=()=>{const p=$("playlist-panel");p.hidden=!p.hidden;$("playlist-toggle").setAttribute("aria-expanded",String(!p.hidden))};
function active(){all("[data-track]").forEach(b=>{const yes=Number(b.dataset.track)===c.getIndex();b.classList.toggle("active",yes);b.setAttribute("aria-current",String(yes))});$("sound").classList.toggle("playing",!a.paused);setPressed("mute",a.muted)}
all("[data-track]").forEach(b=>b.onclick=()=>{c.pick(Number(b.dataset.track));active()});a.addEventListener("loadstart",active);a.addEventListener("play",active);a.addEventListener("pause",active);a.addEventListener("volumechange",active);active();
function next(){let n=c.getIndex()+1;if(shuffle&&c.count>1)n=(c.getIndex()+1+Math.floor(Math.random()*(c.count-1)))%c.count;c.pick(n);active()}$("next").onclick=next;a.onended=()=>{if(repeat){a.currentTime=0;c.play()}else next()};
document.addEventListener("keydown",e=>{if(/^(INPUT|TEXTAREA|SELECT|BUTTON|A|SUMMARY)$/.test(e.target.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;if(e.code==="Space"){e.preventDefault();a.paused?c.play():a.pause()}else if(e.key==="ArrowRight"){a.currentTime=Math.min(a.duration||0,a.currentTime+5)}else if(e.key==="ArrowLeft"){a.currentTime=Math.max(0,a.currentTime-5)}});
$("copy-email").onclick=async()=>{try{await navigator.clipboard.writeText($("copy-email").dataset.email);$("copy-status").textContent=es?"Copiado":"Copied"}catch{$("copy-status").textContent=$("copy-email").dataset.email}};$("back-top").onclick=()=>scrollTo({top:0,behavior:reduced.matches?"auto":"smooth"});
})();