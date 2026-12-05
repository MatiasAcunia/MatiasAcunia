(()=>{"use strict";const c=window.discography;if(!c)return;const $=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)],es=document.documentElement.lang==="es",a=c.audio;let shuffle=false,repeat=false;
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
$("skip-intro").onclick=()=>$("intro").classList.add("is-skipped");
const skip=()=>{$("intro").classList.add("is-skipped")};document.addEventListener("keydown",e=>{if(e.key==="Escape")skip()});
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;$("scroll-progress").style.width=(max>0?Math.min(100,scrollY/max*100):0)+"%"};addEventListener("scroll",updateProgress,{passive:true});addEventListener("resize",updateProgress);updateProgress();
const albums=all(".album"),search=$("search"),filter=$("filter");function filterAlbums(){let visible=0;albums.forEach(el=>{const ok=el.dataset.search.includes(search.value.trim().toLowerCase())&&(!filter.value||el.dataset.stack.split(" · ").includes(filter.value));el.hidden=!ok;if(ok)visible++});$("result-count").textContent=visible+" / "+albums.length}search.oninput=filterAlbums;filter.onchange=filterAlbums;$("reset-filter").onclick=()=>{search.value="";filter.value="";filterAlbums()};filterAlbums();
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