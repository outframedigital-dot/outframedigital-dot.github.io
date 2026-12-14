const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches
function animateIn(el){
 if(motionOK)el.animate([{opacity:.15,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:680,easing:'cubic-bezier(.16,1,.3,1)'})
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 observer.unobserve(e.target);animateIn(e.target)
 if(e.target.matches('#work figure')&&motionOK){
 const range=e.target.querySelector('input')
 const a=e.target.animate([{'--x':'50%'},{'--x':'74%'},{'--x':'50%'}],{duration:1700,easing:'ease-in-out'})
 range.oninput=()=>{a.cancel();e.target.style.setProperty('--x',range.value+'%')}
 }
}),{threshold:.08})
document.querySelectorAll('h1,.reveal,details,#work figure,.row').forEach(el=>observer.observe(el))
document.querySelectorAll('details').forEach(el=>el.ontoggle=()=>{if(el.open)animateIn(el.querySelector('p'))})
function downloadPlan(title,content){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\ufeff'+title+'\n\n'+content+'\n\nПример OUTFRAME. Услуги и цены вымышлены, заявка не отправлена.'],{type:'text/plain;charset=utf-8'}))
 link.download=title+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)
}
