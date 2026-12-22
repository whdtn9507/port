document.addEventListener('DOMContentLoaded',()=>{
  // 머리글: 첫 화면에서는 투명하고, 내리면 밝은 배경이 된다.
  const header=document.querySelector('.header');
  const updateHeader=()=>header.classList.toggle('solid',scrollY>32||document.body.classList.contains('sub-page'));
  updateHeader();
  addEventListener('scroll',updateHeader,{passive:true});

  const press=(buttons,on)=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===on)));

  // 첫 화면: 육지·바다를 고르면 배경이 바뀌고, 배경 속 동물(data-first)이 먼저 골라진다.
  const hero=document.querySelector('.hero');
  if(hero){
    const zones=[...hero.querySelectorAll('.zoneSwitch button')];
    const animals=[...hero.querySelectorAll('.heroChips button')];
    const more=hero.querySelector('.heroMore');
    const showAnimal=button=>{
      press(animals,button);
      hero.querySelector('.heroName span').textContent=button.textContent;
      hero.querySelector('.heroText').textContent=button.dataset.live;
      hero.querySelector('.heroMoreName').textContent=button.textContent+' ';
      more.href='heritage.html#'+button.dataset.animal;
    };
    const showZone=zone=>{
      hero.dataset.zone=zone;
      press(zones,zones.find(b=>b.dataset.zone===zone));
      hero.querySelectorAll('.heroPhoto,.heroChips').forEach(el=>{el.hidden=el.dataset.zone!==zone});
      showAnimal(hero.querySelector(`.heroChips[data-zone="${zone}"] [data-first]`));
    };
    zones.forEach(b=>b.addEventListener('click',()=>showZone(b.dataset.zone)));
    animals.forEach(b=>b.addEventListener('click',()=>showAnimal(b)));
    showZone('land');
  }

  // 도감: 고른 동물 하나만 보여준다. 주소 끝의 #otter 같은 이름으로도 열린다.
  const picker=document.querySelector('.guidePicker');
  if(picker){
    const filters=[...document.querySelectorAll('.guideFilter button')];
    const animals=[...picker.querySelectorAll('button')];
    const status=document.getElementById('guide-status');
    const show=(button,announce)=>{
      press(animals,button);
      document.querySelectorAll('.animal').forEach(el=>{el.hidden=el.id!==button.dataset.animal});
      if(!announce)return;
      history.replaceState(null,'','#'+button.dataset.animal);
      status.textContent=button.querySelector('strong').textContent+' 설명을 아래에 보여줍니다.';
    };
    const filter=zone=>{
      const fits=el=>zone==='all'||el.dataset.zone===zone;
      press(filters,filters.find(b=>b.dataset.zone===zone));
      animals.forEach(b=>{b.hidden=!fits(b)});
      document.querySelectorAll('.guideNext li').forEach(li=>{li.hidden=!fits(li)});
      const current=animals.find(b=>b.getAttribute('aria-pressed')==='true');
      if(!fits(current))show(animals.find(fits),true);
    };
    const fromAddress=()=>{
      const button=animals.find(b=>'#'+b.dataset.animal===location.hash);
      if(button){filter('all');show(button);document.getElementById(button.dataset.animal).scrollIntoView({behavior:'instant'})}
      return button;
    };
    filters.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.zone)));
    animals.forEach(b=>b.addEventListener('click',()=>show(b,true)));
    addEventListener('hashchange',fromAddress);
    if(!fromAddress())show(animals[0]);
  }
});
