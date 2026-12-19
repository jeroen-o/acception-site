/* Schuifbalk met pijltjes boven en onder brede tabellen (acception.nl) */
(function(){
  if(window.__tsb)return;window.__tsb=1;
  var css=".tsb{display:flex;align-items:center;gap:6px;position:sticky;top:0;z-index:30;background:#fff;border:1px solid #d5dbe5;border-radius:10px;padding:4px 6px;margin:0 0 6px;box-sizing:border-box;max-width:100%}"
    +".tsb button{flex:none;width:34px;height:30px;padding:0;border:1px solid #001023;border-radius:8px;background:#fff;color:#001023;font:16px/1 system-ui,sans-serif;cursor:pointer}"
    +".tsb button:hover:not(:disabled){background:#001023;color:#fff}.tsb button:disabled{opacity:.35;cursor:default}"
    +".tsb button:focus-visible,.tsb input:focus-visible{outline:2px solid #f5b800;outline-offset:1px}"
    +".tsb input{flex:1;min-width:0;height:22px;margin:0;accent-color:#001023;cursor:pointer}"
    +".tsb.tsb-b{position:static;margin:6px 0 0}"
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
    var bars=[],ts=[],ls=[],rs=[];
    var s=function(){var a=w.scrollLeft<=1,b=w.scrollLeft>=w.scrollWidth-w.clientWidth-1;ls.forEach(function(x){x.disabled=a;});rs.forEach(function(x){x.disabled=b;});};
    var step=function(d){w.scrollBy({left:d*Math.max(160,w.clientWidth*.6),behavior:"smooth"});};
    [0,1].forEach(function(i){
      var bar=document.createElement("div");bar.className=i?"tsb tsb-b":"tsb";bar._w=w;
      var l=document.createElement("button"),r=document.createElement("button"),t=document.createElement("input");
      l.type=r.type="button";l.textContent="\u25C0";r.textContent="\u25B6";
      l.setAttribute("aria-label","Tabel naar links schuiven");r.setAttribute("aria-label","Tabel naar rechts schuiven");
      l.title="Naar links";r.title="Naar rechts";
      t.type="range";t.min=0;t.max=0;t.step=1;t.value=0;t.setAttribute("aria-label","Tabel horizontaal schuiven");
      bar.append(l,t,r);
      t.addEventListener("input",function(){w.scrollLeft=+t.value;});
      l.addEventListener("click",function(){step(-1);});r.addEventListener("click",function(){step(1);});
      bars.push(bar);ts.push(t);ls.push(l);rs.push(r);
    });
    w.addEventListener("scroll",function(){ts.forEach(function(t){if(document.activeElement!==t||Math.abs(+t.value-w.scrollLeft)>2)t.value=Math.round(w.scrollLeft);});s();},{passive:true});
    w.parentNode.insertBefore(bars[0],w);w.parentNode.insertBefore(bars[1],w.nextSibling);w._tsb={bars:bars,ts:ts,s:s};
  }
  function ok(w){var x=w._tsb;return x&&x.bars[0].isConnected&&x.bars[1].isConnected&&x.bars[0].nextElementSibling===w&&x.bars[1].previousElementSibling===w;}
  function upd(){
    document.querySelectorAll(".tsb").forEach(function(b){var w=b._w;if(!w||!w.isConnected||!w._tsb||w._tsb.bars.indexOf(b)<0||!ok(w)){b.remove();if(w&&w._tsb&&w._tsb.bars.indexOf(b)>=0){w._tsb.bars.forEach(function(c){c.remove();});w._tsb=null;}}});
    var seen=[];
    document.querySelectorAll("table").forEach(function(tb){var w=scroller(tb);if(!w||seen.indexOf(w)>=0)return;seen.push(w);
      var over=w.clientWidth>0&&w.scrollWidth>w.clientWidth+2;
      if(!w._tsb){if(!over)return;mk(w);}
      var x=w._tsb;x.bars.forEach(function(b){if(b.hidden===over)b.hidden=!over;});
      if(over){var mx=String(w.scrollWidth-w.clientWidth);x.ts.forEach(function(t){if(t.max!==mx)t.max=mx;t.value=Math.round(w.scrollLeft);});
        var tp=headH(w)+"px";if(x.bars[0].style.top!==tp)x.bars[0].style.top=tp;x.s();}
    });
    /* meerdere tabellen in één blok: balk niet vastzetten, anders schuiven ze over elkaar */
    var bars=[].slice.call(document.querySelectorAll(".tsb:not(.tsb-b)")).filter(function(b){return !b.hidden;});
    bars.forEach(function(b){var n=bars.filter(function(c){return c.parentNode===b.parentNode;}).length,p=n>1?"static":"";if(b.style.position!==p)b.style.position=p;});
  }
  var q=0,go=function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;upd();});};
  new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","open","style"]});
  addEventListener("resize",go);addEventListener("load",go);if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);
})();
