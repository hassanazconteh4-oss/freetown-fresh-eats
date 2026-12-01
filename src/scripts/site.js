(function(){
  document.querySelectorAll('[data-count]').forEach(function(el){var end=+el.dataset.count,i=0;
    var t=setInterval(function(){i=Math.min(end,i+1);el.textContent=i;if(i>=end)clearInterval(t)},40)});
  var tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.classList.remove('on')});b.classList.add('on');
    document.querySelectorAll('.dish[data-cat]').forEach(function(d){d.classList.toggle('gone',b.dataset.cat!=='all'&&d.dataset.cat!==b.dataset.cat)})}});
  var o=document.getElementById('order');
  if(o){var sum=document.getElementById('sum');o.addEventListener('input',function(){var t=0;
    o.querySelectorAll('input').forEach(function(i){t+=(+i.dataset.price)*(Math.max(0,Math.min(20,+i.value||0)))});sum.textContent='NLe '+t})}
  var f=document.getElementById('book');
  if(f)f.onsubmit=function(e){e.preventDefault();var ok=true;
    f.querySelectorAll('[required]').forEach(function(x){var bad=!x.value;x.classList.toggle('bad',bad);if(bad)ok=false});
    document.getElementById('answer').textContent=ok?'Table requested! (Demo only: nothing was sent.)':'Please complete the highlighted fields.';if(ok)f.reset()};
})();
