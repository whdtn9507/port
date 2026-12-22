document.addEventListener('DOMContentLoaded',()=>{
  document.documentElement.classList.add('js-enabled');

  // 천연기념물 카드: 한 번에 하나만 열린다. 마우스는 올리면 열리고, 클릭·터치·Enter는 여닫는다.
  const cards=[...document.querySelectorAll('.animalTile')];
  const setCard=(card,open)=>{
    card.classList.toggle('is-open',open);
    card.querySelector('.animalToggle').setAttribute('aria-expanded',String(open));
    card.querySelector('.animalToggleHint').textContent=open?'설명 닫기 −':'설명 보기 +';
  };
  const openOnly=target=>cards.forEach(card=>setCard(card,card===target));
  cards.forEach(card=>{
    card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')openOnly(card)});
    card.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')setCard(card,false)});
    card.querySelector('.animalToggle').addEventListener('click',()=>openOnly(card.classList.contains('is-open')?null:card));
  });

  // 머리글과 모바일 메뉴
  const header=document.querySelector('.header'),menu=header.querySelector('.menuBtn'),nav=header.querySelector('nav');
  const setMenu=open=>{
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.textContent=open?'닫기':'메뉴';
  };
  const updateHeader=()=>header.classList.toggle('solid',scrollY>32||document.body.classList.contains('sub-page'));
  updateHeader();
  addEventListener('scroll',updateHeader,{passive:true});
  menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false)});
  matchMedia('(min-width:1001px)').addEventListener('change',()=>setMenu(false));

  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    openOnly(null);
    if(nav.classList.contains('open')){setMenu(false);menu.focus()}
  });

  // 첫 화면 슬라이드: 자동으로 넘기지 않는다.
  const slides=[...document.querySelectorAll('.zSlide')];
  if(slides.length){
    const status=document.querySelector('.slideStatus');
    let current=0;
    const show=index=>{
      current=(index+slides.length)%slides.length;
      slides.forEach((slide,i)=>{slide.hidden=i!==current;slide.setAttribute('aria-label',`${i+1} / ${slides.length}`)});
      status.textContent=`${current+1} / ${slides.length}`;
    };
    show(0);
    document.querySelector('.slidePrev').addEventListener('click',()=>show(current-1));
    document.querySelector('.slideNext').addEventListener('click',()=>show(current+1));
  }
});
