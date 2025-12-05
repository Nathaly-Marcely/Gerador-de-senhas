const pwdEl = document.getElementById('password')
const copyBtn = document.getElementById('copy')
const favBtn = document.getElementById('fav')
const lenEl = document.getElementById('length')
const lenVal = document.getElementById('lenValue')
const lowerEl = document.getElementById('lower')
const upperEl = document.getElementById('upper')
const numbersEl = document.getElementById('numbers')
const symbolsEl = document.getElementById('symbols')
const noAmbEl = document.getElementById('noAmb')
const genBtn = document.getElementById('generate')
const badge = document.getElementById('badge')
const historyList = document.getElementById('history')
const favList = document.getElementById('favorites')
const clearHistoryBtn = document.getElementById('clearHistory')
const clearFavsBtn = document.getElementById('clearFavs')
const copyAllBtn = document.getElementById('copyAll')

const amb = "Il1O0"
let favorites = JSON.parse(localStorage.getItem("favs")||"[]")

function renderFavs(){
  favList.innerHTML=""
  favorites.forEach(f=>{
    const li=document.createElement("li")
    li.textContent=f
    favList.appendChild(li)
  })
}
renderFavs()

function genPassword(len, a,b,c,d, noAmb){
  let chars=""
  if(a) chars+= "abcdefghijklmnopqrstuvwxyz"
  if(b) chars+= "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if(c) chars+= "0123456789"
  if(d) chars+= "!@#$%^&*()-_=+[]{};:,.<>?/~"
  if(noAmb) chars=[...chars].filter(ch=>!amb.includes(ch)).join("")
  if(!chars) return ""
  let out=""
  for(let i=0;i<len;i++) out+=chars[Math.floor(Math.random()*chars.length)]
  return out
}

function evaluate(p){
  let s=0
  if(p.length>=8)s++
  if(/[a-z]/.test(p))s++
  if(/[A-Z]/.test(p))s++
  if(/[0-9]/.test(p))s++
  if(/[^A-Za-z0-9]/.test(p))s++
  if(p.length>=16)s++
  if(s<=2)return"Fraca"
  if(s<=4)return"Média"
  return"Forte"
}

function setBadge(p){
  const s=evaluate(p)
  badge.textContent=s
  badge.className="badge"
  if(s==="Fraca")badge.classList.add("weak")
  if(s==="Média")badge.classList.add("medium")
  if(s==="Forte")badge.classList.add("strong")
}

lenVal.textContent=lenEl.value
lenEl.addEventListener("input",()=>lenVal.textContent=lenEl.value)

genBtn.addEventListener("click",()=>{
  const p=genPassword(+lenEl.value, lowerEl.checked,upperEl.checked,numbersEl.checked,symbolsEl.checked,noAmbEl.checked)
  pwdEl.value=p
  addHistory(p)
  setBadge(p)
})

copyBtn.addEventListener("click",async()=>{
  if(!pwdEl.value)return
  await navigator.clipboard.writeText(pwdEl.value)
  copyBtn.textContent="✔"
  setTimeout(()=>copyBtn.textContent="Copiar",1200)
})

favBtn.addEventListener("click",()=>{
  if(!pwdEl.value)return
  favorites.push(pwdEl.value)
  localStorage.setItem("favs",JSON.stringify(favorites))
  renderFavs()
})

function addHistory(p){
  const li=document.createElement("li")
  li.textContent=p
  historyList.prepend(li)
}

copyAllBtn.addEventListener("click",async()=>{
  const all=[...historyList.querySelectorAll("li")].map(li=>li.textContent).join("\n")
  if(all) await navigator.clipboard.writeText(all)
})

clearHistoryBtn.addEventListener("click",()=>historyList.innerHTML="")
clearFavsBtn.addEventListener("click",()=>{
  favorites=[]
  localStorage.setItem("favs","[]")
  renderFavs()
})

window.addEventListener("load",()=>{
  const p=genPassword(12,true,true,true,false,false)
  pwdEl.value=p
  setBadge(p)
})
