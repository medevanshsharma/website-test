const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

const E='[Add description]',S='[Software — edit]';
const SITE=window.SITE||{},cl=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v));
const P=(window.PROJECTS||[]).map(p=>({id:p.id,t:p.title,c:p.categories||['Other Projects'],d:p.description||'',s:p.software||[],i:(p.images||[]).map(x=>[x.src,x.caption||'']),m:p.model||'',v:p.video||'',lk:p.link||'',mt:(p.materials||[]).map(m=>cl({nm:m.name,a:m.albedo,nrm:m.normal,r:m.roughness,m:m.metalness,e:m.emissive,o:m.opacity,ndx:m.normalIsDirectX}))}));
const SW=(SITE.software||[]).map(s=>[s.name,s.logo||s.short||s.name.slice(0,2),!!s.keepColours]);
let ALL=P.slice(),X=[],H=new Set(),O={},cat='All',cur=0,ci=0,view=[],owner=false;
function rSW(){$('#sg').innerHTML=SW.map(([n,v,k])=>{const ic=/\.(svg|png|jpe?g|webp)$/i.test(v)?`<img${k?' class="up"':''} src="${esc(v)}" alt="${esc(n)} logo">`:`<span class="tx">${esc(v)}</span>`;return`<div>${ic}<p>${esc(n)}</p></div>`}).join('')}
rSW();
document.querySelectorAll('[data-ph]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
function render(){ALL=P.filter(p=>!H.has(p.id)).map(p=>O[p.id]?{...p,...O[p.id],id:p.id,i:p.i}:p).concat(X);const cs=['All',...new Set(ALL.flatMap(p=>p.c))];
$('#fl').innerHTML=cs.map(c=>`<button class="${c==cat?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
view=ALL.filter(p=>cat=='All'||p.c.includes(cat));
$('#grid').innerHTML=view.map((p,k)=>`<button class="card" data-k="${k}">${p.i[0]?`<img loading="lazy" src="${esc(p.i[0][0])}" alt="${esc(p.t)}">`:'<span class="ph">Interactive 3D</span>'}<span class="m"><small>${esc(p.c[0])}</small><h3>${esc(p.t)}</h3></span>${p.m?'<span class="n">3D</span>':p.i.length>1?`<span class="n">${p.i.length} images</span>`:''}</button>`).join('');
const sel=$('#ff [name=c]');if(sel&&!sel.children.length)sel.innerHTML=['Character Art','Hard Surface','Organic','Props & Assets','Texturing & Materials','Environment Art','Other Projects'].map(c=>`<option>${c}</option>`).join('')}
$('#fl').onclick=e=>{const c=e.target.dataset.c;if(c){cat=c;render()}};
$('#grid').onclick=e=>{const b=e.target.closest('.card');if(b)open(+b.dataset.k)};
function open(k){cur=(k+view.length)%view.length;ci=0;$('#vw').classList.add('o');document.body.style.overflow='hidden';const q=view[cur];mode=q.m&&!q.i.length?'3d':'img';show()}
let mode='img';function show(){const p=view[cur],im=p.i[ci]||['',''];$('#vi').src=im[0];$('#vi').alt=p.t;$('#vc').textContent=im[1]||'';$('#vk').textContent=p.c.join(' · ');$('#vt').textContent=p.t;$('#vd').textContent=p.d||E;$('#vs').textContent=(p.s&&p.s.length?p.s:[S]).join(', ');
$('#vb').textContent=p.i.length>1?p.i.map(x=>x[1]).filter(Boolean).join(' · '):'[Add modeling & texturing breakdown]';
$('#th').innerHTML=p.i.length>1?p.i.map((x,j)=>`<img class="${j==ci?'on':''}" data-j="${j}" src="${esc(x[0])}" alt="">`).join(''):'';
$('#pv').style.display=$('#nx').style.display=p.i.length>1?'':'none';const vl=$('#vl');vl.textContent='';if(/^https:\/\//.test(p.lk||'')){const a=document.createElement('a');a.href=p.lk;a.target='_blank';a.rel='noopener';a.className='btn';a.textContent='Open in Marmoset Viewer ↗';vl.appendChild(a)}setMode(mode)}
const step=d=>{const p=view[cur];ci=(ci+d+p.i.length)%p.i.length;mode='img';show()};
$('#nx').onclick=()=>step(1);$('#pv').onclick=()=>step(-1);$('#np').onclick=()=>open(cur+1);$('#pp').onclick=()=>open(cur-1);
$('#th').onclick=e=>{if(e.target.dataset.j){ci=+e.target.dataset.j;mode='img';show()}};
const close=()=>{stop3d();$('#vw').classList.remove('o');document.body.style.overflow=''};$('#cl').onclick=close;
addEventListener('keydown',e=>{if(!$('#vw').classList.contains('o'))return;if(e.key=='Escape')close();if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});

function NMT(a){return(a||[]).map(r=>r.nm!==undefined?r:{...r,n:undefined,nm:r.n}).filter(r=>typeof r.nm=='string'&&!/^(blob:|\/_blob)/.test(r.nm))}
let FV=null;
let R=null,lpm,VM='g';
const L=u=>new Promise((r,j)=>{const s=document.createElement('script');s.src=u;s.onload=r;s.onerror=j;document.head.appendChild(s)});
const lib=()=>lpm||(lpm=(async()=>{await L('assets/vendor/three.min.js');await Promise.all(['fflate.min.js','FBXLoader.js','OrbitControls.js'].map(f=>L('assets/vendor/'+f)))})());
function stop3d(){if(R){R.stop();R=null}$('#m3').replaceChildren();$('#m3').style.cssText='display:none'}
const IC={img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-9 9"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',sphere:'<circle cx="12" cy="12" r="8.5"/><path d="M6.5 15.5c3 2.5 8 2 11-1.5" opacity=".6"/>',wire:'<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.6" ry="8.5"/><path d="M3.5 12h17M5 7.5h14M5 16.5h14"/>',normal:'<circle cx="12" cy="12" r="8.5"/><path d="M12 6.5l3 5.5-3 5.5-3-5.5z"/>',spin:'<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.2h-4.2"/>'};
const ib=(a,ic,l,on)=>`<button type="button" class="ib${on?' p':''}" ${a} title="${l}" aria-label="${l}"><svg viewBox="0 0 24 24">${IC[ic]}</svg></button>`;
function setMode(m){const p=view[cur];mode=m;if(m=='3d'){VM=FV||((NMT(p.mt).some(r=>Object.keys(r).length>1)||(p.tx&&Object.keys(p.tx).length))?'t':'g');FV=null}stop3d();const c=$('#m3');$('#vi').style.display=m=='img'&&p.i.length?'':'none';$('#vc').style.display=m=='img'?'':'none';$('#pv').style.display=$('#nx').style.display=m=='img'&&p.i.length>1?'':'none';
const t=[['img','Images',p.i.length,'img'],['3d','3D model',p.m,'cube'],['vid','Turntable video',p.v,'play']].filter(x=>x[2]);
$('#tb').innerHTML=(t.length>1?t.map(x=>ib('data-m="'+x[0]+'"',x[3],x[1],m==x[0])).join(''):'')+(m=='3d'?(t.length>1?'<span class="sep"></span>':'')+ib('data-v="t"','layers','Textured',VM=='t')+ib('data-v="g"','sphere','Grey',VM=='g')+ib('data-v="w"','wire','Grey + wireframe',VM=='w')+((NMT(p.mt).some(r=>r.nrm)||(p.tx&&p.tx.n))?ib('data-v="n"','normal','Normal map',VM=='n'):'')+'<span class="sep"></span>'+ib('id="ts"','spin','Auto-spin',true):'');
if(m=='3d'){c.style.display='block';mk3d(p,c)}
if(m=='vid'){c.style.display='block';c.style.padding='0';const v=document.createElement('video');v.src=p.v;v.controls=v.loop=v.autoplay=v.muted=v.playsInline=true;c.appendChild(v)}}
$('#tb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m)return setMode(b.dataset.m);if(!R)return;if(b.dataset.v){VM=b.dataset.v;R.set(VM);$('#tb').querySelectorAll('[data-v]').forEach(x=>x.classList.toggle('p',x.dataset.v==VM))}if(b.id=='ts'){R.spin();b.classList.toggle('p')}};
function quadLines(T,geo){const P=geo.attributes.position,I=geo.index,n=I?I.count:P.count,id=k=>I?I.getX(k):k,eq=(a,b)=>P.getX(a)==P.getX(b)&&P.getY(a)==P.getY(b)&&P.getZ(a)==P.getZ(b),S=new Uint8Array(n),o=[];
for(let t=0;t<n/3-1;t++){const a=id(3*t),c=id(3*t+2),a2=id(3*t+3),b2=id(3*t+4);if(eq(a,a2)&&eq(c,b2)){S[3*t+2]=1;S[3*t+3]=1}}
for(let t=0;t<n/3;t++)for(let k=0;k<3;k++)if(!S[3*t+k]){const u=id(3*t+k),v=id(3*t+(k+1)%3);o.push(P.getX(u),P.getY(u),P.getZ(u),P.getX(v),P.getY(v),P.getZ(v))}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o,3));return new T.LineSegments(g,new T.LineBasicMaterial({color:0x000000}))}
async function mk3d(p,c){const tk={stop(){},set(){},wire(){},spin(){}};R=tk;c.style.paddingTop='20%';c.style.inset='0';c.style.color='#e9e9ea';c.style.background='#1f2328';c.textContent='Loading 3D model…';
try{await lib();const r=await fetch(p.m);if(!r.ok)throw 0;const u={buffer:await r.arrayBuffer()};if(R!==tk)return;
const T=THREE,g=new T.FBXLoader().parse(u.buffer,'');c.textContent='';c.style.padding='0';
const w=new T.WebGLRenderer({antialias:true,alpha:true});w.setPixelRatio(Math.min(devicePixelRatio,2));w.outputEncoding=T.sRGBEncoding;c.appendChild(w.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.01,1000);sc.add(new T.HemisphereLight(0xffffff,0x3a3e44,.4),new T.AmbientLight(0xffffff,.1));[[0xffffff,.62,3,5,4],[0xf4f6f8,.32,-3,4,3],[0xffffff,.28,0,3,-5],[0x8fb4ff,.42,-5,1,2],[0x8fb4ff,.18,2,-2,3]].forEach(([c,i,x,y,z])=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);sc.add(l)});
const pm=new T.PMREMGenerator(w),es=new T.Scene(),pn=(a,b,c,s,col,k)=>{const q=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(k),side:T.DoubleSide}));q.position.set(a,b,c);q.lookAt(0,0,0);es.add(q)};
es.add(new T.Mesh(new T.SphereGeometry(12,32,16),new T.MeshBasicMaterial({color:0x3a4048,side:T.BackSide})));pn(0,9,0,9,0xffffff,3);pn(7,3,6,6,0xffffff,2.5);pn(-8,2,3,6,0x9db8ff,1.6);pn(0,-3,-9,7,0xffffff,1.2);const env=pm.fromScene(es,.04).texture;pm.dispose();
const tl=new T.TextureLoader(),ld=(s,c2)=>{if(!s)return null;const t=tl.load(s);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(c2)t.encoding=T.sRGBEncoding;return t},G=p.tx||{},texM={},mk=(x,q)=>(x&&(x.a||x.nrm||x.r||x.m||x.e||x.o))?new T.MeshStandardMaterial({color:x.a?new T.Color(0xffffff):(q&&q.color?q.color.clone():new T.Color(0xffffff)),map:ld(x.a,1),normalMap:ld(x.nrm),normalScale:new T.Vector2(1,x.ndx?-1:1),envMapIntensity:.8,roughnessMap:ld(x.r),roughness:x.r?1:.6,metalnessMap:ld(x.m),metalness:x.m?1:0,emissiveMap:ld(x.e,1),emissive:x.e?0xffffff:0,alphaMap:ld(x.o),transparent:!!x.o,depthWrite:!x.o,side:T.DoubleSide}):null;
const po={polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1,side:T.DoubleSide},gray=new T.MeshStandardMaterial({color:0x48494c,roughness:1,metalness:0,...po});const gm=mk(G&&G.n?{...G,nrm:G.n}:G);if(gm)Object.assign(gm,po);const ls=[];g.traverse(o=>{if(o.isMesh){o.userData.om=o.material;[].concat(o.material).forEach(q=>{if(!(q.name in texM)){const t=mk(NMT(p.mt).find(z=>z.nm==q.name),q);if(t)Object.assign(t,po);texM[q.name]=t}});const l=quadLines(T,o.geometry);l.visible=false;o.add(l);ls.push(l)}});
const tx2=o=>{const om=o.userData.om,f=q=>texM[q.name]||gm||q;return Array.isArray(om)?om.map(f):f(om)};
const NV={},nvm=q=>{if(!(q.name in NV)){const r=NMT(p.mt).find(z=>z.nm==q.name),u=(r&&r.nrm)||G.n||null;NV[q.name]=u?new T.MeshBasicMaterial({map:ld(u,1),side:T.DoubleSide}):new T.MeshBasicMaterial({color:0x8080ff,side:T.DoubleSide})}return NV[q.name]},nv=o=>{const om=o.userData.om;return Array.isArray(om)?om.map(x=>nvm(x)):nvm(om)};
const setM=m=>{sc.environment=m=='t'?env:null;ls.forEach(l=>l.visible=m=='w');g.traverse(o=>{if(o.isMesh)o.material=m=='t'?tx2(o):m=='n'?nv(o):gray})};setM(VM);
const bb=new T.Box3().setFromObject(g),sz=bb.getSize(new T.Vector3()),ct=bb.getCenter(new T.Vector3());g.position.sub(ct);const pv=new T.Group();pv.add(g);pv.scale.setScalar(2/Math.max(sz.x,sz.y,sz.z));sc.add(pv);
cam.position.set(2.4,1.4,3.2);const oc=new T.OrbitControls(cam,w.domElement);oc.enableDamping=true;oc.autoRotate=true;oc.autoRotateSpeed=1.2;
const rs=()=>{const a=c.clientWidth,h=c.clientHeight;if(a&&h){w.setSize(a,h);cam.aspect=a/h;cam.updateProjectionMatrix()}};rs();const ro=new ResizeObserver(rs);ro.observe(c);
let id,on=1;const rl=()=>{if(!on)return;id=requestAnimationFrame(rl);oc.update();w.render(sc,cam)};rl();
Object.assign(tk,{set:setM,spin(){oc.autoRotate=!oc.autoRotate},stop(){on=0;cancelAnimationFrame(id);ro.disconnect();w.dispose()}});
}catch(e){if(R===tk)c.textContent='Could not load this 3D model.'}}
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{threshold:.12});
document.querySelectorAll('.rv').forEach(n=>io.observe(n));
render();

(function(){const c=SITE.contact||{};$('#ct').innerHTML=[['email','Email'],['artstation','ArtStation'],['linkedin','LinkedIn'],['instagram','Instagram']].map(([k,n],i)=>{const v=(c[k]||'').trim(),ok=v&&!/YOUR/i.test(v),h=k=='email'?'mailto:'+v:v,cls='btn'+(i?'':' p');return ok?`<a class="${cls}" href="${esc(h)}" target="_blank" rel="noopener">${n}</a>`:`<span class="${cls}" style="opacity:.55">${n} \u00b7 add in site.config.js</span>`}).join('')})();
