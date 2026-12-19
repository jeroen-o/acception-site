/* Schuifbalk met pijltjes boven brede tabellen (acception.nl) */
(function(){
  if(window.__tsb)return;window.__tsb=1;
  var css=".tsb{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:30;background:#fff;border:1px solid #d5dbe5;border-radius:10px;padding:4px 6px;margin:0 0 6px;box-sizing:border-box;max-width:100%}"
    +".tsb button{flex:none;width:34px;height:30px;padding:0;border:1px solid #001023;border-radius:8px;background:#fff;color:#001023;font:16px/1 system-ui,sans-serif;cursor:pointer}"
    +".tsb button:hover:not(:disabled){background:#001023;color:#fff}.tsb button:disabled{opacity:.35;cursor:default}"
    +".tsb button:focus-visible,.tsb input:focus-visible{outline:2px solid #f5b800;outline-offset:1px}"
    +".tsb input{flex:1;min-width:0;height:22px;margin:0;accent-color:#001023;cursor:pointer}"
    +"@media print{.tsb{display:none!important}}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  function scroller(tb){
    for(var e=tb.parentElement,n=0;e&&e!==document.body&&n<6;e=e.parentElement,n++){
      var o=getComputedStyle(e).overflowX;if(o==="auto"||o==="scroll")return e;}
    return null;
  }
  function headH(w){
    if(w.closest("dialog,[role=dialog]"))return 0;
    for(var e=w.parentElement;e&&e!==document.body;e=e.parentElement){var oy=getComputedStyle(e).overflowY;if(oy==="auto"||oy==="scroll")return 0;}
    var h=0;document.querySelectorAll("header,.hb,.top").forEach(function(x){var c=getComputedStyle(x);
      if((c.position==="sticky"||c.position==="fixed")&&parseFloat(c.top)===0&&x.offsetHeight<200&&x.offsetWidth>innerWidth*.8)h=Math.max(h,x.offsetHeight);});
    return h;
  }
  function mk(w){
    var bar=document.createElement("div");bar.className="tsb";
    var l=document.createElement("button"),r=document.createElement("button"),t=document.createElement("input");
    l.type=r.type="button";l.textContent="\u25C0";r.textContent="\u25B6";
    l.setAttribute("aria-label","Tabel naar links schuiven");r.setAttribute("aria-label","Tabel naar rechts schuiven");
    l.title="Naar links";r.title="Naar rechts";
    t.type="range";t.min=0;t.max=0;t.step=1;t.value=0;t.setAttribute("aria-label","Tabel horizontaal schuiven");
    bar.append(l,t,r);
    var s=function(){l.disabled=w.scrollLeft<=1;r.disabled=w.scrollLeft>=w.scrollWidth-w.clientWidth-1;};
    t.addEventListener("input",function(){w.scrollLeft=+t.value;});
    w.addEventListener("scroll",function(){if(document.activeElement!==t||Math.abs(+t.value-w.scrollLeft)>2)t.value=Math.round(w.scrollLeft);s();},{passive:true});
    var step=function(d){w.scrollBy({left:d*Math.max(160,w.clientWidth*.6),behavior:"smooth"});};
    l.addEventListener("click",function(){step(-1);});r.addEventListener("click",function(){step(1);});
    w.parentNode.insertBefore(bar,w);w._tsb={bar:bar,t:t,s:s};
  }
  function upd(){
    document.querySelectorAll(".tsb").forEach(function(b){var n=b.nextElementSibling;if(!n||!n._tsb||n._tsb.bar!==b)b.remove();});
    var seen=[];
    document.querySelectorAll("table").forEach(function(tb){var w=scroller(tb);if(!w||seen.indexOf(w)>=0)return;seen.push(w);
      var over=w.clientWidth>0&&w.scrollWidth>w.clientWidth+2;
      if(!w._tsb||!w._tsb.bar.isConnected){if(!over)return;mk(w);}
      var x=w._tsb;if(x.bar.hidden===over)x.bar.hidden=!over;
      if(over){var mx=String(w.scrollWidth-w.clientWidth);if(x.t.max!==mx)x.t.max=mx;x.t.value=Math.round(w.scrollLeft);
        var tp=headH(w)+"px";if(x.bar.style.top!==tp)x.bar.style.top=tp;x.s();}
    });
    /* meerdere tabellen in één blok: balk niet vastzetten, anders schuiven ze over elkaar */
    var bars=[].slice.call(document.querySelectorAll(".tsb")).filter(function(b){return !b.hidden;});
    bars.forEach(function(b){var n=bars.filter(function(c){return c.parentNode===b.parentNode;}).length,p=n>1?"static":"";if(b.style.position!==p)b.style.position=p;});
  }
  var q=0,go=function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;upd();});};
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","open","style"]});
  addEventListener("resize",go);addEventListener("load",go);if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);
})();
