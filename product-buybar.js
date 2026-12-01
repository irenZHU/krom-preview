/* Desktop purchase summary appears only after the primary product block. */
(() => {
 const bar=document.querySelector('.product-buybar');
 const product=document.querySelector('section.product');
 const header=document.querySelector('.header');
 const credits=document.querySelector('.footer__bottom');
 if (!bar || !product) return;
 const desktop=matchMedia('(min-width:768px)');
 let frame;
 function update(){
  frame=0;
  const visible=!desktop.matches || product.getBoundingClientRect().bottom <= (header?.getBoundingClientRect().bottom || 0);
  bar.classList.toggle('is-visible',visible);
  bar.inert=!visible;
  bar.setAttribute('aria-hidden',String(!visible));
  if(desktop.matches){
   const bottom=Math.max(12,credits ? innerHeight-credits.getBoundingClientRect().top+20 : 12);
   bar.style.setProperty('--buybar-bottom',`${bottom}px`);
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 addEventListener('pageshow',schedule);
 desktop.addEventListener('change',schedule);
 new ResizeObserver(schedule).observe(product);
 update();
})();
