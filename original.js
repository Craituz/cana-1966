const header=document.querySelector('header')
const resize=()=>document.documentElement.style.setProperty('--alto',header.offsetHeight+'px')
new ResizeObserver(resize).observe(header)
resize()
const botones=header.querySelectorAll('.header-burger-btn')
function menu(on){
 document.body.classList.toggle('header-menu-open',on)
 botones.forEach(b=>{
  b.classList.toggle('burger--active',on)
  b.setAttribute('aria-expanded',String(on))
  b.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú')
 })
}
botones.forEach(b=>b.onclick=()=>menu(!document.body.classList.contains('header-menu-open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
window.addEventListener('resize',()=>{if(innerWidth>1050)menu(false)})
document.querySelectorAll('a[href="#cuenta"]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 document.querySelector('#cuenta').showModal()
})
if(window.IntersectionObserver && matchMedia('(prefers-reduced-motion: no-preference)').matches){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   observer.unobserve(target)
   
   target.classList.add('visible-local')
  }
 },{rootMargin:'0px 0px 32px'})
 document.querySelectorAll('main .sqs-block, #coleccion .serie > article, #duo, .alpha-m > *, .fotos66 figure, .origen66 figure').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight)observer.observe(el)})
}
