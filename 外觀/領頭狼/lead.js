/* 領頭狼 A、B、C 米白亮面。B 依已核可版本，三款沿用遊戲原模型與動作。 */
(()=>{
// Original lead wolf, +Y up +Z front. Shares the game's pose and tracking interface.
function captain(T,style='B',low=false){
const B=style==='B',C=style==='C',pi=Math.PI,N=low?16:32
const fur=C?0x8a8485:B?0x484757:0x413e47,light=C?0xd7cfc5:0xafa69a,gray=C?0xc6c4c0:0x797d85,
ivory=0xfff2db,navy=0x233568,panel=0x374c79,gold=0xf2bf69,ink=0x131116,brown=0x96623c,leather=C?brown:navy
const root=new T.Group(),mats=new Map()
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
const grp=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z)
function mesh(p,geo,c,x=0,y=0,z=0){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear().multiplyScalar(c===ivory?1:.94),roughness:c===gold?.34:c===ink?.44:.78,metalness:c===gold?.64:.01,side:T.DoubleSide}))
 return put(p,new T.Mesh(geo,mats.get(c)),x,y,z)
}
const ball=(p,c,x,y,z,a,b=a,d=a,r=0)=>{let o=mesh(p,new T.SphereGeometry(1,N,N/2),c,x,y,z);o.scale.set(a,b,d);o.rotation.z=r;return o}
function box(p,c,x,y,z,w,h,d,r=.012){
 const S=new T.Shape(),a=w/2,b=h/2;r=Math.min(a*.8,b*.8,r,d*.39)
 S.moveTo(-a+r,-b+r);S.lineTo(a-r,-b+r);S.lineTo(a-r,b-r);S.lineTo(-a+r,b-r);S.closePath()
 return mesh(p,new T.ExtrudeGeometry(S,{depth:d-2*r,bevelThickness:r,bevelSize:r,bevelSegments:2}),c,x,y,z-d/2+r)
}
function loft(p,c,rows,n=N){
 const v=[],ix=[]
 rows.forEach(([y,w,d,z=0,x=0],j)=>{for(let i=0;i<n;i++){
 let a=i*2*pi/n;v.push(x+w*Math.sin(a),y,z+d*Math.cos(a))
 if(j){let k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;ix.push(k,l,k+n,l,l+n,k+n)}
 }})
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(p,g,c)
}
function pipe(p,c,r,pts){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),low?8:14,r,6),c)}
function oval(p,c,x,y,z,w,h,d){let o=mesh(p,new T.TorusGeometry(w,d,8,N),c,x,y,z);o.scale.y=h/w;return o}
function badge(p,x,y,z,k){
 let g=grp(p,x,y,z);g.scale.setScalar(k)
 ball(g,B&&k>.7?0x302837:navy,0,0,0,.115,.115,.023);oval(g,gold,0,0,.016,.115,.115,.009)
 for(let i=0;i<8;i++){
 let a=pi*i/4,sz=i%2?.077:.148,sp=i%2?.011:.021
 let dir=grp(g);dir.rotation.z=a
 panelGrid(dir,gold,6,7,(u,v)=>{let x=u*2-1;return [x*sp*(1-v),.008+v*sz,.023+.019*(1-v)*(1-Math.abs(x))]})
 }
 ball(g,gold,0,0,.038,.019)
}
const body=grp(root),head=grp(body,0,2.425,.044),eyes=[],arms=[],ears=[],legs=[]
head.scale.set(.785,.818,.75)
let seed=23,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const V=T.Vector3,clamp=x=>Math.max(0,Math.min(1,x))
function shade(c){return new T.Color(c).convertSRGBToLinear()}
function brush(g,c){g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return new T.Mesh(g,new T.MeshStandardMaterial({roughness:.88,vertexColors:true,side:T.DoubleSide}))}
const n=low?72:138,h=low?48:90,verts=[],ind=[],tints=[]
// A single brow sweep is shared by the shape, coat and groom.
function arch(x){
 const t=clamp((Math.abs(x)-.067)/.248)
 return .184-.061*t+.035*Math.sin(pi*t)-.002*Math.sign(x)
}
function field(x,y,z){
 const X=Math.abs(x)
 let d=100
 function blob(a,b,c,A,D,E,k){
 let l=(Math.sqrt(((X-a)/A)**2+((y-b)/D)**2+((z-c)/E)**2)-1)*Math.min(A,D,E)
 let t=clamp(.5+.5*(l-d)/k);d=l+(d-l)*t-k*t*(1-t)
 }
 blob(0,-.04,-.03,.474,.444,.461,.09)
 blob(.244,-.102,.025,.259,.251,.36,.078)
 if(C){
 blob(.212,-.151,.297,.235,.199,.202,.096)
 blob(.281,-.089,.333,.137,.111,.145,.061)
 blob(.208,-.028,.374,.114,.057,.076,.021)
 blob(.219,-.246,.313,.164,.139,.18,.084)
 }else blob(.207,-.166,.291,.235,.205,.198,.109)
 blob(0,C?-.181:-.193,.466,C?.292:.309,.188,.239,.083)
 blob(0,C?-.268:-.277,.434,C?.266:.308,C?.163:.133,.262,.09)
 blob(0,C?-.137:-.149,.618,C?.212:.211,.142,.147,.072)
 blob(0,-.092,.449,.12,.153,.203,.079)
 blob(.19,(C?.151:.122)+(X-.2)*(C?-.135:.27),.338,.149,C?.088:.058,C?.082:.12,C?.077:.05)
 if(C){
 const dimple=x<0?-.138:-.206
 const ridge=arch(x)
 d-=.008*Math.exp(-(((y-ridge)/.049)**2+((X-.181)/.139)**4))*clamp((z-.21)*6)
 d-=.008*Math.exp(-(((y+.052)/.061)**2+((X-.276)/.079)**2))*clamp((z-.265)*8)
 d+=clamp((z-.35)*11)*(.010*Math.exp(-(((X-.271)/.040)**2+((y-dimple)/.035)**2))+.004*Math.exp(-(((y-dimple)/.02)**2))*clamp((.325-X)*47))
 }else d+=.013*Math.exp(-(((X-.308)/.045)**2+((y-(C?-.098:B?-.185:-.147))/.034)**2))*clamp((z-.26)*9)
 return d
}
function front(x,y){
 let a=.21,b=.824
 for(let i=0;i<16;i++){let z=(a+b)*.5;if(field(x,y,z)>0)b=z;else a=z}
 return a
}
function grin(x){
 if(C){
 const a=Math.min(Math.abs(x)/.273,1)
 const bend=Math.pow(a,x<0?5.07:4.5)
 return -.242+.003*Math.exp(-((a/.18)**2)) + (x<0?.101:.029)*bend-.007*Math.sin(1.28*a*pi)
 }
 let t=Math.min(Math.abs(x)/.305,1)
 return -.233-.01*Math.sin(t*3.77)+(C?.125:B?.059:.096)*(x>0?(C?.19:B?-.089:.033):1)*(.5-.5*Math.cos(pi*Math.pow(t,C?1.38:1.72)))
}
const base=shade(C?0x645f68:B?0x474959:0x44434b),cream=shade(C?0xcbbdb4:B?0xbbaca1:0xb8aa9d),mask=shade(0x1d161a)
for(let j=0;j<=h;j++)for(let i=0;i<n;i++){
 const a=2*pi*i/n,b=pi*(j/h-.5)
 let v=new V(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
 let lo=0,hi=1
 for(let l=0;l<13;l++){let r=(lo+hi)/2;if(field(v.x*r,v.y*r-.084,v.z*r+.13)>0)hi=r;else lo=r}
 v.multiplyScalar(lo);let x=v.x,y=v.y-.084,z=v.z+.13,X=Math.abs(x)
 let cheek=clamp((z-(C?.144:.22))*5.7)*clamp((-.012-y+X*.019)*10)
 const eye=Math.exp(-(((X-.196)/.145)**2+((y-.048)/.079)**2))*clamp(z*4)
 let brow=clamp((y-.028)*24)*clamp((.162-y)*20)*clamp((z-.251)*8)*clamp((X-.047)*7)
 let color=base.clone().lerp(cream,cheek*.93).lerp(cream,brow*.38).lerp(mask,eye*.9).multiplyScalar(.76+.24*clamp((y+.41)*5))
 if(C){
 let maskUnder=clamp((.044-y+.05*X)*11)*clamp((z-.19)*5.4)
 let cheekZone=Math.exp(-(((X-.297)/.129)**2+((y+.11)/.098)**2))*clamp(z*3)
 color.lerp(cream,maskUnder*.47).lerp(shade(0xb89e93),cheekZone*.26)
 const hairline=Math.exp(-(((X-.185)/.18)**2+((y-.195)/.066)**2))*clamp(z*4)
 const row=arch(x), span=clamp((X-.055)*30)*clamp((.341-X)*14)*clamp((z-.244)*12)
 color.lerp(shade(0xb5a79f),hairline*.169)
 color.lerp(shade(0x998988),span*.35*Math.exp(-(((y-row-.035)/.032)**2)))
 color.lerp(shade(0x301f22),span*.95*Math.exp(-(((y-row+.009)/.025)**2)))
 const arc=(X-.177)/.12
 const crease=y-.024+.032*arc*arc
 color.lerp(shade(0xbcb2a4),.38*Math.exp(-((crease/.033)**2+(arc/.95)**4))*clamp((z-.249)*9))
 const damper=clamp((z-.415)*3)*clamp((-.239-y)*22)
 color.multiplyScalar(1-.108*damper)
 }
 if(C&&z>.37&&X>.205&&X<.324){
 const accent=Math.exp(-(((X-.272)/.028)**2+((y+(x<0?.138:.206))/.022)**2))
 color.lerp(shade(0x563b37),(x<0?.84:.52)*accent)
 }
 if(z>.314&&X<.35){
 const dist=(y-grin(x))/(C?.014:.018)
 color.lerp(mask,(C?.4:.62)*Math.exp(-dist*dist)*clamp((.33-X)*65))
 color.lerp(mask,(C?.19:.48)*Math.exp(-(((X-.304)/.033)**2+((y-grin(x))/.032)**2)))
 }
 if(B&&X>.306&&X<.466&&z>.152){
 let u=(X-.306)/.16
 for(let j=0;j<2;j++){
 const stripe=.009-j*.084-.071*u+(j?.004:.034)*Math.sin(u*pi)
 color.lerp(shade(0xb8abab),.94*clamp((.024*Math.sin(pi*u)**.67-Math.abs(y-stripe))/.009+.39))
 }
 }
 verts.push(x,y,z);tints.push(...color.toArray())
 if(j){let k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;ind.push(k,l,k+n,l,l+n,k+n)}
}
let hull=new T.BufferGeometry();hull.setAttribute('position',new T.Float32BufferAttribute(verts,3));hull.setIndex(ind);const skin=brush(hull,tints);if(!C)skin.material.emissive.setRGB(.013,.011,.008)
skin.name='softMuzzle';head.add(skin)
// Directional guard hairs, sampled on the actual surface, swept out from the brow.
const fibers=[],fc=[],fnorm=[]
for(let i=0;i<(low?9000:37100);i++){
 let k=3*Math.floor(rand()*ind.length/3),u=rand(),v=rand()*(1-u)
 const pos=new V(),normal=new V(),col=new V()
 for(let j=0;j<3;j++){
 let t=[u,v,1-u-v][j],idx=ind[k+j]
 pos.addScaledVector(new V().fromArray(verts,idx*3),t);normal.addScaledVector(new V().fromBufferAttribute(hull.attributes.normal,idx),t);col.addScaledVector(new V().fromArray(tints,idx*3),t)
 }
 normal.normalize()
 let s=Math.sign(pos.x),a=Math.abs(pos.x),ruff=clamp((a-.308)*7)*clamp((.244-pos.y)*6),snout=clamp((pos.z-.405)*6)
 let strand=pos.y*48+pos.z*7
 let band=.48+.43*Math.sin(strand)+.11*Math.sin(strand*2+.4)
 let dir=new V(pos.x*1.32,-.271+pos.y*1.47+.31*Math.sin(strand)-.158*ruff,-1).projectOnPlane(normal).normalize()
 if(C){
 const sweep=clamp((.064-pos.y)*12)
 dir.set(pos.x*1.57,-.16+pos.y*1.36+.32*Math.sin(strand)-.32*ruff-.29*sweep,-.82).projectOnPlane(normal).normalize()
 }
 let width=dir.clone().cross(normal).multiplyScalar((.002+.005*rand())*(1-.7*snout))
 let len=(.029+.033*rand()+ruff*band*.181)*(1-.84*snout)*(B&&pos.z>.205&&a>.278&&pos.y>-.165?.35:1)
 if(!C)width.multiplyScalar(1.-.57*snout)
 if(C)len*=.89+.12*ruff-.45*snout
 let tip=pos.clone().addScaledVector(dir,len).addScaledVector(normal,(.003+rand()*.008+ruff*band*.088)*(1-.72*snout))
 let f=.75+rand()*.42
 if(!C)f=(.99+(f-.96)*(.68-.47*snout))*(1-.09*clamp((.03-pos.y)*12)*ruff)
 if(C){
 const face=clamp((pos.z-.281)*4.7)
 if(pos.z>.312&&pos.y>.075&&pos.y<.254&&a<.331)tip.lerp(pos,.39)
 const cheekFade=1-.171*clamp((pos.z-.12)*4)*clamp((a-.169)*8)*clamp((.077-pos.y)*7)
 f=(.907+(f-.96)*(.73-.36*face))*cheekFade*(.57+.43*clamp((pos.y+.394)*4.6))
 tip.lerp(pos,face*.17)
 const sideLock=clamp((a-.187)*7)*clamp((.04-pos.y)*9)
 tip.x+=s*sideLock*.015*(.2+band);tip.y-=sideLock*(.003+.024*band)+clamp((-.279-pos.y)*13)*(.007+.029*band)
 tip.z+=.017*sideLock+.014*clamp((-.32-pos.y)*12)*band
 
 width.multiplyScalar(.63)
 }
 for(let [p,m] of [[pos.clone().sub(width),.78],[pos.clone().add(width),.89],[tip,1.21]]){
 m=1+(m-1)*(.75-.55*snout)
 fibers.push(...p.toArray());fc.push(col.x*f*m,col.y*f*m,col.z*f*m)
 fnorm.push(...normal.toArray())
 }
}
let hair=new T.BufferGeometry();hair.setAttribute('position',new T.Float32BufferAttribute(fibers,3));let guard=brush(hair,fc);hair.setAttribute('normal',new T.Float32BufferAttribute(fnorm,3));guard.name='silverTips';head.add(guard)
function sweep(p,c,points,r,aspect=1){
 const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
 const n=low?22:44,ff=path.computeFrenetFrames(n,false)
 return panelGrid(p,c,low?7:12,n,(u,v)=>{
 let i=Math.round(v*n),q=path.getPointAt(v),radius=r(v),t=u*2*pi
 return q.addScaledVector(ff.normals[i],radius*Math.cos(t)).addScaledVector(ff.binormals[i],radius*aspect*Math.sin(t)).toArray()
 })
}
// Silver stripes are dyed into the cheek fur, not separate pieces.
const jaw=grp(head,0,-.271,.29)
const lower=ball(jaw,C?0x91817b:0x796b65,0,-.016,.139,.281,.103,.238)
ball(jaw,0x432731,0,.008,.167,.241,.031,.195)
const mouth=ball(head,0x351725,0,-.322,.47,.262,.02,.178)
const tongue=ball(jaw,0xa7565b,0,.028,.264,.138,.025,.084)
for(let s of [-1,1]){
 let ear=grp(head,s*.235,C?.214:.209,-.014);ears.push(ear)
 loft(ear,fur,[[-.105,.173,.144],[.03,.15,.113,0,s*.033],[.16,.113,.086,0,s*.073],[.225,.081,.062,0,s*.098],[.283,.046,.039,.003,s*.114],[.308,.029,.027,.003,s*.118],[.321,.011,.009,0,s*.12],[.322,.001,.001,0,s*.12]])
 loft(ear,0x201d22,[[.022,.112,.024,.105,s*.04],[.111,.081,.026,.082,s*.066],[.264,.004,.016,.031,s*.106]],22)
 loft(ear,0x6a5754,[[.037,.067,.023,.116,s*.049],[.119,.053,.022,.093,s*.073],[.227,.004,.014,.055,s*.105]],18)
 sweep(ear,C?0xb4a299:0x776b68,[[.145*s,.047,.084],[.173*s,.157,.049],[.15*s,.268,.03],[.12*s,.302,.024],[.052*s,.227,.058],[-.06*s,.108,.088]],v=>.003+.011*Math.sin(pi*v)**.5)
 for(let j=0;j<65;j++){
 const t=rand()-.5,r=rand(),x=(.083+t*.117)*s,h=.119+.052*r,z=.137-.023*r-.04*Math.abs(t)
 pipe(ear,j%3?0x7f6e65:0x4d4140,.0018,[[x*.78,.057,.122],[x,h,z],[x*.73+.055*s,h+.043+rand()*.035,z-.036]])
 }
 for(let j=0;j<8;j++){
 let t=(j-3.5)*.016
 pipe(ear,j%2?0x746663:0x574e50,.002,[[s*.099+t*.25,.223,.064],[s*.064+t*.61,.139,.117],[s*.05+t,.082,.127]])
}
// The amber iris is clipped by the eyelids, so the pupil stays inside the slit when seen in profile.
 let eye=grp(head,s*(C?.171:.183),C?.019:.042,C?.426:.4);eyes.push(eye);eye.rotation.y=s*.424
 const eyelid=(t,upper)=>{
 if(C){
 const k=Math.max(0,1-t*t)**.73
 const edge=.013-.006*t-.004*t*t
 return edge+(upper?.048*k:-.022*k+.005*Math.sin(t*pi))
 }
 const k=Math.max(0,1-t*t)**.66
 return t*(C?-.01:.021)+k*(upper?(C?.037:.026):-(C?.048:.052))
 }
 const lens=(t,y)=>.032+.039*(1-t*t)-.95*y*y
 function eyePoint(u,v){let t=u*2-1,y=eyelid(t,false)*(1-v)+eyelid(t,true)*v;return [s*(C?.089:.099)*t,y,lens(t,y)]}
 let geo=panelGrid(eye,ink,low?28:56,low?16:30,eyePoint)
 let pos=geo.geometry.attributes.position,colors=[]
 for(let i=0;i<pos.count;i++){
 let x=pos.getX(i)*s+(C?(s>0?.037:-.002):.014),y=pos.getY(i)-(C?.032:.003),r=Math.sqrt(x*x+y*y)*(C?1.173:1)
 let shade0=shade(C?0xefdecc:0xead5be).lerp(shade(0xa49584),clamp(Math.abs(x)*12-1)).multiplyScalar(.95-.33*clamp((y+.025)*26))
 if(r<.056){
 let f=clamp((r-.031)*73)
 shade0=shade(0x25161b).lerp(shade(C?0xffb64b:0xffb13b),clamp((.055-r)*130)*f*(C?(.51+.62*clamp(-y*35)):(.88+.70*clamp(-y*35))))
 if(r<.03)shade0=shade(0x0d0910)
 }
 if(C){
 if(r<.032)shade0=shade(0x050307)
 if(r>=.032&&r<.055)shade0=shade(0x47201a).lerp(shade(0xffb62a),clamp((.056-r)*162)*clamp((r-.031)*155)*(.22+.81*clamp(-y*38)))
 if(r>=.055)shade0.lerp(shade(0xfff3e0),.91)
 shade0.multiplyScalar(1.11-.81*clamp((y+.003)*53))
 }
 colors.push(...shade0.toArray())
 }
 geo.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.material=new T.MeshStandardMaterial({vertexColors:true,roughness:C?.685:.32,envMapIntensity:C?.035:.32,side:T.DoubleSide})
 if(C){
 ball(eye,0xffffff,s>0?-.042:-.011,.038,s>0?.066:.071,.0058)
 ball(eye,0xffe5c4,s>0?-.027:.012,.029,.0715,.0022)
 }else ball(eye,0xffffff,-s*.015-.012,.006,.072,.0066)
 for(let j=0;j<2;j++){
 let pts=Array.from({length:15},(_,i)=>eyePoint(i/14,j))
 if(j&&!C)pts.push([s*.136,.029,.002])
 sweep(eye,0x21191d,pts,v=>.001+(C?(j?.009:.00081):(j?.013:.005))*Math.sin(v*pi)**.44)
 }

 if(C){
 // Dense dark roots remain under the pale guard hairs instead of a solid eyebrow.
 const fibers=[],tints=[]
 for(let i=0;i<(low?210:560);i++){
 const t=rand(),w=Math.sin(t*pi)**.49
 const x=.068+.223*t,y=arch(x)
 const span=(rand()-.5)*w
 const tint=span<.22?shade(i%3?0x332729:0x20181c):shade(i%3?0x786866:0x63585a)
 const a=y+span*.061-.003,b=.025+.034*rand(),e=x+b,fy=arch(e)+span*.05-.003+rand()*.01
 const z=front(x,a)+.003+rand()*.006
 for(let [X,Y,Z] of [[x,a-.002,z],[x,a+.002,z],[e,fy,front(e,fy)+.005]]){
 fibers.push(X*s,Y,Z);tints.push(...tint.toArray())
 }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(fibers,3))
 let groom=brush(g,tints)
 const n=g.attributes.normal
 for(let i=0;i<n.count;i++)n.setXYZ(i,.32*s,.22,.92)
 if(s>0)for(let i=0;i<n.count;i++)n.setXYZ(i,-.32,-.22,-.92)
 head.add(groom)
 }else{
 let pts=Array.from({length:17},(_,j)=>{
 let t=j/16,x=(C?.076:.061)+(C?.227:.245)*t,y=C?.177+.031*Math.sin(pi*t)-.046*t+.007*(-s):.021+.025*Math.sin(pi*t)+t*.055
 return [s*x,y,front(x,y)+.012]
 })
 sweep(head,C?0x493c38:0x271d1e,pts,v=>.001+(C?.022*(1.15-.61*v):.004)*Math.sin(pi*v)**(C?.51:.43))
 for(let i=0;i<93;i++){
 let j=i/92,x=.072+.236*j,y=(C?.187+.031*Math.sin(pi*j)-.049*j+.007*(-s):.039+.033*Math.sin(pi*j)+.059*j)+.04*rand()
 let q=x+.039+rand()*.022,h=y+.019-.037*j
 pipe(head,i%3?C?0xb6ada8:0xa19388:C?0xaea39e:0x78675e,C?.00105:.00158,[[s*x,y,front(x,y)+.013],[s*(x+q)*.5,(y+h)*.5,front((x+q)*.5,(y+h)*.5)+.022],[s*q,h,front(q,h)+.006]])
 }
}
}
if(C){
 const bridge=loft(head,ink,[[-.179,.015,.011,.766],[-.17,.049,.026,.767],[-.148,.089,.044,.758],[-.124,.113,.055,.748],[-.091,.123,.062,.743],[-.064,.119,.062,.739],[-.044,.105,.051,.736],[-.034,.076,.045,.732],[-.03,.036,.026,.727],[-.029,.002,.002,.721]],44)
 bridge.material=bridge.material.clone();bridge.material.roughness=.5;bridge.material.envMapIntensity=.61
 }else loft(head,ink,[[-.18,.025,.022,.764],[-.162,.078,.039,.76],[-.116,.126,.057,.744],[-.072,.118,.064,.735],[-.051,.112,.058,.733],[-.029,.084,.044,.727],[-.023,.013,.013,.721]],30)
for(let s of [-1,1])ball(head,0x090810,s*.073,-.121,C?.791:.789,.021,.015,.011,s*.37)
pipe(head,0x39272b,.0045,[[0,-.168,.774],[0,-.205,front(0,-.205)+.004],[0,grin(0),front(0,grin(0))+.006]])
const smile=grp(head)
let pts=Array.from({length:61},(_,i)=>{
 let x=(i-30)*(C?(i>30?.0088:.00914):i>30?.0094:.0102),y=grin(x)-(C?.0003:.012)*clamp((Math.abs(x)-(C?.263:.284))/(C?.01:.022))**2
 return [x,y,front(x,y)+(C?.0074:.004)]
})
if(C){
 // A broad, soft smile fold with a taper where the two cheeks lift.
 sweep(smile,0x372428,pts,v=>.0003+(.00485+.0023*Math.exp(-(((Math.abs(v-.5)-.439)/.043)**2)))*Math.min(1,Math.sin(v*pi)*6))
}else sweep(smile,0x201319,pts,v=>.0001+Math.min(1,Math.sin(pi*v)*13)*(.0048+.005*Math.exp(-(((Math.abs(v-.5)-.46)/.048)**2))))

if(C){
 // Recessed whisker roots in the short velvet of the muzzle.
 const taps=[[.108,-.164],[.154,-.177],[.185,-.159],[.119,-.192],[.188,-.193],[.141,-.149],[.161,-.205]]
 for(let side of [-1,1])for(let i=0;i<taps.length;i++){
 const [a,y]=taps[i],x=side*a,z=front(x,y)
 const p=ball(head,i%3?0xbfaaa2:0xcab9ae,x,y,z-.0012,.0056,.0038,.0027)
 p.rotation.y=side*.56
 }
}
const suit=grp(body,0,.372)
suit.scale.set(1.04,1.03,1.092)
const seam=0x93785d,trim=0x675647,edge=0xe1c8a3,metal=0xab7339,deep=0x12192c
function cuff(p,y,w,d,h,c,z=0,x=0){
 return loft(p,c,[[y-h*.59,w*.923,d*.923,z,x],[y-h*.47,w*.993,d*.993,z,x],[y-h*.29,w,d,z,x],[y+h*.35,w,d,z,x],[y+h*.48,w*.99,d*.99,z,x],[y+h*.59,w*.936,d*.936,z,x]])
}
function panelGrid(p,c,W,H,fn){
 let v=[],ix=[]
 for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
 let k=j*(W+1)+i
 v.push(...fn(i/W,j/H))
 if(i*j)ix.push(k-W-2,k-W-1,k,k-W-2,k,k-1)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return mesh(p,g,c)
}
// Curved pressed plate with softened corners and a rolled lip, real depth even in profile.
function cast(p,c,x,y,z,w,h,d,bow=0,bend=0,k=.46){
 const rings=[[.004,-.48],[.64,-.48],[.93,-.44],[1,-.28],[1,.05],[.96,.265],[.875,.446],[.75,.509],[.48,.54],[.24,.559],[.002,.565]]
 function sp(t){return Math.sign(t)*Math.abs(t)**k}
 let item=panelGrid(p,c,low?24:44,rings.length-1,(u,v)=>{
 let [radius,t]=rings[Math.round(v*(rings.length-1))]
 let a=u*2*pi,b=radius*sp(Math.cos(a)),f=radius*sp(Math.sin(a))
 return [.5*w*b,.5*h*f-bow*b*b,t*d-bend*b*b]
 })
 item.position.set(x,y,z);return item
}
function border(p,fn,r,c,axis,at){
 const points=Array.from({length:18},(_,i)=>axis?fn(i/17,at):fn(at,i/17))
 pipe(p,c,r,points)
}
const torsoRows=[[.432,.05,.028],[.46,.203,.202],[.53,.322,.274],[.67,.379,.295],[.75,.386,.292],[.88,.369,.289],[.994,.365,.296],[1.145,.401,.319],[1.314,.47,.341],[1.406,.485,.336],[1.51,.415,.281],[1.616,.261,.204],[1.62,.06,.04]]
loft(suit,ivory,torsoRows)
const profile=(rows,y)=>{
 let i=1;while(i<rows.length-1&&y>rows[i][0])i++
 let a=rows[i-1],b=rows[i],t=clamp((y-a[0])/(b[0]-a[0]))
 return a.map((v,j)=>v*(1-t)+b[j]*t)
}
loft(suit,fur,[[1.51,.241,.246],[1.586,.289,.279],[1.673,.313,.272],[1.77,.356,.278],[1.83,.262,.216]])
const collar=grp(suit,0,1.559,0);collar.rotation.x=.197
cuff(collar,.027,.37,.344,.103,navy)
cuff(collar,.059,.38,.35,.021,panel)
cuff(collar,.103,.354,.324,.032,navy)
ball(collar,deep,0,.107,0,.35,.053,.32)
cuff(collar,.09,.37,.342,.016,gold)
cuff(collar,-.023,.373,.345,.013,B?gold:panel)

for(let s of [-1,1]){
 // Wrap the contrast rib panels to the chest rather than floating them above it.
 let side=(u,v)=>{
 let y=.672+.84*v
 let t=.398+.127*v+.39*clamp((v-.67)*3.4)-.18*(1-clamp(v*5))
 let a=s*(t+u*(2.29-t)),[,w,d]=profile(torsoRows,y)
 return [(w+.012)*Math.sin(a),y,(d+.013)*Math.cos(a)]
 }
 panelGrid(suit,B?navy:ivory,22,20,side)
 border(suit,side,.009,B?gold:seam,0,0);border(suit,side,.0035,B?panel:edge,0,.029);border(suit,side,.009,B?gold:seam,1,0)
 let strap=(u,v)=>{
 let y=1.106+.423*v+.048*u,a=s*(1.36-.37*v-.356*Math.sin(v*pi)+u*.346)
 let [,w,d]=profile(torsoRows,y);return [(w+.034)*Math.sin(a),y,(d+.042)*Math.cos(a)]
 }
 panelGrid(suit,B?ivory:navy,12,22,strap)
 border(suit,strap,.007,B?seam:panel,0,.02);border(suit,strap,.008,B?seam:panel,0,.98)
 border(suit,strap,.0025,B?edge:trim,0,.15);border(suit,strap,.0025,B?edge:trim,0,.85)
 if(!B){let bridge=grp(suit,s*.337,1.453,.211);bridge.rotation.set(-.39,s*.78,-s*.48)
 cast(bridge,edge,0,0,0,.166,.089,.037,.002,.017)
 cast(bridge,navy,0,0,.011,.127,.048,.028,.002,.012)}
 let seamline=(u,v)=>{let y=.561+.926*v,a=s*(.092+.105*v+u*.23);let [,w,d]=profile(torsoRows,y);return [w*Math.sin(a),y,(d+.004)*Math.cos(a)]}
 border(suit,seamline,.004,seam,0,B?.95:.0)
 box(suit,gold,s*.135,1.075,.314,.075,.032,.029,.009).rotation.y=s*.249
}
if(B||C)badge(suit,0,C?1.233:1.326,.342,C?.59:.838)
else {
 let patch=grp(suit,.096,1.299,.34);patch.rotation.y=.16
 ball(patch,navy,0,0,0,.132,.132,.022)
 oval(patch,gold,0,0,.005,.133,.133,.006)
 pipe(patch,gold,.007,[[-.16,-.057,0],[-.071,-.026,.02],[.065,.03,.02],[.158,.064,0]])
 for(let a of [0,1.57])ball(patch,ivory,-.026,.048,.025,.007,.047,.007,a)
 for(let [x,y] of [[-.081,-.038],[.036,-.053],[.063,.061]])for(let a of [0,1.57])ball(patch,ivory,x,y,.021,.003,.012,.005,a)
}
cuff(suit,.835,.414,.346,.143,leather)
for(let y of [.769,.897])cuff(suit,y,.412,.346,.008,C?trim:panel)
cast(suit,gold,0,.836,.356,.2,.149,.056,0,.005,.28)
cast(suit,leather,0,.836,.383,.157,.112,.025,0,.005,.27)
if(!C)badge(suit,0,.836,.395,.41)
for(let s of [-1,1]){
 pipe(suit,seam,.005,[[s*.006,.547,.277],[s*.011,.625,.295],[s*.014,.744,.299]])
 if(B)for(let j=0;j<2;j++)pipe(suit,gold,.004,[[s*(.222+j*.012),1.492,.24],[s*(.296+j*.012),1.422,.277],[s*(.332+j*.012),1.337,.262]])
 let pouch=grp(suit,.324*s,.843,.264);pouch.rotation.y=s*.8
 ball(pouch,leather,0,0,-.055,.101,.098,.074)
 cast(pouch,B?edge:leather,0,0,0,.214,.217,.144,0,.015,.35)
 pipe(pouch,B?seam:trim,.005,[[-.073,.042,.061],[-.074,-.066,.061],[-.047,-.079,.061],[.05,-.079,.061],[.073,-.067,.061],[.073,.04,.061]])
 cast(pouch,B?ivory:leather,0,.056,.067,.202,.102,.066,0,.013,.36)
 for(let j of [-1,1]){
  let X=j*.071
  pipe(pouch,B?seam:trim,.003,[[X,-.071,.06],[X,-.036,.068],[X,-.004,.067]])
  if(B)ball(pouch,gold,X,.027,.094,.009,.009,.006)
 }
 if(B)cast(pouch,navy,0,0,.08,.073,.203,.041,0,.004,.34)
 box(pouch,metal,0,.024,.102,.037,.049,.014)
 box(pouch,gold,0,.029,.112,.029,.027,.007)
 for(let x of [.151,.188])box(suit,x>.18?gold:leather,s*x,.838,.317,.023,.157,.032).rotation.y=.4*s
 if(C&&s<0){oval(pouch,gold,.132,-.136,.013,.054,.063,.011);cast(pouch,brown,.132,-.033,.011,.043,.153,.048)}
 let leg=grp(root,s*.207,1.023,-s*.136);legs.push(leg);leg.rotation.y=.502+s*.352
 const x=s*.074
 const rows=[[-.703,.125,.117,.015,x],[-.673,.164,.155,.021,x],[-.635,.178,.174,.026,x],[-.613,.159,.155,.024,x],[-.587,.182,.167,.026,x],[-.551,.179,.167,.028,x],[-.503,.197,.182,.032,x*.96],[-.454,.186,.174,.037,x*.94],[-.406,.197,.183,.039,x*.9],[-.36,.178,.192,.046,x*.83],[-.28,.186,.197,.038,x*.68],[-.167,.211,.226,.017,x*.38],[-.038,.224,.239,0,0],[.048,.202,.218,0,0],[.105,.134,.141,0,0],[.119,.008,.006,0,0]]
 const cloth=(a,y)=>{
 let [,w,d,z,l]=profile(rows,y),k=Math.sin(a)*s,f=Math.cos(a)
 let roll=0
 for(let [level,tilt,z1,r] of [[-.344,.057,.032,.019],[-.424,-.016,.024,.014],[-.513,.042,.033,.021],[-.601,-.022,.025,.016]]){
 let t=(y-level+tilt*k+.031*(1-f)+.012*Math.sin(3*a+level*54))/(z1*1.19)
 roll+=r*(Math.exp(-t*t)-.69*Math.exp(-(((t+.99)/.68)**2)))
 }
 return [l+(w+roll*.8)*Math.sin(a),y,z+(d+roll*.8)*f]
 }
 panelGrid(leg,ivory,low?30:52,low?42:81,(u,v)=>cloth(u*2*pi,-.703+v*.822))
 for(let i=0;i<2;i++){
 let st=(u,v)=>{
 let y=-.661+.708*v,a=s*(.995+.065*i+.04*Math.sin(v*9))
 let [X,Y,Z]=cloth(a,y)
 return [X+s*.004,Y,Z+.003]
 }
 border(leg,st,.0033,i?edge:seam,0,0)
 }
 const thigh=(u,v)=>{let y=-.327+.415*v;let [,w,d,z,l]=profile(rows,y);let a=s*(.645+u*1.44)
 return [l+(w+.012)*Math.sin(a),y,z+(d+.012)*Math.cos(a)]}
 panelGrid(leg,B?navy:ivory,16,13,thigh)
 border(leg,thigh,.007,B?gold:seam,0,.03)
 if(B){
 // One navy greave from the embossed kneecap to the instep. The dome rolls over both side edges.
 let shin=(u,v)=>{
 let t=(u-.5)*2,y=-.716+.38*v-.029*t*t*v
 let [,w,d,z,l]=profile(rows,y),a=t*(.492+.143*Math.sin(v*pi)+.092*(1-v))
 return [l+(w+.024)*Math.sin(a),y,.247+.016*v-.046*t*t]
 }
 panelGrid(leg,navy,18,22,shin)
 for(let u of [0,1]){border(leg,shin,.008,trim,0,u);border(leg,shin,.0036,panel,0,.044+u*.912)}
 const knee=grp(leg,x*.812,-.322,.257);knee.rotation.z=s*.178;knee.rotation.x=.034
 cast(knee,seam,0,.036,-.019,.24,.157,.044,.032,.046)
 cast(knee,ivory,0,.038,-.013,.228,.137,.05,.031,.047)
 cast(knee,trim,0,0,.011,.194,.108,.049,.016,.033)
 cast(knee,gold,0,.005,.019,.18,.099,.059,.013,.029)
 cast(knee,gold,0,.007,.033,.151,.071,.038,.009,.022,.45)
 for(let side of [-1,1]){
 const bevel=(u,v)=>{let x=v*2-1;return [.072*x,.006+side*.033*(1-.217*x**6)-.01*x*x,.051-.022*x*x]}
 border(knee,bevel,.00096,gold,0,0)
 }
 // Gold edge of the lower shield and its curved socket.
 for(let f of [-1,1]){
 let fn=(u,v)=>{
 let a=f*(.532+u*1.659+.064*(1-v)),y=-.735+v*(.144+.043*Math.sin(pi*u)+.02*u)
 return [x+(.192+.016*v)*Math.sin(a),y,.031+(.222+.007*v)*Math.cos(a)]
 }
 panelGrid(leg,navy,19,12,fn)
 border(leg,fn,.009,gold,0,0);border(leg,fn,.008,gold,1,1)
 border(leg,fn,.003,panel,1,.9)
 }
 cast(leg,gold,x,-.71,.245,.173,.037,.029,.004,.014)
 }else{
 const pocket=grp(leg,s*.1,-.271,.19);pocket.rotation.y=s*.494;pocket.rotation.z=s*.174;pocket.rotation.x=-.043
 cast(pocket,seam,0,0,0,.276,.345,.07,.003,.042,.33)
 cast(pocket,edge,0,0,.013,.267,.333,.078,.003,.042,.34)
 cast(pocket,ivory,0,0,.026,.242,.307,.065,.003,.039,.33)
 const stitch=[[-.107,.061,.039],[-.104,-.108,.037],[-.08,-.133,.046],[0,-.134,.062],[.079,-.134,.045],[.105,-.109,.037],[.107,.046,.038]]
 pipe(pocket,seam,.0035,stitch)
 cast(pocket,seam,0,.081,.039,.272,.142,.066,.008,.041,.33)
 cast(pocket,ivory,0,.087,.05,.271,.14,.066,.008,.041,.35)
 cast(pocket,trim,0,.033,.087,.113,.052,.026,.002,.011)
 cast(pocket,gold,0,.036,.097,.104,.041,.031,.002,.009)
 }

let boot=grp(leg,x,-1.022,.012);boot.rotation.y=.023;boot.scale.set(1.064,1.109,1.09)
 const bootColor=B?navy:ivory
 const last=[[.056,.169,.275,.088],[.118,.182,.283,.087],[.172,.166,.256,.079],[.193,.161,.207,.041],[.246,.149,.167,.014],[.31,.149,.163],[.34,.142,.159],[.37,.124,.13,0]]
 last.forEach(r=>{if(!r[3])r[3]=0})
 loft(boot,bootColor,last)
 const upper=(a,y,offset)=>{
 let [,w,d,z]=profile(last,y)
 return [(w+offset)*Math.sin(a),y,z+(d+offset)*Math.cos(a)]
 }
 cuff(boot,.067,.193,.295,.058,ink,.089)
 const toe=(u,v)=>{
 const a=(u-.5)*2*pi,l=Math.cos(a),k=Math.sin(a)
 const r=Math.exp(-((k/.56)**4))*clamp(l*2),h=B||C?.04:.019
 return [(.193-.009*v)*k,.09+v*(.025+r*h),.089+(.294-.013*v)*l]
 }
 panelGrid(boot,B||C?gold:trim,58,6,toe);border(boot,toe,.004,B||C?gold:seam,1,1)
 for(let j=-2;j<=2;j++)cast(boot,ink,0,.023,.087+j*.113,.329-.017*j*j,.046,.098,0,.007,.31)
 cuff(boot,.051,.191,.295,.036,ink,.088)
 cuff(boot,.304,.17,.181,.113,B?panel:navy)
 cuff(boot,.354,.18,.188,.016,B?panel:ink)
 cuff(boot,.262,.179,.184,.014,B?gold:trim)
 const vamp=(u,v)=>{
 let t=(u-.5)*2,y=.159+.11*v-.036*t*t
 return upper(t*(.771+.12*(1-v)),y,.008)
 }
 panelGrid(boot,B?navy:ivory,24,22,vamp)
 for(let j=0;j<3;j++)border(boot,vamp,.0055,B?panel:seam,1,.18+j*.263)
 for(let i of [0,1])border(boot,vamp,.007,B?gold:trim,0,i)
 for(let f of [-1,1]){
 const counter=(u,v)=>upper(f*(1.42+v*.68+u*.296),.107+v*.155,.005)
 panelGrid(boot,B?gold:navy,6,16,counter)
 border(boot,counter,.004,trim,0,0)
 }

 if(!B){
 cuff(boot,.298,.179,.195,.071,C?brown:ivory)
 const guard=grp(boot,s*.018,.295,.187);guard.rotation.y=s*.108
 cast(guard,trim,0,0,0,.219,.172,.042,0,.032)
 cast(guard,C?navy:ivory,0,0,.012,.207,.165,.046,0,.033)
 cast(guard,C?gold:trim,0,.013,.034,.121,.104,.035,0,.008)
 cast(guard,C?brown:navy,0,.013,.044,.106,.086,.033,0,.008)
 }

 let arm=grp(suit,s*.45,1.37);arms.push(arm);arm.scale.set(1.053,.969,1.052)
 const sleeves=[[-.699,.09,.096,.096],[-.626,.127,.135,.081],[-.52,.133,.148,.042],[-.472,.145,.164,.018],[-.446,.141,.144,.025],[-.411,.145,.152,.025],[-.394,.151,.151],[-.355,.169,.169],[-.304,.158,.176],[-.218,.172,.176],[-.139,.169,.189],[-.033,.166,.181],[.047,.151,.136],[.104,.075,.074],[.128,.002,.002]]
 sleeves.forEach(r=>{if(!r[3])r[3]=0})
 const padded=(a,y)=>{
 let [,w,d,z]=profile(sleeves,y)
 let f=Math.cos(a),t=Math.sin(a)*s
 let delta=0
 for(const [m,k,h] of [[-.289,.022,.014],[-.332,-.029,.018],[-.214,.03,.011]]){
 let p=(y-m+k*t+.016*f)/.028
 delta+=h*.763*(Math.exp(-p*p)-.77*Math.exp(-(((p+.91)/.82)**2)))
 }
 return [(w+delta)*Math.sin(a),y,z+(d+delta)*f]
 }
 panelGrid(arm,B?navy:ivory,low?24:40,low?32:68,(u,v)=>padded(u*2*pi,-.699+.827*v))
 
 cuff(arm,-.397,.172,.185,.035,B?panel:seam)
 cuff(arm,-.424,.168,.178,.008,B?gold:navy)
 loft(arm,ivory,[[-.681,.135,.155,.123],[-.624,.149,.163,.091],[-.521,.161,.179,.039],[-.46,.177,.184,.022],[-.438,.169,.176,.02]])
 cuff(arm,-.672,.151,.163,.055,B?gold:navy,.109)
 cuff(arm,-.65,.155,.163,.015,edge,.113)
 for(let a of [-.42,.43]){
 let path=Array.from({length:15},(_,i)=>{let t=i/14;return [(.168-.029*t)*Math.sin(a),-.439-t*.221,.019+.087*t+(.179-.02*t)*Math.cos(a)]})
 pipe(arm,B?navy:seam,.007,path)
 }

const hand=grp(arm,0,-.787,.15);hand.rotation.z=-s*.165;hand.rotation.y=-s*.352
 const paw=C?0x756f6e:0x645d5d
 loft(hand,paw,[[-.132,.056,.052,0,.019*s],[-.113,.125,.123],[-.036,.139,.137],[.053,.141,.148],[.11,.122,.116],[.134,.067,.083]])
 for(let j=0;j<3;j++){
 const x0=s*(.086-j*.078)
 const z=.052+.02*Math.sin(j*1.6)
 sweep(hand,paw,[[x0,.013,z-.006],[x0,-.055,z+.001],[x0-.008*s,-.126,z-.024],[x0-.027*s,-.146+j*.004,z-.076],[x0-.043*s,-.135,z-.139]],v=>.018+.04*Math.sin(v*pi)**.48,1.16)
 }
 sweep(hand,paw,[[-s*.057,.102,.031],[-s*.102,.037,.107],[-s*.122,-.026,.134],[-s*.087,-.087,.125],[-s*.046,-.069,.102]],v=>.008+.059*Math.sin(v*pi)**.53,1.12)

if(B){
 // Folded double mantle at the shoulders. The upper binding rolls over
 // the outer corner, while the second panel sweeps down the upper arm.
 for(let j=0;j<2;j++){
 const flap=(u,v)=>{
 const a=(u-.5)*pi*(j?1.49:1.33),t=Math.cos(a),z=Math.sin(a)
 const dr=(j?.254:.278)*Math.sin(v*(j?1.43:1.64))
 const lip=Math.exp(-(((a-1.24)/.34)**2))
 const y0=j?.142:.23
 const edge=j?-.195+.107*(1-t)+.064*z-.025*Math.sin(2*a+.045):
 -.005+.083*(1-t)+.069*Math.sin(2*a+.53)-.043*lip+.064*z
 const y=y0+(edge-y0)*(1-Math.cos(v*1.51))+.044*Math.sin(pi*v)
 return [s*(dr*t-.046+.004*j),y,dr*z+.004]
 }
 panelGrid(arm,navy,56,19,flap)
 panelGrid(arm,deep,56,5,(u,v)=>{let [x,y,z]=flap(u,1);return [x*(1-v*.194),y-.025*v,z*(1-v*.17)]})
 panelGrid(arm,gold,56,4,(u,v)=>{let [x,y,z]=flap(u,1);return [x*(1+.007*Math.sin(v*pi)),y-.027*v,z*(1+.007*Math.sin(v*pi))]})
 for(let [v,r,c] of [[1,.006,gold],[.93,.004,panel],[.896,.0018,trim]])mesh(arm,new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:49},(_,i)=>new V(...flap(i/48,v)))),50,r,7),c)
 }
 }else{
 let patch=grp(arm,s*.119,-.073,.119);patch.rotation.y=s*.73;patch.rotation.x=-.23
 cast(patch,seam,0,0,0,.269,.239,.056,0,.058)
 cast(patch,ivory,0,0,.012,.26,.229,.055,0,.056)
 if(C){cast(patch,brown,0,0,.037,.141,.072,.027,0,.016);cast(patch,edge,0,0,.044,.117,.046,.019,0,.017)}
 else badge(patch,0,0,.028,.758)
 }
}
if(C){
 const shawl=(u,v)=>{
 let a=u*2*pi,x=Math.sin(a),z=Math.cos(a),w=.49-.089*v+.041*Math.sin(pi*v)+.018*Math.cos(4*pi*v+.77*x),d=.382-.056*v+.056*Math.sin(pi*v)+.022*Math.cos(4*pi*v+.77*x)
 return [x*w,1.474-.144*z*z*clamp(z*2)+.218*v-.041*v*x+.033*Math.sin(3*a),z*d]
 }
 panelGrid(suit,navy,70,35,shawl)
 for(let j=0;j<4;j++)pipe(suit,panel,.004,Array.from({length:24},(_,i)=>shawl((j+i/23)/4,.06)))
 for(let i=0;i<4;i++)pipe(suit,gold,.009,Array.from({length:24},(_,j)=>shawl((i+j/23)/4,0)))

badge(suit,.099,1.454,.423,.749)
}
if(B)for(let side of [-1,1]){
 // Turned-back collar on the mantle, secured with twin gold pins.
 const lapel=(u,v)=>{
 const a=.725+u*1.536,r=.379+v*.061
 return [side*r*Math.sin(a),1.561+.125*u-.088*v+.045*Math.sin(pi*u),r*Math.cos(a)+.024*v]
 }
 panelGrid(suit,navy,24,12,lapel)
 border(suit,lapel,.009,gold,1,0)
 border(suit,lapel,.007,gold,0,0)
 border(suit,lapel,.003,panel,1,.26)
 let clasp=grp(suit,.258*side,1.461,.31)
 clasp.rotation.set(-.39,.726*side,.56*side)
 cast(clasp,navy,0,0,0,.127,.093,.043,0,.005,.89)
 cast(clasp,gold,0,.003,.024,.083,.044,.019,.002,.005,.8)
}
const cape=grp(suit,0,1.555,-.205)
if(B){
 // Double-faced mantle. Each cross-section runs from the back seam, around
 // a broad side fold, then back over the visible return at the leading edge.
 const sections=[
 // x at neck, z at neck, x at floor, z at floor, drop, x through mid-height, z through mid-height
 [0, -0.13, 0, -0.515, 1.69, 0, -0.312],
 [0.07, -0.126, 0.173, -0.472, 1.691, 0.118, -0.327],
 [0.139, -0.13, 0.302, -0.473, 1.683, 0.204, -0.319],
 [0.19, -0.123, 0.476, -0.403, 1.65, 0.31, -0.276],
 [0.224, -0.104, 0.586, -0.326, 1.621, 0.398, -0.236],
 [0.26, -0.093, 0.677, -0.24, 1.59, 0.455, -0.207],
 [0.294, -0.074, 0.761, -0.161, 1.554, 0.543, -0.182],
 [0.316, -0.052, 0.812, -0.068, 1.515, 0.585, -0.136],
 [0.341, -0.047, 0.87, 0.039, 1.488, 0.653, -0.1],
 [0.35, -0.012, 0.894, 0.13, 1.465, 0.706, -0.071],
 [0.363, 0.013, 0.906, 0.214, 1.44, 0.724, -0.038],
 [0.378, 0.043, 0.906, 0.301, 1.421, 0.732, -0.006],
 [0.389, 0.078, 0.893, 0.379, 1.411, 0.747, 0.016],
 [0.397, 0.109, 0.895, 0.472, 1.397, 0.75, 0.048],
 [0.4, 0.135, 0.901, 0.555, 1.381, 0.753, 0.084]
 ]
 const curve=new T.CatmullRomCurve3(sections.map(q=>new V(q[2],q[3],q[4])),false,'catmullrom',.44)
 const necklace=new T.CatmullRomCurve3(sections.map(q=>new V(q[0],q[1],0)),false,'catmullrom',.46)
 const waist=new T.CatmullRomCurve3(sections.map(q=>new V(q[5],q[6],0)),false,'catmullrom',.47)
 const path=(u,v)=>{
 let side=u<.5?-1:1,t=Math.abs(u*2-1)
 let edge=curve.getPoint(t),top=necklace.getPoint(t),mid=waist.getPoint(t)
 let a=(1-v)**2,b=2*v*(1-v),d=v*v
 let fluting=Math.sin(2.7*pi*t)*Math.sin(v*pi)
 let x=side*(top.x*a+mid.x*b+edge.x*d)
 let z=top.y*a+mid.y*b+edge.y*d+.029*fluting
 let y=.039-v*(edge.z+.039)-.039*t*t*(1-v)
 // An upturned front corner projects a lighter gold line over the inner drop.
 y+=.066*Math.sin(.5*pi*t)**2*v**3+.034*t*t*v**5
 if(side>0){
  x-=.064*Math.pow(t,5)*v*v
  z+=.05*Math.sin(t*pi)*v*v
  y-=.062*v**3*Math.sin(t*pi*.91)
 }
 y-=.084*Math.max(u*2-1,0)**3*v*v
 // Tuck the middle behind the forearm, then let the trailing quarter flare forward.
 x+=side*.032*t*Math.sin(v*pi)
 z-=.111*t*t*Math.sin(v*pi)
 z+=.014*Math.sin(t*14)*Math.sin(v*pi)
 // Bias the seam behind the elbow at its narrowest point.
 z-=.052*t**3*Math.sin(v*pi)**4
 x-=side*.03*t**3*Math.sin(v*pi)**4
 if(side>0){
 const lip=clamp((t-.77)/.23)
 x+=.09*v**2* Math.sin(pi*lip)-.119*v**2*lip*lip
 z-=.068*v*v*lip*lip
 y-=.135*v**3*lip+.038*v*v*Math.sin(pi*t)
 }
 if(side<0){
 y+=.045*Math.sin(t*pi*.95)*v**4
 x-=.025*v*v*t*t
 }
 // Long bias-cut folds. The spreading fan catches light as it clears the hips.
 const falloff=clamp((.597-t)/.28),back=falloff*falloff*(3-2*falloff)
 const phase=pi*8.15*(t+.019*Math.sin(pi*v)*Math.sin(7*t)+side*.012*Math.sin(8*t)*v)
 const roll=-Math.cos(phase)+.204*Math.cos(phase*2)-.24
 const weight=Math.sin(v*1.56)*(1-.71*v**8)
 z+=back*((.004+.073*weight)*(1-v**5*clamp((t-.145)*6))*roll-.014*weight)
 y+=back*v**3*(.006*roll+.001)*(1-clamp((t-.16)*4))
 x+=side*(.010*Math.sin(t*pi*8.1)*back*v*(1-v**4)-.026*Math.sin(v*pi)**2*t)
 const sweep=clamp((t-.46)/.53)
 x+=side*.022*sweep*Math.sin((t-.54)*10.1+.56*v)*weight*(1-v*v)
 y-=.004*sweep*(1-Math.cos(9.6*(t-.95)))*v**3
 z-=.042*sweep*Math.sin(v*pi)*v
 return new V(x,y,z)
 }
 const trace=(u,v,thick=0)=>{
 const p=path(u,v)
 if(thick){
 const cross=path(Math.min(1,u+.0007),v).sub(path(Math.max(0,u-.0007),v))
 const fall=path(u,Math.min(1,v+.0007)).sub(path(u,Math.max(0,v-.0007)))
 p.addScaledVector(cross.cross(fall).normalize(),thick)
 }
 return p.toArray()
 }
 const width=low?78:144,height=low?24:42
 for(let f of [-1,1]){
 let cloth=panelGrid(cape,f>0?0x23335a:0x0f142b,width,height,(u,v)=>trace(u,v,f*.009))
 cloth.name=f>0?'capeOuter':'capeLining'
 // Three facets of a wrapped satin hem, separately from the edge cord.
 panelGrid(cape,gold,width,5,(u,v)=>trace(u,1-(1-v)*.017,f*(.01+.003*Math.sin(pi*v))))
 for(let edge of [0,1]){
 let sel=edge?1:-1
 panelGrid(cape,gold,5,height,(u,v)=>trace(edge-sel*u*.00325,v,f*(.01+.003*Math.sin(pi*u))))
 }
 }
 panelGrid(cape,gold,width,4,(u,v)=>trace(u,1,(v*2-1)*.011))
 for(let a of [0,1])panelGrid(cape,gold,4,height,(u,v)=>trace(a,v,(u*2-1)*.011))
 const cord=(n,fn,r,c)=>{
 const arc=new T.CatmullRomCurve3(Array.from({length:n+1},(_,i)=>new V(...fn(i/n))))
 mesh(cape,new T.TubeGeometry(arc,n,r,7),c)
 }
 cord(width,u=>trace(.005+u*.99,.981,.011),.002,0x9e6d35)
 cord(width,u=>trace(.009+u*.982,.968,.011),.00175,panel)
 for(let i of [0,1])cord(height,v=>trace(i?.99:.01,v*.978,.011),.00185,panel)
}
let tail=grp(suit,-.192,.617,-.241)
if(!B)loft(tail,fur,[[-.357,.005,.008,-.336,.167],[-.254,.14,.15,-.266,.121],[-.172,.171,.161,-.25,.077],[0,.132,.108,-.14,.068],[.092,.007,.009]])
// Batch non-moving pieces by joint and finish, keeping eyes, jaw and cape independent.
for(const main of [suit,...legs,...arms]){
 main.updateWorldMatrix(true,true)
 let children=[]
 main.traverse(m=>{if(m.isMesh&&m.parent!==main&&!m.parent.isMesh)children.push(m)})
 for(let m of children){if(main===suit&&m.parent!==suit&&[...arms,tail,cape].some(a=>a.getObjectById(m.id)))continue;main.attach(m)}
}
for(const parent of [head,suit,body,...arms,...legs,...eyes,...ears,jaw,cape]){
 const groups=new Map()
 for(const m of parent.children){
 if(!m.isMesh||m.name==='capeOuter'||m.name==='capeLining'||m===smile||m===lower||m===mouth||m===tongue||m.material.vertexColors)continue
 const id=m.material.metalness+'-'+m.material.roughness
 if(!groups.has(id))groups.set(id,[])
 groups.get(id).push(m)
 }
 for(const list of groups.values()){
 if(list.length<2&&!legs.includes(parent)&&!arms.includes(parent))continue
 let xyz=[],norm=[],tint=[],idx=[]
 for(const m of list){
 m.updateMatrix();let g=m.geometry.applyMatrix4(m.matrix),a=g.attributes.position,n=g.attributes.normal,col=m.material.color,base=xyz.length/3
 for(let j=0;j<a.count;j++){xyz.push(a.getX(j),a.getY(j),a.getZ(j));norm.push(n.getX(j),n.getY(j),n.getZ(j));tint.push(col.r,col.g,col.b)}
 for(let j=0;j<(g.index?g.index.count:a.count);j++)idx.push(base+(g.index?g.index.getX(j):j))
 parent.remove(m);g.dispose()
 }
 let geo=new T.BufferGeometry()
 for(let [n,arr] of [['position',xyz],['normal',norm],['color',tint]])geo.setAttribute(n,new T.Float32BufferAttribute(arr,3))
 geo.setIndex(idx)
 let mat=list[0].material.clone();mat.color.set(0xffffff);mat.vertexColors=true;parent.add(new T.Mesh(geo,mat))
 }
}
// Shape the relaxed contrapposto and elbow bends into each joint's rest mesh.
for(let i=0;i<2;i++){
 const s=2*i-1
 for(let o of legs[i].children){
 if(!o.isMesh)continue
 const p=o.geometry.attributes.position
 for(let j=0;j<p.count;j++){
 const y=p.getY(j),k=clamp((-y+.07)/.75),bend=Math.sin(Math.PI*k)
 let lateral=s*(i?.017:.071)*k
 let a=legs[i].rotation.y
 p.setX(j,p.getX(j)+lateral*Math.cos(a)+.024*bend)
 p.setZ(j,p.getZ(j)+lateral*Math.sin(a)+(i?.065:.135)*bend)
 }
 o.geometry.computeVertexNormals()
 }
 for(let o of arms[i].children){
 if(!o.isMesh)continue
 const p=o.geometry.attributes.position
 for(let j=0;j<p.count;j++){
 let y=p.getY(j),t=clamp(-y/.84)
 p.setX(j,p.getX(j)+s*(.039*Math.sin(pi*t)-.035*t))
 p.setZ(j,p.getZ(j)-.068*Math.sin(t*pi)-.076*t)
 }
 o.geometry.computeVertexNormals()
 }
}
// Keep collar fixed. Apply identical local-space deformation fields to shell,
// lining, braid and piping after batching, including lighting normals.
const layers=[]
if(B)for(const o of cape.children){
 if(!o.isMesh)continue
 const g=o.geometry,p=g.attributes.position,n=g.attributes.normal
 g.morphTargetsRelative=true
 g.morphAttributes.position=[];g.morphAttributes.normal=[]
 for(let mode=0;mode<2;mode++){
  const dp=new T.BufferAttribute(new Float32Array(p.count*3),3),q=p.clone()
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
   const depth=clamp((-y-.13)/1.55),w=depth*depth*(1.23-.23*depth)
   const dx=mode?.024*w*Math.sin(x*3+depth):.17*w*z
   const dy=mode?.017*w*Math.cos(x*3.2+depth*.9):-.017*w*x
   const dz=mode?-.056*w*(.68+.32*Math.cos(x*4.1+depth)):-.17*w*x
   dp.setXYZ(j,dx,dy,dz);q.setXYZ(j,x+dx,y+dy,z+dz)
  }
  const tmp=new T.BufferGeometry()
  tmp.setAttribute('position',q);tmp.setIndex(g.index);tmp.computeVertexNormals()
  const dn=tmp.attributes.normal
  for(let k=0;k<dn.array.length;k++)dn.array[k]-=n.array[k]
  g.morphAttributes.position.push(dp);g.morphAttributes.normal.push(dn)
 }
 o.updateMorphTargets()
 layers.push(o.morphTargetInfluences)
}
let lastTime=-1,lastYaw=0,drag=0,speed=0
function drape(t,still,step,howl){
 const yaw=root.rotation.y+body.rotation.y,dt=t-lastTime
 if(still||dt<0||dt>.25||lastTime<0){drag=speed=0}
 else if(dt>.00001){
  const da=yaw-lastYaw
  const goal=Math.min(1,Math.max(-1,-.44*Math.atan2(Math.sin(da),Math.cos(da))/dt))
  const count=Math.ceil(dt*90),h=dt/count
  for(let i=0;i<count;i++){
   speed=(speed+60*(goal-drag)*h)*Math.exp(-10*h)
   drag+=h*speed
  }
 }
 lastTime=t;lastYaw=yaw
 for(const m of layers){
  m[0]=still?0:drag+.036*Math.sin(1.39*t-.6)
  m[1]=still?0:.47*Math.sin(t*2.4-1.28)+.18*Math.sin(t*1.39-.22)+.46*step+.21*howl
 }
}
root.userData={id:'wolf_lead',variant:style,bones:{head,body},pose(t,name='idle',u=0,still=false){
 const wave=still?0:Math.sin(2.4*t),pulse=Math.sin(pi*Math.min(1,u/1.4)),howl=name==='howl'?Math.sin(pi*Math.min(1,u/5)):0
 const nod=name==='yes'||name==='tap'?pulse:0,listen=name==='listen'||name==='focus',step=name==='enter'&&!still?Math.sin(Math.min(1,u/2)*pi):0
 body.position.y=.009*wave+.032*step;body.rotation.y=.582+.023*wave
 head.rotation.set((C?.039:-.03)-.44*howl+.19*nod+(listen?.09:0),(C?-.125:-.033)+wave*.024+(name==='no'?.22*Math.sin(8*u)*pulse:0),C?-.131:listen?-.11:0)
 jaw.rotation.x=.55*howl; jaw.position.y=-.271-.055*howl; jaw.position.z=.29+.05*howl;mouth.scale.y=.026+.139*howl;mouth.position.z=.481+.028*howl;mouth.position.y=-.285-.116*howl;smile.visible=howl<.19;lower.visible=howl>.065;mouth.visible=howl>.07;tongue.visible=howl>.07;tongue.position.z=.264+.05*howl
 if(B)drape(t,still,step,howl);cape.rotation.x=B?.048:.07+.055*wave;tail.rotation.z=wave*.12
 for(let i=0;i<2;i++){
 let s=i*2-1;eyes[i].scale.y=Math.min(1-.86*howl,still?1:1-.95*Math.max(0,1-Math.abs((t%4.3)-3)/.108))
 arms[i].rotation.set(-0.037+.36*s*step-(i?nod*.81:0),0,s*(.216+.014*wave+.21*howl))
 legs[i].rotation.x=-s*.36*step;ears[i].rotation.z=s*(.033*wave-.082*howl-(C?.04:0))
 }
}}
root.userData.pose(0);
const baked=atob(AO[style+Number(low)])
// Surface IDs are written after existing batches. Preserve baked occlusion order.
const bColours=[ivory,navy,panel,deep,0x23335a,0x0f142b].map(c=>mats.get(c)?.color)
let j=0,left=0,dark=1
root.traverse(o=>{
 if(!o.visible||!o.isMesh)return
 let g=o.geometry,n=g.attributes.position
 let finish=null,mono=false
 if(o.name!=='softMuzzle'&&o.name!=='silverTips'&&o.material.metalness<=.2){
  finish=new T.BufferAttribute(new Uint8Array(n.count*3),3,true)
  g.setAttribute('bSuit',finish)
  mono=o.material.color.r!==1||o.material.color.g!==1||o.material.color.b!==1
 }
 if(!g.index&&n.count>1400){for(let i=0;i<n.count*3;i++)g.attributes.color.array[i]*=.78;return}
 let a=g.attributes.color
 if(!a){
 a=new T.BufferAttribute(new Float32Array(n.count*3).fill(1),3)
 g.setAttribute('color',a);o.material.vertexColors=true
 }
 for(let i=0;i<n.count;i++){
 if(!left){const val=baked.charCodeAt(j++);left=(val>>4)+1;dark=.18+.82*Math.pow((val&15)/15,1.06)}
 left--
 if(finish){
  const c=o.material.color,R=mono?c.r:a.getX(i),G=mono?c.g:a.getY(i),Z=mono?c.b:a.getZ(i)
  for(let z=0;z<bColours.length;z++){
   const q=bColours[z];if(!q||Math.abs(q.r-R)+Math.abs(q.g-G)+Math.abs(q.b-Z)>.000002)continue
   finish.setXYZ(i,z===0?1:0,z===0?0:1,dark)
   break
  }
 }
 const light=o.name==='softMuzzle'?.11+.89*dark:dark
 a.setXYZ(i,a.getX(i)*light,a.getY(i)*light,a.getZ(i)*light)
 }
})
// deterministic fine cloth grain, sampled in object coordinates, with directional weave
let mapped=new Set()
root.traverse(o=>{
 if(!o.isMesh||mapped.has(o.material)||o.material.metalness>.2)return
 mapped.add(o.material)
 if(o.name==='softMuzzle'||o.name==='silverTips')return
 o.material.customProgramCacheKey=()=>'captain-pearl-abc-1'
 o.material.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 bSuit;varying vec3 vSuitB;\n'+s.vertexShader.replace('#include <begin_vertex>','vSuitB=bSuit;\n#include <begin_vertex>')
  s.fragmentShader='varying vec3 vSuitB;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.36,vSuitB.x);')
 s.vertexShader='varying vec3 vWeave;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWeave=position;')
 s.fragmentShader='varying vec3 vWeave;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 coord=vWeave*155.;
 float flicker=fract(sin(dot(floor(coord),vec3(12.989,78.233,45.319)))*43758.5);
 float twill=sin(3.0*(coord.x+coord.y+coord.z))*sin(3.14*(coord.x-coord.y+coord.z));
 float lod=1.-smoothstep(1.5,7.0,length(fwidth(coord)));
 diffuseColor.rgb*=1.0+lod*(1.0-.80*vSuitB.x)*((flicker-.5)*.24+.12*twill);
 `)
 s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>',`
 // Reduce environment wash on dark cloth; grazing light follows the rounded seams.
 float fibreRim = 1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
 float shine = smoothstep(.18,.67,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
 outgoingLight*=mix(.785,1.075,shine);
 outgoingLight+=vec3(.038,.041,.052)*pow(fibreRim,3.)*lod;
 // Reflected softboxes travel with the surface as the wolf moves.
vec3 vDirB = normalize(vViewPosition);
vec3 reflB = reflect(-vDirB,normal);
float fresB = pow(1.0-clamp(dot(normal,vDirB),0.,1.),2.7);
float kB = max(0.,dot(normal,normalize(vec3(-.56,.8,.78))));
float sideB = max(0.,dot(normal,normalize(vec3(.79,.26,.49))));
float ribbonB=1.-smoothstep(.044,.265,abs(dot(reflB, normalize(vec3(.82,-.22,.42)))));
float barB=(1.-smoothstep(.03,.14,abs(dot(reflB, normalize(vec3(.80,.05,-.68))))))*.67;
float rollB=1.-smoothstep(.04,.23,abs(reflB.y-.50+reflB.x*.15));
float upB = smoothstep(-.21,.87,reflB.y);
float glossB = (.34*ribbonB+.22*rollB+.27*barB+.062*upB);
if(vSuitB.x>.01){
 float occ=pow(clamp(vSuitB.z,0.,1.),.424);
 vec3 warm=vec3(1.,.899,.76);
 vec3 enamel=warm*(.587+.183*kB+.094*sideB+.061*normal.y)*occ;
 enamel+=outgoingLight*.345;
 float sheenB=1.-smoothstep(.018,.177,abs(reflB.y-.28*reflB.x-.73*vViewPosition.y-.024));
 enamel+=vec3(.991,.99,1.)*sheenB*.149*occ*max(0.,normal.z);

 enamel+=mix(vec3(.98,.962,.925),vec3(.865,.944,1.),sideB)*(glossB+.32*fresB)*occ;
 float sweepB=abs(.34*reflB.x-.59*reflB.y+vViewPosition.y+.32*vViewPosition.x+.145);
 float topB=1.-smoothstep(.018,.24,sweepB);
 enamel+=vec3(1.,.992,.964)*(.228*topB+.071*pow(max(0.,normal.z),5.))*occ;
 // The convex breast panel catches the long overhead diffuser.
 float chestB=smoothstep(.77,.99,vWeave.y)*smoothstep(.12,.27,vWeave.z);
 float arcB=abs(vWeave.y-1.142+.13*reflB.x-.15*reflB.y+.18*vWeave.x);
 float splashB=1.-smoothstep(.017,.105,arcB);
 enamel+=vec3(1.,.968,.901)*chestB*(.121+.233*splashB+.075*max(normal.z,0.))*occ;
 // A gentle highlight shoulder, with colour remaining in half-tones.
 vec3 excess=max(vec3(0.),enamel-.795);
 enamel=min(enamel,vec3(.795))+.223*(1.-exp(-excess*4.72));
 outgoingLight=mix(outgoingLight,enamel,vSuitB.x);
}else if(vSuitB.y>.01){
 float silk=pow(clamp(vSuitB.z,0.,1.),.80);
 vec3 blue=outgoingLight*vec3(.81,.94,1.25)+vec3(.0135,.026,.058)*silk*(.47+.53*kB);
 blue+=vec3(.5,.71,1.)*(.082*glossB+.122*fresB)*silk;
 outgoingLight=mix(outgoingLight,blue,vSuitB.y);
}else{
 float feather=smoothstep(.028,.19,max(diffuseColor.r,diffuseColor.b));
 outgoingLight=outgoingLight*vec3(1.12,1.14,1.18)+vec3(.89,.95,1.)*(.031*feather*kB+.072*fresB)*feather;
}
 #include <output_fragment>
 `)
 }
})
// Soft studio strip lights. A curved, roughened bevel reflects a different part of the studio at every angle.
const polished=new Set()
root.traverse(o=>{
 if(!o.isMesh||polished.has(o.material)||o.material.metalness<.2)return
 polished.add(o.material)
 o.material.customProgramCacheKey=()=>"captain-gold-abc-1"
 o.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <output_fragment>',`
 vec3 viewRay=normalize(vViewPosition);
 vec3 rr=reflect(-viewRay,normal);
 float horizon=rr.y+.18*rr.x;
 float ceiling=smoothstep(-.126,.39,horizon);
 float wall=smoothstep(.04,.33,-horizon);
 float rim=pow(1.-clamp(dot(normal,viewRay),0.,1.),3.);
 float strip1=1.-smoothstep(.046,.255,abs(dot(rr,normalize(vec3(.90,-.28,.39))))); 
 float strip2=1.-smoothstep(.02,.145,abs(dot(rr,normalize(vec3(-.82,-.17,.52)))));
 float halo=1.-smoothstep(.0,.21,abs(horizon-.42));
 float glint=.53*strip1+.2*strip2+.8*halo;
 vec3 environment=vec3(.29,.192,.117)+vec3(.73,.64,.51)*ceiling+vec3(.39,.28,.165)*wall;
 vec3 satin=diffuseColor.rgb*(environment+vec3(1.1,1.06,.96)*glint);
 outgoingLight=.505*outgoingLight+1.13*satin+vec3(1.,.81,.55)*(.265*glint*glint+.25*rim);
 outgoingLight=outgoingLight*vec3(1.14,1.11,.99)+vec3(1.,.864,.57)*(.115*strip1+.112*halo+.060*rim);
 #include <output_fragment>
 `)
 }
})

return root
}

const AO={"B1":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzI0Tz8/OzRBNUIxTz8/NTVBNkExTz88N0ExQDFBMkAwQDFBME8/PTFAMkAxQzZAMEAwTz88MEQxQDFCMkAxQTJAME8/OzFAMUExQDJAMkIwUEEwQjBPPzkxQTZAMEAwQFFBMEBQMEQzTz81MUMxQD1AUUExTz84NEAwQjBAUEEwQDBAUEAyQVMwUDBDMEAwTzkxQzZBMkBRQFFGMEA1RDFAME8yMEQxQDdDMUBRQjNFMkBQQzBAUEAyQTBAMEI1QjJBN0AzSzBCUTlAN0EwQDBCMUAyQDBAMkAwQjFCMkBRQzBBMUIwQVAwQDBAOUFRQDNAMUExQFFBM0AzQVNAUDJAMEIwQVQwUEIwQTBWQFZANkIwQDNANUBYQFFEMEMyQTJAMlBAMkFRQFVAUUA1QDJAMEBSQFBBU0AwQFBFMUEzRTJAMEI0QDBBMlFBMEBQQFFAMkBRQTJAMEEwQDNAMEQwQVFIM0EwQDBCU0AxQFZAMEBQPEExQFoxSTJDMUBSQDBAUUBQQFBAM0BYQFBAUUQwTDFJMkA6QDBAUkAwQDBCVUBQNEAwQjBBME87MVFBMEAyQFBAVUFRQFBAMUAyTz82MUBRQDJAVEJQQFJAVUBQMkAxSDBLMUFQYEQ+RFJAMEBQQFJAMkIwRDBAYHJLMERQMUAwQTBDMEAwQFFAUkFRQDBAUUBQQTBEMUM0UEszQDBAUkAwSDJAUEFSQlJBUUYwQFBAMkBRTzQwUDJINEBTQVZHMEBRQjFFMEowQzBAUUgyQDFQM0BRQTBQMUYwRDNCMEEwRTBAM0IySjZAVEAySDFCMEcwRDBBMkMzQVkwQDBAUEBSQDFAUEAxTDBAM0AxRjFBMEQ0QFkwUEBQQFJAUEAwQFBAMUw0RTJCMEBQQTFCMEIwSTBAUkBVQFBAUEBZMkEwUEAwRDBBMEEwQDJAMUAxQDBCMUUwQDBSQVRAUEAyRTNAMFAxQDFDMEQ2QFJAMUE0QTZBVEBRQDBAUEA0QTVAMEAwQDJAMEEwUEEwQTJQQFBAMkBXQFBBNUBSQFNAWUAwQDBAMEAwQFdANUBQQlRBNEAyQjdCWUBQQTBBPEA0QFNAUUAxQDJCPEFQQVJCVUIxUDJBMEJRQFJAU0AxQDFAMkAzQF9AQjdBU0FURVVAMUM9QFhENUdUQDFFX09PT0lPPz8/Pz8/Pz8/PzMxSDBAMkBQRTFBUUFQQFQxQlBCUHBQQDBBUERQQFBggXBgNFVicWhRZF8wMUBfPz88ME8/MzFHMUQyRDJEMkQwQVBDMVBEMVBgQzFRQjBBUGBDMVBwQzBQYVMwYVBDMVBgQzBQQFQwQFBEMFFEMkQyRDBBUzBAUUQwTz8/Pz88MUIxRjFBMkYxQjNDM0IwTzQ4QjJDMU02Tz8yMEMxRjJBMU87OEMxQzFPPzkxQTJPPz8/PzoxU0BfPz84MUM4QzNBMkQ3QVBBMENRQVFCMUJSQF87MkIwTz8/Pz8/Pz8/Pz8/NjFINk8/Pz8/OjFBMk8/Pz8/Pz8/OzFCMU8/Pz8/MzFCMUYxQTJGMkA0QzJDME8/MzJPPz8/MTJBP0ZPPzIxQjFHME8/NzZPPz8/Pz8/Pz85MUI5RDpANUEzQzBPPz8+MUIxTz87MkswTz81MEMxQTNHNk8/Pz81MEQwRjFDMkIxTzJPPz81MU8/PzMwTz8/Pzo2Tz8yMEMxTzQyQDJPPz8/Pz84MEExQDFEMEIxQTZPPzowTz8/PDZGNkYyQTRCMkMyQzBBUEExVj1GMUMwRjJCM0IyQzBBUEEwQF8/OTJAOUY2Tz8/MDFCMU8/MjBDMUYxQjhPPzIxQTJGMUIxQTNPPzozQTBPPzkyQjJDME8/PzAxQzRAMU8/MjFDMEY4QzFAVE0xU0BfPz8/Pz8/PTZPNDFDM0IyQzBGMUMwTz8/Pz86MUI4QTNAMkAyRl87MUEyTTZPPzkyQjBPNDFCMU87MkExTz8/Pz8zOUExQlJAU0A4RlZBU0BSQjNBM0MyQzJCNEExQVBAMUJQQjBWQVJBXz8yMUIzQzNAN0BQTTBDMUYxQzBGMEMzQjRBOE87MUIxQlFDUjBAUGBwYlBnRDJDM0E1QDNDMEJSQFZBU0BfPz8+MEA0Tz8/MDJAMkIxTz8/MjBBM08/PzsxTz8/Pz8/PTFPPz4wSDBBM08/PjBEMU8/PzEyQTFBU0BWTz8/Pz8/Pz8/Pz8/Pz88ME85Mk82NU80Nk81M084ME8/Pz8/Pz8/Pz84ME4zTDNJOEU7Qz9PRE8/Pz8/Pz8/Pz8/Pz8zMkAwQjBAMkUwQjBAUEQwQFBEMEBVMkQxRTNEMkUxRTFDM0MzSTBGMUYwTz83Mk0xUUBRQTBCMEAxQVZENFBCUUEwUEBggHBQYVBBUEFQQFFhcWBzaVBoUzFQTz8/Pz8+MkwxSTFFMkQxRjBQRTFUMEBgRDBAYEQwQVQwUGBEMECAVDBQYEQxUEQwUEUxVTBQYEUwRjBQRDJEMUYwTz8/NjFCNEAzRDdPOzBDMU8/Pz8/Pz8/Pz8/NTFDM0E0QTFPPz8wMkEzQzBAYFFAUWFTQF8/Pz8/MzFDMEcwRDBQQTFAVkFSQV80MEMyQzhAUEEwRFBFUEJfOzFCMU8/Pzc9Tz8/PjBEMkIxQFJCXzQwQzJDMU8/Pz8/Pz8/NDBTQlFAMEFQY1FvOzhCM0MwRjZPPzkwRDFEMkMwTz8/MDBDMU8/MzJPPz8/Pz8/Pz8/PzEwQzFGMFBCMEBWMFBCMEBRQjFPPz8/Pz8/Pz8/NTBBMUM2Rl8/MjFDMkE0QzRAMU88MUsxSzBPPzA2Tz8/NzZHMUo2Tz85MEQwRjFRQl87MUIxRjFCMU8/MjBDM0EzQzFPPz8/Pz8/MUIxTz8/NzFDMEFSQVZAUDJCUWNfPz8+MUEzQzhGMkI4QzNBMkFRQl88Mk8/Pz84MEM0QTFGXz8yMUMwTTZNMUE0QDxCMUYwQzFPPzkxQjNCMUYxQzBPPzIwRDBPPzkxQTJBU0BfQjFEMEAwQzhGOFFDUEEwQVRAUEBUQVNBXTBDOkE0QTJAU0FQQzFBUUJfOzFCNEE0QTFGMVExQF89MEQxSzNPPz0xTzA2Tz8/NzBEME87MkIwRjNBMEczTz8/Pz4wQz9AQzFPNDBDM0E5QFJDUkNSQlhCM0AzTz85MUMwTz8/MDFDM0AzQjZAMU87MEQwTz8/Pz8/Pz8/MjZPNDBEMEFSQVFBNEEyRjFDME80MEMxQFBCMEBWMUE0QTJBUUJfNDJAM0MxQVBAMEFQQzFAU0FQQjJPPz8/PDBDP0ZPOzBDMkQ5QTJAMkI2SzBPPD9BMk8/PDJCM0MyTzMwTz84ME4wQjJPPz83MEIyTz8/NzBBM08/PzcxQDNPPz83Nk8/PzA2Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMkw0SjZJNkk2SjVKNE8/Pz8/Pz8/Pz8/Pz8/PTBFMkUwRjBGMUQyRDFFMUYxQzFAMEQyRDFEMkQyRDBAMEQwRjFFMkUxSzBUTzEyQ1BCUE8wNEFSQDBDXDFBUEAzQGBQYVBNMkBQYEJSYlBgUEsyUWBwYFBiUkBRQFg1UGZfSV80MEUyUDBCMEFRQjBBUUEwQWBQQzFQQDBDM0IxQFFCNEE0QzFAUDBBMUFRQTBAUGBRQTBCUEMwQVQwQFBEMkQyUDBCNEEwQl9AQTBBUEMxRjBFMkQyTz8/Pz81MEYwTz8/OTFBMk8/PzcxQzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzsxSjJAMkRQQFNBME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xSjJANUAzQVAzQjVBM0IzQjFAMEszQTBAM0IxTz89M0E+QTNPPTFDOEBTQDFBMEA3QTZANUExTjNCMkMxTz89PUA0QzBPPzwxQjxBME8/MjNBP0VBMUUwTzA/QUFfRUBRQ1ZPND9ERjFCOUQxRDFEOUBeQDFGMkExTzQ5QjBPND9EQFRAU0E6QDNAVEMwQTZNM0E+RjJCMEMxQDFAM0gxTz8/MzBEMEYzQDhBMEEwQDZPMTFAP09CRFBAVkY/T0JBU0BSQVtCN08/MzBLMEI5TzsxQzBPMTFANk8/PzAxQjhAUUpQRFBKUUBeQTpPOzJBMU8xMUA/QEE4QlJCUGNSQjBPNDZQQVNDUURRR1AxQzZDMUAwQjJPPzkwRDNBOE80NkA0QTRBMkI2QjFPODJDMkMyQzJDMUk+QVNGUEJWQTBGMkE/TUBUT1BSQVBAVEFSQV80M0E0QTBPOzJBOkBQQTBGUkBSTz86MUM6QTJDME80NkcxQzZWQVBCMF0yQThGMEBbQlFBVkY2TjFENEE0QD9EQjBPNzBBX0FCME8+M0AyQVZAVEFSQDRBMUQxRDFEMEQ2QlJOVjBCO0MwTTJCMUFTQDFEMU8/PTJBMUIwRTBFME8wN0BRQTBAUGRQQVRBU0JSQlNAVkY2QTNAM0ExQF9CQDNDMkQwQjBUQlNEUUNSQVBgUkFRYUVRQF9PT0tBMEAxTzgwRDJCMUFSQ1JBUUEzRDBPNTFDO0AwTz81MEQyQjNCNE88NkAxQzhAX0VBME87MlBCUHRhcGFRYHJSQF8/MjZCUERSQlJCUEMxTzYyQjRAMUBRQDBPPzMxRDRANEA1QDBAMk8/NTNBP0JBME87MFBAMkdTYFFjUUBQMU8/MjBDMEQ9QDFPPzNQQlBlUmZRQFNBMkMwTTBEPkA0QjJPPz8/Pz8zMGFUY1FjUWRRYVFAM1BAMkBaMUQxQDJCP0VPPz8/Pz8xMEJfQEEyQzFPPjNBPkEwTzEzQTBNMGFRQFNiUGBRY1ZAMU8/MWBQQVNgUEBUYVBjUUBSQDlPPz8/PzMzQTBPOzZPPz8+M0EwTzJPPTZAME8yMkAyRjJCMkIxQjBJNk0yQDJGMEQwQDBFMkkzQTBPPzkzQTBPOzNQQV1GM0EwRjNBME8/Pz8/OjNBMEAxTz8/Pz8/Pz8xM0EwTz0zQzRPMzFPPz8/Pz83MEUxRTFFMUYwTzA/RE8/OTBDP08/PzA/QTJPPz8wPUEzTz8zPkEzTzs9QTNAMUE/QE87P0MwQDBENk80PUEySD1PPz8wMkIwTzsyQD9ARjBEN08/Pz8/MzZGMUIxQFRAXU8/MUA/S08/Mj1BUENWTzswRD5GVk8/Pz8/NzFEMUAwQTNAUUNdTz8xQDFAMUBUQV5PPzYxQDBANUEzTz85MEA/Q0EzTz8/Pz8/MTBBP0FGXz8/Pz8/Pz8/OTFCOEBUTl80MEMxQzFANkBQRVFDUEEwQVBGMkIwQDNPPz8/PzgyRDFPPzowQT9BQzFPPzAxQDZAUUNRQ1FBM0Y2QTBPMTBBMEFQQFFKUEEzRzFDNk8xMEEwQTNDMEUwRTBGME81MEEzTVZGNkAyTzAwQTBBUEBQRVFDVk8/NTJAM0FRQTNPNDFAM00wQTNAUUNTQFFDMUc9TTBBN0FYQT9BQzBBMEMzQjRBNUFVQFFCNEE6QVNPMTFAPUAxQDFANkIwTzcwQTdBV0BRMUFQQzZAMUJSTTBBM0BRRFFDUDRHPU40QDNAWUA0Tz82MUAzQV9FRjFBMk8wMkAwQDFAX0Y9TjRAP0RPNDNAMkMxQFIxTlFBMkYwQ1hGMkI4QDBAUkMxTz8zM0ExQDBAX0BDMU81MEQ3QzFAN0EzTz83MEA3QDFBUEY3QVNAM08wQzFAUkJTQVBAUTFBVkAzTz0wQzJCNkFXTzcyQDFCOEcxQzZPNDBQQFFBVEBQQVJBUGNRY0FfRUY2RjFCNEAyTz8yM0E/QEE0QTVAOUEyTzBDNEAwQFBAUUBRYFBBNUEzQjJEMEcwUEFQQVNBUEBRRFJEUEVRQFBgVEBQQDFEMUMxQTJNM0E3QzFPPzYyQjJEMUMyQTZDMUcwQTVCOkA0QTNDMU8/MzZPMDBEMkE2QzFHMUE5TzcwRDJBMEE2QDFQQGNUYFJgcGBRYXRgcWNRYFNBWDBDMUBTQzFANEBUQVBBM0IzQzBPMDZANEAwQTtBM087NkMxQDNBUEExQVIzQjNDME8zMUEwQTdBUEEzQzJAMEEzTz0zQjJBM0BYRDBPNTBDOUE/SEMxTjNRQ1BCUmFUYVFgUGJBWkE4QTBBMEIxTzkwRDNANk0wUWpRc2BwUWRQYFBCVEA+QjBPOTJBPU87MEE0QTNPNzFPMzFAPUMxTz8wTTFPPjJBMEEzRjBQQDBAUGBQYlBgcWBQQ2ZGN0IyRjBCMkY5QlJANkAzQD5AM0EzQzFPPjJBNk8/OzJBNkMxTz88MkEwQTNDMU83MkE+QTNPPzFPODBCMEE0QTNNMVJBVkAyQFBAMUBQQFlBM080MEEzTz0yQTBBM0MxTz4yRTFEMUQxRDFDMkAxQTNAP0JDMUAwQTNPPzUwQjZDMUQxQDBBNEEzRjZPPjBFMk8/PzUxRDFAMEE0QzJANE87MEE0QTpPNTRAP0tNP0dGM0FTRjNBYVJHMEBSYFBBVzBTYFBBUEUwRWFQYEMxQDBpVU9RXzQyTDBRQVBJMEBRQWBQSDBAUEBRYFBHMUJRYFBHMUVRRjBBVkU/QEoxRDFEMUQxRDFFMEMyQDBBMEFQTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NDBPODBDMU8wM0FQTzAxQFBBME80MUAwTzM0QDBPMEMwTzgxTzgwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/PjBBMUowU0kxQlBJM0BQTTJNMEkwQDJKNEowQlwzTzAwSTFAUEAwSTFCUEkwQlFJMEJQTTBEME86MEQxRTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzU0SjJPPzMxRjhDME8+MkYwRzRPPjJDNUgzQTFPPjNBMkMwQTFCN083MEEwQDBANEEzQFFAPE80MUAwQDJAMEIxQD9ETzMzQFBAUkAwUEExQDJAUkAwQVVAME82MUAwUUBQM0BQQDNANEFVTzYyQTFRQVFAMEA3QDFQQjNPNTBAMFFAMkBQQDFAMEFRQFFAMUBQQDBBM081MUBSQDFCUkVSQVBAMFJAUEAwTzQwQDhBUEAxUEAxQFFAMEBRQDFBMU83MEAwQTNAMEAxQDBCMUAwQDVPODJBNEIwQDFJMU8/Pz8/Pz8/Pz8/Pz8/Pz4zTz8/Pz8/Pz8/Pz8/Pz8/PzQwTTFFMkQxRDJFMkMyRDJEMEFVMkQwRjBBUzFAUEMzUzFQRDBAUEQyRTBQRTBQRDBBUEMwQVBDMEFUMEBRRDFEMUBQQzFAVDFAUEQwRjBFMkYxRTFPPz8/Pz8/Pz81MEUxRzBBMEIzSjFNMFBEMUFRMEAwQlFAMUFRRDBCMkBTQTJCMkFSQjFRQzFEMkQyVDBAUUIwQVBgUjBBUUwyRDNBNEI1QDNBWU8yMEYxTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PjNPPzowQDBCMkEzTz80MEEwQDFDNkAwXz8yMkMwRTJCMEIwTzozQDJCMUIwRTJPPzkwTz8/NzBPPz8/Pz8/Pz8/OTNPPz86NE8/PzYwTz8/Pz8/Pz8xMEAwRTBDMkQyRDJAMEIzRDFNMUUxRTBGMUAwQjFAUUMzRDFHMEM0QzJCM0QxRTFFMVAwQjNEMUUxRTFAMEMyTz8/Pz8/Pz8/Pz8/Pz87MkAyQTpPNzJBNEEwQVFEMU83MEI9QDRDMEFVMUgxQTNEMU0xQDBCM08/Pz8/PzgyQjBPOTJBUEwwUE8/NjBQMEQyRDJEMFBEMEBQMEMwQFFDM0MwQFBAVDBAUEMyQFMxQFcwRTFFMEBVMFcwVDBAVzBFMEUwQDBFME8/Pz89ME0xRTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYwTz8/NTBOME4wTjBPPTBPMEswQDJAMEkxTTFPPz8/PzswQFFAMEMwQDFBMEEwQTBDME87MEBRQFpCMFFBUEIwQTBRTzcxQlFDVUAwUUFVQDBRTzQwQDBBUUBRRFFAUUAwUUJRQFBAUEBRQTBPPz8/Pz84MkwxRDBBVTFQRDJEMEBVMUUxVTFFMUQwQFBEMEBQRDBAUEQwQVQwQFFDMEBRQzBAYFBEMFBEMVBEMEBQRDBAUEQxUEQwQFBEMEBgRDBAVTBAUEQwQFBEMEBQRDFAVTFFMEYwTz8/Pz4wTz8/OTBIME8/MDJBUEEzQFNBMUAyTz4xQFFAM0NRQFFAMUA0QzBPNzFAU0FQTVdPPz8/Pz8/MTBFMEQxRTFFMFBFMVUxVTFFMUUxRTFAMEMwUUQxVDJFMEBVMVAwQzBAUUMwQFBDMkAwQzJEMVUxVDBAUEUxRTFFMUUxRTFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzA1TzEyQDBPMzBAVE8zMUEwQFBPMkAxTzIxQDFAMU8wMk81ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMwQDBQSzFAUEswQVBAWjBAUkoxTTBPPjNLMFFBWjBAXz0xQDBKMkAwSTFAUGBJMkFQTz8/Pz89MUUwRTBFMEAwQzBRQzFDMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MjBGNU8/MDBCNUszRDBPNzFBNEE1RDdCMU80MUEzQFhEOEIwTzMzQDhDMUQ4QTNPMDFBM0AyQTVBMEAwQDhCMk8wQjJAN0A0QTBBMFJANUAxTzM1QFJAP0RPNzNAMkBQQFVBVkFTQDBAME8zMkAxQDJQQFVAUDJAMEBTQFVPNzNBUUBQQFAxQTBTQDBAUUFVTzUwQDFAM0FTQTBAUEAyQFAxUUMxTzUyQDZDMkAxQVBCMEEwQDBAME8yM0AxQDJEM0IwQDBFMEIwTz8/Pz8/Pz8/Pz8/Pz8/OjFCMU8/PzMwQDBPPz8/Pz8+MU8/Pz8/NjJDM0QxRTJDM0MwQFFDMUBVMUUyQzBQYFBEMVBDMEFQQzJEMkQwQVBEMEBQQzBBUEQyRDFEMEBRRDBAUEIyQFBDMEJTMEFQRDJDMkYwRTFFMkQxRjBEM08/Pz8/Pz8/Pz81MEMyRjJCMUFSM0I/SkJUQVNBMUMxQ1FCMUUxRDNCM0IxQlJBMEFQQzBBUUA5Ql1CUUowQFBCMUFQRTBFM0A3QjFGMEQ0Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MzBGMEAwQDBPPz8zM0ExTz8wMEAwQDRFNEIxTz0yQzJAMUMyTz80MEIwQjBJMkAwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz83MEUxTz8/Pz8/Pz8/Pz8/PDBFMkM0QjBAMU0wTz4xRDJDMUUwQDFFMEYxRDJDMEAxRDNCNEI0QjFAUEM0QjBAMU0wTz8/Pz8/Pz8/Pz8/PzYyQzJCMUAyTzszQjNBNkEzRDJDNkAxSDJPMzJDNUAxQDFEM0IwQDFFMUwxRDBPPz8/Pz84MEIwQFBIMEEwQDBIMEJQQFFJMEFfPz4wVjBQRTBQRTBgVTBgVTFUMEBQRDBAUEUwZTBBVDBAUEQxVTJEMFBGMEUwQFUxRTBAVTFGME8/Pz8/NzBGMUUwRjBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYwRTBHME4wTz8/PTJMME4wTjBPPz0ySzFAMU0wQDBPPz8/Pz89NEIwQzBAMEMxQzFBME82MkAzQFAxQFFAV0BQQTBAUUFQMU8zMkAwU0AxQFBAUkFTQFFAMEFQQVNPMjNAUEFQQVJFUkFSQ1BBUEBRTz8/Pz86MUUxRTBGMFFEMVBEMkQxRTFEMkQwQFBEMEFQQzBAUEUxUEQwQFUxUEQxRTFQRDBAVTBAUEQwQFBDMEFQRDFQRDBBVDBAUEQwQFBEMEBQRDBBVDJUMFBgRDBAUEQwQFBEMkQxTz8/Pz8/Pz88MEEwRjBDMEAwQDFAME8+MkBUQTBBUDhAME89M0NRQDBCUEBQQFBAVEAxTzoxQFFEUUFQZVBgQFNAME8/Pz8/Pz83MEUxRDJDMEAxVDFAUzNDMkQwQDBAVTFEMEBQQzFAUEIyQVIyQDBDMEAxVTFVMVUxVTFQRDFVMVBEMkQxVTFNMUQxRDBAMUUxTz8/Pz8/OjBAMEIwQDNPMTRPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz89ME8/Pz8/Pz85ME8/Pz8/Pz8wTz8/Pz8/PzowTz8/Pz8/Pz8/PDBfPz8/PTBfPz8/PDFPPz8/PDBAXz8/PzwwQF8/Pz88MFCQUEFRQFBAUEAwUUAwQDRBUEBQQFBAUUdQQFFCVkBRQDBBUUAyRDBQYVBAfzAxQTZAMEBQQFZDNUBUQFIxTz8xMEswUEUxRjBAUEYwQzBPPzUwRTFAVjBGMkUwTz87MEUyRjBHMUUwTz8/MzFFMUcwTz8/MzBFMVBGMEcyRDBEME8/NDFGMEYxRzBAUEUxQjBPOzBBMUMxRTFGMEBXMUUxQzBBME82NUQxRjBHMFYzRDBAUkA0TzcyRTFFMUYxRzBRRDFRQTVPNTREMUUwQFYwQFcxRTFDMEAwTzcwQDNEMUUxRzBfMEBUMkAxQzBOMEAzRDBQRjBHMFYwRjBBVDVCMEwyQjFAMkAxQFUxRzBmMEAwRDBAUEUxQDBKMEQyQDJAUEBQQDBBMUcwRTBAVTNFMVQxQFFCM0MwRjNAUEAwRDBAVTJFMkYwQFUxRjJBMEAwQDFCMFkyQTBCMEFWMEcwVjFAVTFFMUQxRDBQSDFAMUAxQjBQRTJGMEcwQFUxRDNDMVJBMUkwQFJAMEIxRDNGMFBGMUUxQzBAMUQxQFMxWTFCMEMwQFQwQDFFMEBQRTBAWzBAMUUwU0IwSTNFMVQzRTBAVTBAMUYwQTBAMUYwQFNAMUozRDFEMUBQRTBAYEQzRTJBMUgwUkEwQFcwQDREMEAwQzFAUEUwQFBEM0UwTTFTQDFRMEMwQzNEMEUwQDBFMEBVMUBWMEMxRzBAU0AwYKJgUHBgUGFQYlRgUHBQYHFQQVBAYHBgVmFRYFBgcVBjUWJQgWRRQFBgUIBwUWBAMEMwTz8/PzUwQGJAMEAwTz8/PzUwUIRAMEAxQDBPPz8/MDBQYEExQjBJMEIwTz8/NDBQcVFBVEAwRDBBMEQwRDJEME8/MjBQk1FAUkAwUUAwQDRAUUBQQFBAUEhQQFAwQlJAUkBRQDBAUkAyRDBQYVBAfz8/Pz8zOkAyQFdFNFBEUDVAUmBQQVFgQDCQoZBwXz8/Pz8/PzcxQzFDMUMwU0AxcGJQYTBDMUIxQzBBMEMwQTFEMEAwUDBDMEMwQzBAMEAxQTBCMEEwQFFCMFBgU0AzQDBAUUBUQVBBNEMyQGBFM0QwQDRAMFFAMEAwQlNAUHBQQVBhSFJDUUAwQ1MyQGBSMkNQMEEwQFBAUUBRQFFAUEAwQWJRQFBhUEFQQFBgUGBQYlBgRFBgUUBQY1BBMFBAUGBQQDBAMFBDUUBQMEJRQFFDUTBRYFAwUUBQYFBhUGFDUGJQYVBgUGBQY0BhUWFDUGBTQFBAYlFAUEFQSVEwQWBQYkBQo2BwYFBgUWJVYHBhcFBgQGFQcIBwUXNgcmBwUHCBVmBQcGCAYHJgUGFBYHCAcGBwbz8/Pz4zQDNBMEJRQ1NBUkNQQVFgUEFQYVBEUEBQYHBgUENQQDKhkG8/Pz8/OTNBMlFAM0ExUUcwRDBBMEEwUEMwYUIwYFJgUKNRQFJAMFBAUDBANEBRQFBAUEBQSFBAUUJSQFJAUUAwQFJAMkQwUWBQQYFAUkBQMEEyQTJAMUFSQFBAUUBQRFRAUkBUQFFBMEBRQDJEMlFAcIFAUEAzQTFCMUEyQFBBMVJAUkJQQDBAMEBQMFdAUEA0QDBAMUIyQFFAUKBQQFBDU0BTQFEwQlZBUEBQQlBAMUBQQlFCUDFBUUFQQDJAUTJAUHFAUKFhcINggXBSYnBggnFgUHBhcYBRgHBggGCCYJBQcIFgc2BxYIBggGCAc2FAcoBwYHBvPz8/NTBCMUIwUEEwQFBCMEMxUEAwQVAwQVFAMEBQYEAwQVJAYKGBrz8/Pz4wQjBAUzBCMEBTNkEyRFBCUIBxUGAxQVFBMUFRQjBBXTFKMUFRQDBBM0I0QzBBUEMwQVBCMUFRQzFFMUM0TDBDMkFSQTFRQTdKMU8zMUBRQT1AMkFQQTBANE8/PzMzQzNDMkIxQlNEUUEySjdPPzA1QjJEMkIyQVJBMEBQQzRDMkUxRTJPOzJDMlJBNEMyRDJDNEIwQlBEMUUxRDJFMUM1STFBUUAxQGJRQlNAVUAxQlNBMk88M0QxRDFGMUQzQzNDM0MyRDBBUEMzQzFPNTJDNUAyQFNBMk8/MjBCV0I4QTBBVDNDMk8/PzI3QTJFMEQ0QTdRMEBQQjVAMEkyTz80MkIxQVZCUUAzQzFAUUE/QTJPPzM0QzBBVTFLNEMyRDNDM0QxRDJDMksyQVJAUmhRQFdBMkQwRTJPPz8/Pz87MEUxRDJDMk80MU84MEIzQzJDMUBQTz8/Pz8/Pz8/ODNBMUcwRDFHMUIyTzcxTDJMME8/Pz8/PzYwTz8/Pz8/OzBBUDRPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81MUIxTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjBEME8/MjFCMU0wTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OjNAMUsyQTNBNEA0QTdAUEEzSDRAMkQyTz8/Pz85MUsxTz8/Pz8/Pz8/Pz8zMEsxRzFPPzMyTzswQTBPPz8zMEEwQDFPNDBBMUAwQDFPPzcwTTJOMEBcMUYwQDBdMEQwTzIwQzFBME4wQzFBMEwxQDBDMUAwTTFDMEExTTBAMEMwQTBOMEMyTzMwQDJAMk8wMUAwQDBNMUMwTTBEMEgwQzZPNzBKMUAxTzIzQTBGME4wQDBPNzBDMEAwSjBBMUQwQTBPMUMwQDBPMEAxQTBAME8wMEMxTzFDMEAxTzFBMEExQTBOMEExQDFBUE80RDBLMU4wQzJBM0YwQjBAUE8wTzYwTzYwTz8+MEUxRTBAMEQyRTFTMUBQRDJFMU8/Pz81M0IxQzFAMUAxQTBEMkswQDBfPz81MEQwTz8/Pz88P0BHMEAwTTJPPDBPPz80NEI/T0RKMk8/Pz8zMU0yTDFPPz8/Pz8/Pz8/Pz8/Pz8/Pz84MU0wQTBPNjFAUE8wMUAwQFJPPz8/Pz8wMEQwTTBDMU8/Pz8xME82M080MEBQQzFLMUExQVBBMUoyQDFQYkBQSjBAUDVRQFBLMEBRMEBfMjJPPz8/Pz8/NDBPOjBEMUMwQDBFME8/Pz8+ME81Mk81MkAwTzM0QTBPMjJAYl8xMEBQQ18zMUJfMjVPPzEyTzQwQDdPMzBANUAwTzMwQTFPOjBBMEAxTz8/Pz8/Pz8/Pz8/Pz8/NDFMMEkxTz86MkBRQDJOM0BQQDBPPz8/Pz0wQzBQTz8/Pz8/Pzo0TzIxQDNBMUwxQTBCMEAxXDRDUEBSSzBAMEAwQFFBMEAwTzUxTz8/OzBMMEwwRTFEMU8/Pz8/Pz8/Pz89MU8zNU8wMEFTTzAwQVFgUU8wMUAwQFRPPz8/PzIwQDFAME8zMEExQDBBME81MEEwQDFPNDBBMUAwQTBPNTBBMEAxTz8/PzgwTzUyQzBPMDFCNE45SzJBNU8yMk8/Pz8/Pz8/NDBPNjBPOTFCMk8zQDBAUk0zQDBAMUAwTjBAMEAwTz8/Pz8/PzIwRDBPPTBPPz8/MTVBMEExSDBBMkAxQDBAMU0wQDNAMUE0STBBOEAxQDBAMUMwQTJAMUAwQTFCMEE2QzBPPzIwRDBPMTFPPz8+MUExRzBBMUAwQDlAMUQwQTBAMEMwQD1BMEExRjBBMUAwQDdJMEEwQDFBOEAwTz8/Pz0yTzAwQzJBMU8yMEEwSjJAMEMyQDRAMEBRQTJAMEIyQTNBMU8/Pz8/Pz8/Pz8/Pz85Mk87MEEwTz8/OTBPOjBAMU8/Pz8/Pz8/Pz8/Pz8wQTBAME81MEExTzAxQzBGMEQwQDBEMUMwQDFDMUEyQDBCMEAwQVAwQDBDMUQxRDFEMFBEMEUwQFQwQFEwQTBQQDNBUkIyQzJCM0MyQjNCNEIzQjFAUEAwQlEwQDFEMUUwSzBFMUQxQDJAMkFQQ18wRjBGMUMxQFAwQzJAUjBAUEEwQjBBMEMwUEEwQjBPPzgwRTBGMUUwRjBGMEYwTzgwQTFDMUQxQjFAM0AxQTFBMkAxQDBAMUIwQzBAMEMwTz8/MEQxQjBDMUUwQTFDMU0wTDFBMEAyUEIwQFBBNkZfPz8/ODBFMEUwRDBAUEExQlFGXz8/PzEwTDFDMkQwQj1ZME8/M08/NjFEMkEwUEJQQFZPPzUwTz8zMkwxQFFLMkBRSjRMM000STZPOzVAMkIwQDBAMkAwQjFBM0AwQTFBMkEyQTBGMEIwTzwwSTFDMUcyQzFGNUAyQjBEMEQwRTBVME8wNkZfMDBPPzgwRTBPPj1BMEYwRTBPPzcyRDBFME83PUIxRDBFMEQyRDFPODBAMEQwRTBFMEo/Q0EwRjBFME8/NT9JRjBBMEJSSDBBUEFRSDBDUkcwRVFGMURSRjBBVkYwX0BPPz8/Pz8/Pz84P0VCUkQwQDJEUEcxQFBEVzNEVzBSQVBhVjBAUUVUMkJQQFRCP0NFMUJQQzBBOEBRSlEwQTFAMEExQDBRMVAwUTFQMFAwQF81MEE0STBBMEAxQTJAUUBQQVBPPzE1STNAUUgzQVNGMkNSRTJFVEIxQ1JAVUAxQF9ATz8/Pz8/Pz8/PjBAU0EwQTFAMEExQDBBMUAwQDdDMEEwQDFBMEAwQFEwUEFRQFBAUUEwQTFAMEAzQFFBUEBQQ1BBUEMwQTxAUUFQQFFAXz8/Pz8/Pz0xTzIxQDRPNUEwTzAyQzBPNjBPPz8/Pz8/Pz8/PzQzTzM2TzBANk8wTz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzBPPz4wRDFFME8wQDFAMUkwTDBANU83MEMxTzYwQDBLME4xSzNLME0wQTFPMTBPPDBPPDBPPz82MUIwTzkxQDBPPTBPOzBAME83MUEwQDBPNjBAMEAzTzYyQDBPOzBCME83MUIwTzkxQDFPODFBME86MU88ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82MkExTz8/NzJBMU8/NDFDMEIwSTFKMUswTzIwTz8/Pz8/Pz8/Pz8/Pz8/NzVMNU8wMEAwTjNAMEkwQTFBUUkyQFRAMEUxQFFBU0EwRDZAMEAwQDFGNEA1QzBAMUIwQFVEMEAwQTBAMkAwRTJAM0AwQTBJMEIwQTBJMUMxQDBFMkMwQjBAMEQzQzBEME8yME8/Pz8yMUMwQDBPPz81MUMxRDBPPz8wMEQwTz8/PzwwQzFHM0BWQjBAMUMySDFEM0EwQzVCMkIwQjZDMEgwQDNPMDBAMEIzSDNDMUoxQzBLMUYxRzFGMU8/Pz8/Pz81MEAyQDJAMUAxQTFEMkUwQDFGMk8zRDFIMEYzSDFDMkEwQTBCMEAxQzBDMEEwQzBAMUMzQjBDMUAwQzFAMEYwQDFDMEsxRjFDMEswQDBDME8+ME82MEEzTTBBM08/Pz8/PzgxTzIzQDBAMkEwTjJAMkAwTzAwQjBPPz8/Pz8/Pz8/Pz8/PDBAME8xNEAxQTBMNEAwQjBPPz8/Pz8/Pz8/Pz8zM0gxQjFFMUQwQDFAUkAwTjJBMEBRTzExTz8/Pz8/NTFAMEIwRDBCMEAwQjBPPz8/PzYxQTBLMEIwQjBHME8/Pz8+MEAxSzBAMUoxQDFKMUAxTzUwQDRANEAxQTNCMEIwQDBAMkExQDBAMUUwQTFDM0FTQDBDMEAxQFFAMEBQMUBQQDBLMUgxRzBAMkIzQzBAUEEwQTNBMUM0QTBBMEEwQFJCMUgwQFBDME8yME84ME8/MDNPNzFPNTBPNzBPPz8/OzFPMjVPMjRPNTBPPz8/MDBDMkIzQTBBUUIwQFFDMkMyQjFRQjBAUEQwQDBQQjBAUEQwRjFCM0IxTzQxQjFAMEQwRDFEMkMxRDBPPzQyQzJEMEUwRTBPNzFCM0MyQzJCM0IyRDBPNDFDMEYxQzBAME8/ODBQTzMwRTBEMUUwRTBVMEQwTTBLMUUwRTBFMEMyQDRDME88MU8yMUcxSjJEMUQxRDFEMUQxQDBBMEAxTz8/PDBPNTJPMjNPNDJDNEwxRTFBUkkxQjFCMEBQQDNHOk44Tz8/Pz8/Pz81MUUyTDRCMUAwQjBBMUEyQFRAUEE0QVJAUUAwUEBTQTNAMEBRQFAwUEFWSDFAU0A8RzBBP0xPPz8/Pz8/Pz81MEFQQDBBM0I6QFNAMEAzQTFAUEBQQVFBUkA0QjRFVEJQSVBAU09YUkFbQlBHUURRSlNBUEFQQ1FCOEY6QT9MQDNAM0AwQDJAUUBQQGBQMkAwQVBAUUBfQDBAUEBTNEAwQDBBM0AyQFBAMEAwQDBTQDJAM0AxQDRBMEBQQFMwQFFAM0EyQTBAMEBQQDBCU0AwRDJAMEEwQDBBMkAwUUAwQTBCNUEwQTZAUEBURDRHMkMwQDBBMEI0QTBCMUAxQDFANEIyQDJDMEExQTBAMEQxQzJENkEwQDRAMUIzQzBAMkEyQzNCMUQxQDBCMUBQYVBAVEMwQDBFMkExTTFEMUQxQDBQQDBBYFMxVzBBM086MkEwQDFGMEAwQTNHMUEySDBEME8zMEFSMEAwUEMxQzBAMFBEMEUxRDFEMUswQDFAVTBQMEMwUUIyRDBAMEMxQzFFME4xTzUzQzJLME8/Pz8/MjFPMDNAMk8wQjBAMUAwQzBPPz85MFAwQGFRMEIxUUBQMFZAMkJVQFAwQDNBUDBAU0AwQTNMME86MEAwQDBBMkQxQDBANUBQQFFAMEJRRVJBUEFQRTBBUEJgUUAyQVEwSTFRQDBBME8wUGBQQjNNMlFCMk0zTz8/Pz8/Pz80MEoxQlBDMEBRSzFSQTBAUkwxUkIwQFBNNEMwQF0zTz8/Pz8/Pz8/PzowQlBAMUAwQF0yVEJdMlZAXTFSQDFAUU0yUUEzTzFPPz8/Pz8/Pz8yM0A0TTBQYFEyQFFgMEswcGBQQDJBUGBMMlFAMUFQTTFSQDJBXjNANE8/Pz8/Pz8/OjRANEAwSzJBMkJRQFBGMEFQYFVAUWBBVzBBUHBhUUhUMUJQcIBRYVBAUWBTQjBCUGBQYHCAdGBwUkUzQlBhUEFQQVJAMEQyQlFAUUFfS08wYDBAYFIwQTBAUGAwQGAwQFJAMUExUEFQMEAyQFBAUTBAMUYyQTBPPz8/Pz8/Pz8/Pz8/MzBPPzIwRTBPPTBPNTBPOjBAMEYwQDBPOzBBMEAxTzowTzIxSTBOMEIwSTFLM0syTzIwSDBPMzBPPTBPPTBIME8zMEgxTz0wQDBPPDBPPDBPMjBJMk8wTzIwTzcwQjJKMEswQjFAMEgwTDFPPTBPPzAwTz8wTzwwTzwwTzwwTz4wTz8/Pz8/Pz8/Pz8/Pz8+MEEzTz8/NzZPPz87MEwxTzkwTzBPME8/Pz8/Pz8/Pz8/PDFHM0IwTDNMNUwwQDRLMEAxQDFJN0syQFJLM0BSQDFHMkBUSTBAMUAyQjBENkBbMUBSQDBKMEE1SDhINEFSQTJGO0w2TTFPPz83MkIwQDBPPz8/Pz8/PzIwQzJEMUMyQjJPPzIwQzJDMkMyQzFHN0E3RjBCNUgxQjJAMEgxQjRIOkMxQjBBN0IxQjBBOEEyQjBBMkA0QTJJNEA0QDBAMEUyQjNJMUYwTz8/PzMzQTBPMEQyQjhBMkAwRjNDMUEzQzNCOEMyQzFAMEcxRDFHMEMxTDBCMEAwRDFFMEEwQDBEMUMwQTBDMEMxRDFEMEozSzBCM0owRDFPPDBBM08xMUQxRzBEMEMxTz8/Pz8/Pz8yMU80MEAwTz8/Pz8/Pz8/Pz8/Pz8/Pz8wMEQwTzJPNzNPPz8/Pz8/Pz8/PzYxQTFDMEEwQTBAMkIyTzcwQDFPNzFPPz8/Pz4wQDBBMUAxRDBBMUAxQDFAMUowQjBPPz8/NzBDMEcwQzBOME8/Pz8+MUEwSjFOME8/NzNCMkEzQFBBMEQwRDNBMkIxQTFCMEAwU0QwQTFDM0A3QFBAU0UwQTFIMUkwRDJAMEAxRzNHMUAwQTJEOEkwRjBFMUcyTzcwTz87ME8zQzFPMTBFMUsxRjJOMUcxTz86MEAxTzUwQTFPNDBCME80MU83MU83MEYxRDBAVDBAUDFBNEIyQzJBMEFRQjJEMEAxQjFNMEQwRDBMMEcwUEIwQFAwTzMwRDFDMEAxRTBDMUIxQDBPNDBAUEE2QTJDMkMyTzYxQjFAUEIwQFFAMUAwRjFCMkQwTz8/Pz0wQFBEMEEwQDBDMUcxRTFEMUMyQzFEMUwwQDFBMUQwRTFEMUEwQTBEMkI0QDNBMEAwQzBCMEQxQzBAMEQwQFMwQDFDMEBTMEMwQFQwTzMwRDJAMEExQDFBNEEzTz8/PzsyRjBPNzBGMEQzQTFBMUYwQzRAMkgwQDBAPkIwQD9PT09PQ08/Pz8/PzcwQzJOMkA1RjJDNkM7RjJAMkEwQVBAU0A1QTZBMUAwVkM0SDNPPz8/Pz8/Pz8/MjBPMTBUQTFAMUQ2QFBBUkAzQFFAWEdRMEAxX09PT01CV0BRSl1KMUAyUUNRQDBAUUM5QzBGNkA1QjRAUDhAUEZTQFBAU0EwQFRAUEMwQVFCMkAwQFAyQDRAMEBRQlFAMEAyQFFEMEExQDBDMkAwQzFAMUExQDBCMEAwV0A0QFFEMEEzQjFCMUMwQDBBNEIwQ1A0QTRCMEA3QzFDMEgzQTBBOUAwQTBAMEU3QzFMMEAwQzZBUUAxQTBGMUAxQDFEMUIwQTBLNEBQMVBAUEQxQjBBM08/MjBQQTBQYFMxRzFBMk86MEAwQjJAMEQwQDBBM0cxQTJIMUIxTzMwQFBCMEAwRTFKMkIwQDBFMEUxSjBDMFBDMUAwQjBAUUMwUEQwQDBDMUMxTzoxQDBAM0AxQDNCMkExQjBCMkA1RDFCMUAwRDFEMUQxTz8yMUIxQjJBMUMwQzFCMEEwTzgxTz8/PzEwUDRDMEBRQDBgQFFAMkEwUUBQQVVAMEAzQFBAUDFAMUAwUDRPPzk0QjBAMEAxQTJEMEFRQFAxQVBgUGBFUEFQQDFAUEIwQDBAUEFQQFJAUWBRMUkxQzFBUE0xQDFAMEBQYVAwTDFDMUFQTzMzTz8/Pz8/PzcxQzBKMEAyQTFAU0owQVMyQFFMMVMxQFFNMkIxQVBuMEAwQjNOMEUyTz8/Pz8/Pz87MUMwQDFNMFFEMl0zQTJBXTJTMEFQTTBCMEIyTjFDME8/Pz8/Pz8/PTJDM00wQFFAMkJQMEswQFVCUUsxVENQTDRAMEBRYF00QDBAMk8/Pz8/Pz8/OjBQQDRCXDBCU0FRYDFXMEFQY1JAYIBzUEUwQVCRYlFAUWBRYUUwQVJxUGBQYFBgcGJQQzJCUWBzYHCAYFBHM0RQMlJHMUEyQVBAUUM/SE8wYDBQYkAwQDJAUTBQNEAwQTBAVUAwQDBAUUAyQFJEMEAwQDBCME8w==","B0":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzExTz8/Pz8/Pz82NU8/Pz8/Pz81NEc4Tz8/Pz8/PzI4QztPPz8/Pz8/MDlCPEQwTz8/Pz8/MjFFOkE8RDFPPz8/Pzo/REY7QFJBMk8/Pz8/NTlPNzdCMkIxTz8/Pz84M0QyQDJDNEIyRjJAMkMwTz8/Pz82PkA1QzJEM0IyQDJPPz8/PzUxSDJCMUA4SDBAMkBQQTFPPz8/PzcxQzBCMEA2QTJAMEAxQTFCMkAwQDBBMkIwTz8/Pz81M0AwQDBFMUEyRDBCMkMyQDBAMEEwTz8/Pz85MEAxQDBAMEAwQDFDNEIyQDBAMUMzQFAwQDBBMEMxQDBPPz8/PjBAMUMwQDJAMEAzQTFCMUBUQzVAMEgwQDJPPz8/PDFAMEQxQDFAMkA0RDVCMUBRQDFJMkAwTz8/PzsxRTBBMkAwQDBSQDJANUBRQzNAM0AwQjJAMEAxQDBAME8/Pz82MkAwQTFBMUUyQDBAMEA1QFBAUEE3QDJEMEAwRDBAMU8/Pz80MEQzQjJAMkAwUUMyQDFBUEMzQVRCMEAwQFFEMEAwQDBAMEAwTz8/PzFDMEEzQDFAMEAwQFJCMFFAMkAyQDVCUkQzQDBHMEAzTz8/MDBJMkI0QTBBMEAxQDNRQFNAMEAzRDJBXUgxQTBOME86MkQwQTBJMUAwQFFAMEEwQTFAMUBQQFFANUYwQDFGN0syRDBBMUIxSjZHM0QwQTFAMEkyQDFAUEgwQDBAMkYyQDFAUEk1QDBQSDFAU0AwQDJAMEAxSTFDMUMwQzJCMEIwQDBAMEAzRDBAMEAzSzBAMEIwRTRAUEcwQDZAU0QyQVBAM0EyQjRAMEUwRTBAM0IxQFNBMFBAUDBHM0AwQTRJMEkyQFBAUEAwRTFANUBUQjNANUAyQTNCMEU3QTFAMUAzQDJAMUAwQDVCMUA0QDVGM0MwRTBDUkEwQDBBMEBfQEFQQFFAMEIzQThKMEAyQDBBNUE1QlFBMEE0QDBQQFFGMEAwQVBAMEYwQDBQQVAwQDBCMEI/QkFVQDFAM0MxQzRAUkExQDFAM0E4QlJBMkBaQjBCMFJBWDRCMEMwQDFAMEFQP0dAN0ExQjVBM0A/QEAwQTBDNEAxQFAwUEAwRTRAUUgwQFBAUEcwQDFAUEAyQDZBXEIxQVdGMEE3QTFAVUIyQDBBNEAwQDJBUDBAMUQxQVFIMFFAUDBCMEEwQTFAMFJAMEIyQlVAVUE6QDJBMEAyQjBUQTFAVkA4QjBAVUBTMkQzRzNAMEczQVNANkBQQFJCVUA3QFBCOkE5QVRBWUE1QVAwQDBKMEBQQzBANEkxQDBAUEBQQTBAMEI0QFJAUEAwQDBBMkNTQjBAUEBWQTdAMEA2QVJAUUE0QDFAUTBBMEAwSTNAM0AwTjJCMEAwQDBCNUBQQTRAMkBRQFFAUEAyQVVAUUA1Q1FAUTJANEBRQTJBMUAyQzBJMEAwUUAwQjBNMkAxQTBAMEEyQlFAUEAwUkBQQFJAMUA3QDBBMUA0QDJBMUBRQTFWQFFAUEIwQTFAMU8xMEBQQDFPMzFAUEIwQDFANUAxQFdANkA0QDZAM0AwQTJAMEAxQFAxQDBAMUAwUUEwQjFAM08xMEAxQDBPMjJEMEAwQjBQQFFCM0BQQDJAUEJTQDFAUDFQQFBBU0AxQFBAUkBQOUBQQDJCMUAxTzYzTzIyRTBCNEAyQDNAUEEwQDFAMUBSMkBRMUBVQFNBMkBRQDBTQDBSRDBBMk81MEAwQFFPMDZCMEEwQVBAU0AyQDBQM0BSQFAyQDJAMUFTQVFAMVBAUkBSQFRAUkEwRDJBME80Mk80MkMwQTVAMUE1RDNAUUAwUUAwQjBAUkBRQFNBN0AyQDFAMkwzTDRPPzBBUUBQN0AwQDNBU0BRQVAyQ1JBUDFQQTJAVEAwQFBAMEQwTz0wTz8wMkFQQFJAMkAxQDFCUEFRQFFAU0AzUUBQQFBAUEBUQFNAMkJSMU8/Pz8yMEAxQFJDMEBQQjBAVEAxQ1BAUDFVQFAwQFBAMFAxQFNAUkAwQDBDM08/OzBPMTZCMUAzQTBAUUBQMFJBUEBQQFBAUEAwQDBBMlFAMUAyQFFAMUAwUEBRQjBAMUoxTzkwRDFAUGBQSzBBM0BQMEA0QTBAMkBQQFJAUEFQQFBAUDBAUUEwQDBAMUBQQDVANkQxSTFAUGFQQFFPODFAUWFTQzBCMEEwQDNCMUExQDNAUkBQQVFAMUBQQTFBMUNQMEBTQDJDMUIxQDFGMEFQYlBAU084MURQQVAzQTFAMkAwRTBAMUAyQDJBUEJQMUBQQFRAMkFQQFRDMEkwQDBAMUExQDBAUGJBUEBQTzk1QDFXQTFMMEIyQDNAUDJUQ1VAUDBAVUw1QDBANEJUTzk2QDlBMU83QDBRQVBAUUAwRFBANUBUSzBCNEAwQTJAU08+M0U1QDJOM0AzQVBAUDBAUUA1UkAzQFAwQDBNNkExQDBAUk8/OTFAUDBQQFNPMDBXQFBAUDBAUTBSQVAwUDJAMEBSQDBOM0AwQDBAMUIyTz4ySDNAU08wM0BQQDBAUkAyQDRAVEAwQDFAUU8zQDBBMEA4TzgxTTNAUEAyTzAyQjNAU0BTQFBAUkI1TzE0QTBAMEIwTzMwRTBCNUUxQFBAUkAxTzExQTNAVkAwUEFRQFFAM0BQME8zMEEzQDBPNzBGNkUwQDBAMUBVTzAxQDtANkBRQTBTTzQwQDZAU08xMEA1QThBMEA2QFFAME8wMkAwQVdAU0BSQFVAME80MEAxQDBANUUwTDBAOEgwQDVAUkAwTzA4QFBAUDBAM1VAUEEwQTBPMjBAMEAwQDBAMUBTRzJJMEAxQjFAMEgwQDhAME81QFBCUEBQQTFRQTFCUEEwQDFPMzBCMEAyQDNKNEE5QzBIMEAwQDBANU8wMkFQQDFBUEI0VUI0TzEwQDBCM0AwQFBJMEQyRDFAMkIzRjBAMEAwQTJPMTJAUEAyQVhBMEFVQV8xMUAyQTBAMEBQQFBAMkQwQzBKMEAyQFVBMUUwRTJBMUc1QFVAUEBQQDNCUEBQQTVPM0AxQTZAMUQwQjFNMUBQQFBBMEAwQTNBMUUzRTFBMkIwVEJTQFVBUUA3SDlAMFBAMUAxQTJHMUo5QjFCN0Q3RTFCN0JSQF1AUUAzQTVCMkIxQDJAMUAxQDJCMUUxQDhAMEBTQVA0QDRCPkA5Q19DMVFBMEE2QjdBMUAxQTJANEUwQTFAN0AxRVNCNUMwRFdBOUBfQzBAX0VAMUExQTFCP0BWQTBAUEFQR1dAVkMyQFFAUEExQDNBU0FVRF5CVkMwQTBAMEEwQFtBMUNcQ1JDVUBRRTpAMkU+RFtGU0MxQjFCMEBUQDNAO0JQQTVIUEI/QzRCNEFYSF9ERDFAMEAxQVJAX0FEMUBbQlJCNUA1RD9ISFRDX0JCUUFSQzFCU0FURTNCU0AxQFNCOUM/QUE6RVZEW0M1QjdIUkM5QztAU0M/RUE/SEVTQ1hDV0dfRkAwTTtJX0pAPUNTQV9MQV9CRj9HQ19PRkFRSFpBM0dSQVFNXk8yM0I2QlBPX19fV19PT09PT09PSU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NTNPMTBAMEEwQFBAUUFRSzJAMFNAUUJQQDFQSTBAMEVSQFBAUEFRYFFCMEAwUEBRQVBHUUBRYHGAcmBQQDpaZnNvUVJqXzAxQF8/PzwwTz8zMU85MkgzSDRHMUFQRjRHNEgwQVFHM1BGMEFQYUYwQ1FFMEFSRzBQQFBHMUBRYEcxUGBRRTNSRTJQcFBGMEFRYUUwQVBgUDBFNFFGMFBhUUY0YEUwQGBRYFYwQ1BHMlFGMEFRYUYzUEYwQFBBUEcwQFBgVzBCWTBQQVBHM0cxQDBQSTNGM0c1RzFCVzBAUkcxQ1YwQFJIME8/Pz8/PzQwQjJPPzAwRzZPPz8wMEMxRjZGMUEyTz8/PzUyQjBPPz8/Pz8/MkAyRjJAMk8yTz81MEQwQzFGMkExRjZPNDBEME8/PzAwRDNCMEYxQjFGMEQwTz8/PzUyQjdPPz8/PzMxQjFPPz8/Pz8/NjBEME8/OTBEMkI6QzFDNEEzQTVAMkYxQTJPPz8/PTBEMUMwTz8/Pz8/MTZGOUA1QDRDME8/Pz8/PzQxTzFDME8/Pz8/PzExQjhNMUE6QzNDNEAyQzNCM0IxTz85MEQxQzFNMVBAMEFfPz8/Pz8/Pz8yMEQyQzBPPzkxQjFGMUMwTTFDME8/Pz4xQjFGMUI6QjFBU0BZQTFPPz8wMUMyQzBBUkFQQFRAU0hfPz83MEQwRjFCMU8/Pz81MEQwRjBDMU8/OTlBMU8/PzcyQTFPNTRAMEQzQThGMUMyQjNDMkMzQTRBMUY2RjFDMEJRQV80MkE/RkBRQDFAUUM3Tz8wMEAyQTRBMU8/PzcxUEEwQFFDOkE4RjBEME8/OTFDMEYxQzBPNDJBMU8/PzcxQjFGMEMxTz8/PzwyQjJCMUY2RjBDMU0xQjFPPz8+P0BCMEhTQF1PPz8xME8yMkExQDRAP0BBMU8/PzAyQDVCOkE4QlFBXz8/PjJCME8/OTFCNEExTz8yMUMxRDBGMVIwQFAwRDFTQFJBNEEzQzBPPz8wMUIxRjJRQVZDUEhfPz8+MUIxRjFCMU8yTz8/Pz8/Pz8/Pz8/Pz8/Pz8yMUIxRjJANEIyQzFNMUMzQTFPNDFCMUYyQDlNMEQwRjZNMUMwTz8yMEQzQTFGNkY2QVJBXz8/PzFPPz8/Pz42Tz8/Pz8/ODBEME8/Pz8/MzFBNEIzQTVANEMzQD9ARjBEMkMwTz8/NzFDME8/Pz88Nk8/OT9DN0FQQTBEUEhWQlBFUkBQQFRBUkFSQjBJUUFfPz8wMkIwTz8/Pz8/Pz80MUMyQzBPPz8/Pz8/Pz8/PjBEME89Mk8/Pz8wMUIxTz8/Pz8/Pz8/OTBEM0E/SEE5QFBBMEFQRDBGMEQwTzswRDNBOE03RDJCMUYwQzFGMEQwTz8/NzFCMU8/Pz8/Pz8/Pz83MUI/QUIxQDBEOUE0QDJGMUMxRDhEME8/MjFDMUQyQjJDMU8/Pz8/Pz8/Pz8/Pz82ME8/Pz89MUEyRjBDMkMxTzQwRDBPNDFCP0BDMUAwRDhCM0IxRjBEMkI0QDNEPk8/OTBEMkMzQTFGMEQwRjdANE8/Pz8/OjJAMkIxTz8/Pz85MUAwQTNPPz8/Pz81MU8/Pz8/Pz8/Pz8/Pz8/Pz83ME8/Pz8/PzgwRDBBMEEzRDBPPz8/NjBEM0EzQzNCM0E0QDJPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzExTz8/NDNPPz8yNU8/PzhPPzw7Tz84P08/Nz9ATz83P0BPPzc/QE8/Nz9ATz83P08/ODxPPzw3Tz8/MDNPPz80ME8/Pz8/Pz8/Pz8/Pzg/T09PT09PRkc/R0k/RUo/RUo/RUs/REs/REs/REo/RUo/Rkg/SEY/T09PT09ITz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjBKMUoxSjFAMkYxQDJAMEUwQTNJM0kwRTNIMVBIMlBIMEFQRzFAUUc0RzNIM0gwQDNGMEA0RTZFNkUwQDRFMEA0RTBANUQwQDBAM0QwQjNEMUEzRDJAM0U1RjBAM0YwQDNGMUExRzBPNDBLMUoySTNJMU8/Pz8/PzMzTzowQ1NAVEIxRjBCMkFVQFBAMkAyRTBCMEBQRFBBUUJQQVJGMUFgcIBwYFFjUUFQYFFDUUAwU2N0YHhnX2hhVGMxUE8/Pz8/Pz8/MTFKMkg0SjBIMEFRRzBAUUkySTJQSDJQSDBBUEgxUGBHMEBRYEgwQVkwUGBQRzBAUGFQRjBBUGBWMUFgVzFAUGBQRzBBUGkwUHBgVjFAUGBQRjFAUGBQRjBAUGFYMEJQRzBCWDBBUEgwQVFHMEJZMkgwQFBgUEgzSDFKMVFJMVBHMUBQSDRJMUkxSjFEMEUxTz8/Pz8/Pz8wRDRAMU0xQzBPPz8+MVBAMEFfNDZPPz8+MUIxRjBEMUMyQDFAM0AxQDBPPz83MkIwQDFPPz8/Pz4wRDBPPz8/Pz8/MDJPPjZPPz8/NTBDOEFSMVFBMkJQQl8/Pz8yTzc7QDBPPz8yMEsyTz81MEMxTTBDMUYxQTlGOEEyQjJHMUMwRjBSQl8/Pz83MU8/Pz8/PTFCMU8wMEMzQTZPPz8wMUIxTz8/Pz8/MTBDMU8/Pz8/PzgwQzNCMU0wQTFAMUMxQTFPPzUwRDFEMkMwRjZPNTRANk8/MjBEMUQxRDdBUEAwQVlBMFdBUkFRQTJPPz8+MUIzQjFAVEJSQVYxU0BfPz83MFFAMUBSQjBBU0BSQDJAMEExQDZPPz8/Pz8/Pz8yMEMyQjJGMEI2QDFPOzBAMUAxTz8/NzFBNUIwQFRAWUA5Tz8/PzwwUEIwQFBDNEA1QDJGXz8/Pz8/Pz8/PzA2TTFBMkYwU0hfOzBEMkIzQTRCM0MxQzNDME80Nk87MEMzQjNCMUY2TTFDMUQwQTFJMEMxTzswQjRBMkYxQDRDMUIxTzY0QFBPPz8wMUMwTz8/Pz8/Pz8/Pz88MEMyQjJGN0MyRDNCMEBTMEFTSF0wQz9AQT9KQjhAUkBQQFFBOU8/Pz81MkExRjJANEIyQjJBUkFfPz8wMEMxTz81MU8/Pz83MkExTzYxQzRPPzoxQzBPPz8/Pz8yMUQyTz8/Pz8/PzwxSjNAMEQwTz8/PzUwRDRAMkMxRjBCMk8/PzgxTz8/Pz8/PzMxQjFPND9CMkMxRjBDMkMyQjRBMkY3QzFBMUkwQzFGNk8/MjBEMkIyRDJAM0Y2TzQ2Tz8/NzZGMUIzQTJBU0dQQzFPPz8/MDJIMUMxQzFGMEIyTzswRDBNMFFAMEFQQzFPNTNEMEMzTzYwRDBNMFNBWEIzQTNDNUEwRjFDMkEyTz8/NzJBMU8/Pz8/MzBEMEYyQTFPPz8/Pz8/Pzs2TzsxQzJDME0wRDBPPz8/PzoxQzBGMFFAMUBWMUMxRDBBMkExUEAwQV8/PzAwQzFPPzkyQDJPPz84NEcwRDFCMkY2RlFBM0MyRDJBNEE5RjBTQVpBMEY2QFBAMU1QYF8/Pzc4QjRBMUYwRDFEME8/Pz8/OjtAMEAzTz0wQzNBP0BGMUA0QjJBM0gzTz8/PzAxQzBPPz8/Pz8/NkY2QDRPPz8/Nk0wQjNEMEFSSF8/Pz4wRDFBNkE0QDJEMEAwUEIxUUE/TkFRRFFDUkxQQlZBUERQQTBBVkBSQl8/PzAxQjFPPzIwQzhPPz88MEAwRDBPND1PPz8wMUE/Q0AyQFJCXz8/Pz8zN0IyRjBBM08/Pz85MUsxTz8/Pz8/Pz8/MDFPPz8/Pz8yMEIyTz8/Pz8/MTBBM0YwQDRPPz8/PzMwQTVBMkIyQDFBMk8/PzcwQjlPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PTJPPDZPOThPNzxPMzxPMzxPMzxPMzxPNDtPNDpPNjhPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xMUsxSjJHMEIwRzFLMUkySTNJMEAwSTJJM0YwQTJIMEAxSDBBMEUwQTFAMEUwQTFAMEUwQTNFMEEzRTBBMkYwQTJGMEIxRjFBMUYxQTFGMUIwRjFLMUoxSjFKMkkzSTJJM0kzTzEwVE8xMkNQQlBPMDRBUkAwQ1wxQVBAM0BgUGFQTTJAUGBCUmJQYFBLMlFgcGBQYlJAUkg1UGZfSV8/PzswTzYwQ1BFMUJQQTBEMUJRRTFCUEcwQlBAMEQwQ1NCMEBRYlFFMENQRjJRRjBDUEAwRjJAUUQxQ1FEMkJRRDFDUUU1RTVAMEQ3RzNGMkBQRjFDUDBDMkNRQzFDU0ExQVFhUkE2QFFDMURRRDBDUUUwRFYxQVFGMUFRRjNBVjVAMEQxQ1BFMERQMEQ3RDZEMUJQQTBDMUNSQzFDUUw8QjVHNEU2RjNPNjJJM0c0RzRGNk8/PzsyTz8/Pz8/Pz8/Pz8/PjBKMUoxSjBLME8/Pz8/Pz8/OTFANEMxTTdDMU8/PzA/QTRCMkMxTz8/PzU/QEA0QjFPPz8/Pz8/Pz8/PzUxQjJEME8/Pz8/OjFCMkQwTz8/Pz8/PzY4QjFPMjBPPz8/MDBPOTBEMEAxTz8/NTFPODNBNEE0QTBAMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81MUQxTz8/Pz8/MUQxTz8/Pz8/NjFEMUMyQjRAMU8/Pz83MEQxQzJCNEEwTz8/Pz8/Pz8/Pz82MUQxRDFKMkIwTz8/Pz8/Pz8/Pz8/MzZPPz8/Pz8xMkIwTz8/Pz0xRDFEMUMyQjdPPz84ME8zMUM/RE8/Pz88NkA0QjJEMUQwTz8/OjFBP05PPz8/NT9AX0FPPz8/PTFEMU8/Pz8/Nz9IQTBPPz8/PzQxTz8/Pz8/Pz8/Pz8/Pz8/Pz80P0BAMkMxQDJCOkE/Rk8/PzIyQzJEME8/Pz8/Pz8zMUQxTz8/Pz8wMkIwRzFDMEBRQDJBWk8/Pz8/Pz8/Pz8/MUMwQVBBMENRMFAyTz88MEQwTTFDOEFTQ1FKUkBQQVBBMEEwTz8/PzMxQzBBUEE0QTBAMU8/Pz8/NzNBNEE0QTBAMU8/Pz86MEUxRDFPPz87MUI8QTNCMENRTFBAVEAwQDFPPzY/QUE0QTBAMkIxUUAwRFFEUUBQQVVDMUQwTz8yMUM0QTBAMUMzQTBBUkVRQ1FBVkEzQjFPPz86M0E/T0BBMEAxTz8/PDFDM0E7QTBAMU8/Pz8yMkIxQl9LQTBPOzNAOEYyQThBUUAwQ1JEUUNRS1JAVkYxQz9FTTJANkExQVBBP0lBMUQwTzkwQDdEM0A2QTNCMEBUQVRCU0JTQFBAUUA0QTFPND5BNUMwQDFDM0A4QFBgUU9QQFFAM0IzQDNBUkNTQFFAMUAyQTJHMUMzQTdCUkNRTFFAUEFQQTRBMEFTQF9LRzFEMUQxRDFEMUQxRDFEMUMzQTRBMkMwTz8yMkIwQFJBNFFEUURRRFFHUEBQQl9FQFRAUUIxRjJCMEYwQVNCUkBQQlJBYVBAU2FAUWByUWFSQ1JEUURRRFFCVEBXMUM2QDRANEA0QTBAMU8xMUMyQzNCM0IwTzwxQzNBP0xAMU8/Pz86MUQxRDJEMEUwTTBPOjBPMDJCMUFQQTBDUURRQ1JDUTFSQDBAPkEzQD9ETTBEMEYxQjJDMUBSQDBAX09CTz88MEIzQTBAM0MyQzJEMEQyQjNBPUAxSj1HUGJQYFZjcGRxYXpgW2FUYFJhUkNSQ1FCXzUxRTJDMkMyQzFEMUQyQT9BQTBPPzUwQj9EQVJBXU8/NjBDMkEwQTVBMVBAUUAwQlNCU0FfRE8/PzExQzNBNEEwQDFPPz82MUQyTz8/PzowRDJCNEAzQTBGMkA/SEFUQVpPPz83MEBSQFVAV0BTQVBgUUBSYVBAUWFSQGJSQVBAMEExTz8/Pz8wRDFEMkI0QD9BQTBPNDBUQFZAUGRRYFBgQFBgUWdRQFZBUUAwQFBBUEAxTTBEMkIzQjRAMk8/PzIxQzRANk8/MjZPMUQyQjFPPzgwTz8/PTFDNEA9QDFPPzY9RzFPNDBPPz8/Pz8yQT9ETz8/OTJBP0hBME8/Pzc2Tz8/Pz8/Pz8+MEQyQTZIME8/Pz4wQzRANEAwQjBCM0EwQDFPPzYxUEE0UUJRYFFDUkBTQDxBMEgxTzExTz8/Pz8zMEsyQjFPPz8/NDBKOkEwQDBPPzAxYFBAUWBRZFFjUEBfRkEwTz0wTz8/PTJKMkEzQTBAMU8/Pz8/PzAyQTpBME87MlJAUUIzQjRAN0AwTTNBMEgyQTZAMU8/Pz8/Pz8/Pz8/PDBCNkAxTz8/Pz8/Pz84MUI0QDZBME8/OjJPPz88MUI6QTBAMU8/Pz42RTFDUUM5Tz8/PzcxSTNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMwSzFJM0gzSDNIM0gzSDNIMkoxTzBDMkIyTz8/Pz8/ODFCMU8/Pz8/Pz8/Pz8/Pz8/NzBPPz8/Mz9ANEEzQzFAMEQzQD9AQzFPPz8/Pz8/Pz8/Pz8/Pz81MEIyQzFEMU88MUEzQTNPPz8+MUI4QFNBX0RDMU8/Pz8/NDFCMUMxTz8/Pz8/NjFPPz8/PzQxQjlBM08/Pz8/OjBDMU8/Pz88MUI/R0EzTz8/NzBDP09FQTNPPz8/Pz8/Pz85MEIzQT9PTUMwTzYwQjJPOzBDP0dBM0MwTz8/MjBDMkE0QTNDMU88P0VCMk8/PzswTz8/Pz8/Pz8/Pz8wMEE/QUEySjBDP0tAM08/MDFEME8xMUQzQTBANEQwTz8/PTBAMVBAMUBTQVBAUkNRQ1BBMEFRQjlDMU8/MDFDMEoxQzZBMUIxQTRCMUMxTz8/MzBEMUM4Qj9GQzFPPz88MUMyQDBBM0MxQDBDM0EyTz8/NDFAMEE/T09LQjFPPTFBP0dBMUIxQTJDMUAwQjJPPz83MkA1QFVAX0BAM08/Pz8/Pz8/PzQwRD9MQTNAMUAzQFRAUEEzQzFPPz8/NjFCOE8/Pz81MUI/QkJQQFBFUERTQVdPPzI2QDRDMEIxQjtAVUJQQFJCU0BTQDNPPz83MEQ4QTNKMUMyQzJDMkMyRDFEMEUwQT9PQkBSQ1FDUkJXQjJOMUIxQVFJVjFCP0dBNEEwQF9ANEIyQzFFME8wP0tAUkNRRFFDUkJYQTNDMUAwRDBAU09SME80MUA6QVRBUEExQFBCMkMxTz8/PzEwRDBBUTBBUGRQa1BnV0BUQTJPPzQwQTNANEIyQzJEME8/Pz86M0MwQFBDMkQxTjBDMUQwTzwwQzFDMUQxRDFEMUMyQDBBM0MxQDBDP0ZNMUIxTz8/MD9AQDNBM0MxQDFBM0EzTzYyRDBFMEYxRDFPPz8/PTBBOkRQYFBiUmNQYVJAX0BGM0E1QDdGMFNDUU9UUWJQQ1BhQFJgUUBRYVJCWEMxQz9PNDBBP0hDMU8/PzE2QVJEUEpSQ1FAUWBQYFBAU2JSYVBDUEIzQzRAPUFQQFJCXz8/Pz8/PzQwQDJAP09FQTJBNkAzQjFDP0RKMUA/T0JDMU8/NjBPMDBBOkBUQF9FQTNPMU8wM0E3Rj9PQkIyTz8zM0E3QTJBMFFDUUA1QDNAU0FQYFBCUmFQYHJhU2NSZFFhUEFQYVJDUE9TUENfODBBMUAwQD9GTz8/MDBAUkBSQF9CQTRBNEEwQVFBM0MxRDFPMDBPMTBAV0BUQTJGMEQyQjRANUA1QDRCM0MwTzswVEBRQTJNMEQzQDJAVEBfQEEzQjJEME80NkEyTzBBP09AQTNDMU88PUBSRFJDUkFSYFlgcVFhc1FiUUJTMUA/REMwQT5CPUFQQFFDUGRRYUJQZFBnUEJSQTFCP0RGMEI/QUEzRjFCM0EyQzFPPzwyQzJFMEExQj9PRkEyQzBPPTNBMUBbQGJQQFNiUWFxYHRhUmNQYVBBMEBQQDJAP0BCMU4xQzNBN0FST1hQQFBCVEBQQTNBMUAwQDNAP0BEME0xQDpHUUNfREAwQDJEMU8/OjZAUUNfRUEzTz8/NzBCNkFRRFdANEAwQDRBMkQxTz8/PTFAMEE7QDRBMU8/PzsyQzFDM0E/RUA0Tz8/OTBFMUM9QDRCMU8/Pz8xMUIyQjJPPz8/PzowY1JjUmBQQFJgcGBRYXCAcGBygXFicWBQYXBmVk8/Pz8/Pz8/PzQwQDFEMUAwQTRBM0MxTz8/Pz8/Pz8/Pz8wQTFAOEEzTz8/Pz82MEIwQTBAMUIwRTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NDFEMUQxTz8/Pz8/Pz8/Pz86MEUxRDFEMUQxTz8/Pz0wQTRBNEE0QTNPPz86MUUxTzU2QzFOMFBCUGBQQzFPPjBCN0EzQzFCMkE3QTNPPz8/PzMwQDRCMkQxTz8/PzoxRDFEMUQxRTBPPz80MEIwQTRBNEE0QTZAMk8/Pz81N0E0QTRANkIxTz8/PzU/TEQwTzs/T09KP0RMN0RWTjRDV040QlBgUGBUQDBOMkBQRGJVTzFGYVFAU04wQGBWYVBBUEBQTjBAV2FQQ1BNMEBVYHFgUUFQYFFMMEBQYFdgUEFQYFFNMVljUGBQRzRAMEBvUUM4T1RbT1NZT19VXz8/Pzg2TzcwQFZAUk8zMEBTRFFPMTBAMUFRRVBPMTJBUkBSYVFPMDJBUENRYlBPMDFBUUJTYVBPMUFRQlVgUU4yRVNiUU4yTFJNMktTTTFGUGNUTDFEXUoxRF9BRT9PQk8xMUQxRDFEMUQxRDFEMUQwTzIyQDBBMEFRQTBBUE8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8yMUYwTz4wRTBPPjBCMEBTTz06TzowQDJAMFJAMU89MUBRQzFPPTFBME8/MjBDMUIxTz8xQjJPPzExQTNPPjBBMU8/MTBPPzwxQDBPPzgwTz84Mk8/NzFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PjJAMEAzTzU3QDBPNDNAUDBQQFBPNTJAM0BQTzwzQDBPOzJPMzBBMEMxTzUwQjNPNzNDUDBPNzBANE8/PzgzQFJPNzNDUEAwTzQxRVBAUE80MUBQQFAxUU87MUUwRTBFME86MEUwRTBFMEQxRTBEMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NEoyTz8zMUY4QzBPPjJGMEc0Tz4yQzVJMkExTz4zQTJDMEIwQjdPNzBBMEAwQDRBM0BRQDxPNDFAMEAyQDBCMUA/RE8zM0BQQFJAMFBBMUAyQFJAMEFVQDBPNjFAMFFAUDNAUEAzQDRBVU82MkExUUFRQDBAN0AxUEIzTzcwUUAyQFBAMUAwQVFAUUAxQFBAMEEzTzUxQFJAMUJSRVJBUEAwUkBQQDBPNDBAOEFQQDFQQDFAUUAwQFFAMUExTzcwQDBBM0AwQDFAMEIxQDBANU84MkE0QjBAMUkxTz8/Pz8/Pz8/Pz8/Pz8/PjNPPz8/Pz8/Pz8/Pz8/Pz8/NDBNMUUyRDFEMkUyQzJEMkQwQVUyRDBGMEFTMUBQQzNTMVBEMEBQRDJFMFBFMFBEMEFQQzBBUEMwQVQwQFFEMUQxQFBDMUBUMUBQRDBGMEUyRjFFMU8/Pz8/Pz8/PzUwRTFHMEEwQjNKMU0wUEQxQVEwQDBCUUAxQVFEMEIyQFNBMkIyQVJCMVFDMUQyRDJUMEBRQjBBUGBSMEFRTDJEM0E0QjVAM0FZTzIwRjFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8+M08/OjBAMEIyQTNPPzQwQTBAMUM2QDBfPzIyQzBFMkIwQjBPOjNAMkIxQjBFMk8/OTBPPz83ME8/Pz8/Pz8/Pz85M08/Pzo0Tz8/NjBPPz8/Pz8/PzEwQDBFMEMyRDJEMkAwQjNEMU0xRTFFMEYxQDBCMUBRQzNEMUcwQzRDMkIzRDFFMUUxUDBCM0QxRTFFMUAwQzJPPz8/Pz8/Pz8/Pz8/PzsyQDJBOk83MkE0QTBBUUQxTzcwQj1ANEMwQVUxSDFBM0QxTTFAMEIzTz8/Pz8/Pz8xMEAyRjBPNzBAME86MUBQQ1FPOTBAUU8/Pz8/NDBKMUoxQDBIMEBRSDBRSTFAMEgzSDNIMEBgSTBAajBAUDBIMEBRSDBAUUgwQFJHMEBSRzRHMEBSRzJAUEYxQVFGMUBSRjBAMFBAUEYwQDBAUUYwQDFAMEoxSTJHMEAyRzRIM0kwQFkwQFBKMEAwSDBAMEowQFkwQFBKMEowQDBJMkoxSTFJMUswQDBJMU8/Pz8/Pz8/Pz8/Pz8/Pz8wMEoxSjFKMUoxSjFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz4wTzwwQDBCME86MEAwTz8/Pz87ME89MEAyTzcxQDZAME81MEAwTzwwQDBPPzUwTz8/PzkwQFFAMEMwQDFBMEEwQTBDME87MEBRQFpCMFFBUEIwQTBRTzcxQlFDVUAwUUFVQDBRTzQwQDBBUUBRRFFAUUAwUUJRQFBAUEBRQTBPPz8/Pz84MkwxRDBBVTFQRDJEMEBVMUUxVTFFMUQwQFBEMEBQRDBAUEQwQVQwQFFDMEBRQzBAYFBEMFBEMVBEMEBQRDBAUEQxUEQwQFBEMEBgRDBAVTBAUEQwQFBEMEBQRDFAVTFFMEYwTz8/Pz4wTz8/OTBIME8/MDJBUEEzQFNBMUAyTz4xQFFAM0NRQFFAMUA0TzwxQFNBUE1WTz8/Pz8/PzIwRTBEMUUxRTBQRTFVMVUxRTFFMUUxQDBDMFFEMVQyRTBAVTFQMEMwQFFDMEBQQzJAMEMyRDFVMVQwQFBFMUUxRTFFMUUxTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MzBPPzgxTz8/PzkwRTFPPzAwUEAyTz8wMEAwQVBAMFJAME88MEAxQDFBU086MUEwQDFBM08/NzBPOzRAMk8/MzNBME88M0EyQTJPOjNDMkAyTzoySDBPOzBAUUIxTz8xTz82ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OTBBMEBRQFAwTzQxQDFBUEBQME80M0FTTzYxQVJPNzJPOjBBME8/NTBPNzRAME83MEBUQFJPNDJAUE8/PzgwQDFAUE85M0BQQTBfNTRCUU8zMEAwQDFAUEFRTz8/Pz8/Pz8/PzIxTzMwRzBDMUYwQzBQRDBFMEUwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MDBGNU8/MDBCNUszRDBPNzFBNEE1RDdCMU80MUEzQFhEOEIwTzMzQDhDMUQ4QTNPMDFBM0AyQTVBMEAwQDhCMk8wQjJAN0A0QTBBMFJANUAxTzM1QFJAP0RPNzNAMkBQQFVBVkFTQDBAME8zMkAxQDJQQFVAUDJAMEBTQFVPNzNBUUBQQFAxQTBTQDBAUUFVTzUwQDFAM0FTQTBAUEAyQFAxUUMxTzUyQDZDMkAxQVBCMEEwQDBAME8yM0AxQDJEM0IwQDBFMEIwTz8/Pz8/Pz8/Pz8/Pz8/OjFCMU8/PzMwQDBPPz8/Pz8+MU8/Pz8/NjJDM0QxRTJDM0MwQFFDMUBVMUUyQzBQYFBEMVBDMEFQQzJEMkQwQVBEMEBQQzBBUEQyRDFEMEBRRDBAUEIyQFBDMEJTMEFQRDJDMkYwRTFFMkQxRjBEM08/Pz8/Pz8/Pz81MEMyRjJCMUFSM0I/SkJUQVNBMUMxQ1FCMUUxRDNCM0IxQlJBMEFQQzBBUUA5Ql1CUUowQFBCMUFQRTBFM0A3QjFGMEQ0Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MzBGMEAwQDBPPz8zM0ExTz8wMEAwQDRFNEIxTz0yQzJAMUMyTz80MEIwQjBJMkAwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz83MEUxTz8/Pz8/Pz8/Pz8/PDBFMkM0QjBAMU0wTz4xRDJDMUUwQDFFMEYxRDJDMEAxRDNCNEI0QjFAUEM0QjBAMU0wTz8/Pz8/Pz8/Pz8/PzYyQzJCMUAyTzszQjNBNkEzRDJDNkAxSDJPMzJDNUAxQDFEM0IwQDFFMUwxRDBPPz8/Pz8/OTBFMkBRTzIwQzFDME8yMERRQVNPMzBBMEFQTz8/Pz8/PzAwWjBAWjJKMEBZMEFQSDBAYFBIMFBwWTBBWTBBUEgxQFBIMEFQSDBBUEgyUEgwQFFIMEBRSDBAUUgwQVkySDFAUUcwQlBHMUBRRzBAUkcwQFFJMEBQSDFAMEgwQFwwSzBKMEsxTzcySTBAUEkwUEswWzBKMFsxSjFLME8/Pz8/Pz8/Pz8/Pz8/Pz8zMEswSzBLMUoxSjFKMUswTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzQwTz81MEswSzBKMUowSzBLMEwwSzBLMEswSzBMMEswSzFJMkowTz8/Pz8/Pz8wMEIyQDFPOTJAME86MkAwTzoyTz8/Pz87NUIwTzMzQTJBME8/Pz8/NDBPPz8/Pz80QjBDMEAwQzFDMUEwTzYyQDNAUDFAUUBXQFBBMEBRQVAxTzMyQDBTQDFAUEBSQVNAUUAwQVBBU08yM0BQQVBBUkVSQVJDUEFQQFFPPz8/PzoxRTFFMEYwUUQxUEQyRDFFMUQyRDBAUEQwQVBDMEBQRTFQRDBAVTFQRDFFMVBEMEBVMEBQRDBAUEMwQVBEMVBEMEFUMEBQRDBAUEQwQFBEMEFUMlQwUGBEMEBQRDBAUEQyRDFPPz8/Pz8/PzwwQTBGMEMwQDBAMUAwTz4yQFRBMEFQOEAwTz0zQ1FAMEJQQFBAUEBUQDFPOjFAUURRSFBgQFNAME8/Pz8/Pz83MEUxRDJDMEAxVDFAUzNDMkQwQDBAVTFEMEBQQzFAUEIyQVIyQDBDMEAxVTFVMVUxVTFQRDFVMVBEMkQxVTFNMUQxRDBAMUUxTz8/Pz8/Pz0wTDRAME89MEIwQjBAMk8/Pz8/PzQwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82ME8/Pz8/Pz8/PzBPPz8/ME8/Pz4wTz8/Pz8wTz8/Pz8/Pz8/ME8/Pz8/Pz8/PzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8wME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzEwTz8/Pz8/Pz8/MF8/Pz8/Pz8/PzBPPz8/Pz8/Pz8wXz8/Pz8/Pz8+MU8/Pz8/Pz8/PjFPPz8/Pz8/Pz8wXz8/Pz8/Pz8+MEBfPz8/Pz8/Pz4wQF8/Pz8/Pz8/PjBAbz8/Pz8/Pz8+MFCRUERQQFBBUkBSMEFTQDpBUEBQQFFBU0BRQTFBUEBQQFBAUEBQQFlAUUAxQVJBUkBRQVBAUEAyQFRAUDNAMEBXMEBQQGJSQH8+MkMxQjFAMEAyQTJAUEBQQFNAMkBSQzBCMkAyQVFAU0AzQVBFMk8/Pz0wRzJDMEAwQzJAUDBKMkwwQVBJMEAxRjFPPz8/NjBIOE88MUIwSTBHME8/Pz83MEkwQDBBUEAwSjBPMkowQDBPPz8/Pz0wUEBRTDBNMFFMMEAwTz8/Pz4xTDBRTzwxQDFLME8/Pz8/MUsyUUwwTjJMME8/Pz8/ME0wQDBcMU4wUEwwTz8/Pz8wMUo0TTFOM0owQDBPPz8/PDJLMEBQTTBAXDBANEkwQTBPPz8/OzBAMEszTDBAUE02STFAMEYwTz8/ODBJMUwwUU4wTTJAWzJAMEAwQzJAU08/PTFAMUsxSjBAMU0xTjRKMkAwQzVAME8/OzNOMEBQSjBAUU0xTjBBMUkwQFFAMEIxQVBAUU8/OzhKMUszTTBAXTNAMEozQD1PPzgzQFJCMEYxQFszTjBeMEBSSjBSQDJAM0AyQDFPPzYwQDhKMEwwQFAwSzFAUEwzTDBQQDBAMEQ3Tz83MEAwQFRLMUsxQFFLMk8wQDBLMVc1QFJBME8/MjBBM0BSSjBAWzFAUE4wUEwwQFBAMEowQVYwQDJBVE8/NDBBM0BSSDBBMEwxUE0xTTBAMEwxQFgxQFZIME88MkAyQjBHMUBbMk8wUE8wSzFAUEcxQFdJME86MEA3RjBBMEBbMUBQTjBdMUAwTDBAWTlFMU89MUAwQTBAUEAwQTBAMUIwQFsxQFBNMEBuMEAxSzFZNEBTRzBJMUgyQzBAMkBSQDBBMEAwRDBQTDBRTTJNMU0wQFoyQFREMkoxTDNAU0BQQzBAMEAwQDBAMUBcMk0wQFswQjJJMEAwUEswQFJAUEQxQDBKMEYwQzNBMEEwQFJBMEExRDFbNE0wSzJAMkkxQFFLNUYwQDBAMUUwSjFEMkEzQzBGMEBbMEAxTjBQSTBBNEkwQDFQRjZAMUUwQFdEME0wQjBAMUA0SDFAUEoxQFAwTTJIMEMwQFBKM0gyQDJGMEAwQFMwRTBQTzEwQDJCMUgwQFswQFJNMFFIMEMwQFBKMkszSDJJMF8yM0E1QDBBMEAyQFBKMUAwXTBAUUgwQzFAWjBAUEcyQDNAMEcyQTFEMF8yNEEwQTJBMEAwQDFLM0BRTDBQSzNAUEsySDdHMUIyQzFPMjVBMUExQzFAUEkwQDNNMGFLMEAySjBBUEUxQTBBUkgxUTBAMEQxTzMxQDBCMEEwRDBAMFBgSTBCMUwxQDBMMFAxSjBAUUIwQzFDMEgxQVRDMU8wMkExRDBHMVBJMEIwUE0wTDBAMkszQDBBMUIzSjFBUTFAMkAwQF8xNUBRQDBHMEAwUEkwQjBQSzBAMUoxQDJLMEBSQDFBMUE1RzNAMkQxTzI2SzJJMUAySzNKNUwxUEAwQDFBM00xQFBAUUQwQF8xMkIzSTBAUEgxQVJKMkBQQDBIMkFQTDBDMEAxQTRKMEBSQFRBMEBvMTVAUkkwWzRAWjJAUDFIMkBTSDFAUEMwQDNAMkowQVZCMU8wMkI1STFQSDRAWjJAYDFIMFNAUEozRTNNMEFXQTBQTTBGMUAxQDFIMFFHM0BQTjBgSjRMMkUxQDJLMkJQQFIxQDFOMEUwQDRJMUkwQDNMMEBQTDFAMUkzRjJNMkBSQFFBMEAxXz0wQjBFMEcwQjBPME8zME8wQjFGMEAwRDNDMUAwQDBAoWBAUGRRYFBgUEFQcWBAYFBkUGFTYEFhUGBQYFBgUGBAUmBQYHFgVWBwYHBQQGBRYFFiUWJSYHBQYFBwYVFgUGBQYFBgUWBQYVF0YFJiUDBQQVJjUWBQYEBhRTBDMEExTz8/Pz8/Pz0wUGBSQTBAMUEwQTBPPz8/Pz8/PjBQgVFAMEIwQDNAME8/Pz8/Pz88MEBQYFBAUEFQQDNAMEEyRDBJMU8/ODBPPz8/MFBwUUAyQVBAUUEzQDBAMkgxRTBAMEIwSjBEMUMwQjFFME87ME88MFCRUEBjUEBQQVJAUEExQFFAUEA7QFBAUEBQQlNAUUExQVBBUEFQQFBAUEBRQFRBUEAyU0FQQFBAUUFQQFBAMkBaQDBAVzBAUEBhU0B/Pz8/Pz8/PzswQj5COEBVQTRBMkExU0RSQlA0UDBAUGBXRFBBYVFAUmFAYHCBYECQoZBwXz8/Pz8/Pz8/Pz8/PzExQzBKMkIxQzFDMFBDMXBiUGBEMEcwRDBAMEIyRjBBMEIwSTBNMEBQQDFFMEAwQDBBMEIwRjJAMUMxQzBBMEAwRTBRQDNBMEIwUGBBUUAwQDBCMEAyQDBAMkBQQFFBUkA1QFNAMEExQDNAUTBGMUAwQGBQMUYyQFNCMEU0QFJAMEBRQDBBU0AxQjFQYlFBUkAwUHBBUUFQQFFAMEAwQFFHUUJUQVBBVUEyQFBAUEBQQDBCMEAwQFJAUGBRRjJCUkBQQTBCMEAwU0BSQDBBUEBQQVBAUUAxQDJBUGNVQFFgUGBBUGBAYDNOUGJQQlBDUUJRQFBgQVBAU0IyQFFBUGJQMEIxQFFEUEBQQDFAMEAwQlFBUUBRQGBQRlZAYVFgQlRAUWBQYVFgUGBAUEBRYEBiUWFQYFBhUGNRYVBjUEJRSVBAUkFQQ1BhUkEwQDBAUUVQcFJBUDJQSFBiUmJQQVFAUEFgcVBAUUFQQFBAUKBwYEBgcGBwUGBRYFBwYFFggHCAUHBSYFFgcGBQc2BxYFBwUHBQcWBRYHBgUHCAYIBgcGByYnFUYHBgUmBwYFBgcIBggFCAYHlgcWFwYFBggXBggXJgclBAUEBQYXBgUHFQYHBQYEBvPz8/Pz8/Pzk/QUAzQDFBUEAzUUExQTFAU0NRQ1JAUkRQMVBhUEBSYVRiUWBQQ1BAMWJQQFFhUEKhkG8/Pz8/Pz8/OjNANEA0QjFDMEIyUUAzUEAwQVBBM0EyQjJCMFJBMEQyQjBQQzBQQzBEMFQxQzBgUmBQoGFQYEJQQFBBUEBQQFFAMUBRQFE0QDVAUEBQQFBCUEBRQFFBMFBBUEFQQ1BAUEBQQVRCUDJTQVBAUEBRQVBAUEAyQFpAMEBXMEBQQGFQQFFBgFJBUEEyQFExQjRAMEA2QjFAUkBbQDFAUUBSQFJAU0AwQDNAMUBRQFAwQDBAUkBSQFJAMkBVQDNAMUYwQVBAYEBQQVBAcIBSQlA5QTNFMEAxRDJAUkBQMEAwUEBQQDFAMUBQMEBWQFJAMUAwQFRAVEAwQFFBUkBSQDJAVUAwUkBRRjBAUEBSQDBRQFChUEJTQFFBUkJRQFFAMEEwQFBAUEBQM0FQQFBAUUAwUEhQQVJBUUBQQVFAUEBgUEBQQ1BAUUAyUEFSQFBAUEBUQ1FAUUFQMFEwQTFAUGBDUDNQoHBgUGBwYIBUYXBQgGCRgGBwUHRgcWFyYIFwYHBgdmGAYHCAcIBggGCBYnCBYIFwYHFgUmCBYoBwgGCAYHZggWFwYnFggHKAcIFhcmBAYVBhgXCCYIBgcFBvPz8/Pz8/NjFCM0AxQzBCMUEwQFBDMEIxQDFBUTBBUUAwQFAxQVBDUEAwQGNAYFJAUGBRQVBAMEFiQGChga8/Pz8/Pz82MEMwQzBMMEBSMEBTMEMwQzBCMUMwWEBRMUFRMEFTQFJBU0CAcVBgMUFRQjNCMUFUM0E3QTJEM088MUIxQlJJM0E3RzFBU0EzRDFEMkQzQjFBUEMyRDFGMUwzRDFFMEM1QDBCMEQ0QjFBUEIwQVBEMEBQQzRDMk81MU80MkM1SjJCMkFSQTBAUEM0QTFCUkEwQVUwRTFPNTJPPz80MU0yQzRCNEMyRDJDNEMzQTBAUmBTQlJBM0MySjtBMU8/Pz8wNE8yNEMzQzJFMUQwQFFCMUBRQzJEM0I0QzJEM0k3Tz8/MTJEM0E3QDFBUEMyRDNDMEBRQzJEMkUxQzJEMUBRQjBCUUA1QDBCMUUwRDFBUUIyQjJAU0IxRTFCN0EyRjBEM0IwQ1BAMEBSYVBBMVFBMENSQDRKM0IwQ1RAVEA0QzFPNTNEMUM1TzMwTzQzTDNCMks3QTNEMUUxRTFCM0IwSTNDM08zNE87MUM0QTJBVEJSQjFLMk8/PTNCNEE/QDNCN0EyRDBAUEIyQFNBM0MyTz8/Pz8/PTBFMkUxTDJEMkIwQFBgcGBRQDBCUEIxQFFEMEUxRDJAUEE3Tz8/PzA0RDBEMEBRQzBBUUEyQFNBM0EwQDBAU0E0QzFCMUNRQDFAUUk3QzJCMkM0Tz8/PzIxQFFCNEEyQVJCMUM0TzMxRTNDMkQyRTFEM0I0RDFEM0o0TzMzTzI1QDBEVEBQQTBAMEBRQjBCVEBQQVNEWUA0QzJLMU8/Pz8/Pz8/Pz8/Pz8xMEE4QzJLMkAwQDZBNEcwQjRCM0QwRTJFMUwxRDNAMEA1QjFAUE8/Pz8/Pz8/Pz8/Pz8/Pz84MUMxTzpDME8zQTFAME8/PjFPOjVPOTFPPz8/Pz8/Pz8/Pz89MEEwTDBPPz8/Pz8/Pz8/NDBPPzAwQDBRQFBAMUBQM0BRTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzUxTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NTFCMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MEQwTz8/Pz8/MTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz4wQDZCMk80NUM1QzhBOUE9QVJCNkEwQDBKOUA1STRPPzM0Tz8/Pz8/Pz82MUQxRzFPPz8/Pz8/Pz8/Pz8/OjBEMUcxRDFPPz84Mk87MEEwTz8/MzBBMEAxTzQwQTFAMEAxTz83ME0yTjBAXDFGMEAwXTBEME8yMEMxQTBOMEMxQTBMMUAwQzFAME0xQzBBMU0wQDBDMEEwTjBDMk8zMEAyQDJPMDFAMEAwTzQxQzJDME80M0EwTTNBMEYxQzdPNzBKMUAxTzIzQTBGME4wQDBPNzBDMEAwSjBBMUQwQTBPMUMwQDBPMEAxQTBAME8wMEMxTzFDMEAxTzFBMEExQTBOMEExQDFBUE80RDBPMjFFME88MEMzQjFPNDBAMEAwQFBPPz8wME88MEAwTz89MU8/Pz8/PTBMM0sxQTBJNUkwQjJGMUAyQFFIMEAwQTBMM0owTz8/Pz8/Pz8xQTFGMEExQjBEMUE0QjFPMDJAMU82MUIwTz8/Pz8/Pz8/PzswRDBPODJIMU85ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8+P09FTD5OMkAyTzg2Tzo1Tz0wTz8/Pz8/Pz8/Pz8/Pz8/PzYxTz44TzA/QEQ/T09PT09ITzQ1Tz8/Pz8/Pz83ME8+MU8+MU89MU88Mk87NE87NU85Nk84M08/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjNPODFDME8/MzBAMEMyQFJPPDNCMEAwVU8/Pz8/Pz8/Pz8/Pz0wRDFDMkQwTz8/Pz8/OjFPPzg3Tz80MUBTRTNPNDNCMEFQQ1FCM08zNEE1UUBRQFJPMjBAUEBQMEpSQFAxTzUwQlMxXz8yM08/OzBPPz8/Pz8/Pz8/OjBFME86MEUwRDFDMEAwRTBFME8/Pz8/Pz8/OzBPPzgxQFFPNTBPNUAxTz8zNkBRQjFPPzAxQFJFUEBfPjJAUDBEUUBfPzIzRV8/MTpPPz81Mk80MEA3TzMwQDVAME8zMEExTzowQTBAMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYxTzcwTzEzTz83ME8/NDRBUkI0TzowQFJAUEBRQjBBME8/Pz8/Pz8/Pz8wQDBDMFFCMk8/Pz8/Pz8/Pz8/Pz81MkA1Tz8wNEE2QTBAM083MkEzRDBBMEFQTzYyQDRHUEFUTzgyQDFCUUIwQDBAMk8/NjNPPz8/Pz85ME86MEwwRTBFMUQxRDFEMEUwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/MzNPPzM7Tz0xQFlPPTFAUEFQYlFAME8+MkA9Tz8yME8/Pz8/PzswQDFAME8zMEExQDBBME81MEEwQDFPNDBBMUAwQTBPNTBBMEAxTz8/Pz8/Pz8/Pz8yRTFPPjJGNU86MkA0QDVAUU81MEAwQDBCM0A1QDBPPzAyQDBPPz8/Pz8/Pz8/Pz8/Pz4xTz85MEwwTz8wMEExQzRPPDBBU0I3Tzk2QDJBMkExTzowQjBAMkIwTz8/Pz8/Pz8/Pz86MEQwRjBEMUQwTz87MEUwRTBPPz8/Pz01QTBBMUgwQTJAMUAwQDFNMEAzQDFBNEkwQThAMUAwQDFDMEEyQDFAMEExQjBBNkMxRDBPOzBEMEYwRDBPPz0xQzBPPz8/Pz8zMUExRzBBMUAwQDlAMUQwQTBAMEMwQD1BMEExRjBBMUAwQDdJMEEwQDFBOEAwTz8/Pz8/Pz88M08/NzRDNE8/MDFDME8zNEEyRjNBOUAyQFNCNUExQzZDNUI0Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMk87MEEwTz8/OTBPOjBAMU8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMwQTBAME81MEExTzAxQzBOMEQxQzFEMUQyQzNCMEAxQzBAMEExQDBBMUEwRDFDMUFQMEAwQzFEMUQwQFQxRDFEMUUwRDBFMEUwQFQwRTBAUzBBVDFQM0FSQjJDMkMyRDBGMEQxQjNCM0IzQjJEMEAyQjJBMkEwQDFAMFBAMEJRMEAxRDFDMkQxRDFPMjBGMEQxRDFEMUIwQDFEMVAxUENfPzFMMU4xQDBHMEAyTzAzRTFBUUAwQTBFMkQwRzBSQzBDMEExTz8/Pz8xME88MEAwTzwxTz8/Pz8xMUMzRjBMMEAwQTBAMEEyQjJAMUAwQTBAMUExQDFAMEEzQzNBMEE0RDBBMEkwSDBPPz8/Pz4wTzEyTzYxQzNGME80MEwxQzJQQjBAUEE2Rl8/Pz84MEUwRTBEMEBQQTFCUUZfPz8/MTBMMUMyRDBCPVkwTz8/PzoxRDJBMFBCUEBWTz81ME8/Pz8/NjVPOTVAME83M0BUTzYxQlVPNDZAU080NUFSTzU1QFNPNzhPNzdPOTVDMU82MEBXTzE+TzE+TzE+Tz8/NTRANEI1QDBCMUEwQjRBMFFENEAwQDZCMUAwQTNDNUAwQDVDMUQwQDFCM0AwQDBAMkAwTzIxQDBPMzBHM08xM0czTzVGNEAwSjRANEI1QDBCMUUwRDBFMFUwTzA2Rl8wME8/ODBFME8wNkY9QTBGMEUwTz83MkQwRTBPNz1CMUQwRTBEMkQxTzgwQDBEMEUwRTBKP0NBMEYwRTBPPzU/T09ERz9GTDVBUUJWTDFCMkVVTzExQVBEU08xMUJRQ1NPMTFCUERTTzExR1RPMTFCUEJVTzFKU04xS1NOMUpUTTJFUEJWTDFCXkwwQF9DRz9PRU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MD9PT0ZAMkA/RFVKMEA2SVJMNUpQTzRLUE4zTFBONExeM0dQZF4zRFNkXjFQQFBDV2BcMUJRQ1dgWzJBUkJXYVkzS1RhUEc1T1BRRTZNVkI/T0hFMUJQQzBBOEBRSlEwQTFAMEExQDBRMVAwUTFQMFAwQF81MEE0STBBMEAxQTJAUUBQQVBPPz8/Pz8yOEIwTzI+TzA3QVVPN0NUTzZEVE81RVBBUk40SVNNM0VQY1NLNURRY1RKNENSZFhGM0RSZVhFMU9bQjFPX0BCX09ATz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82MEBTQTBBMUAwQTFAMEExQDBAN0MwQTBAMUEwQDBAUTBQQVFAUEBRQTBBMUAwQDNAUUFQQFBDUEFQQzBBPEBRQVBAUUBfPz8/Pz8/Pz8/Pz8/PzEyTz84MEAzQDFPPThDMU8+NEUyTz84MU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjZPPzBCO088MUA7Tz0xTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMwTz8/MjBKME8/NjBKMEsxTzowRzFPMDBPNjFBNEBRTTBCME81MEIyQDRPME82MEAxQTFBMkAwTTFPNjFCMEQxTjBPNzBCME81MEAwTzkwTzMyQDBPNjFAMEUwTzFBME80MEAwTzYwQDBAME80MEgwTTBBMUExTzIwRzFOMUQxTzMxQjBAME8/PzUwRzFPPzgwSTBPPzgwSjBPPzYwTz8/Pz8/Pz8/MzBGME8/PDBDMk8/OTBAMUIwQDFPPzw2Tz8+MUExQTBPPzwwQTBBME8/PTBAME8/PzMwTz8/MDFPPz8yMEAwQDBPPzgwQDFBMU8/OzFAMUEyQTBPPzY1QDBAMEAyTz82NEIwQDBAME8/NzRDMEAxTz83MEAyQjBAMEAwTz85MEBQQTFAME8/OjJDMk8/OjJAMEIwTz88MkIxTz88MkIxTz88M08/Pz8/PzcwTz8/MjFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz4yQjBPPz8/MDFDME0xSjFPPz8/Pz8/Pz8/Pz8/Pz8/Pzg1TDVPMDBAME4zQDBJMEExQVFJMkBUQDBFMUBRQVNBMEQ2QDBAMEAxRjRANUMwQDFCMEBVRDBAMEEwQDJAMEUyQDNAMEEwSTBCMEEwSTFDMUAwRTJDMEIwQDBEM0MwRDBPMjBPPz4wTz8wMUMyQzJDMkMyQzBGMEQwTzQxQzBPPzIxQzJDMkMwRDBHMEQwTz8/PjBEME8/MjBDMU8/Pz4xQzBPPzFIM0BWQjBGMkgxRDNBMEM0QzJCMEI2QzBIMEAzTzAwQDBCM0gzQzFKMUMwSzFGMUcxRjFPPz8/Pz8/PzQwTzkwQDJAMkAxQDBCMUQyTzAyTzNEMUgwRjNIMUMyRDBCMEAxQzBGMEMwQDFDM0IwQzFAMEMxSDBAMUMwSzFGMUMwSzBFME8/MTBCMkMwRDFPOjBEMk88MEEzTz8/Pz8/Pz8/Pz87ME8/NTVBMUIzRDBPPDJCNEEwTz82ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzwxQjBGME82OUIzQTFPNjZAMUAyRDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MTNAMU8zRDJLMkowQDJBVEEwTzoxQDNCMUBTTz8wM08/Pz8/Pz8/Pz8/MzBEMUAxQDJAME82MEAwQTBGMEEwTzQwTz8/Pz8/Pz8/NTBAMEQxTzYyTz8wTz8/Pz8/Pz8/PTFDMU83MUMxTzYwQDBCMEAwTzYwQDFBMEAwTz87NkAzQTFBM0IwQjBAMEAyQjBAMEAxRTBBMUM4QTBDMEA0QDBAUDFAUE4wSTBJMkIzQzJBMEEwQDFBMUM0QTBBMEEwQFJCMUgwQFBDME8yME84ME8/MDNPNzFPNTBPNzBPPz8/OzFPMjVPMjRPNTBPPz8/MDBDMUQwQDBCMEBRQjBAUEBSMlBCMEBQQFMwQFBDMUQwQDBDMUBSMEFQQzJCMkMxRTBAMFMwQFYwRDFEMEYxQjNDMkIyRDBPPzIxQzBAMEUwRjBEMEUxQzFDMkMxRDBPPz85MkQwRDBMMkswRDFFME8/NTFCM0IxTTFDMkIzQjNCMkMyRDJCMU87MUMwQDBFMEUwRDFDME8/Pz82MFBPOjBFMEQwQFBEMEUwRTFEMEQwRjBUMUUwRDBFMUQxRTBPMzBEMUQxSzFFMEUwRDBEMkA0QzBPPzMwTDBFMUQxRDBFMEUxRDFHMUswRTFEMEUxRDFEMUMwRjFEMUQxRDFEMUAwQTBAMU8/Pz8/Pz0wTz84NE8/MTZPPzQ1RjlPNjNJMEFQQlZPMDJFMkUxQVBAOEw/Q087Pk8/Pz8/Pz8/Pz8/Pz8/PzEzSTRPNzBANUYyQTBGM0AzQjRAWUBQMEEwQDpBVEFRQDFAMFBBV0AwQDdANkFQQDBAUUJWQDRPMTBAUkAwQFBAUEE/QEA0TjFDMUBfT09PPz8/Pz8/Pz8/Pz8/Pz8/OTBCMENSQDFAMEA3SDZBUEBTQVJAUEBRQDJANkQwQDBAUUFQMUFTQVZBOEQyQTNAOVlDUU9SWU9fXFhAM0EzQDZQQTVDVEFQQFFOUWBWR1FDUUNQQVBDUUI/SUA5RjNBNEE3QlJAUEBQQj9FQDNDMEAwQDJAU0FQMEAwQDBAX0VAMEBQQFMzQzBBM0AwQDBAUEAwQDBAMFJBMkAzQDFANEEwQFBAUzBAUUAwQTBBMkEwQDJAMEJTQDBEMkAwQTBAMEEyQDJAMEEwQjFAMkQyQDJAUEBURDRHMkMwQDBBMEIwQDJFMUAxQDFANEIyQDJDMEExQzBEMUMyRDVCMEA0QDFCM0MwQDJCMUMzSjBAMEAwQTBAUGFQQFRDMEcyQjBJMEMxQzFPMjFAMEIyQFBAMEBQYFBBNEIwQFFBM0YwQTNPPz81NEQxQDFAME4xQTFDNEAwTzIxQDBBNE87MEEwTz84MEFRMUAwRTBQRDBQQzBAUEIwQDBEMVBCMFAwRDBAUzBAMEUwRTBQQzBAUEIzQjBHMEAxQFAwQjBAUUMxQzBAVzBDMUQwRTBMMEUwSzFPNTBPNjNFMEswTz8/Pz8yMU8wM0AyTzBCMEAxQDBDME8/Pz85MVEwQVBAUEBQQzBFMEBQMVBAMUBQQDBAWUExQjVAUDFAU0A2QDBQQDFBOEBRQTJAUDBAMkAxQTBENEAwTz8/Pz0wQjFBMEUxSjBDMEE5QFBEUUIwRFFAUENQZVREUENSMEczQFFAU2FTQjNDUTFPMjJQYFJAMUIzTzoxUWFRRjVPNzFCUUAxTz8zNU8/Pz8/Pz8/Pz8/Pz8/PzBPNDJDUEBQMEcwQVFPNTBCUUBRQzJAVE83MlVEMEFSTzc4RTVPODVPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/MzJEUUAzQjFAXzc1WUNQTzcxUGFdQFBPNzBCUEFSQDRAU083MERTQjZPPTJPPz8/Pz8/Pz8/Pz8/Pz8/NjNAM0AzQFRPNzBAUmBTNEFSbzgwUIBwYVBCNENQYF83NVJBM0NQQF83MEFVQjRCXzoyQTJBOE8/Pz8/Pz8/Pz8/Pz8/PzgwWEA1QDJAME81M0BQQzRFUUJeM0BRYlhBUGBwYFBCUE4zU2FVR1BkUEkwQDBFUGCAcGBRYHdTYFdEMUBSQFFhUGJwgHCAYHBgUmBwUmBTSjhDUWNQRFBDUE80OUBQQDZPPz8/NzBHMVEwQGBQYFEwUjJCMUFQQGBRMEJRMEBWQjJDMEBQMFFAM0AyQTBANEExRDBBMUAwQzBJMEgwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz84ME8/PzQxTz8/Pz84ME0wTz80ME4wTz8yMU8wTz0wQjBPPz4wTzAyRDRPPzQwQDBBM0IwQDBPNzBPNDFBME84ME4wTz82MEAxTzAwTz8yTzEwTz4xQDBPMDFBME8zMU8zMEUxTzQwQTFEMEswRDNPMjBAMEAxSDBNM08xME0wQDBLMEAxTz8yME0wTz8zMUcwRTBPPzExTz8/MjBPPz8zMEswTz81Mk8/PzEyTjRPPTJOMEAzTzwyTjFAMEAwTzwxTzAyQDBPPz8wMU8/PzMwTz8wTzBPPzEwTzIwTz4wTzIwQDBPPzBPNDBPPDFPMTBPPjFPMjBCME88ME8+ME8yME82MUMzTzEwTzYwRTNPMjFPOzNPMjBPNTFEMkEwTzBPPjBBMU8/ODBIME8/OTFPPz8zMEMwTz8/ME8/PzgwTz8/MjFPPz81ME8/PzIwTz8/MjBPPz81ME8/PzIwTz8/MDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NTBPPz8/Pz8yNk8/Pz8/NzBMMU85ME8wTzBPPz8/Pz8/Pz8/PzwxRzNCMEwzTDVMMEA0SzBAMUAxSTdLMkBSSzNAUkAxRzJAVEkwQDFAMkg2QFsxQFJAMEowQTVIOEg0QVJBMkY7TDNAMU0xTz8/PzBPPz8/Pz8/Pz8/Pz8xMEMxTzkwRzBEMUMxRjBDMkMyQzJDMU8/PzcwQzFPNDBDMkMxTjdCNkYwQjVIMUIyQDBIMUI0SDpDMUIwQTdCMUIwQThBMkIwQTJANEEySTRANEAwRzJCM0kxRjBPPz8/NDFPMTNBME82MEQxRTBEMkI4QTJAMEYzQzFBM0MzQjhDMkMxQDBHMUQxRzBDMUwwQjBAMEQxRTBBMEAwRDFDMEEwQzFCMUQxRDBKM0IwRzBCM0owRDFPPzAxRDBPPzExSjBPMDBEMUQwQzFPPz8/Pz8/Pz8/Pz8/PzcwQzBPPzYwQTFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz86MUAwRTJPOjNAME8/OzZPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzkzQjNGMUEyRzNGNE8/OjBBNE8/OTNPPz8/Pz8/Pz8/PTBCMEQyQTNKMEEwQTFDMkEwQTBDMUMwRjBIMUUxTz8/Pz8/Pz8/MkQwQjBPMUcwTz4xTz8/Pz8/Pz8/PTJPPDBAME89ME84MEQwTz8+M0IyQTNAUEEwRDBEM0EyQDBAMUYwQDBTRDBBMUg3QFBAUEBRRTBMMUkwRDJAMEAxRzNHMUAwQTJEOEkwRjBFMUcyTzcwTzMwTzYwTzNDMU8xMEUxSzFPODFPPz80MEAxTzUwQTFPNDBCME80MU83MU83MEYxRTBEMEBQMEMyQjBAUUIzQzNCM0IyQzFAUTFBUzFUMUQxRTBAMUIyRDBPNDBEMUMxRDBFMEUwQDBDMkQwRjBEMEBQQjBAUDBPPzEwRDFDMkMzQjBAMEUxQzFDMkMwRzBNMUQxRDJEMEQyQzJDMkswRDJEMU89MUMxRDJCMkQwRjBEME0wRDFEMUQwTz8/Pz8/Pz4wQFBEMEUwQTBAMUIxTzBEMUwxQzBAUEQxQzJDMUQxRDFPMzBFMEQxRDFEMEUxRDFDMEAwQTFAMUoyQjNCNEAzQzJBMEAwQzBJMEUwRDFDMEAwRTBEMUMwQDBVMUQxQzBAUzBDMEBUMEUwTDFLMUQwRTFUMUAwQTBAUkE0QTRBNEEzTz8/Pz8/Pz84NEwwTz87MUsxSDZDMUQyTDFHNkI0TzAxQDFCP0lEMUE/T09PSEBeRF9PT0hPPz8/Pz8/Pz8/PzoxRjVPOTNAUjBAMEE1RzBCNUU8SDBDMEBSQDlKNUI0QzBAUEJRQDFAM0A5Qj1DMEA/QEY4RjFGN08/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NDBAMEBZQzZCMEUyQDdBUERXQFRBU0BfQEdQRFMxQDBDX09PT09PTT9ERlNBUkJSQTBBUkNRQTJRQTBBVEBRQjJANk0wQTNCUURQRFJBUUIzQz9BQTFPNDZANUI0QFAyQDZGWkEwQFRAUEMwQFJCMkAwQFAyQDFAMUAwQFFCUUAwQDJAUUQwQTFAMEMyQDBDMUAxQTFAMEIwQDBVQjdEMEEzQjFCMUMwQDBBNEIwQ1AyQzRCMEA3QzFDMEgzRDlAMEEwQDBFN0MxTDBAMEM2QVFAMUEwRjFBMEAxRDFCME8zQFAxUEBQRDBDMEEzTTBCMkQwQDBDMUoxQDBBMEFQQFBBMFBgUjBBWzFAMEIzQTNDMU8/PzFAMkQzQFBCMEoxQTBENk8wMEAwQzFAMEAxTzEwQDBDMEEwQDFPPzcwQFBCMEAxRDBUMEBQQjFAUEIwQDBFMFBDMkIxQFMwQDBcME85MEMxQzBAVTBFMFAwQjBAUUIwQFFDMFBEMEAwQzBQRDBAMEMxQzFFMEAwQjJPMjFAMEAzQDFAMkMyQTFCMEIyQDVEMUIxQDBEMUQxRDFPPzcxQjJBMUMwRDBCMEEwTzgxTz8/NjBPOTFRNUEwRzBUQGBBMFBiQFFAUEEzRTBAV0FQQFJAMUAwQFBAUUAwQDBBMkAwQDJAUEFSMkIwQDFAMEBQQTJAMEAyTz8/Pz81RzBBMUIxQzVIMkFUQjBAMEBiUWBRYUdQYVFDUEIwQVFKMFRAUUNTRVFCMk8xM0Y0QlBPODFAUEIyQDFBUWJQQDBPNjRGM0JRTz80Nk8/Pz8/Pz8/Pz8/Pz83MUcwTzQwQTRDM0FVTzQ0RjRCUk83MlBGMkJSTzoxRjJDUGBPOTFJNk8/NjVPPz8/Pz8/Pz8/Pz8/Pz86M0Q0QDJPODFRQFgwRFBPNzZDM0RQTzcwQVBBUEUxQ1FPODFEMEgxTzszTz8/Pz8/Pz8/Pz8/Pz8/PzY1RjRAMU83MUBUQTRAUEJQQDBPNTBCXEFTTzU2VUdQTzY1QTBCMUFTYF84OEYzTz8/Pz8/Pz8/Pz8/Pz8/ODJVQDNFUE82MEFQQlBAVENQYHBgUDJQTTFDUGFQZFNBUGJyUkAwTDBCUHCAcWVTQlBgUGBRYVJLMEFQRHCAYlJgUHFQYnBlVzVCUGFTYHNgUmGAcWBQTjZHUEBQMFBEU081OEEwU0Y/T0xEME85MVExUGBSQDBGMEBQQDBBUGIyUTVBMEcwVEBgQDBAU0MwQTRAMUE2QFRLMEYwRjBPPzAw==","A1":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzI0Tz8/OzVANUIxTz8/NTVBNkExTz88N0ExQDFBMkAwQDFBME8/PTFAMkAxQzZAMEAwTz88MEQxQDFCMFFAMUEyQDBPPzsxQDFBMUAyQDNBMFBBMEIwTz85MUE6QFJAMEBQMEIwQDNPPzUxQTBAMUA9QFVPPzg0QDFBMEBQQTBAMEBQQDJBUEIwUDBDMEAwTzkxQzRAVUBRQFFEMEFWRDFAME8yMEQxQDdAMkBQQFFCNUE0QFBAMEEwQVAyQTBAMEI1QjNAN0A1QDNEMEJTNUBZQTBAMUE1QDdBM0AyQFFGMUIwQVBCMkBWQVFAM0AyQDFAUUEzQDFRQVNAUDJDMUFUMFBCMEEyVEBQQFRAMFVCMEAzQDBAUUBQQFhAUEUwQzJBMkAyUEAyQVFAVUBRQDVAMkAxUkBQQlFAUDBAUEUxQTNFMkAwQjBAVEE0UEAwQFBAUUAxQVJAMkAxQDBAM0AwRDBBUUgzQTBAMEJTQDFAUUJRQDBAUDpAUUAxQFoxSTJDMUBSQDBAUUBQQVRAU0BRQFBAUEBRRDBMMUkyQDpAMENRQDBCVUBQNkIwQTBPOzFRQTBAMkJVQVFAUEAxQDJPPzYxQFFAMkBUQlBAUkBTQFBAUDJAMUgwSzFBUGBEPkRSQDBAUEBSQDJCMEQwQGBySzBEUDFAMEEwQzBAMEBRQFJBUUAwQFFAUEEwRDFDNFBLM0AwQFJAMEgyQFBBUkJSQVFGMEBQQDJAUU80MFAySDRAU0FWRzBAUUIxRTBKMEMwQFFIMkAxUDNAUUEwUDFGMEQzQjBBMEUwQDNCMko2QFRAMkgxQjBHMEQwQTJDM0FZMEAwQFBAUkAxQFBAMUwwQDNAMUYxQTBENEBZMFBAUEBSQFBAMEBQQDFMNEUyQjBAUEExQjBCMEkwQFJAVUBQQFBAWTJBMFBAMEQwQTBBMEAyQDFAMUAwQjFFMEAwUkFUQFBAMkUzQDBQMUAxQzBENkBSQDFBNEE2QVRAUUAwQFBANEE1QDBAMEAyQDBBMFBBMEEyUEBQQDJAV0BQQTVAUkBTQFlAMEAwQDBAMEBXQDVAUEJUQTRAMkI3QllAUEEwQTxANEBTQFFAMUAyQjxBUEFSQlVCMVAyQTBCUUBSQFNAMUAxQDJAM0BfQEI3QVNBVEVVQDFDPUBYRDVHVEAxRV9PT09JTz8/Pz8/Pz8/Pz8zMUgwQDJAUEUxQVFBUEBQQzFCUEJQcFBAMEFQRFBAUGCBcGA0VWJxaFFkXzAxQF8/PzwwTz8zMUcxRDJEMkQyRDBAYFBDMGBQRDBRYEIwQWFCMEBgUGBDMVBwQzBQYVMwYVBDMVBgQzBQQFQwQFBEMFFEMkQyRDBBUzBAUUQwTz8/Pz88MUIxRjFBMkYxQjNDM0IwTzQ4QjJDMU02Tz8yMEMxRjJBMU87OEMxQzFPPzkxQTJPPz8/PzoxU0BfPz84MUM4QzNBMkQ3QVJEUUNQQTBDUkBfOzJCME8/Pz8/Pz8/Pz8/PzYxSDZPPz8/PzoxQTJPPz8/Pz8/PzsxQjFPPz8/PzMxQjFGMUEyRjJANEMyQzBPPzMyTz8/PzEyQT9GTz8yMUIxRzBPPzc2Tz8/Pz8/Pz8/OTFCOUQ6QDVBM0MwTz8/PjFCMU8/OzJLME8/NTBDMUEzRzZPPz8/NTBEMEYxQzJCMU8yTz8/NTFPPz8zME8/Pz86Nk8/MjBDMU80MkAyTz8/Pz8/ODBBMUAxRDBCMUE2Tz8yMUMwQDBPPz88NkY2RjJBNEIyQzJDMEFQQTFWPUYxQzBGMkIzQjdBUEEwQF8/OTJAOUY2Tz8/MDFCMU8/MjBDMUYxQjhPPzIxQTJGMUIxQTNPPzozQTBPPzkyQjJDME8/PzAxQzRAMU8/MjFDMEY4QzFAVE0xU0BfPz8/Pz8/PTZPNDFDMUBQQjJDMEYxQzBPPz8/PzoxQjhBM0AyQDJGXzsxQTJNNk8/OTJCME80MUIxTzsyQTFPPz8/PzM5QTFCUkBTQDhDYVBhU0JTQFJCM0EzQzJDMkI0QTFBUEAxQlBCMlNCUkFfPzIxQjNDM0A3QFBNMEMxRjFDMEYwQzNCNEE4TzsxQjFCUUNSMEBQYHBiUGdEMkMzQTVAMUFQQTBDUkBWQVNAXz8/PjBANE8/PzAyQDJCMU8/PzIwQTNPPz87MU8/Pz8/Pz0xTz8+MEgwQTNPPz4wRDFPPz8xMkExQVNAVk8/Pz8/Pz8/Pz8/Pz8/PDBPOTJPNjVPNDZPNTNPODBPPz8/Pz8/Pz8/ODBOM0wzSThFO0M/T0RPPz8/Pz8/Pz8/Pz8/MzJAMEIwQDJFMEIwQFBEMEBQRDBAVTJEMUUzRDJFMUUxQzNDM0kwRjFGME8/NzJNMVFAUUEwQjBAMENVRDRQQlFBMFBAYYBQYVBBUEFQQFFhcWBzaVBoUzFQTz8/Pz8+MkwxSTFFMkQxRjBQRTFUMEBgRDBAYEQwQVQwUGBEMECAVDBQYEQxUEQwUEUxVTBQYEUwRjBQRDJEMUYwTz8/NjFCNEAzRDdPOzBDMU8/Pz8/Pz8/Pz8/NTFDM0E0QTFPPz8wMkEzQzBAYFFAUWFTQF8/Pz8/MzFDMEcwRDBQQTFAVkFSQV80MEMyQzhAUEEwRFBFUEJfOzFCMU8/Pzc9Tz8/PjBEMkIxQFJCXzQwQzJDMU8/Pz8/Pz8/NDBTQlFAMEFRYlFvOzhCM0MwRjZPPzkwRDFEMkMwTz8/MDBDMU8/MzJPPz8/Pz8/Pz8/PzEwQzFGMFBCMEBWMFBCMEBRQjFPPz8/Pz8/Pz8/NTBBMUM2Rl8/MjFDMkE0QzRAMU88MUsxSzBPPzA2Tz8/NzZHMUo2Tz85MEQwRjFRQl87MUIxRjFCMU8/MjBDM0EzQzFPPz8/Pz8/MUIxTz8/NzFDMEFSQVZAUDJCUWNfPz8+MUEzQzhGMkI4QzNBMkFQQ188Mk8/Pz84MEM0QTFGXz8yMUMwTTZNMUE0QDxCMUYwQzFPPzkxQjNCMUYxQzBPPzIwRDBPPzkxQTJBU0BfQjFEMEAwQzhGOFFDUEEwQVRAUEBUQVNBXTBDOkE0QTJAU0FQQzFBUUJfOzFCNEE0QTFGMVExQF89MEQxSzNPPz0xTzA2Tz8/NzBEME87MkIwRjNBMEczTz8/Pz4wQz9AQzFPNDBDM0E5QFJDUkNSQlhCM0AzTz85MUMwTz8/MDFDM0AzQjZAMU87MEQwTz8/Pz8/Pz8/MjZPNDBEMEFSQVFBNEEyRjFDME80MEMxQFBCMEBWMUE0QTJBUUJfNDJAM0MxQVBAMEFQQzFAU0FQQjJPPz8/PDBDP0ZPOzBDMkQ5QTJAMkI2SzBPPD9BMk8/PDJCM0MyTzMwTz84ME4wQjJPPz83MEIyTz8/NzBBM08/PzcxQDNPPz83Nk8/PzA2Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMkw0SjZJNkk2SjVKNE8/Pz8/Pz8/Pz8/Pz8/PTBFMkUwRjBGMUQyRDFFMUYxQzFAMEQyRDFEMkQyRDBAMEQwRjFFMkUxSzBUTzEyQ1BCUE8wNEFSQDBDXDFBUEAzQGBQYVBNMkBQYEJSYlBgUEsyUWBwYFBiUkBRQFg1UGZfSV8zMUUxRTBAUEQyQDBBMEBRYUEwQFBgUUIwUGFEMEBQMEIwQVBDMkAwQzNCMUBRQTBAUWFBMEJQQjBCUDBCM0IwQVBDMEBQYFMwQFFAMEEwQl9AQTBBUEMxRjBFMkQyTz8/Pz81MEYwTz8/OTFBMk8/PzcxQzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzsxSjJAMkRQQFNBME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xSjJANUAzQVAzQjVBM0IzQjFAMEszQTBAM0IxTz89M0E+QTNPPTFDOEBTQDFBMEA3QTZANUExTjNCMkMxTz89PUA0QzBPPzwxQjxBME8/MjNBP0VBMUUwTzA/QUFfRUBRQ1ZPND9ERjFCOUQxRDFEOUBeQDFGMkExTzQ5QjBPND9EQFRAU0E6QDNAVEMwQTZNM0E+RjJCMEMxQDFAM0gxTz8/MzBEMEYzQDhBMEEwQDZPMTFAP09CRFBAVkY/T0JBU0BSQVtCN08/MzBLMEI5TzsxQzBPMTFANk8/PzAxQjhAUUpQRFBKUUBeQTpPOzJBMU8xMUA/QEE4QlJCUGNSQjBPNDZQQVNDUURRR1AxQzZDMUAwQjJPPzkwRDNBOE80NkA0QTRBMkI2QjFPODJDMkMyQzJDMUk+QVNGUEJWQTBGMkE/TUBUT1BSQVBAVEFSQV80M0E0QTBPOzJBOkBQQTBGUkBSTz86MUM6QTJDME80NkcxQzZWQVBCMF0yQThGMEBbQlFBVkY2TjFENEE0QD9EQjBPNzBBX0FCME8+M0AyQVZAVEFSQDRBMUQxRDFEMEQ2QlJOVjBCO0MwTTJCMUFTQDFEMU8/PTJBMUIwRTBFME8wN0BRQTBAUGRQQVRBU0JSQlNAVkY2QTNAM0ExQF9CQDNDMkQwQjBUQlNEUUNSQVBgUkFRYUVRQF9PT0tBMEAxTzgwRDJCMUFSQ1JBUUEzRDBPNTFDO0AwTz81MEQyQjNCNE88NkAxQzhAX0VBME87MlBCUHRhcGFRYHJSQF8/MjZCUERSQlJCUEMxTzYyQjRAMUBRQDBPPzMxRDRANEA1QDBAMk8/NTNBP0JBME87MFBAMkdTYFFjUUBQMU8/MjBDMEQ9QDFPPzNQQlBlUmZRQFNBMkMwTTBEPkA0QjJPPz8/Pz8zMGFUY1FjUWRRYVFAM1BAMkBaMUQxQDJCP0VPPz8/Pz8xMEJfQEEyQzFPPjNBPkEwTzEzQTBNMGFRQFNiUGBRY1ZAMU8/MWBQQVNgUEBUYVBjUUBSQDlPPz8/PzMzQTBPOzZPPz8+M0EwTzJPPTZAME8yMkAyRjJCMkIxQjBJNk0yQDJGMEQwQDBFMkkzQTBPPzkzQTBPOzNQQV1GM0EwRjNBME8/Pz8/OjNBMEAxTz8/Pz8/Pz8xM0EwTz0zQzRPMzFPPz8/Pz83MEUxRTFFMUYwTzA/RE8/OTBDP08/PzA/QTJPPz8wPUEzTz8zPkEzTzs9QTNAMUE/QE87P0MwQDBENk80PUEySD1PPz8wMkIwTzsyQD9ARjBEN08/Pz8/MzZGMUIxQFRAXU8/MUA/S08/Mj1BUENWTzswRD5GVk8/Pz8/NzFEMUAwQTNAUUNdTz8xQDFAMUBUQV5PPzYxQDBANUEzTz85MEA/Q0EzTz8/Pz8/MTBBP0FGXz8/Pz8/Pz8/OTFCOEBUTl80MEMxQzFANkBQRVFDUEEwQVBGMkIwQDNPPz8/PzgyRDFPPzowQT9BQzFPPzAxQDZAUUNRQ1FBM0Y2QTBPMTBBMEFQQFFKUEEzRzFDNk8xMEEwQTNDMEUwRTBGME81MEEzTVZGNkAyTzAwQTBBUEBQRVFDVk8/NTJAM0FRQTNPNDFAM00wQTNAUUNTQFFDMUc9TTBBN0FYQT9BQzBBMEMzQjRBNUFQQFJCUEI0QTpBU08xMUA9QDFAMUA2QjBPNzBBM0BRRFNCUTFBUEM2QDFCUk0wQTNAUURRQ1A0Rz1ONEAzQFlANE8/NjFAM0FfRUYxQTJPMDJAMEAxQF9GPU40QD9ETzQzQDJDMUBSMU5RQTJGMENYRjJCOEAwQFJDMU8/MzNBMUAwQF9AQzFPNTBEN0MxQDdBM08/NzBAN0AxQVBGN0FTQDNPMEMxQFJCU0FQQFExQVZAM089MEMyQjZBV083MkAxQjhHMUM2TzQwUEBRQVRAUEFSQVBjUWNBX0VGNkYxQjRAMk8/MjNBP0BBNEE1QDlBMk8wQzRAMEBQQFFAUWBQQTVBM0IyRDBHMFBBUEFTQVBAUURSRFBFUUBQYFRAUEAxRDFDMUEyTTNBN0MxTz82MkIyRDFDMkE2QzFHMEE1QjpANEEzQzFPPzM2TzAwRDJBNkMxRzFBOU83MEQyQTBBNkAxUEBjVGBSYHBgUWF0YHFjUWBTQVgwQzFAU0MxQDRAVEFQQTNCM0MwTzA2QDRAMEE7QTNPOzZDMUAzQVBBMUFSM0IzQzBPMzFBMEE3QVBBM0MyQDBBM089M0IyQTNAWEQwTzUwQzlBP0hDMU4zUUNQQlFwYVBicGFRcFBiQVpBOEEwQTBCMU85MEQzQDZNMFFqUXNgc2BRYFBgUEJUQD5CME85MkE9TzswQTRBM083MU8zMUA9QzFPPzBNMU8+MkEwQTNGMFBAMEBQYFBiUGBxYFBDZkY3QjJGMEIyRjlCUkA2QDNAPkAzQTNDMU8+MkE2Tz87MkE2QzFPPzwyQTBBM0MxTzcyQT5BM08/MU84MEIwQTRBM00xUkFWQDJAUEAxQFBAWUEzTzQwQTNPPTJBMEEzQzFPPjJFMUQxRDFEMUMyQDFBM0A/QkMxQDBBM08/NTBCNkMxRDFAMEE0QTNGNk8+MEUyTz8/NTFEMUAwQTRDMkA0TzswQTRBOk81NEA/S00/R0YzQVNGM0FhUkcwQFJgUEFXMFNgUEFQRTBFYVBgQzFAMGlVT1FfNDJMMFFBUEkwQFFBYFBIMEBQQFFgUEcxQlFgUEcxRVFGMEFWRT9ASjFEMUQxRDFEMUUwQzJAMEEwQVBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzgwRjBAMk82MEAwQzFNNEBQQVBNMEFQYVBBME4wQTBBMUAwTzAzQFJAME0zUU8wMkBRQF8xMEAyQDBfMjFAUk8yMkAxTzEwQTJPMzJAUU8xNEBQTzQxTzY0TzIxQVBAXzMyQFFAME8xQTVPPTBFMEsxQFBAUTFGMUBQQFNCMEMwQFBjUEIwQzFAYkBQSDBDMUgwSTBCMUBQMEYwQjFSRjBDMFBAMEYwQzFAMEUwSzBNMEcxQFAyQzBCMkFSRjJAUWFVMEM1SjJLMUFQSjFBUEAwQzBEMFFMMFBPPzMwQjBEMUFQQDBCMEQxQ1BIMUBhUUkwQlBNMEQwTzowRDFFMF8/Pz8/PzUwQVBAUjBHNEoxRFBLMEBQTz82MFAwRDFAVDJUMVBDMEBRQzBAUEBTMEJTMEBhVDJTMEJTMEBgUEQwUEBTMUFTMEAwUGMxQGBDMEBQQFMwQGBUMEBQMEMzQzREME8/Pz89ME4wRjBGMEYwRjBPNjBGMEYwQDBFME8/Pz8/Pz8/Pz83MEUxRDFPPz8/NDBGME8/Pz8/Pz8/Pz89ME80NU8wMEA0QlBMMEBQMkBQQDBAVEYwQDBLME8/Pz8/Pz8/Pz8/Pz8zMFAyQFJAVEUyQFBAUUJRQlBAMUQwQDNCU0NSRTBAMUIwQFFAU08/Pz8/Pz87MEcwRjBGMk0wQFAwTDBRTTBPPzExQTJBUEBRQDBAMEAxUUBQYFBCYEBRQDBBUEAyUDBQYUFRQTFCMEQwSTBPMDBAMEYwRzBFMkQyRDJBMkFQQFFAMEAwSTBFMFUwUEMwQVBAMkBSNlZvMDBFME8/ODBDMUBQRDBUMEFRQDBCUEA1cGafNzBPMDBFNk8wMEQyQzBAUEIxQFFAPW8wME8/PzBFMFUwVDBQYEE1QDZWbzAwXzMwQjZPOTVJMEA0SjFBYFBKMVFgUEowUGJQSjBCUE8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8yMU43TzJAMEIxTjBAWE8zQFBxUE0yQDFCMkwyQFFBUU4yQDFCXzQxQFNPMTFAU08xMUBQQDBPMjZPMjBQQFBAME8yMFJPMzBBUU80MU81MkAwTzBAU0BQME8zQFJPMkExQDBPPz84MEAzUEcyQ1BIMERQQjBEMEBRQVBCMEQxQTBAME86MUFTMUUzRDBFMEAxSzBAMU85ME8xMEBQQzBEMkNQRzBRQFBgUEgwQFExTTBLMUNQRzBDUUswUDBMME8/OzBAUEBaMUBQQFUwQzBAUGBQRTBBMEAwQFBgUE0wTz8/Pz0xRTBFMEUwQDBDMFFDMFBDMU8/MFIyWDBBMUBQRzBGUEgwQV8/PjBWMFBFMFBEMEBgVDBAYFQwQVQwUGBEMVBEMFBwRDJUMFBgVDFQRDJUMlQwQVQwQGBEMEFUMEFUMEFUMEBQTz8/Pz4wRjBGMFBFMFYwVjBOME82MEUxRTFFMEBfPz8/Pz8/Pz8/PzQxRTFPPz8/Pz8/Pz8/Pz8/Pz8/ODFPNDFQM0gwQTNAMEBRQFNGMEIwQFEwQzBBMEAwRjBPPz8/Pz8/Pz8/Pz8+MEBRQFNGMEIyQDBBMlVFMkAwQVAwU0FRQDBFM0NRMEBQQTNHMEExTz8/Pz8/PTBOME83MU8/MDBPPzkwQFVDMUFRQFBgUEJRMUAyYUJRQVAxQFAyUEAwQDBCMEQxQTBNMk4wTzAxQjBIMkBVQzFBUEkwVTBFMEQwQVBBMUBSRlZ5ME8/PzYwRDFGMEMxRDJBNEhfPz8/MTBEMEBQQzBAUEQyRzZGaTBFME8/PzBVMEUwRDJCMUBgUUFUZpkwTz88P0lGMkNQQFBGMUVRRjFCUGFRRjBAMUBQYlBIN0kxQDFPOjJxYFBicGNQYFJAYEBRYlZBMEFQYFBhUEAwUTFBUUAwQVFAME8yNEIxQjBQQzRDMFFDNEMwRzBPPTBAME0wTTBOMEBRSjBQQFFDMEQ0Tz8/Pz85MEFQNE8/Pz8/MDBPPz8/PzgwTz8/Pz8/Pz8/Pz8/PzQxTzUwTzMyQTBOMEAwUEBfMkAwQDBHMUFQMUA2TzswRDBNMEQwTz8/PzcwTz8/NTFPPz8/Pz8/Pz8/PzcwQzFAM0M3QzBAMEEwQjBHMEEyQTBBMEEwQDBAMUUyQDBDMUkxSjFPPz4wQVIxQFBAMUExQzJPPzgwRDJEME8/PjFPPz8/MTNBME8wTz8/ME8/Pz81MU8/Pz8/PDBPMjJPPz8/Pz8/Pz8/Pz0wTzQxTzMwUU8xM0BeMUA0STNAMEBQQDBAU0MwTz8yMEQwRDBPPz8/OjFKME8/Pz8/Pz8/Pz8/PzgwTzo1QjBAM0A0QzFPPzoySTBEMUwwQDBPPzoxQzNCMUBQQjBAMU8/NzFDMEMzQzBPPzkyQjBAMUQwRDZPPzIxQzBPPz8xMUUwTzgwRTBAMUgwQTBSQDBGMEEwUUEwSTBAUEwyTTFPPDBSQDBGMEEwUEBQQDBGMEEwUEBQQDBJMEAwTz88MkwxUEwxUE0xTz8/Pz8/Pz8xM0AxRTJCMkEzQTRANEA0QFJAUEEzRTFANEAyRDJAME8/Pz8/PzUxTz8/Pz8/Pz8/Pz8/MDFPPz0yTzswQTBPPz8zMEEwQDFPNDBBMUAwQDFFMEExRDBFMUYyQDJAUEBRQTFPMEIwRDBAME8/MjBAM0BQQFFAMUBSQFJAUEJSQFBCUERQQFA5QTdPPz8/M0AwQDFAMEAyQDFANEIwQDJCMEcwQDBfPz81MEQwTz8/Pz8/MjBCMEQxQjFQQFJDMUIwQFBAYVBDMEQyUUQwQzBAMU8/Pz8/Pz8/PzQwQFBPMTBBNE8wQDJAME8wQDFAMEkwTz8/Pz8/Pz8/Pz8/PzEwQzFPNEA0QjBJMFAwQFJEMEI2QDZFMEowRT9ITz8/Pz8/Pz81MkAxTzU1TTFDMkAwTzEwTz8/Pz8/Pz8/Pz8/PzsxQDFANE0wQDJAUkBQTDxLMEA4QDBFOEc/SEgyQTFEMFgwTzgwTzBNMU8yMEIzTzE/WVVBUTNCNkI0SzRPPDNPOz9PREJSQDBCMkA2SjRLNEs0SjZPPz88NkgxRFBHMEAwRFBJMERQSTZIMURQRzBANk85P1BSQ1FAUUIzRFFGMEAwRFBJMERQSTFDUEo0XDJPPz41STZJNkk2STZJNko1Tz88NEo2STZJNkk2STZJNk85P0BCOkQ0SjVKNUo1SzZHOEY/QU8xNkk2STZKNEs0TDJPPzw/Q0oyTz8/PzMxTTJMMU8/Pz8/Pz8/Pz8/Pz8/Pz8/PzgxTDFBME80M0BQTzAyQVJAME82MU80Mk8/PTBEMEQwRzBDMkQwTz8/OjBPNjNPNDBAUEMxSzFBMUFQQTFKMkAxUGJAUEowQFBAZFFAUEswQFBCXzIyTz8/Pz8/PzQwRTFDMkIwRzBEMUMwQDBEMkIzQjBAMEQzTjBBMUAwQDdPMzBANUAwQDBAMUEwQDFBMEAxQTZAMUAwQDBBMUAwQTFAMEA9Tz8/Pz8/Pz8/Pz8/Pz8/MzFMMEExRTFPPzowQVBmTTNAUkEwTzMwTz8/PzUwQzBQTz8/Pz8/PzcxQDNAUE8xMUAzQTFMMUEwQDJAMVw0RlFAMEkwQDBAMlBCUDBAMEAxSjNBMU44Tz8zMEwwRTBEMUUxRDFPPz8/PzUwQDFAMEEwQTFAMEExQDBBMUAwUTFQMEEwTzUwQTBAMU80MEExQDBBMEMwQTBAMUEwQDFBMEAwQFEwUDBQRjVPMEEyQDFAMEAxTTBAM0AxQTRJMEE4QDFAMEAxRzBBMUAwQTFCMEE0RTFBMUcwQTFAMEA5QDFOMEA9TTBBMUAwQDdJMEEwQDFBOEAwTz8/Pz0yTzAwQzJBMU8yMEEwRTFCMkAwQzJANEAwQFFBMUBRQjJBM0ExTz8/Pz87Mk87MEEwTz8/OTBPOjBAMUUwQzBPPz8zMEEwQDFKMEEwQDBDMEExQDBBMEcwQTFPPzAwQDJCMEEwQTBAN0BYQFFAUEBQQDRAUTJAUDBQQTFAMU8zMEBRQzJDMEAwQlE1QjBAMEFQQTJAMEBVME8/PzAwQDBFMEYwRzBGMEBRQzJBMkAzRDBAUEMxUEMwUUMxRDBEMEAwRDJDMEE1QDJBMEBQNEAwQjFBMVNAMkEzQDBRQDFAMEAwQjBCME88MEkxQzFHMkMxQTBDNUAyQTBAVDBEMEUwUDBBMUBRQDVANUA1UEZfMDBPPzgwRTBPPj1BMEYwRTBPPzcyRDBFMEMzQjRCM0A9QjFEMEUwRDJEMU84MEAwRDBFMEQyST9DQTBGMEUwRTBPPj9DQVNGMEEwQlJIMEFQQVFIMERRRzBFUUYxRFJGMEFWRjBfQEUxQlBDMEE2QFBNUTBBMUAwQTFAMFExUDBRMVAwUDBAUzBBMEAxQTBAMUEwQDFBNEEwQTFAMEA1QFFAUEFRQFBBUUMwQ1BAUEAwQTFAMFExUDBRMVAwUDBBUEBRQFMwQTBAMEBRMFAxUTBQQVFAUEFQQTBBMUAwUDBBUEBRQVBAUEdQMEAxQTJAUUBQQVFKXz8/Pz8/NDBPPz8/MzFAMEEwTTNAUUUxQFJAUTBAMEUxQTFCMEE6TDBAMkExQDBDMEAwQFBGMUEwQDBAUjFAMFAxQDBAMkAxQDJAUUJRQzJBMEBQMFAwQFRANUBQQFFAMUQwQDBANEMwQFAxQDNBM0QwQDFEMEBQMEAxQDJCMEAwUEszQDFCMUIyQFBgSDBANEEzQTBAMEEwQFBKM0AwQlBCMEAwQzBJMEAwQTJAUEMwQzBGMEYySTBIMkAwQDBAMEgxTDFBMkAwQDFCME8wQFAxQTNPMzFAMEAwQDRPMjNAMEIwQFBPMDBBMkAwQTVOMEAzQzBBMEAwTjBAMFJDMkEwTjBCMEUyQDBNMEExSDBPMUAxTzkwQTBPOjFPPDBPPz89ME8/Pz8/Pz8/Pz8/Pz8/Pz8/OTBBVkIwQWBRMFBvPzkyUkBSMEIyYUBQbz82M0BXQzNAM0AyRTBBMUIyRjBHME8wTz4xTzFPME8/Pz0wQjBPPz8/Pz8/Pz8/PzUxTzgwTjNPNzFPPz8/Pz8/Pz8/Pz87ME4yRjBMNUAwTDBCMEJTSzBFNE8/Pz8/Pz8/Pz8/Pz85MEExQTBLMEMxQFRMMEIyQDBAME8yNE00QDRPPzAwQzpAM0BQQTNRMEJQYkBRYFNBXz8/Pz8yMU82MU8zME82ME82ME8/Pz8/Pz8/Pz8/MjFAME8zM08yMkBQQDFNMEAxUUBSQDBFM0EwQlJAMUAwRjRANUAwQzBPNzVDMk8/Pz8/PzQyTzcxQDBFMEAwQDBGMUEyRTFBUEcyUDBHMkIxQTBCUE8zM08/Pz8/PjFBMUBQMFIxQzBBMEBQQFIwRzBBMEEwTz8/PzIzQFA1QDFBUUBQQGBSQFBEUUBQQFFAUEFRQlFAUENQNEBTQDBBMEFQQDFBUUBQQFlAM0AwUEAwQFVCVEBWQTFAUTBAMVFAUEBQQFBAUEAwQDFBMFFAMEEwQDFAMkAwU0EwQDBANUAxQTFAU0FQYVRAMEA0RTBAMEBRQDBAMEAwQTJANEEwQjZAUUBRQFVAMkIyQDRAMEIwQDFAMEEyRDpAVkAwQDNCMEBYQjRBMkQxQDNAUEBQYEBQQFVCMEAwQzVAMkgwQTBBUEMxQDBBMUBQQFBAMEFgUzFXMEEzSTNBMUowQTFPOzBPPTBAMk82MEFQQFAyQlQzQTFCVDFEM0UwRTJPMTJBUERVQTNCMUAxQDBBU0BQQDBAMUUwQTFBMkFQQVNAMEIxQDFAUkFQMEFSSjJIMkYwQDJCM0MwQFBBMEEzQTFDNEEwQTBBMEBSQjFIMEBQQzBPMjBPODBPPzAzTzcxTz8/Pz8/Pz80ME8/Pz87ME8/PzEwQDBDMkIzQTBBUEMxQDBTMlMxUEIxUUIwQFBEMEAxUjBAUEQwRjFCM0IxTzQwUEIwQFAwRDBEME8/PzAwQVNAMFBDMUMwQDBQQzFDMEAxRDFEMUswQDFAVDBAUDBDMGFCMEBQRDBQMEMxQzFFMEAwRDBGMU8yMEEzQzJGMEMwRjBFME8/PzkyQzFQQjJEMUUwXz86MU8wM0A1RDFCMkBQM0BQQDJBME8/OTFCM0MyQzJCM0IzQjJDMU82MEgwQTJBUUBTMEAxQFBAMFBAUUQwUEAwUUFSRDFBVkgwQDBPPz8/PzgwTzEzQTFPMjBAMEExQjBLMEowTz8/Pz8/Pz8/Pz8/PzUwQDBQQDBPMkAwQVUwSzNBUkExTzBHM081Mk8/Pz8/Pz8/Pz8xMkYySDBAUEFSQzBANEQzQDJRQTBAMU0xRzFPPz8/Pz8/Pz8/Pz8/MDJAMFFDMEEzRTFHUUFSQjFBMEAyRFJCUEBSMUAwQDNAW0BVRDFDX09FTz8/Pz8yM0wxRTBCUjBCMUExQDJAMUAwQVBAMEAyQDBAUEFQMVVAOUBQY1BBVEBSQFVBW0NQQTJAUUJVQF9PS08wUDBAYVEwQDFBYUBQMFVAUUBQQlJAUEFQQFRAYFAwQFBAUkBQQDJAXDBPOjBAMEAwQTBAUkEwQVBCU0NRQDBAYFBhUGBwYHNgUWBRYEUwQFBgUIFgUUAwQVBwYkcwQDFhQDBBNEowQWBQQjFBUUsyUUIxQFBMM0UwTz8/Pz8/Pz0wSjBDUEAyQVBAWjBAUGJBMENcMGBSQjBBXTRDMV0zTz8/Pz8/Pz8/PzowQlBAMEBQQV0wYVRCXTBhVUFdMVJAMUBRTTJRQTNPMU8/Pz8/Pz8/PzIzQDFBUE0wUGBRMkBRYDBLMHBgUEAyQVBgTDJRQDFCXTFSQDJBXjNANE8/Pz8/Pz8/OjRANEAwSzJBMkJRQFBGMEFQYFVAUWBBVzBBUHBhUUhUMUJQcIBRYVBAUWBTQjBCUGBQYHCAdGBwUkUzQlBhUEFQQVJAMEQyQlFAUUFfS0MwQDBIMGAwQGBRQDBAMVBggDBAYDBBUUAxUEJQQVAwQDJAUEBQQDBAMUYzQDBPPzUxQFAwUkBRQzJAVEBSQjBAY1FBUkIwQVBAUUFQQFFDMEQxQDFPPz8/Pz8/NzBPPzwwRzFAMEgyQjBBYFBBMEIwQjRCMUMwUTBDMFBCMEAwQDJAMUMwQjBFMUMyRDFBM0BQQzFAMEAwQzFDM0AxQFBAUUAwQFBBUUMwQFBAUUAxU0BSQzBAMUUwQFFAU0EySDBAUEAwQjBCMFFPNEIwQTBAMEoxQTBAUEAyRDRAMUYyQVNAMEAwQTNAUEAxRjFAM0AyRTBAMEAySDBAMEMwQDBBMUYwTTBAMEMwQFIwQTBKMEQwQDBBMFFAUUIxSzBBMkE5TDBCMEMwQDFAM00wQjBFMUAyTTBAMEQwQTJAMU8xQDBBN08xQzFANE8wMEQwQjRAME0xQDFHMU8wQDBAMUcxTjFBMEkwTzBPMEwwTzEwSjBPMDBKME8wMEwwTjBPPjBPPz8/Pz8/Pz8/Pz8/PzAwU0FQQjBRQFEwQl8/OTZAUTFDUENTMU8/MDNBMUBRQDBGMkExSDJBM0YwQjBAM0AwSzJAME4xTDBPMDBPMDBPMDBPPz0wTzQwQzFPPz8/Pz8/Pz8/OjBAME4xRTBQTz8/Pz8/Pz8/Pz8/Pz8/NjBAUE80MUBQTzMwQDBAUDBPMjFBME80MU8/Pz8/Pz8/Pz8/PzYyTzMzQDBPMjJAMk8zOEwwRDVPPzAwUjFIUkBQYVNCUEEwQ1JBUEIyTz8/Pz87MU8/Pz89MEMxTz8/Pz8/Pz8/Pz87MU83MEAwTzEwQDJAMkMxSTNAMFBBUzBAUUkzQDJCMUBQQDBHMkoxQDNPPz8/Pz8/Pz8/MjFFMkg1QTFCMkgxQFJAME81MU8/Pz8/PzAwQDBBMEBSRDBBMUAwQFAxQDFIM0EwTz8/PzEwQVBAUEBSQFNAUDBBUkBRR1BhUUBQQVBAUUAwQVBAUEFSQFFBUEBSQFFAMEBQMEBQQDBVQFFEUDRAUEBRQDJBMEBQMUBQQDBAUUBQMEA1QTBQQDBCMUBUQFFANEBSQzFAM0AwQDFBM0E0QDBAUEBQQjBDUDFAUUAwQFNBMUA3QzFDMEIwRDNBMUAwQFNBUEBUQDBBMEI1QFBDMUIwQTBFMEAwQzBANENQNEYxQTNCMEAwQFIwQDFHMEMwQFBBUERQQjJCMEExQjBCMkIzRDBDMUQxQDBQQDBCUzFAMEQxQjNCMkUxQDBAMEAwRTBAM0IwTz8/NzBDME82M1JBUEBQQzNQQDBBUEBQQzFAUEIzRDJEMk8yMEAyQFJAUEBVQFBBMUAwQTBAMEExQlEyQDBAMUExQjBAMFBAUEBQQFBAMUExQzZBU0BVRTBBMEBZMEkwRDJAMEAyQDBEM0cxQDBBMkQ4STBGMEUxRzJPNzBKME85MEQwTzNDMU84MU80Mk84MU8/Pz8/Pz8/Pz8/NDBAVDBAUDBCMEBSQTBAUkIyQzJBMEFRQjJEMEAxQjFNMEMyQzFLMEAwQzFAYEIwQGAwTz8+MUIxQDBEMlBBMFBAUEIwQDBQSzFEMEUwRDJCMEYwQjBAUEMxQDBCMEBRQzBQRDBAMEMxQzBAVDFPMDFAMUA1QDRAUEA0QTFBMUI5RDFCM0IzRDFEMU8/NTBEMEBQQTZBMkMyQzBAUE82MUIxQDRBMkIwQDJAMEIzRTBFMEoxTz8/ODFSMEFQQjFRQDFAMEYxQjNDME81MEkxQFBgUEBSQFMwQFFAUkBRRTJAUUBQQFBFMUBRQDFSTz8/Pz8/MDFAMU8wQTBAM04zQDFBMkwwTz8/Pz8/Pz8/Pz8/Pz8yMEAxQDJPM0BRQFJJMEEyQFBAVUY1QjBCMEYyQDNPMTFPPz8/Pz8/Pz8+MUIzRDFBMEYwQFA0RDFAMUAxQTFAUEBQQFJDMkA0RzBLMk8/Pz8/Pz8/Pz8/PzowQVBAMkcwQDNBMVBBUEBTQzRBUUNQQVBAW0VRQjBAWUA7UEFXQTNBXz8/Pz8/Pz0zQzBDMEk0RDFAMEFTQjNAUEAyQDNDUGBSQTBBN0hUQDVAMFZBUEBfR0FUT1hfMFAxQlAwQDNQQDBhUEBTQDBDUEBQYFBAUUBQQFNBUEBSQDNSQFFCME8/NDVCMEAwQDFAUEJQQlBFUDFBUXCAUHJhcFFgUWFQQjFAUGBBYVJAUGCAcGAxVTFBMUMxQFFgMEowQVAxQDBAUmFKM0MxQVBPMzNPPz8/Pz8/NzFDMEowQlFAMEBQYVFKMEBQYEIyQWBMMGBQQjFBUG0yQjFBUG4wQDBCM04wRTJPPz8/Pz8/PzsxQzBAMU0wUUQxUG0zQTJBXTJTMEJdMEIwQjJOMUMwTz8/Pz8/Pz89MkMzTTFRQDJCUDBLMEBVQlFLMVRDUEAwSjRAMEBRYF00QDBAMk8/Pz8/Pz8/OjBQQDRCXDBCU0FRYDFXMEFQY1JAYIByUUUwQGBQkWJRQFFgUWBRRDBBUnFQYFBgUGCAY1BCMkJRYHNgcIBgUEczRFAyUkcxQTJBUEBRQz9ITzBgMFBgUGBQMFAwYlEwUDFBUEAwYDNUQDJBVEBSRDRCME8/MjJAMEAxQDBFM0BQMEBRRDJAUDFDVDRAMkFQRzBEMEAwQD","A0":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzExTz8/Pz8/Pz82NU8/Pz8/Pz81NEc4Tz8/Pz8/PzI4QztPPz8/Pz8/MDlCPEQwTz8/Pz8/MjFFOkE8RDFPPz8/Pzo/REY7QFJBMk8/Pz8/NTlPNzdCMkIxTz8/Pz84M0QyQDJDNEIyRjJAMkMwTz8/Pz82PkA1QzJEM0IyQDJPPz8/PzUxSDJCMUA5RzBAMkBQQTFPPz8/PzcxQzBCMEA2QTJAMEAxQTFCMkAwQDBBMkIwTz8/Pz81M0AwQDBFMUEyQDBCMEIwUkIyQDBAMEEwTz8/Pz85MEAxQDBAMEAwQDFDNUAzQDBAMFhAUDBAMEEwQzFAME8/Pz8+MEAxQzBAMkAwQDNAMUBQMEAxQF5AMEgwQDJPPz8/PDFAMEQxQDFAMkAxQFJDN0AxQFFAMUQxQjJAME8/Pz87MUQxQTJAMEAwUkAyQDVAUUMzQDNAMkAyQDBAMUAwQDBPPz8/NjJAMEEyQDFFNkA1QFBAUEE3QDNAMEEwQDBEMEAxTz8/PzQwRDNAMEAwQFBAMkAwUUMyQDFBUEMzQVRCMEAwQFFEMEAwQDBAMEAwTz8/PzFDMEA0QDFAMEAwQFJCMFFAMkAyQDVCUkQzQDBHMEAzTz8/MDBJMkI0QDFAMUAxQDNRQVJAMEAzRDBAMUFcSDFBME4wTzoyRDBBMEkxQDBAUUAxQDBBMUAyUEBYRjBDMEFaSzJEMEExQjFKNkczRDBBMUAwSTJAMUBQQTZBVEYyQDFAU0AxQDhAMFBAMEEwQzFAUUBQQDBAMkAwQDFJMUMxQzBDMkIwQjBAMEAwQDNBMEEwQDBAM0ExQzBBNEEwRTRAUUUxQDBVQFRCM0JQM0EyQjRAMEUwRTBAM0IxQFFAUEEwUEBQMEIwQTBAM0AwQTJAUEAwRTFKMkBQQFFHN0BQQFJBNEA1QDJBM0IwQDBDN0ExQDZAMEBQQDNAN0AxQDRAMkBQSTFDMEUwQ1BHOEFYQVBAUUAwQjNAOUQwRDBANEA2QDZCUkAwQTRAMFBAUUgwQVBAMEYwQDBQQVBGMUAyQlxBVUAxQDRCMUEwQDRAUkExQDZAM0BUQlJBMkBZRzBAUUFYM0BQQTBEMkAyUD9HQDJAUEBRQTFCNUEzQDdAV0AwQDNBNEAxQFAwUUAwRTFAUEBRSDBAUEBQRzBAMUFTQDZBU0BRQFBAUkIxQVdGMEE3QTFAVUIyQDlAMkFQMEAxQjBAMEJRSDBRQFAwQjBBMEEyQFBBUDBCMkJSQFFAUUBSQTFAV0AyQTBAMkIwVEExQVVAMUFRQFFCMEFUQFMyQTBBM0czQDBHM0JSQDVBUEBRQ15AUEI6QTlBVEFRQFJAU0AwVEFQMEAwSjBAUEMwQDRJMUAwQFBBUTBAMEIyQFBBUUBQQDBAMEEyQ1BAUEBRMUBQQFBAVEE2QFAwUDBVQVJBUUAxQFFAMUBRMEEwQDBJM0AzQDBOMkIwQDBAMEI0QVBANUAyQFFAUEJQMkFRQFJAUUA1Q1FAUTJAM0FRQTJBMUAyQzBJMEAwUUAwQjBNMkAxQTBAMEEyQlFAUEAwUkBQQFJAMUAwUEBSQVBAUTFANEAyQTBBUEBRMVRDUEBRQTBBMUAxTzEwQFBAMU8zMUBQQjBAMUA0QFAxQFdAM0BRQFFAUUAxQFNAM0AwQTNAUkBQMUAwQDFAMFFBMEIxQDNPMTBAMUAwTzIyRDBAMEIwUEBRQjNAUEAyQFBFUUJQMVBAUEFTQDFAUEBSQFA5QVAyQjFAMU82M08yMkUwQjRAMkAzQFBBMEAwQFBCUkBQQVExQFVAU0AzQFFAMFNAMFJEMEEyTzUwQDBAUU8wNkIwQTBBUEBTQDJAMFAzRFBAUEBQMkAxQVNBUUAxUEBSQFBAUEBUQFJBMEQyQTBPNDJPNDJDMEE1QDFBNUIwQDFAUEBQQFAwUUAwQjBAUkBRQFNAOEAyQDFAMkwzTDRPPzBBUUBQN0AwQDNBU0BRQVAyQ1JBUDFQQTJBU0AwQFBAMEQwTz0wTz8wMkFQQFJAMkAxQDFCUEFRQFFAU0AzUUBQQFBAUEBUQFNAMkJSMU8/Pz8yMEAxQFJDMEBQQjBAVEAxQ1BAUDFVQFAwQFBAMFAxQFBAUUBSQDBAMEMzTz87ME8xNkIxQDNBMEBRQFAwUkFQQFBAUEBQQDBAMEEyUUAxQDJAUUAxQDBQQFFCMEAxSjFPOTBEMUBQYFBLMEEzQFAwQDRBMEAyQFBAUkBQQVBAUEBQMEBRQTBAMEAxQFBANUA2RDFJMUBQYVBAUU84MUBRYVNDMEIwQTBAM0IxQTFAM0BSQFBBUUAxQFBBMUExQ1AwQFNAMkMxQjFAMUYwQVBiUEBTTzgxRFBBUDNBMUAyQDBFMEAxQDJAMkFQQlAxQFBAVEAyQVBAVEMwSTBAMEAxQTFAMEBQYkFQQFBPOTVAMVdBMUwwQjJAM0BQMlRDVUBQMEBVTDVAMEA0QlRPOTZAOUExTzdAMFFBUEBRQDBEUEA1QFRLMEI0QDBBMkBTTz4zRTVAMk4zQDNBUEBQMEBRQDVSQDNAUDBAME02QTFAMEBSTz85MUBQMFBAU08wMFdAUEBQMEBRMFJBUDBQMkAwQFJAME4zQDBAMEAxQjJPPjJIM0BTTzAzQFBAMEBSQDJANEBUQDBAMUBRTzNAMEEwQDhPODFNM0BQQDJPMDJCM0BTQFNAUEBSQjVPMTRBMEAwQjBPMzBFMEI1RTFAUEBSQDFPMTFBM0BWQDBQQVFAUUAzQFAwTzMwQTNAME83MEY2RTBAMEAxQFVPMDFAO0A2QFFBMFNPNDBANkBTTzEwQDVBOEEwQDZAUUAwTzAyQDBBV0BTQFJAVUAwTzQwQDFAMEA1RTBMMEA4SDBANUBSQDBPMDhAUEBQMEAzVUBQQTBBME8yMEAwQDBAMEAxQFNHMkkwQDFCMUAwSDBAOEAwTzVAUEJQQFBBMVFBMUJQQTBAMU8zMEIwQDJAM0o0QTlDMEgwQDBAMEA1TzAyQVBAMUFQQjRVQjRPMTBAMEIzQDBAUEkwRDJEMUAyQjNGMEAwQDBBMk8xMkBQQDJBWEEwQVVBXzExQDJBMEAwQFBAUEAyRDBDMEowQDJAVUExRTBFMkExRzVAVUBQQFBAM0JQQFBBNU8zQDFBNkAxRDBCMU0xQFBAUEEwQDBBM0ExRTNFMUEyQjBUQlNAVUFRQDdIOUAwUEAxQDFBMkcxSjlCMUI3RDdFMUI3QlJAXUBRQDNBNUIyQjFAMkAxQDFAMkIxRTFAOEAwQFNBUDRANEI+QDlDX0MxUUEwQTZCN0ExQDFBMkA0RTBBMUA3QDFFU0I1QzBEV0E5QF9DMEBfRUAxQTFBMUI/QFZBMEBQQVBHV0BWQzJAUUBQQTFAM0FTQVVEXkJWQzBBMEAwQTBAW0ExQ1xDUkNVQFFFOkAyRT5EW0ZTQzFCMUIwQFRAM0A7QlBBNUhQQj9DNEI0QVhIX0REMUAwQDFBUkBfQUQxQFtCUkI1QDVEP0hIVENfQkJRQVJDMUJTQVRFM0JTQDFAU0I5Qz9BQTpFVkRbQzVCN0hSQzlDO0BTQz9FQT9IRVNDWENXR19GQDBNO0lfSkA9Q1NBX0xBX0JGP0dDX09GQVFIWkEzR1JBUU1eTzIzQjZCUE9fX19XX09PT09PT09JTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81M08xMEAwQTBAUEBRQVFLMkAwU0BRQlBAMlkwQDBFUkBQQFBBUWBRQjBAMFBAUUFQR1FAUWBxgHJgUEA6WmZzb1FSal8wMUBfPz88ME8/MzFPOTJIM0g0RzFBUEY0RzRIMEJQRzNQRjBBUGFGMENRRTBCUUcwUEBQRzFAYHBgRzBgUGBRRTFQYFJFMFFgcFBGMEBgUWFFMEFQYFAwRTRRRjBQYVFGNGBFMEBgUWBWMENQRzJRRjBBUWFGM1BGMEBQQVBHMEBQYFcwQlkwUEFQRzNHMUAwUEkzRjNHNUcxQlcwQFJHMUNWMEBSSDBPPz8/Pz80MEIyTz8wMEc2Tz8/MDBDMUY2RjFBMk8/Pz81MkIwTz8/Pz8/PzJAMkYyQDJPMk8/NTBEMEMxRjJBMUY2TzQwRDBPPz8wMEQzQjBGMUIxRjBEME8/Pz81MkI3Tz8/Pz8zMUIxTz8/Pz8/PzYwRDBPPzkwRDJCOkMxQzRBM0E1QDJGMUEyTz8/Pz0wRDFDME8/Pz8/PzE2RjlANUA0QzBPPz8/Pz80MU8xQzBPPz8/Pz8xMUI4TTFBOkMzQzRAMkMzQjNCMU8/OTBEMUMxTTFQQDBBXz8/Pz8/Pz8/MjBEMkMwTz85MUIxRjFDME0yQjBPPz8+MUIxRjFCOkIxQVNAWUExTz8/MDFDMkMwQlFDU0FTSF8/PzcwRDBGMUIxTz8/PzUwRDBGMEMxTz85OUExTz8/NzJBMU0yQTFANEAwRDNBOEYxQzJCM0MyQzNBNEExRjZGMUMwQlFBXzQyQT9GQFFAMUBRQzdPPzAwQDJBNEExTz8/NzFQQTBAUUM/RUYwRDBPPzkxQzBGMUMwTTJCM0ExTz8/NzFCMUYwQzFPPz8/PDJCMkIxRjZGMEMxTTFCMU8/Pz43QFdCMEhTQF1PPz8xMEUwSzZANEA/QEExTz8/MDJANUI/RUJRQV8/Pz4yQjBPPzkxQjRBMU8/MjFDMUQwRjFSMEBQMEQxU0FTQVJBM0MwTz8/MDFCMUYyUUNTRFBIXz8/PjFCMUYxQjFPMk8/Pz8/Pz8/Pz8/Pz8/Pz8/MjFCMUYyQDRCMkMxTTFDM0ExTzQxQjFGMkA5TTBEMEY2TTFDME8/MjBEM0ExRjZGNkJRQV8/Pz8xTz8/Pz8+Nk8/Pz8/PzgwRDBPPz8/PzMxQTRCM0E1QDRDM0A/QEYwRDJDME8/PzcxQzBPPz8/PDZPPzk/QzdBUEEwRFBIVkJQRVFBUEBUQVJDUEAxTl8/PzAyQjBPPz8/Pz8/PzQxQzJDME8/Pz8/Pz8/Pz8+MEQwTz0yTz8/PzAxQjFPPz8/Pz8/Pz85MEQzQT9IQTlAUEEwQVBEMEYwRDBPOzBEM0E4TTdEMkIxRjBDMUYwRDBPPz83MUIxTz8/Pz8/Pz8/PzcxQj9BQjFAMEQ5QTRAMkYxQzFEOEQwTz8yMUMxRDJCMkMxTz8/Pz8/Pz8/Pz8/PzYwTz8/Pz0xQTJGMEMyQzFPNDBEME80MUI/QEMxQDBEOEIzQjFGMEQyQjRAM0Q+Tz85MEQyQzNBM0MyQzNBOUA0Tz8/Pz86MkAyQjFPPz8/PzkxQDBBM08/Pz8/PzUxTz8/Pz8/Pz8/Pz8/Pz8/PzcwTz8/Pz8/ODBEMEEwQTNEME8/Pz82MEQzQTNDM0IzQTRAMk8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MTFPPz80M08/PzI1Tz8/OE8/PDtPPzg/Tz83P0BPPzc/QE8/Nz9ATz83P0BPPzc/Tz84PE8/PDdPPz8wM08/PzQwTz8/Pz8/Pz8/Pz8/OD9PT09PT09GRz9HST9FSj9FSj9FSz9ESz9ESz9ESj9FSj9GSD9IRj9PT09PT0hPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82MEoxSjFKMUAyRjFAMkAwRTBBM0kzSTBFM0gxUEgyUEgwQVBHMUBRRzRHM0gzSDBAM0YwQDRFNkU2RTBANEUwQDRFMEA1RDBAMEAzRDBCM0QxQTNEMkAzRTVGMEAzRjBAM0YxQTFHME80MEsxSjJJM0kxTz8/Pz8/MzNPOjBDUEBRQFRCMUYwQjFCUEBQQVBAUEAyQDJFMEIwRFBjUUJQQVJGMUFgcIBwYFFjUUFQYFFDUUAwU2N0YHhnX2hhVGMxUE8/Pz8/Pz8/MTFKMkg0SjBIMEFRRzBAUUkySTJQSDJQSDBBUEgxUGBHMEBRYEgwQVkwUGBQRzBAUGFQRjBBUGBWMUFgVzFAUGBQRzBBUGkwUHBgVjFAUGBQRjFAUGBQRjBAUGFYMEJQRzBCWDBBUEgwQVFHMEJZMkgwQFBgUEgzSDFKMVFJMVBHMUBQSDRJMUkxSjFEMEUxTz8/Pz8/Pz8wRDRAMU0xQzBPPz8+MVBAMEFfNDZPPz8+MUIxRjBEMUMyQDFAM0AxQDBPPz83MkIwQDFPPz8/Pz4wRDBPPz8/Pz8/MDJPPjZPPz8/NTBDOEFSMVFBMkJQQl8/Pz8yTzc7QDBPPz8yMEsyTz81MEMxTTBDMUYxQTlGOEEyQjJHMUMwRjBSQl8/Pz83MU8/Pz8/PTFCMU8wMEMzQTZPPz8wMUIxTz8/Pz8/MTBDMU8/Pz8/PzgwQzNCMU0wQTFAMUMxQTFPPzUwRDFEMkMwRjZPNTRANk8/MjBEMUQxRDdBUEAwQVlBMFdBUkFRQTJPPz8+MUIzQjFAVEJSQVYxU0BfPz83MFFAMUBSQjBBU0BSQDJAMEExQDZPPz8/Pz8/Pz8yMEMyQjJGMEI2QDFPOzBAMUAxTz8/NzFBNUIwQFRAWUA5Tz8/PzwwUEIwQFBDNEA1QDJGXz8/Pz8/Pz8/PzA2TTFBMkYwU0hfOzBEMkIzQTRCM0MxQzNDME80Nk87MEMzQjNCMUY2TTFDMUQwQTFJMEMxTzswQjRBMkYxQDRDMUIxTzY0QFBPPz8wMUMwTz8/Pz8/Pz8/Pz88MEMyQjJGN0MyRDNCMEBTMEFTSF0wQz9AQT9KQjhAUkBQQFFBOU8/Pz81MkExRjJANEIyQjJBUkFfPz8wMEMxTz81MU8/Pz83MkExTzYxQzRPPzoxQzBPPz8/Pz8yMUQyTz8/Pz8/PzwxSjNAMEQwTz8/PzUwRDRAMkMxRjBCMk8/PzgxTz8/Pz8/PzMxQjFPND9CMkMxRjBDMkMyQjRBMkY3QzFBMUkwQzFGNk8/MjBEMkIyRDJAM0Y2TzQ2Tz8/NzZGMUIzQTJBU0dQQzFPPz8/MDJIMUMxQzFGMEIyTzswRDBNMFFAMEFQQzFPNTNEMEMzTzYwRDBNMFNBWEIzQTNDNUEwRjFDMkEyTz8/NzJBMU8/Pz8/MzBEMEYyQTFPPz8/Pz8/Pzs2TzsxQzJDME0wRDBPPz8/PzoxQzBGMFFAMUBWMUMxRDBBMkExUEAwQV8/PzAwQzFPPzkyQDJPPz84NEcwRDFCMkY2RlFBM0MyRDJBNEE5RjBTQVpBMEY2QFBAMU1QYF8/Pzc4QjRBMUYwRDFEME8/Pz8/OjtAMEAzTz0wQzNBP0BGMUA0QjJBM0gzTz8/PzAxQzBPPz8/Pz8/NkY2QDRPPz8/Nk0wQjNEMEFSSF8/Pz4wRDFBNkE0QDJEMEAwUEIxUUE/TkFRRFFDUkxQQlZBUERQQTBBVkBSQl8/PzAxQjFPPzIwQzhPPz88MEAwRDBPND1PPz8wMUE/Q0AyQFJCXz8/Pz8zN0IyRjBBM08/Pz85MUsxTz8/Pz8/Pz8/MDFPPz8/Pz8yMEIyTz8/Pz8/MTBBM0YwQDRPPz8/PzMwQTVBMkIyQDFBMk8/PzcwQjlPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PTJPPDZPOThPNzxPMzxPMzxPMzxPMzxPNDtPNDpPNjhPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xMUsxSjJHMEIwRzFLMUkySTNJMEAwSTJJM0YwQTJIMEAxSDBBMEUwQTFAMEUwQTFAMEUwQTNFMEEzRTBBMkYwQTJGMEIxRjFBMUYxQTFGMUIwRjFLMUoxSjFKMkkzSTJJM0kzTzEwVE8xMkNQQlBPMDRBUkAwQ1wxQVBAM0BgUGFQTTJAUGBCUmJQYFBLMlFgcGBQYlJAUkg1UGZfSV8/MTBPNzFPPzYxRzFBUUcxQFk0QDBEMEBRYFJDMEFRYVFDMEVRRDFRYVBFMVJgUDBEMEBRYFFGMEBRSTBBUEAwQzNAUEBRRDJCUEY0RzRAMEU2RzNGMkBQQDBEMkJRQzFDUkIyQVFjQTNCUkIyRFFDMUNRRTRQQDFDMUJRRTVGMENQRjFCUEUzQFFFMEJRYFYwQlFFMEFSRzJAUEYxQlBGMUNQQD9JQjVHNEU2RjNPNjJJM0c0RzRGNk8/PzsyTz8/Pz8/Pz8/Pz8/PjBKMUoxSjBLME8/Pz8/Pz8/OTFANEMxTTdDMU8/PzA/QTRCMkMxTz8/PzU/QEA0QjFPPz8/Pz8/Pz8/PzUxQjJEME8/Pz8/OjFCMkQwTz8/Pz8/PzY4QjFPMjBPPz8/MDBPOTBEMEAxTz8/NTFPODNBNEE0QTBAMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81MUQxTz8/Pz8/MUQxTz8/Pz8/NjFEMUMyQjRAMU8/Pz83MEQxQzJCNEEwTz8/Pz8/Pz8/Pz82MUQxRDFKMkIwTz8/Pz8/Pz8/Pz8/MzZPPz8/Pz8xMkIwTz8/Pz0xRDFEMUMyQjdPPz84ME8zMUM/RE8/Pz88NkA0QjJEMUQwTz8/OjFBP05PPz8/NT9AX0FPPz8/PTFEMU8/Pz8/Nz9IQTBPPz8/PzQxTz8/Pz8/Pz8/Pz8/Pz8/Pz80P0BAMkMxQDJCOkE/Rk8/PzIyQzJEME8/Pz8/Pz8zMUQxTz8/Pz8wMkIwRzFDMEBRQDJBWk8/Pz8/Pz8/Pz8/MUMwQVBBMENRMFAyTz88MEQwTTFDOEFTQ1FKUkBQQVBBMEEwTz8/PzMxQzBBUEE0QTBAMU8/Pz8/NzNBNEE0QTBAMU8/Pz86MEUxRDFPPz87MUI8QTNCMENRTFBAVEAwQDFPPzY/QUE0QTBAMkIxUUAwRFFEUUBQQVVDMUQwTz8yMUM0QTBAMUMzQTBBUkVRQ1FBVkEzQjFPPz86M0E/T0BBMEAxTz8/PDFDM0E7QTBAMU8/Pz8yMkIxQl9LQTBPOzNAOEYyQThBUUAwQ1JEUUNRS1JAVkYxQz9FTTJANkExQVBBP0lBMUQwTzkwQDdEM0A2QTNCMEBUQVRCU0JTQFBAUUA0QTFPND5BNUMwQDFDM0A4QFBgUU9QQFFAM0IzQDNBUkNTQFFAMUAyQTJHMUMzQTdCUkNRTFFAUEFQQTRBMEFTQF9LRzFEMUQxRDFEMUQxRDFEMUMzQTRBMkMwTz8yMkIwQFJBNFFEUURRRFFHUEBQQl9FQFRAUUIxRjJCMEYwQVNCUkBQQlJBYVBAU2FAUWByUWFSQ1JEUURRRFFCVEBXMUM2QDRANEA0QTBAMU8xMUMyQzNCM0IwTzwxQzNBP0xAMU8/Pz86MUQxRDJEMEUwTTBPOjBPMDJCMUFQQTBDUURRQ1JDUTFSQDBAPkEzQD9ETTBEMEYxQjJDMUBSQDBAX09CTz88MEIzQTBAM0MyQzJEMEQyQjNBPUAxSj1HUGJQYFZjcGRxYXpgW2FUYFJhUkNSQ1FCXzUxRTJDMkMyQzFEMUQyQT9BQTBPPzUwQj9EQVJBXU8/NjBDMkEwQTVBMVBAUUAwQlNCU0FfRE8/PzExQzNBNEEwQDFPPz82MUQyTz8/PzowRDJCNEAzQTBGMkA/SEFUQVpPPz83MEBSQFVAV0BTQVBgUUBSYVBAUWFSQGJSQVBAMEExTz8/Pz8wRDFEMkI0QD9BQTBPNDBUQFZAUGRRYFBgQFBgUWdRQFZBUUAwQFBBUEAxTTBEMkIzQjRAMk8/PzIxQzRANk8/MjZPMUQyQjFPPzgwTz8/PTFDNEA9QDFPPzY9RzFPNDBPPz8/Pz8yQT9ETz8/OTJBP0hBME8/Pzc2Tz8/Pz8/Pz8+MEQyQTZIME8/Pz4wQzRANEAwQjBCM0EwQDFPPzYxUEE0UUJRYFFDUkBTQDxBMEgxTzExTz8/Pz8zMEsyQjFPPz8/NDBKOkEwQDBPPzAxYFBAUWBRZFFjUEBfRkEwTz0wTz8/PTJKMkEzQTBAMU8/Pz8/PzAyQTpBME87MlJAUUIzQjRAN0AwTTNBMEgyQTZAMU8/Pz8/Pz8/Pz8/PDBCNkAxTz8/Pz8/Pz84MUI0QDZBME8/OjJPPz88MUI6QTBAMU8/Pz42RTFDUUM5Tz8/PzcxSTNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMwSzFJM0gzSDNIM0gzSDNIMkoxTzBDMkIyTz8/Pz8/ODFCMU8/Pz8/Pz8/Pz8/Pz8/NzBPPz8/Mz9ANEEzQzFAMEQzQD9AQzFPPz8/Pz8/Pz8/Pz8/Pz81MEIyQzFEMU88MUEzQTNPPz8+MUI4QFNBX0RDMU8/Pz8/NDFCMUMxTz8/Pz8/NjFPPz8/PzQxQjlBM08/Pz8/OjBDMU8/Pz88MUI/R0EzTz8/NzBDP09FQTNPPz8/Pz8/Pz85MEIzQT9PTUMwTzYwQjJPOzBDP0dBM0MwTz8/MjBDMkE0QTNDMU88P0VCMk8/PzswTz8/Pz8/Pz8/Pz8wMEE/QUEySjBDP0tAM08/MDFEME8xMUQzQTBANEQwTz8/PTBAMVBAMUBTQVBAUkNRQ1BBMEFRQjlDMU8/MDFDMEoxQzZBMUIxQTRCMUMxTz8/MzBEMUM4Qj9GQzFPPz88MUMyQDBBM0MxQDBDM0EyTz8/NDFAMEE/T09LQjFPPTFBP0dBMUIxQTJDMUAwQjJPPz83MkA1QFVAX0BAM08/Pz8/Pz8/PzQwRD9MQTNAMUAzQFRAUEEzQzFPPz8/NjFCOE8/Pz81MUI/QkJQQFBFUERTQVdPPzI2QDRDMEIxQjtAVUJQQFJCU0BTQDNPPz83MEQ4QTNKMUMyQzJDMkMyRDFEMEUwQT9PQkBSQ1FFUENWQjJOMUIxQVFJVjFCP0dBNEEwQF9ANEIyQzFFME8wP0tAUkNRS1FAUWBXQTNDMUAwRDBAU09SME80MUA6QVRBUEExQFBCMkMxTz8/PzEwQjJBUUJQZFBrUGdXQFRBMk8/NDBBM0A0QjJDMkQwTz8/PzozQzBAUEMyRDFOMEMxRDBPPDBDMUMxRDFEMUQxQzJAMEEzQzFAMEM/Rk0xQjFPPz8wP0BAM0EzQzFAMUEzQTNPNjJEMEUwRjFEMU8/Pz89MEE6RFBgUGJSY1BhUkBfQEYzQTVAN0YwU0NRT1RRYlBDUGFAUmBRQFFhUkJYQzFDP080MEE/SEMxTz8/MTZBUkRQSlJDUUBRYFBgUEBTYlJhUENQQjNDNEA9QVBAUkJfPz8/Pz8/NDBAMkA/T0VBMkE2QDNCMUM/REoxQD9PQkMxTz82ME8wMEE6QFRAX0VBM08xTzAzQTdGP09CQjJPPzMzQTdBMkEwUUNRQDVAM0BTQVBgUEJSYVBgcmFTY1JkUWFQQVBhUkNQT1NQQ184MEExQDBAP0ZPPz8wMEBSQFJAX0JBNEE0QTBBUUEzQzFEMU8wME8xMEBXQFRBMkYwRDJCNEA1QDVANEIzQzBPOzBUQFFBMk0wRDNAMkBUQF9AQTNCMkQwTzQ2QTJPMEE/T0BBM0MxTzw9QFJEUkNSQVJgWWBxUWFzUWJRQlMxQD9BQV9GQj1BUEBRQ1BkUWFCUGRQZ1BCUkExQj9ERjBCP0FBM0YxQjNBMkMxTz88MkMyRTBBMUI/T0ZBMkMwTz0zQTFAW0BiUEBTYlBicWJyYVBwYHJRYVBBMEBQQDJAN0NRQFRAWEMxQDFDM0E3QVJPWFBAUEJUQFBBM0ExQDBAM0A/QEQwTTFAOkdRQ19EQDBAMkQxTz86NkBRQ19FQTNPPz83MEI2QVFEV0A0QDBANEEyRDFPPz89MUAwQTtANEExTz8/OzJDMUMzQT9FQDRPPz85MEUxQz1ANEIxTz8/PzExQjJCMk8/Pz8/OjBjUmNSYFBAUmBwYFFhcIBwYHKBcWJzYXBmVk8/Pz8/Pz8/PzQwQDFEMUAwQTRBM0MxTz8/Pz8/Pz8/Pz8wQTFAOUA6Tz8/Pz8wQjBBMEAxQjBAMEMwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzQxRDFEMU8/Pz8/Pz8/Pz8/OjBFMUQxRDFEMU8/Pz89MEE0QTRBNEEzTTZPPzUxRTFPNTZDMU4wUEJQYFBDMU8+MEI3QTNDMUIyQTdBM08xMU8/Pz8wQDRCMkQxTz8/PzoxRDFEMUQxRTBPPz80MEIwQTRBNEE0QTZAMk8/Pz81N0E0QTRANkIxTz8/PzU/TEQwTzs/T09KP0RMN0RWTjRDV040QlBgUGBUQDBOMkBQRGJVTzFGYVFAU04wQGBWYVBBUEBQTjBAV2FQQ1BNMEBVYHFgUUFQYFFMMEBQYFdgUEFQYFFNMVljUGBQRzRAMEBvUUM4T1RbT1NZT19VXz8/Pzg2TzcwQFZAUk8zMEBTRFFPMTBAMUFRRVBPMTJBUkBSYVFPMDJBUENRYlBPMDFBUUJTYVBPMUFRQlVgUU4yRVNiUU4yTFJNMktTTTFGUGNUTDFEXUoxRF9BRT9PQk8xMUQxRDFEMUQxRDFEMUQwTzIyQDBBMEFRQTBBUE8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzkxTz81ME4wQTFPPzMzQzFGME8+MEUwTzUwQTBEMEIwQFNPNzBAMkA0QFRPNzJAYFBBUDBSQDFPODFQQlBAUUMxTzYzQDBSQTBPPzIwQzFCMU82MEMwQjFAMEAyTzowQDZAUDNPOjJBVE88MEFQQFNAME89MEJSQDFPOzNAMkAwUDBPPTFAMkAwQDBPPTBBNEAwUU88MEIwQDJAME89NEA0Tz4wQDJAUUAwTz4wQDFAVE8/MEIwQDBAXz8wMkAwQFJPPzA3Tz8wNUBfPzA4Tz8wMFNAUU8+MkIzTz40QTJPPzIyQDFPPzBBMUAxTz80MEBUTz4wQTJAU08/MUFRQFBBME88MEAxQDBQMk8/NUAzQDFPOzpPPjdPPTNCMUAxQjFPOThAMk8/Pz8xTzczQVRAMEAzTTNBUUBSQFJAMEYxRjBAMEFQYEBQQFAwUEBQRzFGNEBhQDNAUE8zMEczTzIwQDBPMjFCMEAzQFFAME8wQzBAMUBQQFNCME8wMEAwQDRAMEAwTzYzTz86ME87Mk8wQTBAUTBDMU80QVFAMEBRTzRAUUdQMEkxRjVANE83MUAwTzUwQDRCUU8zMEAxQFBCU0AwSTBJMEBRQDBPOTBAUU8/NTBPPzkxSTJAUUFRSTFIM0FQQ1BAME8xM0BQYVBhUEBQTzMyQFBAUDFRTzsxRTBFMEUwTzowRTBFMEUwRDFFMEQxTz8/Pz8/Pz8/PzUxQDBBUkBQRTBPMDBAMEBVTzUwQDJHUU83MkBRTz8/Pz80MEoxSjBAUDBIMEBRSDBRSTFAMEgwQFFIMEBRSDBAYUgwQGFIMEBiRzBAYEBQRzBCWDBCUEcwQlBHMEFRRzBAYEFXMFBBUEYwQ1BGMENQRjBQQlBGMFBCUEYxQVBAVjBSQVYwUUBQQFYxU0YxU0YwQVJGMUBQQFBGMUJQRTBAMUBRRTFBUkUyQFBAVjJAYFBGMkBQRzFBUDBWMkFQSDBRQFcxQVBHMUBRRzBAMkkxTz8/Pz8/Pz8/Pz8/Pz8/PzAwSjFKMUoxSjFKMUswSzBPPz8/PzowSTBAMEkwQDBJMEAwSTBAMEswSzBPNzBBMEgwQDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz80MEoxSDBAMUg0SDFJMU8/Pz8/Pz8/Pz8/PjBLME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz01QFFPPzBBNUJQMFZDME8xMFFAM0A0QTFAUEAyQDJMMUcwQTFAME8wTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82MFFAM0AyQFBBMUBTQTJKMkNQQVFAUkNQQDBFUUAzSDFAMEAyQFFCUEBXRFNAMkk1RTRAMEFUQFBPPz8/Pz8/Pz8/Pz8/Pz8/Pz82MU8+Mk4wTTFNMk89MkAwTzsyQTBPOjJDME84MkIwTzozTzwwTz8/Pz8/Pz8zMEAxQjZAUEBSQFFAMUAyQDFAMEFQQFBAUEJQYlFCUEFQMVRAMENRQFAwUENQQDBCU0FQQFNCM0EwQjFHMEEwTz8/NjBCMEwyTzBLNEk1STJAMUI2QFBAUkBRQDFAMkAxSTBFMFUwUEMwQVBAMkBSNlZvMDBFME8/ODBDMUBQRDBUMEBRQTBCUEA1cGafNzBPPz8wRDJDMEBQQjFAUUA9bzAwTz8/MEUwVTBUMFBgQTVANlZvMDBfMzBCNk8/PDdPNjtPNDxPMjBBOk8yMUAxQFJhUk8zMUAwQFJhUk8zM0BTYVFPMzBDUmJRTzMwQFZhUU8zMEBSYFBiUU80MUBQZVBPNTJFUE83Nk84ME8/MjRPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzowTz82MEAwTzswRDBBMEwwTzExQjNPPzUwUE86MEUxRDFPOTFQMkcyTzUwQDBCUEFRQDBAMEBQMU82MEAxQDFBUEFQQFBPODFBMEAxQTBAUEBhUEAwTz8wMkEwUDBPNjRAMkEwQjJPOTRAMkBQQDFPNjVBUUFTTzg1QDJAUEFQTzoyQjBAMUBSQF85MEBRQjJAMEBRQTBPNjBGMEAyQFNAME88NkAwQDJPPDNAUUAzTzswQFFAUUIwTz4wQFBAMlNPPDFAV08+NkExTz4wQFBAUEBSTz4xQVJCME8+MFFAUEBRMU8+NEBSTz8wQlBPPzIxQDBAVE8+MkAwU08/MjFAMU8/MjFCME8/MTBAMFBPPzMxQFAwTz8xMEEwUkAxTzswQDVAUk89MEA1Tz4wQDBBMEAwUU8+MEE3Tz4xQDNAMEEwTzg0QTRAME8/Pz8/Pz8/PTBBMEBQQVBAYFJPMDFAMURQYFJPMDNBUEBRQlcxSTFBVEJQRjBJMkUxQTBPOzBKMEgwQjJAMVBAUEAwRTJLM0BTQDBGMUsyQDBSTzcyQDFAME8/PzEwQTBPPzMyQFAwRzJJNUFQQVBBUE8wQFFAUEVQMU8wMkBQQjFAMEcwTzAwQDFBME81MEBQR1FPMDVAUEBSTzkwQTFPOjBPOTBPPz86MEAxQVNPNTNBUUBQTDBHM0RQSzJDMEIxQFBDUEswTzFPPz8/Pz8/PzIxTzMwRzBDMUYwQzBQRDBEMUUwTz8/PjBVMVBAUk8xMEMyQTJPMTBFUENTTzEwQTBBUE8/Pz8/Pz8wMFowQFoySjFJMEFQSDBQYFBIMFBwWTFQSTFRRzBAUkcwQlBHMEJQRzBCUEcwQlBHMEFRRzBAUGFHMEBQYFBHMEBRSDFAUEBXMENXNFBGMFBhQFBGM1FGMEBQYFFGMkFXMEBRQFkwUEBZMkgxQFBIM0gzSDBQQGFHMlFHM1BIMlBIMFJHMVBAUEcxUUcwQVAwRzRPPz8/Pz8/Pz8/Pz8/Pz80MEswSzBLMEsxSjBQSjBAWjFJMkkwQFBJMEFaMFBKMUoxSjFKMUswTzYxSjJJMFFJMkkySTJJMkkySzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xMEoxSjFJMkkySTFAME8/Pz8/Pz8/Pz8/Pz8/PzUwQDBPPzMwSzBLME8/Pz8/Pz8/Pz83ME84ME8/Pz8/Pz8/Pz8/Pz88M08/NjJAMkBQQTBPMDFCMUBUQDBAMVVAMEAxQFwwQTBAMEAzQjFGMUAwTzYwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8yMEFVQDBAMk0wQDBAMEA1QDBBMFAwU0AwQFJAU0ozQFNBUEBQQDZAUUBQQDBAUUAxSjBANERRQzNGM0wwQTBDM08/Pz8/Pz8/Pz8/Pz8/Pz8/Pz85ME8+MU8/MDNPPjFPPjFPPzBPPjFPPjBPPz8/Pz8/Pz8zMEBUQFBAMkBQRTBANEBQQFJCUGJQQFJBUEMyQTBAYlBgUUFQQlAwQFNAUEEwQTBAUjBEUEAyQDFGMEozTz80ME8/MEowTzMxTzcwQDFBMEBUQFBAMkBQRTBANEBQQFFJMFUwRTBEM0ExQFJGVmkwTz8/NjBEMUYwQzFEMkE0SF8/Pz8xMEQwQFBDMEBQRDJHNkZpMEUwTz8/MFUwRTBCMEAyQjFAUkFUZpkwTz81P09PSE0/Qk4wQDBAXU8zR1FAUU4zQ1FnXjJLUk4xQVBBUmVRTjRCUWFQYFNOMEAxQDFAUWFQYFFAUE8wMUAxQVBhUGBQQVBPMTBBMkJSQFFPNDtPOjBBMk80MUIzTz8/Pz80NHNiUGFwYnFnUmBTQFBAUGBRQVFgUGJQYFNAMkBSQzBAMUNQY1FiUkAwQFBCMUBQMVNAUzFCVEEwTz81OUU0RTBAUEcxQFdGMEFTRzJAUDBBMUcxTjBPPDBEME85ME8/MU89MEAwTz0yTzgwUUBQQFAxSDFKMkExTz8/Pz8/Pz8/MjBPPzAwQDBRQFBAMUBUQFFPPz8/Pz8zME8/Pz8/ODBPPz8/Pz8/Pz8/Pz8/NDFPNTBPMzJBME4wQDBQQF8yQDBAMEcxQVAxQDZPPzIwRDBGMEQxRDFEMEQwTz8/Pz8/Pz83MEUwRTBPPz8/PzExTz8/Pz8/Pz8/Pz83MEMxQDBAMUM2RjBPMTBDMEEwQzBIMkAwTzwxTz8/PzMyQzBBUzBAUEMwQFBEMFBEMVMyTz8/PzMwQFUwRDFUMEBQTz8/Pz8wMUIzQTBBMUswTz8/PzQxRDBFMEwwTzMwTz8/Pz8xMU8/Pz8/Pz8/Pz87ME8yMk8/Pz8/Pz8/Pz8/Pz8zMU8zMFFPMTNAXjFANEkzQDBAUEAwQFNDMUQwTzswRDBGMEQwRjBEMUQxQzFPPz8/Pz8/OjFPOTBPPz8/Pz8/Pz8/Pz8/Pz8/MDRHMEAxTz8/NTBJME8zMEAwTz8/PzFDMEEwQzFAUjFAUUEwQDBQRDBFMU8/Pz8yMUMxRDJDMkMyQzBPPz8/MEQwRDNBM0MwTTZPPz8/Pz8/Pz86MUsxTz82MEwwQTFAME8yMUIwQFEzTzIwQzFBMEUwTzMxQDFAME84MUIxQDBPMjBGMU8/PzowUDRPMjFCMEBVTzc3Tz8/Pz85ME88MUAxQDBPODBAUDFAME84MEBQMUAwTz4wTz8/Pz8/Pz8/Pz8/Pz87MEA2QjJKNEQ1QzVDOEE5QDhBU0FSQjZBMEAwRjJAOUA1STRAMk8/NE8/Pz8/Pz8/NjFEMU8/Pz8/Pz8/Pz8/Pz8/NDBEMU8/Pz85Mk87MEEwTz8/MzBBMEAxTzQwQTFAMEAxSzBFMEAwSTBMM08xRDFBNkgwTz8xMUIwQDFKMEExTz8/PzYxQTFAMUExQDFAUEYzQDBAM0BQQDJAMFBAUUBRQFBAUDBTQFBCNUAxUUBQMkBQQVBAMUEyQDBBMEA0QDBEN0AwQDJAME8/Pz8/Pz8/MUEyQjBBMUAxQDJAMFBBMkA0QDNAMEIwRzBBNUUwTzFCME8/Pz8/Pz8/Pz87MEQwTzgyRjBAMU85ME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OjBPMjBAVzBQQFFBUUAySDFHMEFQQDBQYENZMEcwQDFAMEFRQDBAVjBBMEcwSjBPPz8/Pz8/Pz8/Pz8/Pz8/PDRPPzAxQDBANEAwUU84MEEyQTRAMk87MkAzQTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz89ME8yMU8yMEAxQDNBNkBVMk4wQDBAU0FTRTBIPUI6Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MjFPPzIwRDJAMUAyTzoxRzRAMU8/MDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PTBPPTJBMUIzQjJPODtBMUFRTzcxQD9CTzg/QUAwTz8/Nz9PQEsxQzpPNTVCMUAwRzBPNjFHMEBfPTBBMU8/Pz8/PzMxTz8/PzAwTzc3Tzo0Tz8/PzUxRDdPNDlPPzQ/X19fX19SUE9UWkA6RTxCOk83OU82OU82OU85MkExTz8/Pz85N086Mk8/Pzs/Q0I0QT9PT09IQl9MRFZAMUY/RUwyQD5PMjxPNDpPNzlPNDpPNzZPODhPNjpPMz5PMD9BTD9GRj9PT09GTz8xPU8yPU8yNERUTzAzSFJPNEhSTzNKUU8zSlFPM0pRTzNKUU8zSlFPNEhSTzRIUk8wQDREVE8xPU8yPU8/PzI/T09PT0VIOURXSjZIVEw1SFNOM0pSTjNKUk4wQDFKUU8xMUpRTzExSlFPMjFIUU80MEhQTzYyQlJPOTRPPz8/Pz8/PTZPNztPMzxPMz1PMT5PMT5PMT5PMT5PMT5PMT5PMT5PMj1PMjxPNDtPNjZPPz8/Pz8/OzhPNTxPMzxPMzxPMj5PMT5PMT5PMT5PMT5PMT5PMT5PMT5PMjxPMzxPPz8yP09PT0FAP0lGP08wP08wP08wP08wP08wP08wP08wP08wP08wNEZTTzNHVE4/QU4/QU4/T0FPPzM6TzQ8TzM8TzM8TzM8TzM8TzI+TzE+TzA/QE44QFhMPEBVTD9FSD9JRD9PT09PT09PT09PQE80NU8/Pz8/Pz8/NzBPPjFPPjFPPTFPPDJPOzRPOzVPOTZPODNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8yME8/MjNPNjBAMkIwTz8zMEAzQDJAUk88NkBQQFVAME8/OjFPPzczTz8/Pz8/PzIwQzJDMkQwTz8/Pz8/OjFPPzg3Tz80MUBTRTNPNDNCMEFQQ1FCM08wQjRBNVFAUUBSTzIwQFBAUEtSQFAxTzUwSF8/MjNPPzswTz8/Pz8/Pz8/PzMwRTBFME86MEUwRDFDMEAwRDNBM0IzQjNCMEAwRDNOMEExQDBAN08zMEA1QDBAMEAxQTBAMUEwQDFBNkAxQDBAMEExQDBBMUAwQD1PPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81MU83MEMzSTNPPzcwQTBPPzEzQVBgU0A2TzgwQFJAUEBTQDBBMEAwTz80ME8/Pz8/Pz83MEAwQzBRQjJPPzcwTz8/Pz8/Pz8/Pzg2QDhPPTRBNkEwQDNPNzJBM0QwQTBBUE82MkAyQFBLU0IxTzMyQDBEUUJRQDJBMEEzTzI2QzNPOj9PPz8+ME86MEwwRDFEMEBQRDFEMUQwRTBPPz8/Pz8/PzAwQDFAMEEwQTFAMEExQDBBMUAwUTFQMEEwTzUwQTBAMU80MEExQDBBMEMwQTBAMUEwQDFBMEAwQFEwUDBQRjVPMEEyQDFAMEAxTTBAM0AxQTRJMEE4QDFAMEAxRzBBMUAwQTFCMEE0RTFBMUcwQTFAMEA5QDFOMEA9TTBBMUAwQDdJMEEwQDFBOEAwTz8/Pz8/Pz88M08/NzRDNE8/MDFDMEsxRTRBMkYzQTlAMkBTQjNBU0M2QzVCNE8/Pz8/Pz8/Pz4yTzswQTBPPz85ME86MEAxRTBDME8/PzMwQTBAMUowQTBAMEMwQTFAMEEwRzBBMU8/PzAxQTFAMUUxQTBAMEAwQzBCMUAxQTNAMEAyQDNAMUEyQzJAUEAyQDFBUUAzQFBAMEBTRDRCMEBSQzBAMUAxQDFPPzYyQFNDMEAwQDZGMUAxQVBAUEBRMEAwUkBXRDFAMkBQQFFBMEA2QDJAUEcwQTFGMEowTz8/PzkxQjBMMEwyQDBAMEoyQDBJMkBTQzBAMEA2QjJAMkBQQDJAUEQwQFBCMEFQQjBBUEMwUUMyQzJDMUMyRDBGMEQxRDJDMEM6QjVAMEAzQTBCMEBTQDBRRDNAUDBANkEyQDRAUEM3QDVCMkExQDNCM0AwQDBAMkAwSTBHMUAwTzMwRzNPMTNHM081RjRAMEAyRjpCNUAwQDNFMEQwRTBQMEExQFFANUA1QDVQRl8wME8/ODBFME8wNkY9QTBGMEUwTz83MkQwRTBDM0I0QjNAPUIxRDBFMEQyRDFPODBAMEQwRTBFMEo/Q0EwRjBFMEUwTz4/T09ERzpCWEw1QVBDVkwxQjJFVU8xMUFQRFNPMTFCUUNTTzExQlBEU08wMkhTTzAwQFBCUEJQQFNPMEtTTjFLU04xSlRNMkVQQlZMMUJeTDBAX0NHP09FRTFCUEMwQTZAUE1RMEExQDBBMUAwUTFQMFExUDBQMEBTMEEwQDFBMEAxQTBAMUE0QTBBMUAwQDVAUUBQQVFAUEFRQzBDUEBQQDBBMUAwUTFQMFExUDBQMEFQQFFAUzBBMEAwQFEwUDFRMFBBUUBQQVBBMEExQDBQMEFQQFFBUEBQR1AwQDFBMkBRQFBBUUpfPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYxTz8/Pz8/Pz8/Pz8/PzEwQDFMMkI0TzFGMEEwQDJAUDFHMkAxQVFBMEMwQTRINUAwSjJBMUBRQFFBU0EzRzNAMksyRDFAMEBSQFA1SDJDMkMxQzJEMEAyQDJCUEo0QTRANEQwQjNANkAwRjBCMEAxQDBBMEAyQDFFMEBQQzFAMUAyQDBBUUUwQTBCMkAxQDBBM0UwQTJAMkAyQTFAMEYwQjRAMkEyQTBDM0AwQFJBMEIyQFBBMEQzQDFBMVVHNUEwQDFBM0A1QTBANEEwRFJAUkIzQDBAUDNAMEAxQTFAVEMzQDhAU0IyQDBDMEIwQTBCNEAwQzNAUEEyQDJAMUMwQFNCMUg0SDBAUEEyQjRCNkEwQjFFMUkwUUEzQzNHMEAxQDVPMDFBMEAxQDBCM0c0RzFMMUAwQTlFMUAyQFBAMEUxSDBBMUAwQjJAMEIyRDJAMUBQQVQySjJCMUIwQTBAMEUwQTdAUE0wQTdBMUIzQjJBMUEyQVBAMEowQzhBMEBQMFFBMEAwQzBEMEBQYU8yQDBAMEA4QTFEMEYxTzAyQTBBM0BQRTFAMUExQzFAME4yQTFCM0BSQTJCMUAwTzUzRTBAMU8wME8wMEExQzBEMUwwRDBONUIxQjBAMU0xQzBPMDJCMUExTzFPODFBNUExQjBGMU85NUAzQDNAUUUwTzswQFdBNU8/MjBAUEAyQTBAMUAwQTFPPzEyQDFBMEIxQzBPPzExQFAwQTJAMUAwQDBBMEAxTzw1QjFBMEAyQDBAM089NEAwQzBDMk8/MTBAMEAwQDBAMEAxQDFAVU85MUExQTFBMEUwQTFBMU84MUA0QDBAMEg1TzgyQDBAMEAyRTBBNUEwTzcxQjBTRzNAMU87MkAyQDFIMUExTzsxQjBAMk0wTzowQFBBMUAwTzBPOjJCMk8/OzFAMEIwTz88MkIxTz88MkIxTz88M08/Pz8/PzcwTz8/MjFPPz80ME8/PzIwTz8/MjBAME8/Pz8/PzcwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMkIwQDBQQDBCMUM0QDBCUEJWTz8/PjJCMUFSM0I3QlFBVk8/PzwyQFdDM0AzQDJFMEExQjJPME8wTz8wTzAwTz8/Pz4wQjBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/MDJPPzwyTzkwQTNAME8/PDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OzNPOzFBMEExRzBPODZAMFFAME8+MkJXTzUwRzBDMUIyTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OzBAMkMwTzkxQzJCMEAwQDJPNTJAMEQzQjFAMU8/MTlPNzlAOU8/PzsxQTJAUDJBV0IyQFJDUEEzUEExQFBgUUFQYFBBMEFWQFNBUEIyTz8/Pz8/Pz8/Mk8/OTJPPz8/PjJPPzgwQTBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PjNPPzczQDJBME87N0BRQTFPPTBAUEBYQDBONUQwQDNUQjFBMUwwQTVCNkEwQTBEMEExTz0wSzpFMUAyTz8/Pz8/Pz8/Pz81NU8/OTNBMEsxTzMzQjRKMUJTTDBFUEAwTjREM0MxQVFAUE8/NDVPPz8/Pz8/Pz8/PzBAMEMzQFBAMEBQQDBEMU8yQTBGMEEwTTBBMEIwQDBPPz8/Pz8/PzoyQFAwQDNAMkBRQFBBUDFAUEJQQFNAUUBRQFJBUUBQQVBAUjJAU0AwQTNAMUFRQFBAWUAzQDBQQDBAVUBQQFBBMUBTQTBBMUBRMEAwUkBQQFBAUEBQQDBBMEEwUUAwQTBAMUAyQDJAMEEwQDBAMUAyQDFBMUBQMkFQYVRAMEA0RTBAMEBRQDBAMEAwQTFBNEU2QFFAUUBVQDJCMkAzQTBEMUMyRDRAMEAyQFZCM0I1QDBAMUMzQTBHMEA1QVBAUEBQQDJDMEU0QjBJMEIyQzFMMEAwQjBAUUIwQFBAUEAwQWBQQTFAUUIzQjBAUEYwQTNDMU0yQDBAMEQyTzEwQjJDMEUwTz8/Pz8/PzAyQjFAME8/PzJBUUBQQTVAUEBQQFBIOEIwQDJCUEBcMEEwSDFAUk86MkAwTz80MkFRQ1VBM0IwQTFAMUBTQFBAMEAxRTBBMUEyQVBBUkEwQzBANUFQMEFRSzBAMEgySDJCM0MyQTBBMEAxQTFDNEEwQTBBMEBSQjFIMEBQQzBPMjBPODBPPzAzTzcxTz8/Pz8/Pz8/Pz8/Pz8/PzYwQzFEMEAwQjBAUUIxUUIwUGBDMEBQMEMyQzBQRDBAMFMyUjBQYFBDMkIwQFBDMEBVMEAwUEIwQFYwRDFEMEYxQjNDMkIyRDBPPzIxQjFAMEUwTz8/Pz8/MEFUQFMwQDBQQzBAUEIxQGBCMEAwRDFQQjBRQzFAUzBHMEUwUEQwUE8yMEAxQFAwUjJQQjJDMFBgMEMxRDBFMFUwXDBVMEUwRDFFME4wTzMwQTNDMkYwQzBGMEUwTz8/OTBAUEQwRDBFMUMzQzFEMUQwQFUwRDFPPz8xMU8wM0A1RDFCM0AzQFBAMkEwTz85MUIzQjFAMEQwRDNBM0IzQjNCMUBTMEBRQjNCM0IxTz82ME83NUFWQFgxQTBANUEwQFZJM0ExQFJAMEJUSTVAMkBQQTBAMFFBME8yME8/Pz8/Pz8/Pz81ME8/MDJBMUUxTz8xMEIwQzJGME81MU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz81MEIwQDBBMk87OEBRRTFDME80MkAyQDFWQDBBM087MUw3Tz83NU8/Pz8/Pz8/Pz8/Pz8/Pz8/PzA2TDRPM0AwQFBAUUBSRjFBN0k2QDNRQFFDMUEzTzgxTzBAME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjZAMlJGMUIzQDJEMEI0QlBCUGVTQ1RFM0IwQTJAUUBQSFJFUUBWMkAwQzVAWEBcQFpIMkdfT09PQ08/Pz8/Pz8/PzQyTzsySjFEUEszQzJANUEwQDBBMkFSQTBCM0IwU0JQQDRYQT9BQlBmUURRQVJAVUFUQDJAUENXQDZBU0ZQRDpDWkFfT09PTk8/MVEwQFBjUEMxQTJBUEFgQDBCUDBAUUBWQDJAM0FRQFAxQFZAUkBQQVFAVUBSQVFBMkBQMEAwVEEwUUI0QDFfPz8/PDBCMUEwRDdCMkFSQFAxQFFBUkdRQjBAUGBRYVBgUWFwYXNgUGBQYlJgUmBQQTBHMEJQYVBxgWJSQjFBU2JAXjJAMFJgUkAxQjJAVE80MEBSYVFGMUNRTzUwQ1FAMUY0Tzc1SzFPPz8/Pz8/Pz8/Pz8/PzEwTzQwRVBAUDBCM0NQQF80MEBSYUBRQzFGXzYwQlVEMERfNzhFMkFQTzg1Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMyRFFAMkBTQV83MFFiV0NQYFBPNzFQYV1AUE83MEJQQVJANEBTTzcwRFNCNk89Mk8/Pz8/Pz8/Pz8/Pz8/Pz82M0AzQDNBUEFQTzcwQFJgUzRBUm84MFCAcGFQQjRDUGBfNzVSQTNDUEBfNzBBVUI0Ql86MkEyQThPPz8/Pz8/Pz8/Pz8/Pz84MFhANUAyQDBPNTNAUEM0RVFCXjNAUHBiWEFQYHBgUEJQTjNQYXBhVUdQZFBJMEAwQFBjUGCAcGBRYHdTYFdEMUNSYVBicIBwgGBwYFJgcFJgU0o4Q1FjUERQQ1BPNDlAUEA2Tz8/ODBCMEkwRzFRMEJgUUBgQTFAUTJQcGBQcFEwQlEwRFJBMEFQQDFCUEFQQDBAUUAyQTBANEAyQTBBMEExQDFCMEkwQjBEME8/Pz8+MUBQQDNAMkBQQDJJNEFQQFJAMEAwQFZGMUBQQlBAUEBUQFBAUUBQQFBGM0FQQVRAUDBSQVJIMEoxQjFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzBPPz8/Pz8/Pz8/PzIzQDBMM0gyQjBCMEMwQDZAY0gxSjRDM0IwQzFAWEAwRjBEMEAwQjJBMEEzRjBAMkAwQjJAMUgwQjJBNEAwQTFEMEAwRDBBN0QxQjRAMUAyQjFEMEAwTDNFMEAxSDBAMUkwQDBIMEIzRTVGMkMxQzJAUEYxQjBAMUc0QDFDMkIxQzJFMUExQDFLMUAzQjRAMUIxUEFRQjBAOkYwQVFAUUMwQFFEMENUQjFAUTNBMEQxQ1BBUEAxQFBAUUExQFBAVEQxQzFJNENQQTBAMkM1RTFBMEAxQTRFMEBVQFJCMUMyQzJCMEEwQTNBMUIwQDFCMEAwQFJPMDBCMEIzQDNFMkIwQTJCMkMxSDBBMEAwQDZGMkIwQDJPNzJAMFBAUUBRMEUwQzJAUEEzTzFAUDBAUUMyRzVAMUAzTzJCUEIwQDJHNEAzQDJLM0BQQVdAMUAyRDRAVkswQVJBMEAwQTBAMkAyQTRBMEBSQTJLMEBRQzFAMEAyQDFIMkAxQTFAMUswRDBAMEExQzFDMVJAMUIwQTFAME8xMkM0QDBDMkMwRzBPNDBAMUIyRjBBM0QyTzEyQDJAMEAzRTNAMFBAMEEwTzMyQTBCM0AwQzVAUUAwQTRPOTRDN0A1Tzw1QjZAMUAxQFBPPDVCMkA2QDBAMVFPOTRDN0EyQDJPPzIwQDJAMUMxQDJPPzEwQDJDMkEwQDNPOTFAMUIwQDJANUIzTzkxRDBBMUEwQDJAMEEzTzgwQDBAMEUyQTRAMEEyTzoxQjFAM0AwQTFAMEEwTzwxQDJEMEEwQjNBME86NEAwQzJBM0AwQjBPPDNAMEAwQTBBMEMwQDBAME88MEAwTDNDMUAwTzcwQDNBMEAxRzRPPDNBMUwyTzwwQTFBME0yQjBPNjFAMEExQDBPPzoxQTBCME8wTzszTzMxTzoxQzBPMTBDME81Mk82ME84MEAwTzwwTz8/MjFPNDJPPTBPMjFPPTBPMzBPPTBPPz81ME8zME89ME8/PzAwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz87MVAwQlBCMEBQQjJAMEIwQFFCMk8/Pz81MFBAMEBQYFBCMEBRQDJAMEBTQVBBMUBQQzFPPz81MkI0QDBGMkExSDJBM0YwQjBAM0AwSzJAME4xTDBPMDBPMDBPMDBPPz0wTzQwQzFEME8/Pz8/MjBPPz8/Pz8/Pz8/Pz8/OTFPPzgzTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PTBAUU8/NzFAUk8/MjRAMVAxSDBPNzBQMkAwQDFPPzUyTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzU0Tz8zMFFAMFFAUDFPPzEwU0MwUk8/NDhANE83MUg6Tz8/OTBAMEA0QFRAUEA0QFFAUENRQFBhUURTQlBCMlBCMlNBUUEyTz8/Pz8/Pz8/PzgxTz89ME8/OzBPPz4yRzFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8zMk8/OjFAMU8/MzVANUYyTzM0QTBAUDFCVzBAVEwwQTdBMUBSRDNBUUAwTzNPNDJANk8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYzRzBANU80QVNCMkIwQDFCUU8yQlNCME8/NjFPPz8/Pz8/Pz8/PzMwQjBEMUBQMkBQSjFAMEExQjJAUTFAMEMxQzBGMEUwQDRDMU8/Pz8/Pz8/NDBBUkBSQFNAUDFAUDFAUUdQYVlAMEFQQFBBUkBRQFFAUkBRQDBAUDBAUEAwUEAzQFFEUDBAMkBTQDJBMUAxQFBAMEBRQFAwQDVBMFBAMEIxQFRAUUA4QzFAM0AwQDFBM0IzQDBAUEBQQjBAUEFQMUBRQDBAU0ExQDdDMUMwSDNBMUAwQFNBUUAxQDBAMEEwQjVAUEMxQjBIMEAwQzBANENQMkAwRjFBMEAxQjBAMUIwSjBDMEBQQVA0VDBDMEEzRDJCM0IwQFBEMEQxQDBCMkMxQDBBMEFQQFBBMEJRMVBgUzFAMEIzQjNBM0MxQDBCMkowUUAwQDJAMEAwQTBMMUAxQDBCMUAwTz8/Pz8/PzUwSDBPPz4xUkFRQjFAUEFRQFFIMFJBUEAwQzBCUUFQMEgxQDNGM0AxSjFBMEoxQTBPPzUwQDNAMUBQQFVAUEExQDBBMEMyQVEyQDBAMUYwQDBSQFBAUEEwQTFIMUFTQFJAUUUwTTBJMEQyQDBAMUEwRDNHMUAwQTJEOEkwRjBFMUcyTzcwTzMwTzYwTzNDMU84MU8/Pz8/Pz8/Pz8/Pz8/NzBAVTBEMEBQMEMyQjBAUUIzQzNCM0IwUUMxQFExQVBCMVBDMEBUMUUwQDFCMU87MEQxQzJDMUQwRTBAMEMyRDBGMEQwQGBCMEBgME8/Pz8/MTFDMEcwRDJQQTBQMUQwVDBAUEIxQFBCMEAwRTBQRDFDMEBTMEAwTDBMMUowQjBAUEMwQFUwVTBQMEIwQGFCMEBRQzBQRDBAMEMxRDBAMEMxSjFEMU8wMUAxQDVANEBRNEExQTFCOUQxQjNCM0QxRDFPPzQxRDFEMkQwRDJDMEBQQzJLMEQwQFBEMU8+MEIxQDRBMkIwQDJAMEIzRTBFMEoxTz8/ODBQQjBAUUIxQFBCMEBQRDBGMEQwTTBUMFBEMkMwTz8/OTRAUEBQQFFAUEBgQFFAMUgxQFBAMkBRQFJCUDBAMEAwSjFBMEBTQlAwQVFAMEkxQTVAMUA3Tz8/Pz8/Pz8/Pz82M08/MTZAMU89MEUzQzNPODBPME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzozQTBAM087NkBRQFFBVE8xMUI0QVBBW0kwQTlEMUUwTDVAMEA1Tz8zTz8/Pz8/Pz8/Pz8/Pz8/Pz88M0U1STNCMEwxQFBBM0BTSDNAOUIyQFFBUkBSQDBINEE3TTFPNDNAME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz89MUFRQTRPMUAzQFJCMlBFUEFUQFg3Q1NBUEBQRVAxQFRAPUA3UEFTRTBCX0BBME9UUEJeQzZDXz8/Pz8/Pz8/Pz8/Pz8wMURQRzFHME8wM0FSSTBDNVJAM0Q1QFVAUkA2SVBhU0QwQzNAV0FRRVBmWEA2QDJAMVxDUEFfRkBfQ0JYT19cVDBPOTFRMkFQYFBAUTJBMEJRQFBgQTBQYkFQQVVAMUEwQVBAUEBTQVBAUEBQQDNAUEBSQFZAMEAwUUBQQVFAM0AwQFAxQFBAVUAwQDNPPz8/PDdHMEExQjRCUEBQQFJDUUNQYlFCMEAwQGFQYHCBcIBgUGByYIFicGBQcmZRSDFAYVBBUGVTQlBicGBQMEJfMTBAUUY0QFFhXzYwQFBBUjJAMUFUYFAwTzQ2RjNDUE8/NDZPPz8/Pz8/Pz8/Pz8/NzFHME80MEVQQzNFUU80MENSQzRAUWFQTzYwQlBGMkVfOjFGMkNQYE85MUk2Tz82NU8/Pz8/Pz8/Pz8/Pz8/PzozRDRAMk84MVFAWDBEUE83NkMzRFBPNzBBUEFQRTFDUU84MUQwSDFPOzNPPz8/Pz8/Pz8/Pz8/Pz8/NjVGNEAxTzcxQVNBNEBQQlBAME81MEJcQVNPNTZVR1BPNjVBMEIxQVNgXzg4RjNPPz8/Pz8/Pz8/Pz8/Pz84MlVAM0VQTzYwQVBCUEBUQ1FwYFAyUE0xQ1BhUGRTQVBicGFSQDBMMFFgUHCAcWVTQlBgUGBTYFNJMEJUcIBiUmBQcVBigGBQY1JENUJQYVNgc2BSYYBxYFBONkdQQFAwUERTTzU4QTBTRj9PTEQwTzkxUTFRYFFhUTJRNFBgUGIyUTNAUGBRQTBAUEEwQVJAUGBAMEBTQDBBNEBUQDdAVEAwSTBAMUEwQDBGME8/Pz81MEBQM0UzQDFLMEBQM0EwQjFANEAwRzZAUTBANUFQQFAwQDBFMkAwQDNBMkBQQFBBUUEwTTBOMEIw==","C1":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzQwTz8/PzE0QDFPPz8yMEEwQTBCMkAwQTFEMU8/PDFAMkAwQDBAMEAwQDNFME8/PTJBMUAwQjFJMU8/PDNFMUAyQDFAMEAwQDNPPzQwSDJBMkAxQFNAMUAwTz8zMEMyRjJAMEA1QDFAMEBSQDNPNjBGMUIwQFBDMUAxQDBAMEAwQFFAMEAwSDNBMEsxQTFBMEAxQTBBMEAwQFAwQTFBUUMyQTBAMkM1QDBDMEUwQTNBMEAxQDFBMUA2QDRAMkEzQjNENEMxQDBBMEAwQDFAMEAyQDBCNEAwQFJCMEA1QjFEMVJAMUBRQFNCMUI0QFBCMEBTQDVAUDVBUUBRQjBQRDFQQDNAUUBRQDVAVEIyQFBAUDFAUUBQQFJAU0EwQ1FAMEBQYEMwQFRCUUAwQDBAMkBZQDFCUDFAMUFQQFFAMFNAMEAwQFFAMEAxQFBAM0UyUEAxQDNCU0AxQFFAUkBTQVBBUDBUQTBBMVFDNEYwQTBRMEAxQTJBMkAwQFAzQ1EwQlBAUEBSQFBBMUEwRzBAUEcyQjBAN0BSQFBAU0AxUEAwUEBQMVBBUEBRMEMySDBJMkIwQTFAVEAwQlRBUEFRQDFAVE8wMkgxQzBAM0EyQ1NAUEBTQFFAMEAwQFJBMEMxRzBHMkAwRDVAMEFQQFJAUEBQQFNBUEBQQTFAUUIwQTJPMjFRQzFAMEExQTFBUkBQQVBAMEFQMkAwQjJDMEFfMTBBUEUwRDBAUTFBUkAzQFFAUEBQRDNCMEFQTjFAUGBQTTFBUUFRQVBBUUAyRDNCMUFQQTBIMEAyQGBDMEkwQDBDVEJQMEEwRjBAMUEwQDFRSjBDUEEwQTFIMEAwVEBRQlBAMFwwQTJAUUBQQDBCMEI5QDFIM0AyQVhJMUIxQjBAUEAyQTBBMEAxQDBANEgwQFJAMUBTQVBAUEkwQTBCMkAzRjFDNEBRRzFAMEBRQDNAMFNJMFAyQDNAMkAxRjBGNEYwQTFBWkkwQDRBMEEwQDFCNEEwQzBBMEBRQjBAMkAxQDJAUkBRQVEyQTJAMEIwQDBAMEAwRzBAMkIxQTBAMEA4QDFAMkBXQFFFMEEwQjBAMkAwQDBDOEAyQFJDMFFAUEBRQFFAMUBfQEM2QzBBMUBQQFBAVEAzQFJANEA4QDVCVEBQQTBCMUA1QFVAMUA1QFFAU0A3QDRFMkAyQDFANEFQQlJAMUJWSFJBWkJQQj5AWEBfR0QxQ1dGP0JBP09PT01PPz8/Pz8/Pz8/PzMwQFBFM0AzVTBAMFJDVDFAUDJBUWBBMFBBUGBTYFBjUmB3YFB/YW8yTz8/Pz8yMkwxTzcwQFQwQVMwQVBEMFBAYFMwQGBQQzBgUGMwQFBAYEIxQXBDMHBgcFMwYVQxUGBTMFBAVDJEMUBUMUUyQzNEMEAwTz8/Pz8/PzA5QDRCNEAyQFRAXzQwQz9PPz8wOEIxTTFDME80MEMxRjFCMU8/OTBEMEAwRDBDMU8/Pz43QzFAVEBfPz83NkYxQz5AUUEwQlFAMEJTQFBhUEFQZk8/Pz8/Pz82NEAwTz8yNk02Tz8zMk4wQDZPPz8/PzowRDFDMU8/Pz88MFNBXz8/Pz8/MzNAMUMwSDNPPDFBM0BRQDRBMkQwQVExQF8/Pz8/PzExQzFEMEJRMlRAXz8yMkIzQjBGNk8/Pz8/Pz8/PzkxQTJNMFBCMEJSQV0yQThBUkFWRjFCNEAyTTBEMEYxQjFCMUEyQDJGMUMwTz8yNk8wQDBPPz8yMEAxQTdPPz83MkAyTTFCMUY2QFBCMEBSMUMxTz8/OjZAMEAxTz81ME8/PzU2RjBDNEE0QTFPOzBDMUYwQz9PPz8/Pz8zMUwxQzNAMEQwTzsxQDVDMEIxQTZPOzBCMkYwRDdGMEQwRjFDMUQwRjJAO0I5RDBPOzJAMkFQQTBAUkIwQVJBXz8yMkExQTNANkJRQV88MEswRDNAMkBTQV87MEM4TTZPOzFCOkMwRzJPPz8/PzYxQzBGMEMxTz86MEswQzFPPzIyQTFGN0QwQVJBUUMyQzBPPz8/Pz8/PzsxQzJDME0yQTRCMEAwQDFPPz8/PzwyQDVAMkJSRFBIXzsxQjhNNk8/Pz8/Pzg0QDBIMk8/NDBEME80MEQwQVBBMEBXQFRBYVBAUGJRRFEwQFZBUEEwQFYxQz9BQTRCMEBUQ1JAUEBUTz85MUIxQFFCMVRAXTFDMEYyQT9GMUIyRDBPODBBMVBBMEBQQFBBMUBgUkBQY1FAVjBEM0E0QDRDN0FTRFBDU0BfPz8+MEEzTz88MkA3QTNPPz80MUAwQTNPPz86MU8/Pz8/Pz8/Pz81Mk8/Pz8/Pz8wMkExRjJBMU8/Pz8/Pz8/OjVPMzlPMjlPMzhPMzhPMzhPODNPOjBPPz8/Pz8/Pz8/Pzs0SzRLNEs0SzRPNDBEP0BPMzFMNUo1SjVKNUo1SzNPPz8/Pz8/Pz8/Pz8/PzYyRDJEMkQzQDBBMkAwQjNAMEEwQVJBMUBSQTBAUGJBMEJRQjBQQFFCMEBSRDJDMkUwQDBFMUEwQTFPPzRCMEEwQDFCMUBRMEExQFJAM0FRQjBAM0AyUUAwQFBAMEAwQFFAMkEwQFhAMUEwQDFBMkBRQ1EyRjFBNEEwVEFQYEJSQDBAMUIyQjBQMEBRQTFFMUBSQlBAUEAwQFMxVUEwQjJRMkAzQGBAMUEwUEEyUUBXQFRAUUBRQDBAUTBQMlEwUUAyV0BQMEAyQDBAMUAwQDBSQDNAU0FRQFFDUkA2QFAxQDRBMUQ0RTJAUDJBUUIyQDFAVEAyQlJCMVBgQzFDUEExQDNBMEFUQFBDMEAyUEFUQFFAUTBRQDJFUkFQMEAyQTBAVEIwQTJAUjBAMEIyQFBgUEBSQDJUMEJRNEBVQDBWQzJQQDJAM0FRQDJQQFFBUDFBMkEwQDJAMUEyQDFAMEFQMUEwTzIzTDBBUUBQMEAwRTFTQFBAUEQwQGBQYFBAUUFRMVFiUGFRZFFgcoB/Z2IxTz8/Pz8/Pz0xRTBFMEBQRTBWMVUwRjBFMFBgRDBgcFQwUHBEMFCAVDBQcEQxUEQwQFUwQFUwQFUwQFYwQzBAMEBQQTBBMU86MEIyTT9GQjFPNDFDMkIxRjJBMU8/PzAyQDJPPz8/Pz8/Pz8/NzFCMU0xQjpCMU8/PzcwQzFPPz8/PzMwQzFNMEMyQzFAUEIyUUAwQV87Nk8/Pz8/Pz89MEMxTz8/MDRAN0AxTz8/OzFSQV1POzJBOkEyTz85MUM/QUIwTz85MUIyRDBPPz8/Pz8/MEQwTz8yOEIxRjJBOEBRQTFQRDBNMUIyRDBPPz8/Pz8/PTNBMEAwQFBDMUM3QlJPNDFCMU8/PzAxQjFGMkA0QjRANUIwTz8/MDFRMUBSQDBAUUMxTz8/MDBDMUFSQV8/Pz8/PzgyQDJPOzdEMEYwQzhPOzFDME0xQjFPPz8/Pz8/OzBPPzMwRDBPPz8/PDJCM0ExQVJBUGNRbz85MEQyQTJPPzIyQTJEMUQwTz8/Pz86PU0wUEMwUUIzQzBPPz8/NTBDMU80MkAyQVEwQVBDMUBjUWYxQTJGMEM/RkBTQVBDMU8/MjZGMUIzQTJPPzIxQDNBUEEwQF8/PzAxQjFPPz83MEMxTz8yMUEyTTFDM0AyTz8/PzUxUkFfPz83MUIxTz8/PzwxQjFPNDFBMk8/PzAxQjFNMEQwTz85MFBBMUBWQVBAMEFfPz8wMEQwTz8/Pz8/Pz8/PzAxQzpBOUQwTTFBMkYwQzFAUEEwQVBCMk8/PzExTz8/NDJBMkBWQjRBMU80MEMzQzNCMkIxTz8/Pz8/PzZAMUsxTz8/Pz8/Pz8/PTFBOUBSMENRQlBDMU8/NjBEMUUxQDZPPzYxTjBBM08/Pz42Tz82ME8zMU8/PzwxTz8/ODBBM08/PzQxQDNAUU8/Pz8/Pz8/Pz8/Pz8/PjFPODNPNzRPNjNPODJPOTFPOjBPOzBPPz81P0lFOUY5RzhHOEcyQFRDP09PT09PT09PT09PTz8/Pz8/Pz8/Pz8/OTJFMUQwRTJDNEExQDBRQTNAUEEyQVBBM0BQQTNAUjRCMkBQQjFAUEM0QjBAMEAwRDBGMU8/NTFCMUBSQjBAUkExQDRBMUBQQTNCM0FTMUEwQTFAUEI0QDBAUEAxQVRDUEExQFNBUjBQQFBCUDBAUTBBMEJQQVBAUEEwQTBCW0FRQFBBMUAzQTJAUDRAMUEwQTBBUDFAUEBSQFVBUUFRQTJAUEJQQFBAMEAxQGAwQFAwQVBANEAxQFBAMkBRNUIyQThBUEBQQDJBUkIxQFEwUUBRMFFAUUIwQTFBU0BQQlIyQDBQQTBSMUAyUDBAMFFBMkIwQTBCMUBQNUBRQFMwQFBhUkExUTBANEUxU0UwQFBBUEBRRTBCUkFQMkBQQTBEMEA0QVBCMEFRQFJBMkIwRzBAM0BQQVAwYFBAYEEwQTNCUEBQQDBAUkExQFBBMUBQQDFBUEEwQTJAUkBRQTFAUUBSQDFAMEAwQTNBMUFQMkBTNUE5Tz8yMEFRQlNPNjdFUkExTzQyQDFBUUJRQjJPNzBCUEAxRVBEUEAwTzIyRlBAUGJRYEBQYVJPMDBEUGNRYEJSY1BAUE8wMENRYlBAaFVPNERSYF9PMz9PT0NPMFQwQVFCMVBDMkBQQjBDUEEwQ1BCM1BCMVBgUEEwQFBrQTNDMUBRQjBBUkExUGBSQVBhUEExQFFCMkBQQTJBUUExQFBEMU8/PzE1UEcwQVNhVjBCUmBxYEU0UWBxYFUxQ1JhV0hVT1NfQEM1STFAUGFQSTBAUWBRRzFAUmFQRzFAUWJQRjFGUEQyRlhPUFswQDBBM0MxQDBDMUMxRDFFMEQxTz85ME00SzRLNEwzTz84P0BBOkU5RTFBVkUxQVZFMUFWRTFAV0U6RD9AT19cU0tTS1RLVEpVSVZPU19PT05DPEM8Qz5AP09PT09LQF5BXkFfT09PT09COUc2SjRKMEExTDBPPzw/TEE8RTpFOkU6RTtEP09CTzIySzVJNkk2STZIM0BXRD9PT09PT09PT09PS09QUEtVRlJCM0ZQRDNGUEUyRVFFM0RRRTNCU0Q/Qk8/PzI/RUBeRFpFV0lTT1NfT09OQjxDPEM9Qj9PT09IQF9BXkFeQF9PT09PSEY5RjhHOEc4RzhIN0gwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OTBGMEAyTzYwQDBDMU00QFBBUE0xQFBhUEEwTjBBMEExQDBPMDJBUkAwTTFBUU8xNEBfMTBAMkAwXzIxQFJPMjJAMU80Mk8zMkBRTzE0QFBPNDFPNjRPMjFAUUBQTzIxQDFBME8/PzcwRTBLMUBQQFExRjFAUEBTQjBDMEBQY1BCMEMxQGJAUEgwQzFIMEkwQjFAUDBGMEIxUkYwQzBQQDBGMEMxQDBFMEswTTBHMUBQMkMwQjJBUkcxQFFhVTBDNUoySzFBUEoxQVBAMEMwRDBRTDBQTz8zMEIwRDFBUEAwQjBEMUNQSDFAYVFJMEJQTTBEME86MEQxRTBfPz8/Pz81MEFQQFIwRzRKMURQSzBAUE8/NjBQMEQxQFQyVDFQQzBAUUMwQFBAUzBCUzBCVDJTMEJTMEBgUEQwUEBTMUFTMEAwUGMxQGBDMEBQQFMwQGBUMEBQMEMzQzREME8/Pz89ME4wRjBGMEYwRjBPNjBGMEYwQDBFME8/Pz8/Pz8/Pz83MEUxRDFPPz8/NDBGME8/Pz8/Pz8/Pz89ME80M08yMEA0QFBAUEwxQDFAMFBAMEBURjBAMEswTz8/Pz8/Pz8/Pz8/PzMwQDFAMFBAMEBURzVCUUJQQDFGM0VQQVBgUkcwQFAyQFBAYFFAUEBQRTZEMEExQDFPPz8/Pz8/Pz8/PzQ4QDNCMUQxRFBAU0RQRTFEUUhSQzFBMVRAMUFWQDVAVUFRQFJAP0tPPz8/Pz8/PzEyTzMyQGJAM0JSRDFCUGBAUEBQMUFQQlFDNEBQMEVQYVJAUUA2UWNQYFBiU09aXz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzYxTjdPMkAwQjFOMEBYTzNAUHFQTTJAMUIyTDJAUUFRTjJAMEFQQF80MUBTTzExQFNPMTFAUEAwTzI2TzIwUEBQTzQwUk8zMEFRTzUwTzUyQDBPMUAyQFAwTzEyTzQwQTFPPz86MEAzUEcyQ1BIMERQQjBEMEBRQVBCMEQxQTBAME86MUFTMUUzRDBFMEAxSzBAMU85ME8xMEBQQzBEMkNQRzBRQFBgUEgwQFExTTBLMUNQRzBDUUswUDBMME8/OzBAUEBaMUBQQFUwQzBAUGBQRTBBMEAwQFBgUE0wTz8/Pz0xRTBFMEUwQDBDMFFDMFBDMU8/MFIyWDBBMUBQRzBGUEgwQV8/PjBWMFBFMFBEMEBgVDBAYFQwQVQwUGBEMVBEMFBwRDJUMFBgVDFQRDJUMlQwQVQwQGBEMEFUMEFUMEFUMEBQTz8/Pz4wRjBGMFBFMFYwVjBOME82MEUxRTFFMEBfPz8/Pz8/Pz8/PzQxRTFPPz8/Pz8/Pz8/Pz8/Pz8/ODFPNDFQM0gwQTNAMEBRQFNGMEIwQFAxQzBDMEYwTz8/Pz8/Pz8/Pz8/PjBAUUBTRjBCNkJURjJAMEFQQVBAUEBQYUcwQFFDUUFQQVNGMFJAUUAxQDZGM0AwTz8/Pz8/Pz8/Pz8wRDJBMkIwQTBAMkFQQlJAMUExQFFBUEVQRVJAMUBQR1BAVkNTQFFAUUBQQlIwQ19PRU8/Pz8/Pz8/PTBKNEYwUEFTQDBQQFFAUEJXQFBCUEdQZVJBUE9aUU9ZUnFgUGJwY1BgUkBgQFFiVkEwQVBgUGFQQDBRMkBRQDBBUUAwTzI0QjFCMFBDNEMwUUM0QzBHME89MEAwTTBNMEcwRTFAMEwxTz8/Pz8/OjBAUDBAMk8/Pz8/MDBPPz8/PzgwTz8/Pz8/Pz8/Pz8/PzQxTzUwTzMwTzYxTz8/PzkwRDBPPz8/PzwwTz8/NTFPPz8/Pz8/Pz8/Pz8wMEwwTDBLMUsxTz8/Pz84Mk8/Pz8zME8/Pz8/Pz86M0EwTzBPPzAxTz8/Pz8zMU8/Pz8/PDBPMjJPPz8/Pz8/Pz8/Pz0wTzQxTzMwTzcwTzEwTzoxQzBPPz8/Pz8/OjFKME8/Pz8/Pz8/Pz8/PzgwTzo0SDBPPz8/OTBPPz87MUMwSDBPPz8/Pz88MkIwTz8/Pz8/PzAxRTBPPzBAMUgwQTBSQDBGMEEwUUEwSTBAUEwyTTFPPDBSQDBGMEEwUEBQQDBGMEEwUEBQQDBJMEAwTz88MkwxUEwxUE0xTz8/Pz8/Pz82MUUyQjJBMUM0QDRAMFNAUEBSQTVDMEBVQDBGMEFRQzZAMUMxQFxINUE/TE81MU8/Pz8/Pz8/Pz8/PzAxTz89Mk87MEEwTz8/MzBBMEAxTzQwQTFAMEAxTz8/Pz8/PjBHMEgwQTBIMEMwTz4zQTBEMEUxRTBBMEEwSDJMMEwwQTFEMEEwQDBAMUAwQjFCMUswTjFEMEY1QTNAMEIxQDBAMU0yTDBHMUYxQTFCMUAxQDBPNTBPNTBIMEEwQzBPMTBJME81MkYxQjBFMUoyTzcxRjJFMEgwQTBLM081MEkxRTJFMUExSjFPMDFDMEAxTzAwRjJPMEgyQjBAMEQxSzBDMkYxTTNIMEQxQzFHMkExQzBFMEEwRjBFMUQwRjBANEEwQDFAMEUxQjFBMUQwRjBDMEYwRzBAU0BQMUAzQDFAMEAxQTFHMEIwQDBDMEExRTBCMEUwUEJQQFBBVkVXQDBAMEEwRDFCMEExQjFAMUEwRjFQYFBBUUBURFBiUEVSQDNBMkAwQjJAMEExQDBAMUUwQDBBXEAwUEBRRlFgQlEwQFBAMEAwUDNAM0AwQDJAUEBQRTFAMUAwQDFAMkExQTJAUkFQQVBCUEBQQFFCUURQMFJAMFFBUUQwQDJAM0MyQTBCM0EwQ1BBUEFQMFBAUEBQQlBBUkBYSjRMMkEyQFBAMEExQFBhRlAwQVFAMkEwQDBGMUEzSzFAMUIxRTBCMFBCUUBQQDJAMEAwQDBOM0AwTDFCME4wQDNAMk81MUEwSjFAMUIyRTJAMEAyQFBBMk81MkEwSjBAMEIwRzRAMEIyQDBQTz85MEMxSDJAMEAxQDFAUE8/ODFDMkoxQjBBMU8/NzFFMEsxQjFAMU8/NzBEMEEwQzBFMEAwQDFBME89MkYxQzFCMEIwQjFBMUQxTzBIMUAzRTFCMUQwQTBAM0ExQTBAMk4xRjJBMkAyQjFAMEAxSTNEMUExTjFFMEA4QFAxQFNAMkczRDNAMk0xQDBAMkA1QDBAU0A4QDBFMkAxQjNAMk8xQDBBMEExQDBBNUBRMEBRMUBSQTBAMEIxQjNANE45QjFAMEBQMFBBUUBQQVBBUEExQDFBUENQQVAwQVAwQjBFMkIxRDFEMkMwRzFDMUMwTz8/PzkxQzFDMkMyQzJDMEBQRDBFMUMxUEUwQTBEMUMyQTFAUEYwQzBSQzFCM0IwQFJCMU8wRTBMMEExTzUwTz8/MzFAMEsxQDBGMEEwQDJPPz8/PzczQDBAMUYxQDJAMEowSTBPPz87ME8/Pz8/Pz8xMEExRTBEMEAxRTBEM0UwQzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzUwTzcwRDBPMTBAM08/Pz8/Pz8/Pz8wME8/Pz8/PzIwTz8/Pz8/Pz8/Pz8/PzsxTzYwQDFEME01QjFNMEA4RzhHP0xKMU8/Pz8/PDBANE8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz85MU83MkAwTzEyQVAwQTBPNjFPNDJPPz0wRDBPNDBEME8/Pz8/MzJPNDBAUEMxSzFBMUFQQTFKMkAyUkBQSjJFUkwzQV8yMk8/Pz8/Pz8/Pz80MkIzQjBAMEQzTjBBMUAwQDdPMzBANUAwQDBAMUEwQDFBMEAxQTZAMUAwQDBBMUAwQTFAMEA9Tz8/NTFNMkQyTDBCMEMwTTBAUEQ0STVEMUBRSTVEMUBQMEkyTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MTBBMU8/PzIwQVBmTTNAUkEwTzMwTz8/PzUwQzBQTz8/Pz8/PzcxQDRPMjFAM0ExTDFBMEIwQDFcNEZRQDBJMEAwQDJQQlAwQDBAMUozQTFOOE8/MzBMMEUwRDFFMUQxTz8/Pz81MEAxQDBBMEExQDBBMUAwQTFAMFExUDBBME81MEEwQDFPNDBBMUAwQTBDMEEwQDFBMEAxQTBAMEBRMFAwUEA/QUY1QFJDMEE4SjJPPTJOM0kzQVFAP0BFNU8wQTJAMUAwQDFNMEAzQDFBNEkwQThAMUAwQDFHMEExQDBBMUIwQTRFMUExTTBAOUAxTjBAPU0wQTFAMEA3TzBBOEAwTz8/Pz0yTzAwQzJPNjBBMEUxQjJAMEMyQDJCMEBRQTFAUUIyQTBEMU8/Pz8/OzJPOzBBME8/PzkwTzowQDFFMEMwTz8/MzBBMEAxSjBBMEAwQzBBMUAwQTBHMEExTzAwUEEwQVAwUTFAMUEwQDFCM0MyQzJEME8+MEBQQjBAMFBAMEAxQFFDMFUxQjBAMUQwUEIxQjFAUUA0QTBBMUUwRDBFMUUwTzkwQDFEMEUxRDFDMUBQMEAxQDFCMUBfMDBGMEYxQzBAMEYxQjBAMUUwQTFAMEAxTzowRTNDMEYzQFMwQDJCMkAwUzBGMUEwTzYwTzFGMEYwRjJFMEUzSzBFMEQyQjRBM0E9TzcwRTBFME8/PzUyQT1PPz8/PzBDNEIzQD1fPz8/Pz0wQj1PPz83P0BAN0gxQVJKM0wzTDFBUEwzTz8/MTFCUEMwQTZAUE1RMEExQDBBMUAwUTFQMFExUDBQMEBTMEEwQDFBMEAxQTBAMUE0QTBBMUAwQDVAUUBQQVFAUEFSRzBAUEJQQlcwRFJDMEMwUEBRQDBEMkEwRDBJM0AwUEoxUEBSRDBAMEEzQDFENkExRzBAUEJRQzBDUEBQQDBBMUAwUTFQMFExUDBQMEFQQFFAUzBBMEAwQFEwUDFRMFBBUUBQQVBBMEExQDBQMEFQQFFBUEBQR1AwQDFBMkBRQFBBUUpRQDRBMUBUQFFAUkAzQFBAUEAxUkAwQDBAMUBQQGIxQjBAMEIyQzBOMU8zRDBGMkM0QTFANEExQFNJMEQwRjBEMEBQQzBAUkJabzAwTz8/MEUwRTBFMEQyQTVANlkwTz8/NjBEMUUxQjFAUEIxQFBBNkZvPz8/ODBLMkEwRTJAUkZvPzwwTzswQ1BKNFFJMUBQYVswQmBaMUBQYVk3RzdIME8/Pz8/Pz81ME8/Pz8zMUAwQTBNM0BRRTFAUkBRMEAwRTFBMUIwQTpMMEAyQTFAMEMwQDBAUEYxQTBAMEBSMUAwUDFAMEAyQDFAMkBRQlFDMkEwQFAwUDBAVEA1QFBAUUAxRDBAMEA0QzBAUDFAM0EzRDBAMUQwQFAwQDFAMkIwQDBQSzNAMUIxQjJAUGBIMEA0QTNBMEAwQTBAUEozQDBCUEIwQDBDMEkwQDBBMkBQQzBDMEYwRjJJMEgyQDBAMEAwSDFMMUEyQDBAMUIwTzBAUDFBM08zMUAwQDBANE8yM0AwQjBAUE8wMEIxQDBBNU4wQDNDMEEwQDBOMEAwUkMyQTBOMEIwRTJAME0wQTFIME8xTzwwTz0xTzwwTz8/PTBPPz8/Pz8/Pz8/Pz8/Pz8/PzkwQVZCMEFgUTBQbz85MlJAUjBCMmFAUG8/NjNAV0MzQDNAMkUwQTFCMkYwRzBPME8+MU8xTzBPPz89MEIwTz8/Pz8/Pz8/Pz81MU84ME4zTzcxTz8/Pz8/Pz8/Pz8/OzBOMkYwTDVAMEwwQjBCU0swRTRPPz8/Pz8/Pz8/Pz8/OTBBMUEwSzBDMUBUTDBCMkAwQDBPMjRNNEA0Tz8wMEM6QDNAUEEzUTBCUGJAUWBTQV8/Pz8/MjFPNjFPMzBPNjBPNjBPPz8/Pz8/Pz8/PzIxQDBPMzNPMjJAUEAxTTBAMVFAUkAwRTNBMENRQDFAMEY0QDVAMEMwTzc1QzJPPz8/Pz80Mk83MUAwRTBAMEAwRjFBMkUxQVBHMlAwRzJCMUEwQlBPMzNPPz8/Pz4wQjFAUDBSMEQwQTBAUEBSMEcwQTBBME8/Pz81M0ExSjBBMU87ME89MEAyTzYwQVBAUDJCVDNBMUJUMUQzRTBFMk8yNkA0QDFBM0IxQTBAMEAyQTFAMEAxRTBBMUMxQFBBU0AwQjFAMUBRQDBAUDBBUkoySDJGMEAyQjNDMEBQQTBBM0ExQzRBMEEwQTBAUkIxSDBAUEMwTzIwTzgwTz8wM083MU8/Pz8/Pz8/NDBPPz8/OzBPPz8xMEAwQzJCM0EwQVBDMUAwUzJTMVBCMVFCMEBQRDBAMVIwQFBEMEYxQjNCMU80MFBCMEBQMEQwRDBPPz8wMEFSMEAwUEMxQzBAMFBDMUMwQDFEMUQxSzBAMUBUMEBQMEMwYUIwQFBEMFAwQzFDMUUwQDBEMEYxTzIwQTNDMkYwQzBGMEUwTz8/OTJDMVBCMkQxRTBfPzoxTzAzQDVEMUIyQFAzQFBAMkEwTz85MUIzQzJDMkIzQjNCMkMxTzYwSDBBMkFRQFMwQDFAUEAwUEBRRDBQQDBRQVJEMUFWSDBAME8/Pz8/ODBPMTNBMU8yMEAwQTFCMEswSjBPPz8/Pz8/Pz8/Pz8/NTBAMFBAME8yQTFVMEszQVJBMU8wRzNPNTJPPz8/Pz8/Pz8/PzcyQDBRQzBBM0UxR1FBUkIxQTBAMkRSQlBAUjFAMEAzQFtAVUQxQ19PRU8/Pz8/MjNMMUUwQlIwQjFBMUAyQDFAMEFQQDBAMkAwQFBBUDFVQDlAUGNQQVRAUkBVQVtDUEEyQFFCVUBfT09AUDVAMUFRQFBAYFA0Q1FAU0BQQVFCUUBQQ1A0QFNAMEEwQVBAMkBSQDBQQFBAVUAzQDBQQDBAVUJUQFZBMUBRMEAxUkNSQDBEMFFAMEEwQDFAMkAwU0EwQDBANUAxQTZAUEBkRDRFMEAwQFFAMEAwQDBBMkA0QTBCMUAzQFVCMkAyQjJANEAwQjBAMUAwQTJENkAwQFVAMUIzQjBAWEI0QTJEMUAwQjFAUGBQYlBAUUMwQDBDNUAySDBBMEFQQzFEMUAwYEAwUHCAYzFXMEEzTz8/Pz8/PzAyRjJIMkFSQzBANEQzQDJRQTBAMU0xRzFPPz8/Pz8wMFAwQGFRMEAxQWFAUDBVQFFAUEJSQFBBUEBUQGBQMEBQQFJAUEAyQFwwTzowQDBAMEEwQFJBMEFQQlNDUUAwQGBQYVBgcGBzYFFgUWBFMEBQYFCBYFFAMEFQcGJHMEAxYUAwQTRKMEFgUEIxQVFLMlFCMUBQTDNFME8/Pz8/Pz89MEowQ1BAMkFQQFowQFBiQTBDXDBgUkIwQV00QzFdM08/Pz8/Pz8/Pz86MEJQQDBAUEFdMGFUQl0wYVVBXTFSQDFAUU0yUUEzTzFPPz8/Pz8/Pz8yM0AxQVBNMFBgUTJAUWAwSzBwYFBAMkFQYEwyUUAxQl0xUkAyQV4zQDRPPz8/Pz8/Pzo0QDRAMEsyQTJCUUBQRjBBUGBVQFFgQVcwQVBwYVFIVDFCUHCAUWFQQFFgU0IwQlBgUGBwgHRgcFJFM0JQYVBBUEFSQDBEMkJRQFFBX0tDMEAwSDBgMEBgUUAwQDFQYIAwQGAwQVFAMVBCUEFQMEAyQFBAUEAwQDFGM0AwTz81MUBQMFJAUUMyQFRAUkIwQGNRQVJCMEFQQFFBUEBRQzBEMUAxTz8/Pz8/PzcwTz88MEcxQDBIMkIwQWBQQTBCMEI0QjFDMFEwQzBQQjBAMEAyQDFDMEIwRTFDMkQxQTNAUEMxQDBAMEMxQzNAMUBQQFFAMEBQQVFDMEBQQFFAMVNAUkMwQDFFMEBRQFNBMkgwQFBAMEIwQjBRTzRCMEEwQDBKMUEwQFBAMkQ0QDFGMkFTQDBAMEEzQFBAMUYxQDNAMkUwQDBAMkgwQDBDMEAwQTFGME0wQDBDMEBSMEEwSjBEMEAwQTBRQFFCMUswQTJBOUwwQjBDMEAxQDNNMEIwRTFAMk0wQDBEMEEyQDFPMUAwQTdPMUMxQDRPMDBEMEI0QDBNMUAxRzFPMEAwQDFHMU4xQTBJME8wTzBMME8xMEowTzAwSjBPMDBMME4wTz4wTz8/Pz8/Pz8/Pz8/Pz8wMFNBUEIwUUBRMEJfPzk2QFExQ1BDUzFPPzAzQTFAUUAwRjJBMUgyQTNGMEIwQDNAMEsyQDBOMUwwTzAwTzAwTzAwTz89ME80MEMxTz8/Pz8/Pz8/PzowQDBOMUUwUE8/Pz8/Pz8/Pz8/Pz8/PzYwQFBPNDFAUE8zMEAwQFAwTzIxQTBPNDFPPz8/Pz8/Pz8/Pz82Mk8zM0AwTzIyQDJPMzhMMEQ1Tz8wMFIxSFJAUGFTQlBBMENSQVBCMk8/Pz8/OzFPPz8/PTBDMU8/Pz8/Pz8/Pz8/OzFPNzBAME8xMEAyQDJDMUkzQDBQQVMwQFFJM0AyQjFAUEAwRzJKMUAzTz8/Pz8/Pz8/PzIxRTJINUExQjJIMUBSQDBPNTFPPz8/Pz8wMEAwQTBAUkQwQTFAMEBQMUAxSDNBME8/Pz83MUAwQDBAMEUwQDNCME8/PzcwQzBPNjNSQVBAUEMzUEAwQVBAUEMxQFBCM0QyRDJPMjBAM0IyQTNAUEExQDBBMEQzQTJCMUExQjBAMFJAUTBBMEExQzNAMUFTQFVFMEEwQFkwSTBEMkAwQDJAMEQzRzFAMEEyRDhJMEYwRTFHMk83MEowTzkwRDBPM0MxTzgxTzQyTzgxTz8/Pz8/Pz8/Pz80MEBUMEBQMEIwQFJBMEBSQjJDMkEwQVFCMkQwQDFCMU0wQzJDMUswQDBDMUBgQjBAYDBPPz4xQjFAMEQyUEEwUEBQQjBAMFBLMUQwRTBEMkIwRjBCMEBQQzFAMEIwQFFDMFBEMEAwQzFDMEBUMU8wMUAxQDVANEBQQDRBMUExQjlEMUIzQjNEMUQxTz81MEQwQFBBNkEyQzJDMEBQTzYxQjFANEEyQjBANEIzRTBFMEoxTz8/ODFSMEFQQjFRQDFAMEYxQjNDME81MEkxQFBgUEBSQFMwQFFAUkBRRTJAUUBQQFBFMUBRQDFSTz8/Pz8/MDFAMU8wQTBAM04zQDFBMkwwTz8/Pz8/Pz8/Pz8/Pz8yMEAxQDJPM0BRQFJJMEEyQFBAVUY1QjBCMEYyQDNPMTFPPz8/Pz8/Pz8/PzYwQVBAMkcwQDNBMVBBUEBTQzRBUUNQQVBAW0VRQjBAWUA7UEFXQTNBXz8/Pz8/Pz0zQzBDMEk0RDFAMEFTQjNAUEAyQDNDUGBSQTBBN0hUQDVAMFZBUEBfR0FUT1hQQVBAUEBSQFNAUDBBVUBQRVBhUUBQQVBAUUAwQVBAUEFSQFFBUEBSQFFAMEBQMEBQQDBTQDBAUEVQNEBQQFFAMkEwQFAxQFBAMEBRQFAwQDVBMFBAMEIwQDBUQFFANEBSQzFAM0AwQDFBM0E0QDBAUEBQQjBDUDFAUUAwQFNBMUA3QzFDMEIwRDNBMEE0QlFAM0AwQTBCNUBQQzFCMEEwRTBAMEEwQDZDUDRGMUA0QjBAMEBSMEAxRzBCMEBQQlBAUGFRQjJCMEEzQDBCMkIzQzFDMUQxQDBgQTBQcGMxQDBEMkEzQjJPPz8/Pz81MUIzRDFBMEYwQFA0RDFAMUAxQTFAUEBQQFJDMkA0RzBLMk8/Pz8/PDBQMUJQMEAzUEAwYVBAU0AwQ1BCUEBRQFBAU0FQQFJAM1JAUUIwTz80NUIwQDBAMUBQQlBCUEVQMUFRcIBQcmFwUWBRYVBCMUBQYEFhUkBQYIBwYDFVMUExQzFAUWAwSjBBUDFAMEBSYUozQzFBUE8zM08/Pz8/Pz83MUMwSjBCUUAwQFBhUUowQFBgQjJBYEwwYFBCMUFQbTJCMUFQbjBAMEIzTjBFMk8/Pz8/Pz8/OzFDMEAxTTBRRDFQbTNBMkFdMlMwQl0wQjBCMk4xQzBPPz8/Pz8/Pz0yQzNNMVFAMkJQMEswQFVCUUsxVENQQDBKNEAwQFFgXTRAMEAyTz8/Pz8/Pz86MFBANEJcMEJTQVFgMVcwQVBjUkBggHNQRTBAYFCRYlFAUWBRYFFEMEFScVBgUGBQYIBjUEIyQlFgc2BwgGBQRzNEUDJSRzFBMkFQQFFDP0hPMGAwUGBQYFAwUDBiUTBQMUFQQDBgM1RAMkFUQFJENEIwTz8yMkAwQDFAMEUzQFAwQFFEMkBQMUNUNEAyQVBHMEQwQDBAM=","C0":"8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8zMU8/Pz8/Pz8/ODNPPz8/Pz83M08wMEA1QTNPPz8/Pz8yM00xQDtDM0MwTz8/Pz8/NTBCMEE6QzJFMEIyTz8/Pz86MEEyQDFAMUIwQDFDMEA1QTJFNk8/Pz8/NjBAMUIxQDFAMkExQTVAMkAxSzFBME8/Pz8/NDBAMEEwQDBAMUAxQTFENEMxRzBDM08/Pz8/NTBAMEExQTBAMUAxQTBAMUIyQjBAMUgwQTNPPz8/PzUwQDBCMUkxQDZAMEEzRDJBMEA0Tz8/Pz86M0sxQjFBMkBQQTNAMUExQDBRTz8/PzYxTzAxQDBMNkA4QDJAMUEwQTFPPz8+MUYyTTNDMEM1QDJAMEA0QDZAMUE0QDBPPz89MUMxQDFAMEoxQDRBOEBTQjRANUwwTz88M0c0RzBAMUgxQTFBMEEwQTVAVEAwQTBAU0AzQDFENk8/ODBDMEQwQzJHNEcyQDFAMkAwQTFCMkAxQFBCMUEwQTFAMEMwQjNAMEAxTz84MUUwQTFDMkEwQTFAVEQzQVZBMEIxQTFAMEUxQDFHMEQwQDBAMUEwRDBAME8xM0EwQjNANEEyQTRAMUMwQDNDMEAwQDJBUUYwQDBBMUMxQzBAMEEwRzBAMEAyQDBBMUAwQTFAMUIxRzFAMUA0QjNDMEIwQTJCMkEwQTFBMEIyQjNBMUUzQDFCMkMwQDRHMEAwQTJAMkAwQTBBN0UwRDFBMEAwQzBDM0IyQTVAMkAyQFFAUkE0QTJAMUAyQjBANUQ0QjBBMEMwQDNAM0UwQTBAMEAxQjFBMEA7QTVIMkE1QjZEMUAwQThGMVFGMkJQQTFDMEAwUkBRQTBEMUBVQDlAMEQxQDBBMEAxQDJCMEA1QFBAUUMwQjBUQTBAMEAxQFVAMEcwUUcxQlIyQDBAMEBRQFNAWEAxQTVCOUFQRTFAWkAxQVJCMUE7QDJSQFBAMEcySTFAU0EyQDJAU0FXQzBAM0AxQDBDMkEwQDZBUEBQQjJAUEEyQFNAMEBUQFZAUUBhV0AwQzBDUEkxQFFAMEE0QlJAU0Q0QFBAUUBaQzZBU0A/RUBTQFBAM0FSQlBBUEAwUEA3SDtAUEVQQDBAUEQ1QVZAVkA0QTJBUEBRQTBAWkAwUUAwQFJAMUBWQDBAUEAwUEBRQFBAUEAwQFFAUUBXMEBQYFNANUNQQFBBMkEwQDJAUkFdQDNCMkJQQFBBMkAyQFBCUUA1QTBQQFJAMkAxQDJBU0AwQTBBNEIwQTRGMEA0QFFAUkA7QVFAWkAzQDBAMEBRQ1NAMEMwQFEwQDJAUEBTQFFAUEAxQzBAMEBSQDJEMEAzQDBBNUAwSjVAMkEwQTZAUUJXQDFBMEBVQFFAMUJTQDBBUEFQQVBAVEAwQFJAUEUwQzBAUkkxQFBAUDNAXTBBWkAxQjVAUkAwQDFBMkAxQDBAUUEwQTBAVkA0QDFAMkFRQFBAMUAwQDBEMUIzTDBAUUAzTTBAMUAwQTJBMUAxQTJAUDdAMkFQQVdAMkBQQVBAMUBQQFFAUEFVQFRBMEQwQDBDM0w0TzIxQFBGNEAxQFJAUEA5QFBBUEFRQDNBMUBRQVBAUEJSQFFAMFVAUTBBMEQzQDBAMk40TzA0RDBBMEBQQjFAUEBQQFFAMUAxQDBANkAyQFAwQFBDUUBRQFVAUDNBU0QwRTNAMk4wQDFPMDBAMkcxQDFBNEAwQDBAMUBUQ1NBMEAwQTBAMEFRQFBAUDNANkAxQFNCMEcyQTBMMEEwTzQzRTJAMEAyQlVAMUBQQTFCUEAwQDFCU0BQQDJAUUFQMEA6QFFEMEcyTzAzTzIyRzJEM0AwQjFAUEAwUDFRQDFAMUBRQFJCUEBQQTBAUEBVQDBAMUBQQTBFMEU2TzBPMjRGMUAwQDBAOUE0QTBAUEBUQVRDUEAyQlAzQTBAMEAzQDBFMUUwQFBAMU8+OEYyQTFCMkQyQFBBMkBTQ1NDU0AwQFJAUkQ2RTBFNk89MEMxQVBAMEQwQDBAMUA1QTdCMUBQMkBRQFFFUEAxQFBBVEBRQTBAUUMwRDBFMUExQDBPOzBBMEAwQFBAUUAwQzBAMEEwQDBAMkAwQTBAMkMzQFBAUUBQQFBAMUBQY0A0QFJAU0AyQDFAMkAwQTFEMkBVTzkwQDJBM1FKMkAzQjdAMEJQQFJBU0FSQDBAVUAwUkAxQDBCMUAxQDFAMUAwQjJEVE81MEA3QFAxQDBGMEEwQDBHMUBWQVBAMUBQQFFANEBQQDZAMkAxRjBANUAwQDBCMEBRQVBCUk83MkBQQVZHMUAwSTJAUUAwUEJRQVBAUEBTQFAwQFFAU0IxQDBJM0AwQDBAMEMxUEZSTzMwQDBBUEAwYVFAMEAxRTBBME0xQTJBUENSQFBANUBRQDRAMFEwSzRAMUMxQDBQQGBRQVNPMTFCUEBQYVNAMUUwTzBAMEExQVBAUENTQDBAUUBQQFFAM0AwTjFAUDFAMEQzQFJAYVAwU0sxQFFBUEBQQlBAMUExQDBDMU8wMEExQVBCUTBSQDJAUEBQQFFAMkAwQDBPMEAwQDFAMEIwQjBAUUNQNEk1QlBhUEBSQjFCMEAxTzE1QVBAMEBQQVBAU0BQQVRAUE8zMEAwQTBAMEI4RFEwSTJAMUNQMVJDMUAwQTNAME8yQDBSQDJCUEBVQDFAUDFAUEExTzBAMEAxQzJAM0BRQFBAU0AxRjBBMkNQQVlAMEAzQDBOM0AyQDBAMFFAUEBQQFBAM1A0QFRPMEAxQDFDMUAxQjRBUEExRTBDMUAwQFBBVEA1QTBAMFBPMTJCMUE3QDBAUEJRQVA0TzAwQjNAMEEzQFRANkAxQjBFMUBQQTNCMUAwUDZPMTFAUUAyQDJAUEBSQDNAVEFRTzIwQTBAMkAwQTZCMkBRQDFIMkAxQFFDMUAzQDBANU8wQDJBM0BTQDBBMUA1QVBAXzM3QDFCNUA1QTJJM0EwQTBDNkFTTzIwUDBAMVJAMkBUQTBBUEBUTzIxUUBQQFtBMkBWSjVGMEA0QVNPMUEwQDBAUUBQQD9AQVJOMEEwQFAzQFBAUUIwQFNAM0EwTzAwRzBAMEAwUDlNMUEwQDJBW0FYQDBPMkAxQDhBMkMwTzA3QzBANEEwQDZJMUEwRDNAUEEzQDNBV0EyTDFAM0AxQDJBNU8wNkIyRjBAMEAwQjVEM0E0QTJBNkBWQFRBUEMwQDJCNkExQjBBMUEwQjBAMkw5QzJGNEE3QzRBMEBTQjFSQF5BUkczQTFCMUIwQTBAMUUwQTFJPEIxQTRAMUE3QTRBNEA/TUBUSTBAUzBDMUAxQDVCMEIxRDFDOUE0QDpBMkE2QFEyQTVAP05EMkIwRThDMEExQzBEMkIxQVNDNEFRQlBGMEJQQlFBU0BTQDBCP09DQzBAOkAzQjBANEI5QDhBNUAyQVJAMkIxQFBAVEA4Qj9GQTRCUkMyQTBAM0ExQDpCMEE4QTNAVkAxQzFBWEIyQDZBP0dDWkFUQFFBMUA2QFZAU0IzQjBAUUI6Q1I6QTxDOEQ8QDJEM0EyQVNHUUBWQDJBV0I1QF9HQThAWENUSjVDP0ZBUUVZQDZAW0xVQDFDUUA/QEZQRzZCM0JZQFJGVkBRRzxAOEA0RF1AP0VBWUE/R0hfQUI/R0A/SUZdTT9PT0RDP0xAX0E1SjJPN0U2Tzw/T09PT09PT0lPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzUxQVFMN0AxRVBLMEEwQFFAVkRSMEYwQDBAUEEyQFFAUEBQQ2FDM0NQYVFgUGBSYlFiUEJQRGF/YGBQYX9vY28yTz8/Pz8yMkwxTz8/MzNHNEcwQlBHM1cwQVBgUEYxUWBXMFBgUGBHMlBhRjBAUEJQRTFCUUUwQFFgUUUwUGJQRjBDVzBBUHBRRTFQQGBQRjFAYHBXMEFgcGBQRTBAYlBHMFBgcIBnMGBRYFczUEcxUEBQRzRQRTBAUUBhRjFBUEcxQVFFNUcwQlBHMFBBUEYxQlBHMFFJMUBRRzNHMkFQRzNIMkBQRjFAMEoxSDFPPz8/Pz81MEIyRjFBMkYwUkJWTz8/NzZGMEMxTzcxTz8/Pz8/Pz8/PzkyQTNCMU80Nk8/Pz4xQjFPPz8/Pz8xMUMwTz8/Pz8/Pz8/Pz81MUEyTz8/Pz8/Pz0wQzFPPz83MUMwRjBEMEYyQTJCNEMwTz8/Pz8/Pz8/Pz88MEM0QDRCOkE0QjFGXz8/PzUwRDBPNDZPPz83MUMwTz8/PjFCOkMzQTNCNEA5RjZAUEIwQFYyQjBPPz83MEMzQTNDMU8/Pz8/Pz8/Pz8/PzoyQDRDME8/Pz81MEQwRjBDM0IzQjRBMkQwQFBkVjJCMEYyQTFPOzBEMkMyQjhDUUJTQFFBMk8/Pz88MUMwTz8/Pz86MEQwTz8yMkIwRjJBMUYxQzNCM0IzQjNBM0IxTjNBMVNAXzQ3QFBBMUJQQDFWQVJDU0BWMlBDVEBRQzNCN08/MjFRMENSQVFCMkMyRDJBMk8/MjFDMEYyQTFGMUMzQjNCMEYxUEEwQFJBNEEzQzFAUEExQlFBXz8/PjFDMkMwTzQwQFRPPz8+MUIxTz8/Pz86MkEyQzNCMU8/Pz8/PzExUjBAVkJSQ1BEUEIwUEQ0QDFGM0AxRzBEMUMyQzBPOzNBMUBbRjJCMEYyQTFOMEUwRDFCNEE0QjJCMUJQQDBAUGFRQFBvPz8/Pz8/PzQyQTFGMUMzQjBAUUEwQFJCMEYxUEEwQFFDN0FRMEFSQDJPPz83MUMwRjZBU0BQQFRBYFBBUGJSQF8/Pz4xQTJAUEIxVjFCMUEyQTZPPz8/Pz8/Pz8/Pz8/Pz8/PzAyQTNCMUYxQjFGNk80MkE1QTBBUEEwQ1EwQ1FDUUAwQFJCM0IyQzJDMkIyRDBPPz8wMUMxRDFEMEBUQFFDMEYyUUNTQF8/Pz8/Pz8/Pz83MUMwRjFDMEYxQzBCUkBfPz8/NTFDME82Mk8/Pzk3RDBAUEExQFJANEIxQVFAMEBRQTJPPz8/NTFDME82Mk8/Pz8/PzUwSjZBUjBDUUVRSlFDUkRQQ1RCU0dRYFFAUGJRRVBBXz8/Pz8/Pz8/PzcxQzBPNDFCOE8/OTBDMU8/Pz8/Pz82MEQwTzs2Tz8/PzUxQTJPNDZPPz8/Pz8/PzQxQzJCNEAyQVEwQVYwVEBRQjFGMUMwTz85MUIxTzQyQTRBMUYxQjNCMU8/PzcwRDBPPz8/Pz8/PjFPPz80MUI4QFBCMEFRQTBBUUEwQFlBM0IxRjFTQF8/Pzc4QjFPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzExQTNDMU8/PzAxQjpCM0I0QTxAMkQxRDBBU0BdMEQ3RjZGM0A/SUA1QjJDMEY2QlFBUEEzQTNPPz8/PTBAPEEzTz8/Pz8+MUAwQTNPPz8/Pz80MU8/Pz8/Pz8/Pz8/Pz8/Pz8/NjFPPz8/Pz8xQzJPPz8/Pzs2TTFCMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Qk8/NT9DTz80P0NPPzQ/Q08/ND9DTz81P0JPPzU/Qk8/NT9BTz82P0FPPzc/QE8/Nz9ATz83P0BPPzg+Tz85Pk8/Oj1PPzo9Tz8/MDZPPz8zNE8/PzUxTz8/NzBPPz8/Pz8/Pz8/Pzk/T09PT09PT0lFV0U7R1VHOkhUSDlIVEg4SVRIOUhUSDlIVEc6R1ZGO0VYQz9PT09PT09PS08/Pz83Mk86OE82Ok81Ok80O080PE8zPE8zPE8zPE8zPE8zO081Ok82N08/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8zM0c0RzRHNEc0RzRHNEc0RzRHNkAwQzRAM0I0QDNCMkBQQTBFMUBQRzJAUEcxQVBHMUFQRzVGMUBSRjZFM0BRRTFDUEUwRFBGNFBGMkBRRjJAUEc0RzBCMEUwSzFBMEcySTJKMkQxQjNCMkIzQTJEMkExRTFBMU8/Pz8/Pz8/MzRPOTFDUUAxQFBAMkAyQzBFMENQQFJAVUBRSTFCZVFAU0NQQzFAUGBRYVBgUGFRY1NkUkBTYnWAdWBYYF9vYjFPPzYwTz8/ODNKMk8wMEszRzBBUUgySDRIMEBRRzFAUkcwQVkyUEgwQFBAWTBRSTBLMEoySDFAUEcwQFFgUEYwQFBwgFBHMFBggGBGMEJQaDBAUWBHMEJgRjFAUIBgRzBQYIBgSDBgcFBHMEBgUUYwQlBJM0gyWDBAUkcxQFBLMEkzSDNHMEFQSDJAWTJJMkUwQjBBUEIyQzBDMkMxSjFPPz8/MjFCOUQwRj1BUEAxQFFCM0MwQVBAMEFQRDBPPz8+M0EwSDBPPz8/PzEyQjJCN080OUIwTz8/PzUwRDBIMU8/Pz8/NjFCMU80MEMxTz8/NzBEMEAwTz8/Pz84MkExRjhCMU02Tz8/Pz8/MjRPPzMwRDBPNDBDMU8/Pz4xQjhNOEE0QTRBM0M0QDRBNEEyTzsxQjFNMkE6QjFNMEMxTz8/MDFCMUYyQjNBMUYxQjFPNjJPNjFCOE0xQzdBUkFQMEQwUkAwQlJBVjFBMk87MEMxTTFDM0AzRDBPPTJPNjFCM0EzQzFNMUEzQzJDMUYxQTNDMUIwQDBOMUE/QEYxQT9PQ0BQQVFCWEEyTz8/PjZAUEEwQVJANEIyQzhNMEQyQTtBMkYwQzRAMFNBNEEzQjlAUEEwQVJAMk8/OTBDMUYxU0BSQDJAVEBRQjNDN0JRQV8/Pzc5QjBCUUFSQTFGMFBCMEBRQTJNMUEwQFdNP09CSFFCVkFRQl80MUIzQTJNOUAzQzFEMEAxQjFAUEExQFBDMkIyTz8/NzRAMEAxTz8/Pz83NkYxQjRBMUY2RjFCMU8/OzFPMjFPPz86MEQyQjFPNDJAMk8/NDJPPz87ME8/Pz8yMEQzQDJNP0IxTTBQQjFfPzIwRDFEMUQwTTFCMU8/Pz8/Pz82MEQwTz8yMUEwQFJBMk0wQzNBP0dAU0FRQTJGNk8/PzgyQjZPPz8+MUIxRjBDMUYwUUEwQFYxQjFGMEQwTz8/ODNKMEMzQTBPPz83MEQyQTJPNDdEME8+ME83MUI/TThCMU8/PzAwRDNAMkFSQVZNOEIyQzJDMUYwQzJDMU0xQTRBOUYwQz9PQDhAUUMxTz8/PjBDM0IxTzs2Tz8/MDFCM0IxRjBUQlIxVjFCMUBTQV8/PzA4QzNAMk87Nk8/Pzc0QDBIME8/Pz8/Pz8/MjFPPz8/OTFCMU8/PzcwQzFNMUIxTzQwUEExQF8/PzAxQjFGMEMyRDJCNEEzQzFEME8/PzAwQzFPNDFCMU8/MjZPPzIxQTJNMUIxTz8yNk80MUE5TTBCNEE0QDNAUEExQlBAMUFRQDBBUEMyQzFPPz83Nk8/Pz81MUI0QDNENEA4Tz8/Pz8/MTJBMUAwTz8wMEMxTz8/NzZPPz8/Pz8/MEMyQDFAMU02TTBCNEIxTTBDMkI0QDpBUURRQlFBMkBTSF8/Pz8/Pz89MUE5TTBDM0E7QTRBMkEzTz86MUIxTz8/Pz8/Pz8/Pz8/Pz82MEMxTz8yNk8/MjBEMEY5QTFGMUMwTzU0Tz8/ODBDMkMxQFNCU0JSMEFRQTlNMEQyQjRANUA0QjJDMUAxTz8/PzIxQjpBMk80Nk8/PzAwRDNAP0BNOEIxTTBQQjBBUzFWMEQwTz83MEA/RkI4RDBPMjFPPzcwRTBFMEQyRzBBOk8xMU8/PjFANkowRTFAMEE6STJPPz81MU8/MDFANkIxTTBPPz8/PzExRDBMMU8/Pz8/MTFOMEIyTz8/PzUwQjNBM00wQTRCMk8/PzcwQjJAUkRRQl8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Nj9PT0NIP0VMP0JNP0JNP0JOP0FOP0BPP0BPP0BPP0BPP0BPP0BPP0BPP0BPP0BPMU8/MD9PT09PT09HQz9KRz9HST9GST9GST9GSj9FSj9FSj9FST9GST9HRz9PT09PT0hPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NDBJNEYxQDJFMkAyRDdEMkA0QzJANEI2QFFCNUFRQjVCUEI1QlBCNUJQQjVCUzRAUGFTNUJTNkFTMkBQM0MyQFAzRDFAVEQxQVJFMkFRRTJAUkU2RTBANEc0RzBAUkc0RzNJMkowTz8/Pz8/MzhPPzIwQFJCU082N0VSQTFPNDVBUUJRQjJPNzBCUEAxRVBEUEAwTzIyRlBAUGJRYEBQYVJPMDBEUGNRYEJSY1BAUE8wMENRYlBAaFNPMTREUmBbTzc/Qk81Ok8/NjBIMkBQRzBBUkUzQVFEMEJYMkAxRTRAUEYwQlBAMEYwQFBKMEAzQzRBUUMxRVBFM1FFMEVRQzFDUUUyUGBSQjBBUWJCOkA3QVBANkFQQFRCMkFSQzJAUEBRRDRAUUUyQVJDMUFQQlBFM0AyQzBAUEFXQlBhVENQYlRFUGBRQjNCUkMyQFBAVDNAU0I3QFFCMUExQTBJMVFEMUFRSDJHM08/Pz8/Pz8/PzYyQDFAU0EwTzAxSFBBUU8xQFJjUWNQTjBBUGBYYlBNMUNYYFBgUE0wRVRhc2BQTDdRY3BgcWFcMEZRYHFgc2FQSzNDWWFRSjJGVmNfT1FaT1RaT1hWT19XX09AQj9ATzM7TzQwQTNBUk8zMkJRYlFPMzFDUGRQTzMwQlJiUk8xMkBQYFJiUk8wQDFBVGNRTzNAVGRRTjRBU2VQTjJDUmRSTTJFUGBQRVBKNU5UQjdOX0FJX0VPX1BfMTFEMUAwQTNDMUQxQDBDMkIyQzFEMUUwRTBEMUQxTz8/Pz8/Pz8/MTJPOzZPODhPNzhPNzhPNzhPNzhPNzhPODdPOTRPPz8/Pz8/Pz83PE8yOE83N084Nk84N084N084N084N084N084N084N084NU86NE87M08/Pz8/PD9fUFFDX0pIX0RMX0JOX0FOX0FOX0BPX0BPX0BPUF9PUF9PUF9PUF9PUF9PUF5PUl1PX1ZfT09PT09PT09PT01FP0lGP0lHP0hHP0hHP0hGP0pFP0xBP09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0E/TUI/TEIxQz9HRz9JQz9PT09PT09PT09PT09PT09PTEEwQT9LRD9LRD9LRD9MQj9PT09PT09PT09PT09PT09PT0dDP0lIP0ZKP0VLP0RLP0RLP0RLP0RLP0RLP0RKP0ZJP0dHP09PT09PRU8/Pz80Nk83OU81O08yPU8zPE8zPE8zPE8zPE8wP08wPk8yNkFeST9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09GT19fX1FQT1daTVJBUUI4TVNAMEU2TVNHNk1SSTZMUkk2TFJKNUxRSzVLUks2SlJLNklTSzZIVUk3RVhIOUVfT09FTz8/Pz8/Pz8/PzQyTzs4RDVKPEA2TD9DTD9DTD9ESz9ESz9ESz9FRj9PT09PT09PT09PT09PT09PT0ZDP0tFP0lHP0hHP0hHP0hHP0hHP0lFP0xBP09PT09PT09PT09PT09PQUFfTkNfTENfTENfTUJfTUFfTkFfT09PT09PT09PT09PT09PT0FIP0VMP0JNP0JOP0FOP0BPP0BPP0BPP0BPP0BPP0BPMD9PMD5PMT5PMjBAOU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMU8/NTBOMEExTz8zM0MxRjBPPjBFME81MEEwRDBCMEBTTzcwQDJANEBUTzcyQGBQQVAwUkAxTzgxUEJQQFFDMU82M0AzQTBPPzIwQzFCMU82MEMwQjFAMEAyTzowQDZAUDNPOjJBVE88MUBQQFNAME89MUFSQDFPOzJBMkAwUDBPPTFAMkAwQDBPPzA0QDBRTz8wMEAyQDBPPjNANE8/MDJAUUAwTz8wMUBUTz8wQjBAMEBfPzAyQDBAUk8/MDdPPzAzQDBAXz8wOE8/MDBTQFFPPjJCMEAxTz40QTJPPzIyQDFPPzBBMUEwTz80MEBUTz4wQTJAU08/MUBSQFBBME88MEAwQTBRMU8/MUEwQTNAMU87MkIxQDFPPjFANE8/Pz8/Pz8/PzUxTzczQVRAMEAzTTNBUUBSQFJAMEYxRjBAMEFQYEBQQFAwUEBQRzFGNEBhQDNAUE8zMEczTzIwQDBPMjFCMEAzQFFAME8wQzBAMUBQQFNCME8wMEAwQDRAMEAwTzYzTz86ME87Mk8wQTBAUTBDMU80QVFAMEBRTzEyQFFHUDBJMUY1QDRPNzFAME81MEA0QlFPMzBAMUBQQlNAMEkwSTBAUUAwTzkwQFFPPzUwTz85MUkyQFFBUUkxSDNBUENQQDBPMTNAUGFQYVBAUE8zMkBQQFAxUU87MUUwRTBFME86MEUwRTBFMEQxRTBEMU8/Pz8/Pz8/Pz81MUAwQVJAUEUwTzAwQDBAVU81MEAyR1FPNzJAUU8/Pz8/NDBKMUowQFAwSDBAUUgySTFAMEgwQFFIMEBRSDBAYUgwQGFIMEBiRzBAYEBQRzBCWDBCUEcwQlBHMEFRRzBAYEFXMUFQRjBDUEYxQlBGMFBCUEYwUEJQRjFBUEBWMFJBVjBRQFBAVjFTRjFTRjBBUkYxQFBAUEYxQlBFMEAxQFFFMUFSRTJAUEBWMkBgUEYyQFBHMUFQMFYyQVBIMFFAVzFBUEcxQFFHMEAySTFPPz8/Pz8/Pz8/Pz8/Pz8/MDBKMUoxSjFKMUoxSzBLME8/Pz8/OjBJMEAwSTBAMEkwQDBJMEAwSzBLME83MEEwSDBAME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzQwSjFIMEAxSDRIMUkxTz8/Pz8/Pz8/Pz8+MEswTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PTdPPzAwQTVCUDBWQzBPMTJAM0A0QTFAUEAyQDJMMUcwQjBAME8wTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz82MkAzQDJAUEExQFNBMk00QFJAU0JQQDBFUUAzTTBAMEBRQlBAUUJSQVBhUEBRQDJLMkBRNUFQQFBhUURQQFFKOEEwTzAxQDNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzQ/QjBKMkgzRlBAUUFSQFBAMEZQQFJJMkhSRVBJVEYzQjBAUEBTQDNBNEFVSDpAW0NTQFVDP09OTz8/Pz8/Pz8/Pz8/Pz87Mk8xME8xMUJQZUA4QFFBUUAxSDNBUEFQZUBQQDNCUUNQQFBAMUU1QDJAUEAxS1BjVEFSQThDUGBRZVFhUGZZT19cXz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8zME8/NjBAME87MEQwQTBMME8xMUIzTz81MFBPOjBFMUQxTzkxUDJHMk81MEAwQlBBUUAwQDBAUDFPNjBAMUAxRFBAUE84MUEwQDFBMEBQQGFQQDBPPzAyQTBQME82NEAyQTBCMk85NEAyQFBAMU82NUFRQVNPODVAMUFQQVBPOjJCMEA1QF85MEBRQjJAMEBRQTBPNjBGMEAyQFNPPjZAMEAwTz4zQFFAMU89MEBRQFFCME8+MEBQQDJTTzwxQFdPPjZBMU8+MEBQQFBAUk8+MkBRTz8zMFFAUUExTz44Tz80Tz8yMUAwQFRPPjJAMFNPPzIxQDFPPzIxQjBPPzEwQDBQTz8zMUBQME8/MTBBMFJAMU89NUBSTz81Tz4wRTJPPzEzQjBPPjFAMU8/MzBBNE8/Pz8/Pz8/PzBBMEBQQVBAYFJPMDFAMURQYFJPMDNBUEBRQlcxSTFBVEJQRjBJMkUxQTBPOzBKMEgwQjJAMVBAUEAwRTJLM0BTQDBGMUsyQDBSTzcyQDFAME8/PzEwQTBPPzMyQFAwRzJJNUFQQVBBUE8wQFFAUEVQME8xMkBQQjFAMEcwTzAwQDFBME81MEBQR1FPMDVAUEBSTzkwQTFPOjBPOTBPPz86MEAxQVNPNTNBUUBQTDBHM0RQSzJDMEIxQFBDUEswTzFPPz8/Pz8/PzIxTzMwRzBDMUYwQzBQRDBEMUUwTz8/PjBVMVBAUk8xMEMyQTJPMTBFUENTTzEwQTBBUE8/Pz8/Pz8wMFowQFoySjFJMEFQSDBQYFBIMFBwWTFQSTFRRzBAUkcwQlBHMEJQRzBCUEcwQlBHMEFRRzBAUGFHMEBQYFBHMEBRSDFAUEBXMENXNFBGMFBhQFBGM1FGMEBQYFFGMkFXMEBRQFkwUEBZMkgxQFBIM0gzSDBQQGFHMlFHM1BIMlBIMFJHMVBAUEcxUUcwQVAwRzRPPz8/Pz8/Pz8/Pz8/Pz80MEswSzBLMEsxSjBQSjBAWjFJMkkwQFBJMEFaMFBKMUoxSjFKMUswTzYxSjJJMFFJMkkySTJJMkkySzBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8xMEoxSjFJMkkySTFAME8/Pz8/Pz8/Pz8/Pz8/PzUwQDBPPzMwSzBLME8/Pz8/Pz8/Pz83ME84ME8/Pz8/Pz8/Pz8/Pz88M08/NjJAMkBQQTBPMDFCMUBUQDBAMVVAMEAyTDBBMEAwQDNCMUYxQDBPNjBHME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz85MEFVQDBAMk0wQDBAMEA1QDBAMEBQMFFBUDBAVUwzQFNDUUBQQVJBUEBQY04wQDBTQFBkVEFRQDBAUDBAM0w6QFBBMkI0QDRNMEBYTz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzUwRDFIMEAxRDVFMEM1QDBCUUFQQlBAUkA0QzJBUkRQRVBBUEJQQFBAUDJXQDNBUUxRQVxHVUFTQVJBUERQQjBAMEhfT09PQ08/Pz8/Pz8/Pz8/Pz8/Pz8wMEAwTDBBMEBQQVVLMVFAUEFVQTBQQ1FCUEVbQFBCUEJQQVFMUWpVQ1FPX15TT19eVHNiUGFwYnFnUmBTQFBAUGBRQVFgUGJQYFNAMkBSQzBAMUNQZFBiUkAwQFBCMUBQNUBTMUJUQTBPPzU5RTRFMEBQRzFAV0YwQVNHMkBQMEExRzFOME88MEQwTzkwTz8xTz0wQDBNME4wTzswQjBPPz8/Pz8/Pz8/Pz8/NDBAMEAwQFBAMkAxQDFAME8/Pz8/PzMwTz8/Pz84ME8/Pz8/Pz8/Pz8/Pz80MU81ME8zMU81MU8/Pz8/MDBEMEYwRDFEME8/Pz8/Pz8/PzQwRTBFME8/Pz8/MTFPPz8/Pz8/Pz8/Pz8/PzgwSzBMME8/Pz8/PzMxQzJPPz8/Pz82MUsxTz8/Pz8/Pz8/Pz8/ODBPPzEwTz8/OzNBMEcxTz8/Pz8/Pz8/Pz8yME8yMk8/Pz8/Pz8/Pz8/Pz8zMU8zME83ME8xME86MUMwTz8/MDBEME8/Pz8/Pz8/PzYxTzkwTz8/Pz8/Pz8/Pz8/Pz8/PzAzTz8/Pz8/Pz8/PzUxQzBGMkIwTz8/Pz8/Pz8/Pz89MEQwRDBPPz8/Pz8/Pz8/Pz0xSzFPMjFPPzBBMUAwTzIxQjBAUTNPMjBDMUEwRTBPMzFAMUAwTzgxQjFAME8yMEYxTz8/OjBQNE8yMUIwQFVPNzdPPz8/PzkwTzwxQDFAME84MEBQMUAwTzgwQFAxQDBPPjBPPz8/Pz8/Pz8/Pz8/PzswSjJKNEQ1QzJGOEE5QDBWQlBBUEBTQjpHMUBaQDFNMENTRTxBMkYzQV9GTzpDP09PQ088MUQxTz8/Pz8/Pz8/Pz8/Pz80MEQxTz8/PzkyTzswQTBPPz8zMEEwQDFPNDBBMUAwQDFPPz8/Pz8/Pz4wTzowSDBAMEEwRDBFMEkwQTBIMkwwTzFEMEEwQDBAMEoxSzBOMUQwRjVBM0AwQjFCMU0yTDBHMUYxQTFCMUAxQDBPNTBPNTBIMEEwQzBPMTBJME81MkYxQjBFMUoyTzcxRjJFMEgwQTBLM081MEkxRTJFMUExSjFPMDFDMEAxTzAwRjJPMEgyQjBAMEQxSzBDMkYxTTNIMEQxQzFHMkExQzBFMEEwRjBFMUQwRjBAM0IwQDFAMEUxQjFBMUQwRjBDMEYwRzBAU0BQMUAzQDFAMEAwQjFHMEIwQDBDMEExRTBCMEUwUEJQQFBBVkVXQDBAMEEwRDFCMEExQjFAMUEwRjNQQVFAVERQYlBBUEJSQDNBMkAwQjJAMEExQDBAMUUwQDBAXUAwUEBRRlFgQlEwQFBAMEAwUDNAM0AwQDJAUEBQRTFAMUAwQDFAMkExQTJAUkFQQVBCUEBQQFFCUURQMFJAMFFBUUQwQDJAM0MyQTBCM0EwQ1FAUEFQMFBAUEBQQlBBUkBYSjRMMkEyQFBAMEExQFBhRlAwQVFAMkEwQDBGMUEzSzFAMUIxRTBCMFBCUUBQQDJAMEAwQDBOM0AwTDFCME4wQDNAMk81MUEwSjFAMUIyRTJAMEAyQFBBMk81MkEwSjBAMEIwRzRAMEIyQDBQTz85MEMxSDJAMEAxQDFAUE8/ODFDMkoxQjBBMU8/NzFFMEsxQjFAMU8/NzBEMEEwQzBFMEAwQDFBME89MkYxQzFCMEIwQjFBMUQxTzBIMUAzRTFCMUQwQTBAM0ExQTBAMk4xRjJBMkAyQjFAMEAxSTNEMUExTjFFMEA4QFAxQFNAMkczRDNAMk0xQjJANUAwQFNAOEAwRTJAMUIzQDJPMUAwQTBBMUM1QFEwQFExQFFCMEAwQjFCM0A0TjlCMUEwUDBQQVFAUEFQQVBBMUAxQVBDUEFQMEBQQDBJMkIyQzFEME8/MzBFMUMyQjFEME8/Pz8yMUcwQzFDMU85MUQxQzFEMEQyRDFPMTBAUEMwQFBDMkMwQFBDMkQwRDJDMUYwQTBEMEQwRDFAMEE0QTBBUUMyQzJDMUQwRzBCMkMxQDBCNEIzQjFPPz0wTz8xTz8+ME8/Pz8/PzkwQzBPOTFCMEEwQDBAME0wQTNDMEwwTzAwTDBPPz8/Pz8/PzFBMkIwQTFAMUw0QDNAMEIwTzBFME80ME8/Pz8/Pz8/Pz8/Pz81MEAxTzkwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzkwQzBAME83MUIwQDFAME80MUAyQDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzowTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzExRjFPPzA6RTBPOjFBNU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/MjBPPz8xME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzwyTz85NUkxQDBPNzFANkM0QDBPOT9BTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzgzTz05Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjBPPz89MEAxTz84MEAzQDBBME8/NkBRQDJCME8/OjFPPzczTz8/Pz8/PzIwRDBGMEQwTz8/Pz8/Pz8/NzVPPzQ2RTNPNDNCMUBQQ1FCM08wQzNBNFVAUk8zNEpTQTBPNTVDXz8yM08/OzBPPz8/Pz8/Pz8/OjBFME8/PzUzQTNCM0IzQjBAMEQzTjBBMUAwQDdPMzBANUAwQDBAMUEwQDFBMEAxQTZAMUAwQDBBMUAwQTFAMEA9Tz8/Pz8/M086NEg0TzYxRTFFMU85MUBQSThPMTRBU0czQVBAME8yMEA3SDJBUEAxTzI0Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz0wQzNPPz84ME8/MTNBUGBTQDZPODBAUkBQQFNAMEEwQDBPPzQwTz8/Pz8/PzcwQDBDMFFCMk8/NzBPPz8/Pz8/Pz8/ODZANU8/MDRBNkEwQDNPNzJBM0QwQTBBUE82MkAyQFBLU0IxTzMxQTBEUUJRQDJBMEEzTzI2QzNPOj9PPz8+ME86MEwwRDFEMEBQRDFEMUQwRTBPPz8/Pz8/PzAwQDFAMEEwQTFAMEExQDBBMUAwUTFQMEEwTzUwQTBAMU80MEExQDBBMEMwQTBAMUEwQDFBMEAwQFEwUDBQQD9PSE45TjBDO0sxSDdMMEMxQDZANE0/Q00xRjVPPz8/Pz8/OzVPMzRCOU83MkAyTzUzQDFPOjRCVEo/Rj9PQEU1TzBBMkAxQDBAMU0wQDNAMUE0STBBOEAxQDBAMUcwQTFAMEExQjBBNEUxQTFNMEA5QDFOMEA9TTBBMUAwQDdPMEE4QDBPPz8/Pz8/PzwzTz83NE8/OTFDMEsxRTRBMkYzQTVEMkBTQjNBU0M2TDRPPz8/Pz8/Pz8+Mk87MEEwTz8/OTBPOjBAMUUwQzBPPz8zMEEwQDFKMEEwQDBDMEExQDBBMEcwQTFPMDBSMEJUMFYwQzJCMEAxQjBAMkIwUUMxRDBAMUIzQjJEME8/NzBDMEBQQzFDMEFRMEIwUkAwQDBRQjFDMEAxQzJEMFBCMEAwRDBAUEQwUEIxQjJAYTBAMEBRQjBBUzBAMEQxQjNBMEIwQzJEMUQxRTBEMU87MEwxRDFEMEUwRTBDMkYwRDFDMEFTMkMxQFMxQF8/MDBOME4wSjBCME8wMEEwQjFBNEwwRTFAMEIxQDFMME8/NzFIMEEwQFJBMEUyRjBEMUAwQDNBVTJBNUQ1QTBBVTFHMEQxQDBEMU8/Pz8/Pz88M00xSDBBMEBSQTBMMEUwRTBDNEEzQT1PNzBFMEUwTz8/NTJBPU8/Pz8/MEM0QjNANkZfPz8/Pz0wQj1PPz83P09AQj9PPk8wPk8xNEJWTzE8TzY2Tzg4Tzc4Tzc5TzcyQ1JPNjNCUk83N086NE8/Pz8/Pz89MUJQQzBBNkBQTVEwQTFAMEExQDBRMVAwUTFQMFAwQFMwQTBAMUEwQDFBMEAxQTRBMEExQDBANUBRQFBBUUBQQVFAMEBfMEAwVEFSRFBPMEFQQlBiUEAwUUgwQTBCMEAwQVFAUUAwQDNINEEwQDJGM0wyQzhBUE81MEJQQlJAUUkxRzZBM0g3QDJAMUIwQDBAXzBAMFRBU0MwQ1BAUEAwQTFAMFExUDBRMVAwUDBBUEBRQFMwQTBAMEBRMFAxUTBQQVFAUEFQQTBBMUAwUDBBUEBRQVBAUEdQMEAxQTJAUUBQQVFKUEAxQDdAMEM7QDFBUDBAMEFVQTFBM0AzQFFAMVFAMEBQMUExQTFCMEAyQDFAUEEwQTBDMEMwQTFGMEAwQTBCMUEwTzUwRTFAME81MEUwQTBAMkwxQjBIMkAxRzRAM0IwQDFAN0AwQztAMEkwRDBGMEQwQFBEMFIyWm8wME8/PzBFMEUwRTBEMkE1QDZZME8/PzYwRDFFMUIxQFBCMUBQQTZGbz8/PzgwSzJBMEUyQFJGbz88ME8/PTtPMjJGUk80MEVVTzMwUEJQQlNPMjBAUUBQRFJPMjRBUWJfNjBCUmJQTzUxQFRhUE82MEBTYlBPMzFAMUBSYl80NURRME8xOEBUTzA+TzE9TzI+TzEwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzcxTz8/Pz8/Pz8/Pz8/PzEwQDFMMkI0TzFGMEEwQDJAUDFHMkAxQVFBMEMwQTRINUAwSjJBMUBRQFFBU0EzRzNAMksyRDFAMEBSQFA1SDJDMkMxQzJEMEAyQDJCUEo0QTRANEQwQjNANkAwRjBCMEAxQDBBMEAyQDFFMEBQQzFAMUAyQDBBUUUwQTBCMkAxQDBBM0UwQTJAMkAyQTFAMEYwQjRAMkEyQTBDM0AwQFJBMEIyQFBBMEQzQDFBMVVHNUEwQDFBM0A1QTBANEEwRFJAUkIzQDBAUDNAMEAxQTFAVEMzQDhAU0IyQDBDMEIwQTBCNEAwQzNAUEEyQDJAMUMwQFNCMUg0SDBAUEEyQjRCNkEwQjFFMUkwUUEzQzNHMEAxQDVPMDFBMEAxQDBCM0c0RzFMMUAwQTlFMUAyQFBAMEUxSDBBMUAwQjJAMEIyRDJAMUBQQVQySjJCMUIwQTBAMEUwQTdAUE0wQTdBMUIzQjJBMUEzQFBAMEowQzhBMEBQMFFBMEAwQzBEMEBQYU8yQDBAMEA4QTFEMEYxTzAyQTBBM0BQRTFAMUExQzFAME4yQTFCM0BSQTJCMUAwTzUzRTBAMU8wME8wMEExQzBEMUwwRDBONUIxQjBAMU0xQzBPMDJCMUExTzFPODFBNUExQjBGMU85NUAzQDNAUUUwTzswQFdBNU8/MjBAUEAyQTBAMUAwQTFPPzEyQDFBMEIxQzBPPzExQFAwQTJAMUAwQDBBMEAxTzw1QjFBMEAyQDBAM089NEAwQzBDMk8/MTBAMEAwQDBAMEAxQDFAVU85MUExQTFBMEUwQTFBMU84MUAxQDFAMEAwSDVPODJAMEAwQDJFMEE1QTBPNzFCNEczQDFPOzJAMkAxSDFBMU87MUIwQTFNME86MEBQQjBAME8wTzoyQjJPPzsxQDBCME8/PDJCME8/PTJPPz8xM08/Pz8/PzcwTz8/MjFPPz80ME8/PzIwTz8/MjBAME8/Pz8/PzcwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8wMkIwQDBQQDBCMUM0QDBCUEJWTz8/PjJCMUFSM0I3QlFBVk8/PzwyQFdDM0AzQDJFMEExQjJPME8wTz8wTzAwTz8/Pz4wQjBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/MDJPPzwyTzkwQTNAME8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz85M087MUEwQTFHME84NkAyQDBPPjJCV081MEcwQzFCMk8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzswQDJDME85MUMyQjBAMEAyTzUyQDBEM0IxQDFPPzE5Tzc5QDlPPz87MUEyQFAyQVdCMkBSQ1BBM1BBMUBQYFFBUGBQQTBBVkBTQVBCMk8/Pz8/Pz8/PzJPPzkyTz8/Pz4yTz84MEEwTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz4zTz83M0AyQTBPOzdAUUExTz0wQFBAWEAwTjVEMEAzUEFRQjFBMUwwQTVCNkEwQTBEMEExTz0wSzpFMUAyTz8/Pz8/Pz8/Pz81NU8/OTNBMEsxTzMzQjRKMUJTTDBFUEAwTjREM0MxQVFAUE8/NDVPPz8/Pz8/Pz8/PzEwQzNAUEAwQFBAME82MkEwRjBBME0wQTBCMEAwTz8/Pz8/Pz8/MkAwQDBEMk8xMEIyQzBFME8/Pz8/Pz8wMkIxQDBPPz8yQVFAUEE1QFBAUEBQSDhCMEAyQlBAXDBBMEgxQFJPOjJAME8/NTFAU0AzQTFBM0IwQjBAMEAyQjBAMEAxRTBBMUMxQFVBMEMwQDRAMEBQMEFRSzBAMEgySDJCM0MyQTBBMEAxQTFDNEEwQTBBMEBSQjFIMEBQQzBPMjBPODBPPzAzTzcxTz8/Pz8/Pz8/Pz8/Pz8/PzYwQzFEMEAwQjBAUUIwQFFCMVBDMEBQMEMyQzBQRDBAMFMyUjJQQzJCMEBQQzBAVTBAMFBCMEBWMEQxRDBGMUIzQzJCMkQwTz8yMUIxQDBFME8/Pz8/PzBBUTJAUzBAMFBDMEBQQjFAYEIwQDBEMVBCMFFDMUBTMEcwRTBQRDBQTzIwQDFAUDBSMlBCMkMwUGAwQzFEMEUwVTBcMFUwRTBEMUUwTjBPMzBBM0MyRjBDMEYwRTBPPz85MEBQRDBEMEUxQzNDMUQxRDBAVTBEMU8/PzExTzAzQDVEMUIzQDNAUEAyQTBPPzkxQjNCMUAwRDBEM0EzQjNCM0IxQFMwQFFCM0IzQjFPPzYwTzc1QVZAWDFBMEA1QTBAVkkzQTFAUkAwQlRJNUAyQFBBMEAwUUEwTzIwTz8/Pz8/Pz8/PzUwTz8wMkExRTFPPzEwQjBDMkYwTzUxTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzUwQjBAMEEyTzs1QTBAUUUxQzBPNDJAMkAxVkAwQTNPOzFMN08/NzVPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pzg2QDJSRjFCM0AyRDBCNEJQQlBlU0NURTNCMEEyQFFAUEhSRVFAVjJAMEM1QFhAXEBaSDJHX09PT0NPPz8/Pz8/Pz80Mk87MkoxRFBLM0MyQDVBMEAwQTJBUkEwQjNCMFNCUEA0WEE/QUJQZlFEUUFSQFVBVEAyQFBDV0A2QVNGUEQ6Q1pBX09PT05AMkBQMEAzQDJAUUBQQVA0QVBAVkBRQFJBUUBQQVBAUjJAU0AwQTNAMkBSQDBQMFBAUUAyQDNAMFBAMEBVQFBAUEExQFNBMEExQFEwQDBTQ1JAMEQwUUAwQTBAMUAyQDJAMEEwQDBAMUAyQDFBMUBQMkBQQGRENEUwQDBAUUAwQDBAMEExQTRFMUAzQFVCMkAyQjJAM0EwRDFDMkQ1QTBAVUAxQjNCNUAwQDFDM0EwRzBAMEAwQTBAUGFQQVBAUUMwRTRCMEkwQjJDMUwwRDFAMEIwUUBQQDBAYIBQQTRCMEBQQFExQVYwQTNDMU8/Pz8/Pz8/Pz8/PzQ2TDRPM0AwQFBAUUBSRjFBN0k2QDNRQFFDMUEzTzgxTzBAME8/Pz8/Pz8/Pz8/MTFRMEBQYEJQQzFBMkFQQWBAMEJQMEBZQDJAM0FRQFAxQFZAUkBQQVFAVUBSQVFBMkBQMEAwVEEwUUI0QDBfPz8/PTBCMUEwRDdCMkFSQFAxQFFBUkdRQjBAUGBRYVBgUWFwYXNgUGBQYlJgUmBQQTBHMEJQYVBxgWJSQjFBU2JAXjJAMFJgUkAxQjJAVE80MEBSYVFGMUNRTzUwQ1FAMUY0Tzc1SzFPPz8/Pz8/Pz8/Pz8/PzEwTzQwRVBAUDBCM0NQQF80MEBSYUBRQzFGXzYwQlVEMERfNzhFMkFQTzg1Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMyRFFAMkBTQV83MFFiV0NQYFBPNzFQYV1AUE83MEJQQVJANEBTTzcwRFNCNk89Mk8/Pz8/Pz8/Pz8/Pz8/Pz82M0AzQDNBUEFQTzcwQFJgUzRBUm84MFCAcGFQQjRDUGBfNzVSQTNDUEBfNzBBVUI0Ql86MkEyQThPPz8/Pz8/Pz8/Pz8/Pz84MFhANUAyQDBPNTNAUEM0RVFCXjNAUHBiWEFQYHBgUEJQTjNQYXBhVUdQZFBJMEAwQFBjUGCAcGBRYHdTYFdEMUNSYVBicIBwgGBwYFJgcFJgU0o4Q1FjUERQQ1BPNDlAUEA2Tz8/ODBCMEkwRzFRMEJgUUBgQTFAUTJQcGBQcFEwQlEwQVBBUkEwQVBAMUJQQVBAMEBRQDJBMEA0QDJBMEEwQTFAMUIwSTBCMEQwTz8/Pz4xQFBAM0AyQFBAMkk0QVBAUkAwQDBAVkYxQFBCUEBQQFRAUEBRQFBAUEYzQVBBVEBQMFJBUkgwSjFCMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/ME8/Pz8/Pz8/Pz8/MjNAMEwzSDJCMEIwQzBANkBjSDFKNEMzQjBDMUBYQDBGMEQwQDBCMkEwQTNGMEAyQDBCMkAxSDBCMkE0QDBBMUQwQDBEMEE3RDFCNEAxQDJCMUQwQDBMM0UwQDFIMEAxSTBAMEgwQjNFNUYyQzFDMkBQRjFCMEAxRzRAMUMyQjFDMkUxQTFAMUsxQDNCNEAxQjFQQVFCMEA6RjBBUUBRQzBAUUQwQ1RCMUBRM0EwRDFDUEFQQDFAUEBRQTFAUEBURDFDMUk0Q1BBMEAyQzVFMUEwQDFBNEUwQFVAUkIxQzJDMkIwQTBBM0ExQjBAMUIwQDBAUk8wMEIwQjNAM0UyQjBBMkIyQzFIMEEwQDBANkYyQjBAMk83MkAwUEBRQFEwRTBDMkBQQTNPMUBQMEBRQzJHNUAxQDNPMkJQQjBAMkc0QDNAMkszQFBBV0AxQDJENEBWSzBBUkEwQDBBMEAyQDJBNEEwQFJBMkswQFFDMUAwQDJAMUgyQDFBMUAxSzBEMEAwQTFDMUMxUkAxQjBBMUAwTzEyQzRAMEMyQzBHME80MEAxQjJGMEEzRDJPMTJAMkAwQDNFM0AwUEAwQTBPMzJBMEIzQDBDNUBRQDBBNE85NEM3QDVPPDVCNkAxQDFAUE88NUIyQDZAMEAxUU85NEM3QTJAMk8/MjBAMkAxQzFAMk8/MTBAMkMyQTBAM085MUAxQjBAMkA1QjNPOTFEMEExQTBAMkAwQTNPODBAMEAwRTJBNEAwQTJPOjFCMUAzQDBBMUAwQTBPPDFAMkQwQTBCM0EwTzo0QDBDMkEzQDBCME88M0AwQDBBMEEwQzBAMEAwTzwwQDBMM0MxQDBPNzBAM0EwQDFHNE88M0ExTDJPPDBBMUEwTTJCME82MUAwQTFAME8/OjFBMEIwTzBPOzNPMzFPOjFDME8xMEMwTzUyTzYwTzgwQDBPPDBPPz8yMU80Mk89ME8yMU89ME8zME89ME8/PzUwTzMwTz0wTz8/MDBPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzsxUDBCUEIwQFBCMkAwQjBAUUIyTz8/PzUwUEAwQFBgUEIwQFFAMkAwQFNBUEExQFBDMU8/PzUyQjRAMEYyQTFIMkEzRjBCMEAzQDBLMkAwTjFMME8wME8wME8wME8/PTBPNDBDMUQwTz8/Pz8yME8/Pz8/Pz8/Pz8/Pz85MU8/ODNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz89MEBRTz83MUBSTz8yNEAxUDFIME83MFAyQDBAMU8/NTJPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/NTRPPzMwUUAwUUBQMU8/MTBTQzBSTz80OEA0TzcxSDpPPz85MEAwQDRAVEBQQDRAUUBQQ1FAUGFRRFNCUEIyUEIyU0FRQTJPPz8/Pz8/Pz8/ODFPPz0wTz87ME8/PjJHMU8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzMyTz86MUAxTz8zNUA1RjJPMzRBMEBQMUJXMEBUTDBBN0ExQFJEM0FRQDBPM080MkA2Tz8/Pz8/Pz8/Pz8/Pz8/Pz8/NjNHMEA1TzRBU0IyQjBAMUJRTzJCU0IwTz82MU8/Pz8/Pz8/Pz8/MzBCMEQxQFAyQFBKMUAwQTFCMkBRMUAwQzFDMEYwRTBANEMxTz8/Pz8/Pz8/MFFAMEAyQDBAMEEwTDFAMUAwQjFAME8/Pz8/Pz81MEgwTz8+MVJBUUIxQFBBUUBRSDBSQVBAMEMwQlFBUDBIMUAzRjNAMUoxQTBKMUEwTz81MEAzQjJBM0BQQTFAMEEwRDNBMkAwQDFGMEAwUkBRMEEwQTFIMUFTQFJAUUUwTTBJMEQyQDBAMUEwRDNHMUAwQTJEOEkwRjBFMUcyTzcwTzMwTzYwTzNDMU84MU8/Pz8/Pz8/Pz8/Pz8/NzBAVTBEMEBQMEMyQjBAUUIzQzNCM0IwUUMxQFExQVBCMVBDMUQxRTBAMUIxTzswRDFDMkMxRDBFMEAwQzJEMEYwRDBAYEIwQGAwTz8/Pz8xMUMwRzBEMlBBMFAxRDBUMEBQQjFAUEIwQDBFMFBEMUMwQFMwQDBMMEwxSjBCMEBQQzBAVTBVMFAwQjBAYUIwQFFDMFBEMEAwQzFEMEAwQzFKMUQxTzAxQDFANUA0QFE0QTFBMUI5RDFCM0IzRDFEMU8/NDFEMUQyRDBEMkMwQFBDMkswRDBAUEQxTz4wQjFANEEyQjBAMkAwQjNFMEUwSjFPPz84MFBCMEBRQjFAUEIwQFBEMEYwRDBNMFQwUEQyQzBPPz85NEBQQFBAUUBQQGBAUUAxSDFAUEAyQFFAUkJQMEAwQDBKMUEwQFNCUDBBUUAwSTFBNUAxQDdPPz8/Pz8/Pz8/PzYzTz8xNkAxTz0wRTNDM084ME8wTz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/Pz8/OjNBMEAzTzs2QFFAUUFUTzExQjRBUEFbSTBBOUQxRTBMNUAwQDVPPzNPPz8/Pz8/Pz8/Pz8/Pz8/Pz8/PzgxQVFBNE8xQDNAUkIyUEVQQVRAWDdDU0FQQFBFUDFAVEA9QDdQQVNFMEJfQEEwT1RQQl5DNkNfPz8/Pz8/Pz8/Pz8/PzAxRFBHMUcwTzAzQVJJMEM1UkAzRDVAVUBSQDZJUGFTRDBDM0BXQVFFUGZYQDZAMkAxXENQQV9GQF9DQlhPX1xQQVJAUkBTQFAxQFA2RVBhWUAwQVBAUEFSQFFAUUBSQFFAMEBQMEBQQDBQQDFAMEBQRVAwQDJAU0AyQTFAMUBQQDBAUUBQMEA1QTBQQDBCMEAwVkE4QzFAM0AwQDFBM0IzQDBAUEBQQjBDUDNBMEBTQTFAN0MxQzBIM0Q0QlFAMUAwQDBBMEI1QFBDMUIwSDBAMEEwQDZDUDJAMEYxQTBAMUIwQDFCMEowQzJBUEBQYVFDMEMwQTNEMkIzQjBAUEMxQDBCMkMxRDFAMEEwQVBAYEEwUHBgQTJQQzFEMUAwQjNBM0MxQDBCMk8/Pz8/Pz8/Pz8/NjNFNUkzQjBMMUBQQTNAU0gzQDlCMkBRQVJAUkAwSDRBN00xTzQzQDBPPz8/Pz8/Pz8wTzkxUTJBUGBQQFEyQTBCUkBgQTBQYkFQQVVAMUEwQVBAUEBTQVBAUEBQQDNAUEBSQFZAMEAwUUBQQVFAM0AwQFAxQFBAVUAwQDJPPz8/PTdHMEExQjRCUEBQQFJDUUNQYlFCMEAwQGFQYHCBcIBgUGByYIFicGBQcmZRSDFAYVBBUGVTQlBicGBQMEJfMTBAUUY0QFFhXzYwQFBBUjJAMUFUYFAwTzQ2RjNDUE8/NDZPPz8/Pz8/Pz8/Pz8/NzFHME80MEVQQzNFUU80MENSQzRAUWFQTzYwQlBGMkVfOjFGMkNQYE85MUk2Tz82NU8/Pz8/Pz8/Pz8/Pz8/PzozRDRAMk84MVFAWDBEUE83NkMzRFBPNzBBUEFQRTFDUU84MUQwSDFPOzNPPz8/Pz8/Pz8/Pz8/Pz8/NjVGNEAxTzcxQVNBNEBQQlBAME81MEJcQVNPNTZVR1BPNjVBMEIxQVNgXzg4RjNPPz8/Pz8/Pz8/Pz8/Pz84MlVAM0VQTzYwQVBCUEBUQ1FwYFAyUE0xQ1BhUGRTQVBicGFSQDBMMFFgUHCAcWVTQlBgUGBTYFNJMEJUcIBiUmBQcVBigGVSRDVCUGFTYHNgUmGAcWBQTjZHUEBQMFBEU081OEEwU0Y/T0xEME85MVExUWBRYVEyUTRQYEBiMlEzQFBgUUEwQFBBMEFTQGBAMEBTQDBBNEBUQDdAVEAwSTBAMUEwQDBGME8/Pz81MEBQM0UzQDFLMEBQM0EwQjFANEAwRzZAUTBANUFQQFAwQDBFMkAwQDNBMkBQQFBBUUEwTTBOMEIw=="};

// Keep the existing rig, modifying it only for the lead.
function lightCaptain(T,scene,night){
 const rig=new T.Group();scene.add(rig)
 const previous=[]
 scene.traverse(o=>{if(o.isLight){previous.push([o,o.intensity]);o.intensity*=o.isHemisphereLight?.36:.35}})
 for(let [color,p,x,y,z] of [[night?0xbedbff:0xfff1ec,night?.79:1.28,-5.4,5.1,4.25],[0xfff5eb,night?.48:1.02,2.6,1.75,4.62],[night?0x70d5ff:0xd4e4ff,2.18,4,4,-4]]){
 const l=new T.DirectionalLight(color,p);l.position.set(x,y,z);rig.add(l)
 }
 const tex=new Uint8Array(96*96*4)
 for(let y=0;y<96;y++)for(let x=0;x<96;x++)tex.set([4,12,26,210*Math.exp(-((x-48)**2+(y-48)**2)/620)],(y*96+x)*4)
 const map=new T.DataTexture(tex,96,96);map.magFilter=T.LinearFilter;map.needsUpdate=true
 const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
 const geo=new T.PlaneGeometry(1.28,1.06)
 for(let s of [-1,1]){let o=new T.Mesh(geo,mat);o.rotation.x=-Math.PI/2;o.position.set(.309*s,.003,-.132*s+.053);rig.add(o)}
 return ()=>{scene.remove(rig);map.dispose();mat.dispose();geo.dispose();for(const [l,k] of previous)l.intensity=k}
}

if(window.Lead3){Lead3.light=lightCaptain;/* 建好的狼留著重用，換回來不用重建：每款最多一隻，記憶體不會一直長（第85批實測 90 次漲 773MB 的修正） */
const made={};Lead3.build=(T,L,low)=>{const k=Lead3.key(L)+(low?'s':'h');if(made[k]&&!made[k].parent)return made[k];return made[k]=captain(T,Lead3.key(L),low)}}
})()
