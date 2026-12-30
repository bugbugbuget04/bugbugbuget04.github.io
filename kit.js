(function(){
  // split headings into words for a word-by-word reveal
  document.querySelectorAll('.split').forEach(function(el){
    var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),list=[],n;
    while((n=tw.nextNode()))list.push(n);
    list.forEach(wrapText);
    el.classList.add('rv');
  });
  function wrapText(n){
    var f=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(function(p){
      if(!p)return; if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}
      var s=document.createElement('span');s.className='w';s.textContent=p;f.appendChild(s);
    });
    n.parentNode.replaceChild(f,n);
  }
  document.querySelectorAll('.split').forEach(function(el){
    el.querySelectorAll('.w').forEach(function(w,i){w.style.transitionDelay=(i*60)+'ms'});
  });
  // count up
  function count(el){
    var end=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,suf=el.dataset.suf||'',t0=null;
    function step(t){t0=t0||t;var k=Math.min((t-t0)/1200,1);k=1-Math.pow(1-k,3);el.textContent=(end*k).toFixed(dec)+suf;if(k<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);
    if(e.target.dataset.count)count(e.target);
    io.unobserve(e.target);
  })},{threshold:.2});
  document.querySelectorAll('.rv,[data-count]').forEach(function(el){io.observe(el)});
  // hero card: fill rows one by one, then mark ready, then loop
  var card=document.querySelector('[data-live]');
  if(card){
    var rows=card.querySelectorAll('.fill'),st=card.querySelector('.working'),txt=st&&st.querySelector('.st');
    function run(){
      rows.forEach(function(r){r.classList.remove('on')});
      if(st){st.classList.remove('ok');txt.textContent=st.dataset.busy;st.querySelector('.dots').style.display=''}
      rows.forEach(function(r,i){setTimeout(function(){r.classList.add('on')},500+i*550)});
      setTimeout(function(){if(st){st.classList.add('ok');txt.textContent=st.dataset.done;st.querySelector('.dots').style.display='none'}},700+rows.length*550);
      setTimeout(run,700+rows.length*550+3500);
    }
    run();
  }
  // auto-rotating tabs
  var tabs=[].slice.call(document.querySelectorAll('.tab')),panels=document.querySelectorAll('.panel'),cur=0,timer;
  function show(i){tabs.forEach(function(t,j){t.classList.toggle('on',i===j);panels[j].classList.toggle('on',i===j)});cur=i;clearTimeout(timer);timer=setTimeout(function(){show((cur+1)%tabs.length)},6000)}
  tabs.forEach(function(t,i){t.onclick=function(){show(i)}});
  if(tabs.length)show(0);
})();
