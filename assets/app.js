(function(){
  var st=document.getElementById('stage'),v=document.getElementById('vid'),b=document.body;
  if(window.matchMedia&&matchMedia('(pointer:coarse)').matches)b.classList.add('touch');
  var mq=new URLSearchParams(location.search);
  if(mq.get('sb')==='1')b.classList.remove('touch');
  function fit(){
    var vw=window.innerWidth,vh=window.innerHeight;
    var s=Math.min(vw/390,vh/844);
    var h=Math.max(844,vh/s);
    st.style.height=h+'px';
    st.style.transform='scale('+s+')';
    st.style.left=((vw-390*s)/2)+'px';
  }
  fit();addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,200)});
  var prog=document.querySelector('#prog b'),dot=document.querySelector('#prog i');
  function tick(){
    var p=v.duration?v.currentTime/v.duration:0;
    prog.style.width=(p*100)+'%';dot.style.left=(p*100)+'%';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  v.addEventListener('play',function(){b.classList.add('playing')});
  v.addEventListener('pause',function(){b.classList.remove('playing')});
  function toggle(){ if(v.paused){var r=v.play();if(r&&r.catch)r.catch(function(){});}else v.pause(); }
  document.getElementById('tap').addEventListener('click',toggle);
  document.getElementById('vwrap').addEventListener('click',toggle);
  document.addEventListener('keydown',function(e){if(e.code==='Space'){e.preventDefault();toggle();}});
  // 头像：有图片文件就用图片，没有就保留文字头像
  document.querySelectorAll('.av img').forEach(function(im){function bad(){im.remove()}im.addEventListener('error',bad);if(im.complete&&im.naturalWidth===0)bad();});
  document.addEventListener('contextmenu',function(e){e.preventDefault()});
})();
