
(()=>{
 const key='cana1966.edad.v1'
 const root=document.documentElement
 function saved(){
  for(const store of ['sessionStorage','localStorage']){
   try{if(window[store].getItem(key)==='ok')return true}catch{}
  }
  return false
 }
 function check(d,m,y,now){
  const curYear=now.getFullYear()
  const birthDate=new Date(y,m-1,d)
  if(y<1900||birthDate>now||birthDate.getFullYear()!==y||birthDate.getMonth()!==m-1||birthDate.getDate()!==d)return 'Revisa la fecha. Usa día, mes y año válidos.'
  let age=curYear-y
  const curMonth=now.getMonth()+1,curDay=now.getDate()
  const hadBirthday=(curMonth>m)||(curMonth===m&&curDay>=d)
  if(!hadBirthday)age--
  return age<18?'Debes tener 18 años cumplidos para entrar.':''
 }
 const box=document.createElement('dialog')
 box.id='edad1966'
 box.setAttribute('aria-labelledby','tituloEdad')
 box.innerHTML=`<form autocomplete="off">
 <img src="assets/1232a3018-Logo-Cana-1966.png" alt="Caña 1966">
 <h1 id="tituloEdad">Confirma tu edad</h1>
 <p>Ingresa tu fecha de nacimiento para acceder.<br>Debes tener 18 años cumplidos.</p>
 <div>${['Día','Mes','Año'].map((label,i)=>`<label>${label}<input type="text" inputmode="numeric" maxlength="${i===2?4:2}" placeholder="${['DD','MM','AAAA'][i]}" aria-describedby="avisoEdad"></label>`).join('')}</div>
 <p id="avisoEdad" role="alert"></p>
 <label><input type="checkbox"> Recordarme en este dispositivo</label>
 <button>Entrar</button>
 <small>Consume con responsabilidad</small></form>`
 document.body.append(box)
 const form=box.querySelector('form'), fields=[...form.querySelectorAll('input[type=text]')], msg=box.querySelector('[role=alert]')
 box.oncancel=e=>e.preventDefault()
 function accept(){
  try{sessionStorage.setItem(key,'ok')}catch{}
  if(form.querySelector('[type=checkbox]').checked)try{localStorage.setItem(key,'ok')}catch{}
  form.reset()
  box.close()
  root.removeAttribute('data-edad')
 }
 fields.forEach((input,i)=>input.oninput=()=>{
  msg.textContent=''
  input.value=input.value.replace(/[^0-9]/g,'')
  if(i<2&&input.value.length===2)fields[i+1].focus()
  // Con el año completo, si la fecha es válida y tiene 18 años cumplidos, entra sin pulsar Entrar.
  if(i===2&&input.value.length===4){
   const [d,m,y]=fields.map(x=>Number(x.value))
   if(!check(d,m,y,new Date()))accept()
  }
 })
 function show(){
  if(saved()){root.removeAttribute('data-edad');return}
  root.setAttribute('data-edad','')
  if(!box.open)box.showModal()
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const [d,m,y]=fields.map(x=>Number(x.value))
  msg.textContent=check(d,m,y,new Date())
  if(msg.textContent)return
  accept()
 }
 show()
 window.addEventListener('pageshow',show)
})()
