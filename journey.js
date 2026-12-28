const $=s=>document.querySelector(s)
const worlds=[
['The Sun','Sun_seen_from_space_167222f4','G-type star','The heart of our solar system. Its gravity holds eight planets in orbit, and its light powers life on Earth.','1,392,700','0','25 Earth days at equator','Sunlight takes about eight minutes and twenty seconds to reach Earth.','#ffbc62',23,67],
['Mercury','Mercury_seen_from_space_da4976aa','Rocky planet','The smallest planet races around the Sun in just 88 Earth days.','4,879','57.9 million','58.6 Earth days','A sunrise on Mercury is followed by the next sunrise almost two Mercury years later.','#bbb1a5',10,55],
['Venus','Venus_seen_from_space_c4111d04','Rocky planet','Beneath bright clouds of sulfuric acid lies the hottest surface of any planet in our solar system.','12,104','108.2 million','243 Earth days','Venus spins backwards compared with Earth. From its surface, the Sun would rise in the west.','#ebbd82',15,66],
['Earth','Earth_seen_from_space_3d97a848','Rocky planet','Our ocean world. Liquid water covers about 71% of its surface.','12,742','149.6 million','23 h 56 min','Earth’s tilted axis changes the angle of sunlight throughout the year, giving us our seasons.','#78baff',16,65],
['Mars','Mars_seen_from_space_bcef78dc','Rocky planet','Iron-rich dust paints this cold desert red, from its canyon floors to its towering volcanoes.','6,779','227.9 million','24 h 37 min','Fine dust in the Martian atmosphere makes the sky near the setting Sun look blue.','#f08356',13,68],
['Jupiter','Jupiter_viewed_from_space_7402c817','Gas giant','Bands of clouds wrap the largest planet, where a storm wider than Earth has raged for centuries.','139,820','778.5 million','9 h 56 min','Despite its immense size, Jupiter spins faster than any other planet in our solar system.','#f1be94',24,79],
['Saturn','Saturn_in_space_view_5c48cbbb','Gas giant','Countless pieces of ice orbit this pale giant, forming its luminous rings.','116,460','1.43 billion','About 10.7 h','Saturn has a lower average density than water, a distinction no other planet shares.','#efcf91',19,80],
['Uranus','Uranus_seen_from_space_8fba547c','Ice giant','Tilted almost onto its side, this pale blue planet rolls along its orbit.','50,724','2.87 billion','17 h 14 min','Near each pole, a single stretch of daylight can last about 42 Earth years.','#9be1ed',16,68],
['Neptune','Neptune_seen_from_space_d1765b39','Ice giant','At the far end of our planetary journey, supersonic winds sweep through deep blue clouds.','49,244','4.5 billion','16 h 6 min','Neptune takes about 165 Earth years to complete one trip around the Sun.','#669aff',15,69]
]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const video=document.createElement('video')
video.muted=true
video.playsInline=true
video.preload='auto'
const stops=[0,1,2,3,6,7,8,9,10]
const scenes=worlds.map(([name,file,,,,,,,color,size,pos],i)=>{
 const scene=document.createElement('div')
 scene.className='scene'
 scene.style.setProperty('--pos',pos+'%')
 const img=new Image()
 img.alt=''
 img.fetchPriority=i?'low':'high'
 img.src='./'+file+'.webp'
 scene.append(img)
 if(i===3)scene.append(video)
 $('#sky').append(scene)
 const button=document.createElement('button')
 button.className='stop'
 button.setAttribute('aria-label',name)
 const paint=['#ffac36',color,color,'linear-gradient(130deg,#8dd3ff,#2062b5 48%,#83ab69 53%,#356ac0 74%)',color,'repeating-linear-gradient(12deg,#b48264,#eed4b6 4px,#a47453 6px)',color,color,color]
 button.style.cssText='--paint:'+paint[i]+';--size:'+size+'px'
 button.innerHTML='<b></b><span>'+name.replace('The ','')+'</span>'
 button.onclick=()=>go(i)
 $('#route').append(button)
 return scene
})
let active=-1,progress=0,unit=1,pending=false
const dialog=$('dialog'), section=$('section')
function go(i){
 if(i<0||i>8)return
 scrollTo({top:(motion.matches?i:stops[i])*unit,behavior:motion.matches?'instant':'smooth'})
}
$('#prev').onclick=()=>go(active-1)
$('#next').onclick=()=>go((active+1)%9)
function show(guide){
 const [name,,kind,,diameter,distance,spin,detail]=worlds[active]
 $('#category').textContent=guide?'Orbital':kind
 $('#title').textContent=guide?'Journey guide':name
 const rows=guide?[['Scroll or swipe','Travel both ways'],['Arrow keys','Change destination'],['Home / End','First / last stop'],['Tab then Enter','Select a control'],['Esc','Close panel']]:[['Mean diameter',diameter+' km'],['Mean distance to Sun',distance+' km'],['Rotation period',spin]]
 $('#details').innerHTML='<dl>'+rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+b+'</dd></div>').join('')+'</dl><p>'+(guide?'Scroll slowly at Earth to move through the film. Reverse direction to rewind. Reduced motion keeps the still image in place.':detail)+'</p>'
 dialog.showModal()
}
$('#guide').onclick=()=>show(true)
$('#facts').onclick=()=>show(false)
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
document.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
 const target={ArrowRight:active+1,ArrowDown:active+1,ArrowLeft:active-1,ArrowUp:active-1,Home:0,End:8}[e.key]
 if(target!==undefined){e.preventDefault();go(target)}
})
video.addEventListener('error',()=>{
 video.classList.remove('ready')
 if(!motion.matches && video.src.endsWith('earth.webm'))video.src='./Camera_pushes_toward_Earth_bade96d4.mp4'
})
function scrub(){
 if(motion.matches||video.error){video.classList.remove('ready');return}
 if(video.readyState<2||video.seeking)return
 video.classList.add('ready')
 const t=Math.max(0,Math.min(1,(progress-3)/2))*(video.duration-1/24)
 if(Math.abs(video.currentTime-t)>.015)video.currentTime=t
}
for(const event of ['loadeddata','canplay','seeked','error'])video.addEventListener(event,scrub)
function draw(){
 pending=false
 progress=Math.min(10,Math.max(0,scrollY/unit))
 const p=motion.matches?Math.min(progress,8):progress<3?progress:Math.max(3,progress-2)
 const index=Math.round(p),fraction=p-Math.floor(p)
 if(index!==active){
 active=index
 const [name,,kind,summary,,,,,color]=worlds[index]
 document.documentElement.style.setProperty('--accent',color)
 $('#number').textContent='0'+(index+1)+' / 09'
 $('#type').textContent=kind
 $('h1').textContent=name
 $('#summary').textContent=summary
 $('#prev').disabled=!index
 $('#next').textContent=index===8?'↺':'→'
 $('#next').setAttribute('aria-label',index===8?'Return to the Sun':'Next destination')
 $('#hint span').textContent=index===8?'Scroll back to return':index===3&&!motion.matches?'Scroll to scrub film':'Scroll to explore'
 document.querySelectorAll('.stop').forEach((b,i)=>i===index?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
 }
 const reduced=motion.matches
 const fade=Math.min(1,Math.max(0,(fraction-.18)/.64))
 scenes.forEach((s,i)=>{
 const opacity=reduced?Number(i===index):i===Math.floor(p)?1-fade:i===Math.floor(p)+1?fade:0
 s.style.opacity=opacity
 s.style.visibility=opacity?'visible':'hidden'
 s.style.transform=opacity&&!reduced?'scale('+(1+.19*(p-i))+')':'none'
 })
 section.style.opacity=reduced?1:1-.18*Math.pow(1-Math.abs(fraction-.5)*2,3)
 if(!reduced&&!video.src)video.src=video.canPlayType?.('video/webm; codecs="vp9"')?'./earth.webm':'./Camera_pushes_toward_Earth_bade96d4.mp4'
 scrub()
}
function layout(){
 unit=innerHeight
 document.body.style.height=unit*(motion.matches?9:11)+'px'
 const canvas=$('canvas'),c=canvas.getContext('2d')
 canvas.width=innerWidth;canvas.height=innerHeight
 for(let i=0;i<innerWidth*innerHeight/3800;i++){
 const x=Math.random()*innerWidth
 c.fillStyle='rgba(255,255,255,'+Math.random()*(x<innerWidth*.5?.66:.15)+')'
 c.beginPath();c.arc(x,Math.random()*innerHeight,Math.random()*.95+.2,0,7);c.fill()
 }
 draw()
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(draw)}},{passive:true})
addEventListener('resize',layout)
motion.onchange=()=>{const target=active;active=-1;layout();go(target)}
layout()


