(()=>{let Wolf62,legacy62,ISLK;function install(){if(Wolf62)return;(function(){
const T=THREE, PI=Math.PI, V=T.Vector3
function wolf(id,low=false,L={}){
 const cub=id==='wolf_cub',lead=id==='wolf_lead',pack=!lead&&!cub,s=lead?1.045:cub?.838:1,h=lead?1.793:cub?1.47:1.57,wide=lead?1.08:cub?1.04:1
 const fierce=lead&&(L.aura||window.leadAura)!=='A'
 const fur=lead?0x61728b:cub?0xbbaea4:0x92a5b9, white=lead?0xd5dae2:0xdcdad7,ink=0x14233b,shade=lead?0x303a51:cub?0x99857b:0x3a5069,gold=0xf5a623,blue=(ISLK?.SUIT?.[L.suit]?.[1]??0x16294a),edge=0x57759b
 const root=new T.Group(),pieces=[],bones={}
 root.scale.setScalar(s)
 function joint(name,p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);bones[name]=g;g.name=name;return g}
 let body=joint('body',root,0,.59),head=joint('head',body,0,h-.59,.04),torso=joint('torso',body),mane=joint('mane',torso,0,h-1.03),tail=joint('tail',body,0,.07,-.26)
 let mats=[.94,.69,.38,.11].map((roughness,i)=>new T.MeshPhysicalMaterial({vertexColors:true,roughness,clearcoat:i===3?1:i===2?.28:0,envMapIntensity:i===0?.48:.83,sheen:i<2?.18:0,sheenColor:0xe6edff,sheenRoughness:.75,side:T.DoubleSide}))
 function add(p,n,g,c,k,x=0,y=0,z=0,rz=0){
 let m=new T.Mesh(g,mats[k]);m.position.set(x,y,z);m.rotation.z=rz;p.add(m);m.name=n
 let a=g.attributes.position,b=[],col=new T.Color(c).convertSRGBToLinear()
 for(let i=0;i<a.count;i++){let f=(.81+.19*g.attributes.normal.getY(i))*(n==="suit"&&a.getY(i)>.18?.64:1);b.push(col.r*f,col.g*f,col.b*f)}
 g.setAttribute('color',new T.Float32BufferAttribute(b,3));pieces.push(m);return m}
 function orb(p,n,c,k,x,y,z,a,b,d,r=0){let N=low?14:24;return add(p,n,new T.SphereGeometry(1,N,N/2+1).scale(a,b,d),c,k,x,y,z,r)}
 function shell(p,n,c,k,rows,N=low?16:28,lobes=0){
 if(['swept','ruffLock','ruff','crest','plume','drape','cape'].includes(n)){
 for(let step=0;step<(low?1:2);step++){
 let next=[rows[0]]
 for(let k=1;k<rows.length;k++)for(let u of [.25,.75])next.push(Array.from({length:6},(_,j)=>(rows[k-1][j]||0)*(1-u)+(rows[k][j]||0)*u))
 rows=[...next,rows[rows.length-1]]
 }
 }
 let v=[],ii=[]
 rows.forEach(([y,w,d,x=0,z=0,f=0],i)=>{for(let j=0;j<N;j++){
 let t=2*PI*j/N,u=Math.sin(t),a=Math.cos(t),q=1+f*Math.cos(lobes*t)
 v.push(x+w*u*q,y+f*Math.cos(lobes*t)*.33,z+d*a*q)
 if(i){let b=i*N+j,e=i*N+(j+1)%N;ii.push(b-N,e-N,b,b,e-N,e)}
 }})
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ii);let uv=[];rows.forEach((row,i)=>{for(let j=0;j<N;j++)uv.push(j/N,i/rows.length)});g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return add(p,n,g,c,k)}
 function line(p,n,c,k,r,...pts){return add(p,n,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new V(...v))),low?6:10,r,low?5:8,false),c,k)}
 shell(torso,'suit',blue,2,[[-.23,0,0],[-.21,.26,.2],[-.13,.315,.23],[.05,lead?.414:.33,.26],[.23,lead?.519:.38,lead?.319:.27],[.38,lead?.522:.35,.275],[lead?.714:.48,.17,.136]])
 shell(torso,'belt',edge,2,[[-.103,.29,.21],[-.095,.345,.266],[-.077,.353,.276],[.01,lead?.414:.366,.29],[.026,lead?.422:.37,.288],[.041,.302,.201]])
if(lead){
 shell(mane,'neck',white,0,[[-.285,.26,.20,0,.006],[-.19,.344,.261],[.05,.252,.228],[.31,.29,.22]],44)
 for(let i of [-1,1])for(let j=0;j<3;j++){
 let z=-.21+j*.101, y=-.205+j*.059
 shell(mane,'swept',j===0?shade:j===1?fur:white,0,[[y,0,0,i*(.716-.074*j),z-.14],[y+.16,.115,.093,i*(.445-.038*j),z-.06],[.16,.15,.122,i*.314,z],[.45,.08,.084,i*.255,z+.025]],24)
 }
 }else{
 shell(mane,'neck',white,0,[[-.235,.22,.18],[-.13,.332,.268],[.035,.363,.291],[.23,.32,.28],[.33,.242,.19]],32)
 for(let i of [-1,1])for(let k=0;k<3;k++){
 let y=-.21+.065*k,z=-.215+.124*k
 shell(mane,'swept',k===0?shade:k===1?fur:white,0,[[y,0,0,i*((cub?.513:.575)-.044*k),z-.135],[y+.145,.098,.095,i*.347,z-.064],[.16,.123,.125,i*.259,z],[.39,.085,.074,i*.207,z+.023]],24)
 }
}
head.scale.set(lead?.938:cub?.91:.98,lead?.92:cub?.91:1,lead?.92:cub?.92:1)
function sculpt(mesh,fn){
 let g=mesh.geometry,a=g.attributes.position,c=g.attributes.color
 for(let j=0;j<a.count;j++){
 let x=a.getX(j),y=a.getY(j),z=a.getZ(j)
 function paint(hex,f=1){let col=new T.Color(hex).convertSRGBToLinear();c.setXYZ(j,col.r*f,col.g*f,col.b*f)}
 fn(x,y,z,paint,(...xyz)=>a.setXYZ(j,...xyz))
 }
 g.computeVertexNormals()
}
const reach=lead?.985:cub?.762:.827
const mask=shell(head,'bridge',fur,0,[[-.538,0,0,0,.26],[-.503,.182,.31,0,.176],[-.452,.29,.442,0,.136],[-.387,.394,.48,0,.074],[-.319,.466,.503,0,.038],[-.249,.519,.512,0,.026],[-.193,.549,.508,0,.014],[-.135,.564,.507],[-.072,.559,.5],[.016,.548,.494],[.095,.532,.48],[.18,.497,.449],[.246,.46,.396],[.341,.399,.332],[.406,.317,.269],[.459,.198,.18],[.49,0,0]],low?48:88)
sculpt(mask,(x,y,z,paint,set)=>{
 let a=Math.abs(x),ridge=Math.exp(-Math.pow(a/(y<-.24?.238:.17),2))
 let snout=(reach-.516)*Math.exp(-Math.pow((y+.232)/(y<-.232?.19:.228),2))*ridge
 if(z>0){
 z+=snout
 let d=Math.min(y+.139-.07*a,Math.hypot((a-.26)*.87,(y+.03)*.8)-(lead?.165:.172))
 if(d<.052){let v=new T.Color(fur).lerp(new T.Color(white),Math.min(1,(.052-d)/.086));paint(v,.95+y*.19)}
 else if(a<.1&&y<.27)paint(lead?0x8490a1:cub?0xc8b5a9:0x8797ac)
 }
 if(lead&&y<-.319){let t=Math.min(1,(-y-.319)/.219);x*=1-t*.57;z=z*(1-.31*t)+.024*t;y+=.045*t}
 set(x,y,z)
})
const muzzleBone=joint('muzzleLink',head,0,-.247,reach-.111);const muzzle=orb(muzzleBone,'noseBridge',white,0,0,0,0,.149,.115,.158)
sculpt(muzzle,(x,y,z,p,set)=>{if(y>.056)p(fur);set(x,y,z)})
const nose=orb(head,'nose',ink,3,0,-.212,reach-.007,.119,.079,.074)
sculpt(nose,(x,y,z,p,set)=>set(x*(1+y*3.4),y,z))
function lipPoint(x,y){
 let f=(y+.319)/.07,rad=.466+.053*f,depth=.503+.009*f
 let z=.038-.012*f+depth*Math.sqrt(1-(x/rad)**2)+(reach-.516)*Math.exp(-(((y+.232)/.19)**2+(x/.238)**2))
 return [x,y,z+.004]
}
const jaw=joint('jaw',head,0,-.285,reach-.092),grin=joint('grin',head,0,-.32,.59)
orb(jaw,'jawFur',white,0,0,-.123,-.071,.18,.188,.167)
orb(jaw,'mouth',0x321526,0,0,-.116,.013,.148,.157,.104)
orb(jaw,'tongue',0xd57379,1,0,-.198,.092,.089,.048,.027)
for(let i of [-1,1]){
 let pts=[]
 for(let j=0;j<8;j++){let u=j/7;pts.push(lipPoint(i*.209*u,-.336+(lead?0:-.017*Math.sin(u*Math.PI)+u**3*.068)))}
 line(i===1?joint('corner67',grin,0,0,.30):grin,'smile',ink,0,.009,...pts.map(([x,y,z])=>[x,y+.32,z-.59-(i===1?.30:0)]))
}

line(head,'lip',ink,0,.008,lipPoint(0,-.239),lipPoint(0,-.282),lipPoint(0,-.336))
for(let j=0;j<(lead?3:2);j++){
 let x=(j-.62)*.136
 shell(head,'crest',fur,0,[[.35,.143,.163,x,.094],[.47,.118,.127,x,.094],[.532,.077,.075,x-.021,.076],[.64-j*.047,0,0,x-.108,-.04]],low?10:18)
}
for(let i of [-1,1]){
 const ear=joint('ear'+i,head,i*.326,.242,-.048),tip=lead?.685:cub?.692:.555
 let folded=cub&&i===1
 let pin=shell(ear,'cuppedEar',fur,0,[[-.115,.053,.077],[-.04,.176,.145],[.035,.212,.17],[.14,.221,.149],[.239,.199,.133],[.332,.163,.102],[tip*.655,.136,.092],[tip*.79,.096,.074],[tip*.89,.062,.05],[tip*.96,.038,.032],[tip,0,0]],low?18:30)
 sculpt(pin,(x,y,z,paint,set)=>{
 let u=y/tip,w=Math.max(.018,.184*(1-u*u))
 if(y>.095&&y<tip*.89&&z>.001&&Math.abs(x)<w*.79){
 z-=Math.max(0,.09*(1-u*.8)*(1-x*x/w/w));paint(Math.abs(x)<w*.42?0xa06f70:0xe5c4b1)
 }
 if(cub&&u>.78)paint(shade)
 let v=Math.max(0,u-.52)
 if(lead&&i===1&&x>0)x-=.092*Math.exp(-(((u-.485)/.053)**2))*Math.min(1,x/.11);set(x+i*(.046*u+(folded?v*.66:0)),folded?y-v*v*2.79:y,z+(folded?v*.64:lead?.106*u:-.048*u))
 })
 for(let j=0;j<3;j++){
 let x=i*(.493-j*.062),y=-.419-j*.071
 let tuft=shell(head,'swept',j===0?fur:white,0,[[y,.001,.001,x+i*(lead?.256:cub?.137:.191),-.09],[y+.11,.133,.169,x,.026],[y+.207,.174,.251,x*.83,.063],[y+.327,.157,.195,x*.77,.089],[y+.45,.071,.12,x*.73,.036],[y+.51,0,0,x*.72,0]],low?12:22)
 sculpt(tuft,(x,y,z,p,set)=>{if(y<-.166&&z>.028)p(white);set(lead?x+i*.035:x+i*.014,lead?y+.067:y+.055,z)})
 }
 const eye=joint('eye'+i,head,i*.247,.002,lead?.434:.44);eye.rotation.y=i*.47;eye.rotation.z=i*(lead?(fierce?.42:.277):-.077)
 const b=cub?.167:lead?(fierce?.069:.087):.149
 orb(eye,'socket',ink,0,0,.009,0,.144,b,.054)
 orb(eye,'sclera',white,0,0,0,.019,.137,b*.914,.054)
 orb(eye,'iris',lead?0xffbc21:cub?0x946134:0x338783,3,-i*.018,0,.039,.103,b*.906,.053)
 const pupil=joint('pupil'+i,eye)
 orb(pupil,'pupil',0x221c24,lead?0:3,-i*.018,0,.068,lead?(fierce?.034:.047):.078,b*(lead?.59:.728),.043)
 orb(pupil,'glint',0xffffff,3,-.031,lead?.012:.043,.108,lead?.009:.027,lead?.009:.028,.013)
 if(!lead)orb(pupil,'spark',0xffffff,3,.035,-.03,.106,.012,.012,.009)
 let lid=joint('lid'+i,head,i*.247,.002,lead?.434:.44)
 lid.rotation.y=i*.47
 line(lid,'closed',ink,0,low?.021:.015,[-.132,.008,.018],[0,-.034,.054],[.132,.008,.018])
 let brow=joint('brow'+i,head,i*.235,.196,lead?.374:.355)
 if(lead){
 line(eye,'upper',ink,0,fierce?.034:.028,[-i*.143,b*.44,.046],[-i*.028,b*.61,.103],[i*.092,b*.65,.079],[i*.178,b*.83,.008])
 line(eye,'brow',shade,0,.029,[-i*.139,b*.76,.023],[0,b*.97,.057],[i*.149,b*1.09,.012])
 }else line(brow,'brow',lead?ink:shade,0,lead?.036:.017,[-.108*i,-.004,.083],[.012*i,.029,.052],[.102*i,.002,-.052])

 let arm=joint('arm'+i,torso,i*(lead?.58:cub?.367:.341),.28,0);arm.rotation.z=i*.235
 shell(arm,'sleeve',blue,2,[[-.48,0,0],[-.44,.134,.133],[-.18,.141,.133],[-.03,.157,.151],[.1,.131,.127],[.145,0,0]])
 orb(arm,'epaulet',edge,2,0,.008,0,lead?.236:.179,lead?.199:.165,lead?.207:.173)
 let wrist=lead?joint('elbow'+i,arm,0,-.235,0):arm
 shell(wrist,'cuff',edge,2,[[-.45,.132,.13],[-.41,.16,.158],[-.29,.153,.15],[-.257,.15,.146],[-.247,.128,.12]])
 orb(wrist,'glove',blue,2,0,-.506,.043,.15,.146,.17)
 orb(wrist,'thumb',edge,2,-i*.09,-.48,.151,.059,.073,.061)
 if(lead){
 for(let n=0;n<3;n++)orb(wrist,'knuckle',edge,2,i*(n-1)*.064,-.553,.167,.036,.057,.037)
 }
 if(lead)for(let m of wrist.children)m.position.y+=.235
 let leg=joint('foot'+i,root,i*.18,.435,0);leg.rotation.y=i*.1
 shell(leg,'boot',blue,2,[[-.433,0,0],[-.432,.157,.205,0,.05],[-.38,.175,.225,0,.055],[-.285,.163,.205,0,.04],[-.195,.138,.141],[-.14,.143,.15],[.045,.12,.117]])
 orb(leg,'toe',edge,2,0,-.33,.131,.159,.085,.156)
 }
 if(lead)shell(torso,'bib',edge,0,[[.12,0,0,0,.303],[.236,.184,.065,0,.293],[.39,.321,.092,0,.228],[.57,.375,.101,0,.196],[.642,.235,.115,0,.162]],low?16:34);let plume=shell(tail,'plume',fur,0,[[0,.064,.071],[.17,.13,.115],[.36,.211,.215,0,0,.036],[.55,.285,.252,0,0,.049],[.73,.262,.238,0,0,.045],[.936,.162,.165],[1.12,.069,.076],[1.255,0,0]],low?16:30,7)
 let pg=plume.geometry,pt=pg.attributes.position
 for(let k=0;k<pt.count;k++){
 let u=pt.getY(k),v=pt.getX(k)
 let z=pt.getZ(k),d=cub?.78:pack?.69:.72
 let slope=-.39*Math.cos(u*3.8)+(cub?.94:pack?.31:.09)*u
 let perp=new V(d,0,-1).normalize(),normal=new V(1,-slope,d).cross(perp).normalize()
 let a=perp.multiplyScalar(z*(cub?1.37:1.18)).addScaledVector(normal,v*(cub?1.29:1.12))
 pt.setXYZ(k,-u+a.x,-.103*Math.sin(u*3.8)+(cub?.47:pack?.155:.045)*u*u+a.y,-u*d+a.z)
 if(u>.82){let c=new T.Color(cub?shade:white).convertSRGBToLinear();pg.attributes.color.setXYZ(k,c.r,c.g,c.b)}
 }
 pg.computeVertexNormals()
 tail.scale.setScalar(lead?.921:cub?.961:.984)
 const cloth=joint('cloth',torso,0,lead?.475:h-1.22,lead?-.32:pack?-.377:-.25)
 const len=lead?.68:pack?.46:.36
 if(lead){
 for(let side of [-1,1])orb(torso,'mantle',blue,1,.422*side,.426,-.046,.254,.132,.352,side*-.22)
 let cape=shell(cloth,'cape',blue,1,[[-.723,.91,0],[-.672,.936,.061],[-.54,.887,.071],[-.38,.819,.074],[-.183,.62,.079],[.016,.504,.073],[.088,.417,.051]],low?34:64)
 sculpt(cape,(x,y,z,p,set)=>{
 if(y<-.667)p(gold)
 set(x*1.27,y+.115*x*x+.045*Math.cos(12*x),z-1.01*y*y+.05*Math.sin(17*x)+x*x*.45)
 })
 }else if(pack){
 let strip=shell(cloth,'drape',blue,1,[[0,.055,.024],[.18,.137,.067],[.45,.139,.047],[.73,.134,.054],[.95,.156,.045],[1.01,.145,.028],[1.02,0,0]],low?16:28)
 sculpt(strip,(x,y,z,p,set)=>{if(y>.915&&y<.965)p(0xd69339);set(.09+y*.99+x*.4,.087-.49*y+.077*Math.sin(6*y)+x*.84,z-.21*y+.08*Math.sin(7*y)+x*.5)})
 }else shell(cloth,'drape',blue,1,[[-len,.016,.01,pack?1.18:lead?0:.21,-.22],[-len+.08,lead?.63:.126,.064,pack?1.03:lead?0:.184,-.23],[-len*.54,lead?.59:.16,.065,pack?.768:lead?0:.128,-.142],[.02,.405,.083,0,0]])
function collar(){
 const path=new T.CatmullRomCurve3(Array.from({length:40},(_,j)=>{
 let t=j*PI/20
 return new V((lead?.287:cub?.455:.468)*Math.sin(t),(lead?-.016:-.094)-.066*Math.cos(t),(lead?.256:.369)*Math.cos(t))
 }),true)
 add(mane,'ring65',new T.TubeGeometry(path,64,.021,10,true),gold,3)
}

if(!lead&&window.team66==='old'){
 function legacyCollar(c,y,r){orb(mane,'collar',c,1,0,y,.004,r,cub?.169:.115,cub?.487:.42)}
 if(cub)orb(mane,'ID',gold,1,0,-.176,.05,.506,.141,.392);
 legacyCollar(gold,cub?-.169:-.153,cub?.589:.484);legacyCollar(blue,-.125,cub?.592:.501)
}else collar()
if(lead){
 orb(torso,'medal',ink,2,0,.324,.293,.133,.14,.054)
 for(let i of [-1,1])line(torso,'star65',gold,3,.019,[0,.433,.324],[i*.092,.341,.339],[0,.22,.335])
 orb(torso,'star65',gold,3,0,.334,.346,.028,.063,.014)
}else{ orb(torso,'medal',blue,2,0,.15,.278,.149,.144,.111)
 for(let j=-1;j<=1;j++)shell(torso,'badge',gold,3,[[.093,.031,.018,.068*j,.38],[.174,.029,.016,.068*j,.38],[.222,0,0,.068*j+.025,.375]],8)}
 head.rotation.y=0
 head.rotation.z=0
const h0=h,K=ISLK,acc=L.acc,helm=L.helm,hair=L.hair
const tint=K?.SUIT?.[L.trim]?.[1]??edge,hc=K?.HAIRC?.[L.hairc]?.[1]??shade
root.scale.x*=({buff:1.15,round:1.12,mini:.9,slim:.9}[L.body]||1)
root.scale.y*=({tall:1.09,mini:.9}[L.body]||1)
const note=joint('paper',bones.arm1,0,-.5,.18)
add(note,'report',new T.BoxGeometry(.47,.028,.54),white,1)
if(helm){
 for(let i of [-1,1]){orb(head,'comms',blue,2,i*.578,.065,-.02,.099,.172,.16);orb(head,'pad',tint,2,i*.65,.065,-.02,.054,.117,.108)}
 if(helm==='ant'){orb(head,'transmit',tint,2,0,.81,0,.055,.055,.055);line(head,'pole',tint,2,.026,[0,.39,0],[0,.6,0],[0,.81,0])}
 if(helm==='box')add(head,'visor',new T.BoxGeometry(.43,.108,.34),blue,2,0,.506,0)
 if(helm==='bowl')orb(head,'crown',K?.VISOR?.[L.visor]?.[1]||edge,2,0,.45,0,.29,.21,.28)
}
if(hair&&hair!=='none')for(let i of hair==='twin'?[-1,1]:[0]){
 let back=['twin','pony'].includes(hair)
 orb(head,'hair',hc,0,i*.34,back?.16:.49,back?-.412:.185,hair==='flat'?.216:.13,back?.35:hair==='flat'?.07:hair==='bun'?.168:.128,.143,hair==='quiff'?.78:hair==='tuft'?-.58:i*.58)
}
if(L.zone==='f'&&lead)for(let i of [-1,1])line(bones['eye'+i],'lash',ink,0,.011,[i*.117,.038,.033],[i*.153,.066,.027],[i*.172,.095,.003])
let lashes=joint('lashes',head);if(L.zone==='f'&&!lead)for(let i of [-1,1])line(lashes,'lash',ink,0,.014,[i*.327,.084,.443],[i*.369,.098,.419],[i*.398,.122,.4])
if(acc==='scarf'||acc==='cape'||acc==='jet'||acc==='guitar')cloth.scale.setScalar(.001)
if(acc==='cape'||acc==='scarf')orb(torso,acc,tint,1,0,.09,-.41,acc==='cape'?.51:.29,.45,.081)
if(acc==='belt')orb(torso,acc,tint,2,0,-.04,0,.36,.109,.29)
if(acc==='jet')for(let i of [-1,1])orb(torso,acc,tint,2,i*.215,.065,-.38,.157,.365,.151)
if(acc==='tie')add(torso,acc,new T.CylinderGeometry(.029,.07,.32,4),tint,1,0,-.078,.33)
if(acc==='flag'||acc==='guitar'){line(torso,'pole',tint,2,.034,[0,-.19,-.4],[.46,.22,-.44],[.9,.69,-.44]);if(acc==='flag')add(torso,acc,tint&&new T.BoxGeometry(.31,.19,.02),tint,1,1,.58,-.44);else orb(torso,acc,tint,1,0,0,-.46,.27,.39,.085)}
if(acc==='bot'||acc==='planet'){let p=acc==='bot'?torso:head,y=acc==='bot'?.38:.92,x=acc==='bot'?.82:0;orb(p,acc,tint,2,x,y,0,.121,.121,.121);orb(p,'ring',white,2,x,y,.06,.173,.032,.114,.15)}
if(acc==='stache'||acc==='bow'||acc==='flower')for(let i of [-1,1])orb(head,acc,acc==='stache'?ink:tint,1,i*.087+(acc==='flower'?.3:0),acc==='stache'?-.234:.391,acc==='stache'?.617:.358,.104,acc==='stache'?.022:.074,.046,-.29*i)
// Bake rest positions into four indexed surfaces. Blend attachment rows.
const stats=[],nodes=[root,...Object.values(bones)],raw=[]
root.updateMatrixWorld(true)
const inverse=root.matrixWorld.clone().invert()
for(let k=0;k<4;k++){
 let pos=[],idx=[],uv=[],norm=[],color=[],skin=[],weights=[]
 for(let part of pieces.filter(m=>m.material===mats[k])){
 let g=part.geometry,bone=part.parent,h=nodes.indexOf(bone),parent=nodes.indexOf(bone.parent),base=pos.length/3
 let n=g.attributes.position.count
 stats.push({name:part.name,bone:bone.name,triangles:g.index.count/3,bytes:n*68+g.index.count*2})
 const src=g.attributes.position
 for(let i=0;i<n;i++)uv.push(g.attributes.uv?.getX(i)??i%8/8,g.attributes.uv?.getY(i)??src.getY(i)*2)
 g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,part.matrixWorld))
 for(let i=0;i<n;i++){
 const y=src.getY(i)
 let w=h===0||parent<0?0:bone===tail?Math.max(0,(y-.49)*2):bone===head?0:bone.name.startsWith('arm')?Math.max(0,(y-.78)*2):bone.name.startsWith('foot')?Math.max(0,(y-.31)*2):0
 w=Math.min(.65,w)
 skin.push(h,Math.max(0,parent),0,0);weights.push(1-w,w,0,0)
 }
 pos.push(...src.array);norm.push(...g.attributes.normal.array);color.push(...g.attributes.color.array)
 for(let i of g.index.array)idx.push(i+base)
 part.removeFromParent();g.dispose()
 }
 const geom=new T.BufferGeometry()
 for(let [name,ar,size] of [['position',pos,3],['normal',norm,3],['color',color,3],['uv',uv,2],['skinWeight',weights,4]])geom.setAttribute(name,new T.Float32BufferAttribute(ar,size))
 geom.setAttribute('skinIndex',new T.Uint16BufferAttribute(skin,4));geom.setIndex(idx)
 raw.push(geom)
}
let sk=new T.Skeleton(nodes)
for(let i=0;i<4;i++){
 const m=new T.SkinnedMesh(raw[i],mats[i]);root.add(m);m.bind(sk,root.matrixWorld);m.frustumCulled=false
 if(i<2){
 let bytes=new Uint8Array(128*128*4)
 for(let j=0;j<16384;j++){let x=j%128,y=j>>7;bytes.set([128+Math.sin(x*1.57+(i?0:Math.sin(y*.098)))*(i?31:19),128+Math.cos(y*(i?1.57:.245))*19,251,255],4*j)}
 let map=new T.DataTexture(bytes,128,128);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,2);map.needsUpdate=true;mats[i].normalMap=map;mats[i].normalScale.setScalar(.22);map.minFilter=map.magFilter=T.LinearFilter
 }
}
if(L.job&&L.job!=='none'&&K){
 let donor=K.build({...K.fixLook({...L,style:'sport'})},{hi:!low}),tool=donor.userData.prop
 if(tool){let prop=tool.clone();prop.traverse(x=>{if(x.isMesh){x.geometry=x.geometry.clone();x.material=x.material.clone()}});prop.position.set(0,-.46,.26);prop.scale.multiplyScalar(3);bones['arm-1'].add(prop)}
 K.dispose(donor)
}
const baseScale=root.scale.clone()
let last=-1,prev='',start=0,home76=null;const s76=s
function pose(t,name='idle',u=0,still=false,exact=false){
 const success=name==='yes'||name==='happy',retry=name==='no'||name==='encourage',waiting=name==='listen',cue=success||retry||waiting||(still&&name==='idle')
 if(cue)name='idle'
 let dt=t-last;last=t
 if(prev!==name){prev=name;start=t}
 let a=cue||still||exact||dt<0?1:1-Math.exp(-dt*10)
 const set=(obj,k,v)=>obj[k]+=(v-obj[k])*a
 const S=Math.sin,C=Math.cos,gauss=x=>Math.exp(-x*x),amp=lead?.65:cub?1.27:1
 let s=still?0:t,breathe=S(s*(lead?1.52:2.67))*amp,arr=name==='enter'&&!still,v=Math.min(1,u/3.5),r=arr?(1-v)**2:0
 let howl=name==='howl',smile=['happy','yes','tap','howl'].includes(name),listen=name==='listen',up=name==='surprise',nod=['no','encourage'].includes(name),strike=name==='yes',paper=name==='report'
 const tilt=(pack?.159:cub?-.119:0)+amp*(still?0:listen?.22:name==='tap'?-.24:.044*S(s*1.8)+.12*gauss((s%7.7-5)*2))
 let gaze=name==='duel'?S(Math.min(1,u/1.7)*PI):name==='tap'||listen?1:0
 let cheers=name==='happy',duel=name==='duel',bounce=strike?Math.max(0,S(u*4.7))**2:0;set(root.position,'y',bounce*.17);
 const singing=howl,open=singing?(still?1:Math.min(1,u*4)):0
 muzzleBone.scale.setScalar(singing?1:.0001);jaw.scale.setScalar(Math.max(.0001,open));grin.scale.setScalar(Math.max(.0001,1-open))
 set(body.rotation,'y',singing?.59:duel?-.69:paper?.06:cheers||strike?.07:arr&&!cub?(pack?.93:0)+1.98*Math.max(0,1-u/.86)**2:pack?.93:0)
 set(body.position,'x',0);set(body.rotation,'x',singing?-.12:nod?.24:cheers?-.15:pack?.069:lead?-.073:.11);set(body.position,'z',0);home76=home76||root.position.clone();root.position.x=home76.x-(cub?3*r*s76:0);root.position.z=home76.z-.7*r*s76
 set(body.position,'y',.59+.014*breathe+(cub?.06*Math.abs(S(15*s))*r:0))
 set(torso.scale,'y',1+breathe*.026);set(mane.rotation,'x',.065*S(s*2.67-.4))
 set(head.rotation,'x',howl?-.63:still?0:((nod||arr&&v>.67)?.19*S(u*6):.032*S(s*2.3)))
 set(head.rotation,'y',singing?.028:duel?.83:paper||cheers||strike?-.08:(pack?-.955:lead?.012:-.11)+.09*S(s*.94)+.42*gaze*(1-Math.exp(-5*u))-(arr&&!cub?.18*S(PI*v):0))
 set(head.rotation,'z',singing?0:cheers?-.24:nod?.27:strike?-.19:tilt)
 set(tail.rotation,'y',(pack?-.49:.3)+.42*amp*S((smile||arr?8:2)*s-.5));set(tail.rotation,'z',-.08+.09*S(4*s-.6)-(smile?.24:0))
 set(cloth.rotation,'x',-.18+.16*S(3*s-.5)-r);set(cloth.rotation,'z',.12*S(3*s-.6))
 note.scale.setScalar(paper?1:.0001);note.rotation.x=.31;note.position.z=.13
 for(let i of [-1,1]){
 let ear=bones['ear'+i],lid=bones['lid'+i],brow=bones['brow'+i],arm=bones['arm'+i],pupil=bones['pupil'+i],foot=bones['foot'+i]
 set(ear.rotation,'z',-i*((lead?.029:cub?.34:.25)+.067*S(s*2.18+i)+.22*gauss((s%8.1-3-.22*i)*5)+(nod?.16:0)))
 set(ear.rotation,'x',singing?-.51:0);set(ear.rotation,'y',listen?.72:.11*S(3*s+i))
 const shut=singing||name==='blink'||(!still&&gauss((s%4.4-3.15)*19)>.42)
 lashes.scale.setScalar(shut?.0001:1);lid.scale.setScalar(shut?1:.0001);bones['eye'+i].scale.setScalar(shut?.0001:1)
 brow.scale.setScalar(singing?.0001:1)
 set(brow.position,'y',(lead?.118:cub?.239+.016*i:.228)+(up?.082:smile?.035:listen?.024*i:nod?.018:0))
 set(brow.rotation,'z',i*((lead?.388:cub?-.19:-.25)+(nod?-.31:smile?(lead?-.086:.25):listen?.14:0)))
 set(pupil.position,'x',.024*gaze+.007*S(s*2.1));set(pupil.position,'y',up?.018:smile?.009:0);set(pupil.scale,'x',up?.78:1)
 set(arm.rotation,'z',i*(name==='T'?PI/2:strike?(i===1?2.69:.54):cheers?1.87:duel?1.18:nod?.63:howl?.59:.235+.05*breathe))
 set(arm.rotation,'x',still?0:paper?(i===1?-1.42:-.92):strike?-.23:duel?-.77:nod?-1.13:cheers?-.28:arr?r*S(14*s)*i:pack?-i*.33:0)
 set(arm.rotation,'y',paper&&i===-1?.8:0)
 set(foot.rotation,'y',i*.14+(pack?.79:0));set(foot.position,'z',i*(pack?.191:0)+i*r*S(14*s)*.28);set(foot.position,'x',i*(duel?.32:lead?.414:.18));set(foot.position,'y',.435+Math.max(0,i*S(14*s))*r*.22)
 }
 if(lead){
 let rest=['idle','happy','blink','listen','encourage','no'].includes(name)
 if(rest){
  body.rotation.y=0;body.rotation.x=-.095
  head.rotation.x=(fierce?.115:.061)+(cheers?.096*Math.sin(u*3):0)
  head.rotation.z=0;head.rotation.y=0
  for(let i of [-1,1]){let arm=bones['arm'+i],pupil=bones['pupil'+i];pupil.position.set(0,0,0)
  arm.rotation.order='ZXY'
  arm.rotation.x=i===1?-.08:(nod?-1.37:-.49)
  arm.rotation.z=i===1?.32:(nod?.12:fierce?.07:.14)
  bones['elbow'+i].rotation.set(i===1?-.73:(nod?-.27:-1.01),0,i===1?-1.25:.27)
  arm.rotation.y=0}
  if(cheers){grin.rotation.z=.046;grin.position.y=-.314}
  else {grin.rotation.z=0;grin.position.y=-.32}
 }else for(let i of [-1,1]){bones['arm'+i].rotation.order='XYZ';bones['elbow'+i].rotation.set(0,0,0)}
 cloth.rotation.x=-.21+.08*S(1.55*s);cloth.rotation.z=.04*S(1.41*s)
}
 // The phone cues share a neutral rig. Position is evaluated from cue time, never accumulated.
 const phase=Math.min(1,Math.max(0,u/1.12)), pulse=Math.sin(PI*phase)**2
 const reachCue=still?0:pulse, nodCue=still?0:Math.sin(PI*Math.min(1,phase*1.42))**2
 const right=bones.corner67
 right.rotation.z=lead&&success?(still?.23:.27*pulse):0
 right.rotation.y=lead&&success?(still?-.34:-.34*pulse):0
 for(let i of [-1,1])if(lead)bones['arm'+i].position.set(i*.58,.28,0)
 if(cue){
   const q=reachCue,turn=2*PI*phase
   const ease=x=>.5-.5*Math.cos(PI*Math.min(1,Math.max(0,x)))
   const step=pack&&retry&&!still?ease(phase*2.6)-ease((phase-.61)*2.6):0
   const jump=cub&&success&&!still?Math.max(0,1-((phase-.43)/.263)**2):0
   const dip=cub&&success&&!still?gauss((phase-.134)*17)+gauss((phase-.74)*17):0
   root.position.y=.34*jump
   body.position.set(0,.59+.014*breathe-.072*dip,.32*step)
   body.rotation.set(lead?-.095:pack?.069:.11,pack?.93:0,0)
   head.rotation.set(lead?(fierce?.115:.061)+(success?.212*nodCue-.13*reachCue*ease((phase-.34)*4):retry?-.064*q:0):-.08*jump,
    pack?-.955+(success?-1.04*q:retry?-.18*q:0):cub?-.11+(waiting&&!still?.72*Math.sin(turn)*Math.sin(PI*phase):0):0,
    pack?.159-(success?.21*q:0):cub?-.119+(retry?.57*q:0):0)
   tail.rotation.set(0,(pack?-.49:.3)+(success&&pack?.93*Math.sin(2.5*turn)*q:0),-.08-(success&&pack?.43*q:0))
   mane.rotation.x=0;cloth.rotation.set(lead?-.21:-.18,0,0)
   grin.rotation.set(0,0,0);grin.position.y=-.32
   for(let side of [-1,1]){
    const arm=bones['arm'+side],foot=bones['foot'+side],ear=bones['ear'+side],eye=bones['eye'+side],pupil=bones['pupil'+side],brow=bones['brow'+side]
    ear.rotation.set(0,pack&&waiting?(side>0?1.06:-.8)*q:0,-side*((lead?.029:cub?.34:.25)+(pack&&waiting?.26*q:0)))
    eye.scale.setScalar(1);lashes.scale.setScalar(1);bones['lid'+side].scale.setScalar(.0001)
    const exp=still?1:pulse
    pupil.position.set(waiting&&!lead?(still?.022:.029*Math.sin(turn)*q):0,(success?.012:retry?.006:0)*exp,0)
    brow.position.y=(lead?.118:cub?.239+.016*side:.228)+(success?.04:retry?.018:.017*side)*exp
    brow.rotation.z=side*((lead?.388:cub?-.19:-.25)+(success?.17:retry?.055:0)*exp)
    if(lead){
     const fist=retry&&side===-1?q:0
     arm.rotation.set(side===1?-.08:-.49-.94*fist,0,side===1?.32:(fierce?.07:.14)+.22*fist,'ZXY')
     bones['elbow'+side].rotation.set(side===1?-.73:-1.01+1.36*fist,0,side===1?-1.25:.27+.33*fist)
     if(side===-1)arm.rotation.x-=.42*fist
     if(waiting&&!still){
      arm.position.set(side*.274,.064,.225)
      arm.rotation.set(-1.05,0,-side*1.04,'ZXY')
      bones['elbow'+side].rotation.set(.55,0,-side*.58)
      if(side===1)arm.position.y-=.129
     }
    }else arm.rotation.set(pack?-side*.33-.54*side*step:0,0,side*(.235+.65*jump))
    foot.rotation.y=side*.14+(pack?.79:0)
    foot.position.set(side*(lead?.414:.18),.435+(side===1?.105*Math.sin(PI*step):0)+.06*jump,
     (pack?side*.191:0)+(side===1?.44:.12)*step)
   }
 }

 mats[3].emissive.setHex(smile?0x170c01:0)
}
root.userData={bones,stats,mats,id,pose,sk,baseScale}
pose(0,'idle',0,false,true)

return root
}
Wolf62=wolf
})();

(()=>{const T=THREE,pilotKit=ISLK,prior=pilotKit
class RoundedBoxGeometry extends T.BoxGeometry{
 constructor(a,b,c,n,r){super(a,b,c,5,5,5)
 let p=this.attributes.position,v=new T.Vector3(),q=new T.Vector3()
 r=Math.min(r,a*.49,b*.49,c*.49)
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(...v.toArray().map((x,j)=>Math.min([a,b,c][j]/2-r,Math.abs(x))*Math.sign(x)));v.sub(q).normalize().multiplyScalar(r).add(q);p.setXYZ(i,v.x,v.y,v.z)}this.computeVertexNormals()}
}
// World units, +Y up. All stage assets are local. The deck and timer never read this layer.
const PI=Math.PI,TAU=2*PI,{sin,cos}=Math,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ice=0x54edff,gold=0xffac45,ink=0x101c35,steel=0x425579,pearl=0xf1f7ff;
function at(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function grp(p,...args){return at(p,new T.Group(),...args)}
const mat=(c,rough=.35,metal=.25)=>typeof c==='object'?c:new T.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
const lamp=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o===1,side:T.DoubleSide,toneMapped:false});
function obj(p,g,m,...args){return at(p,new T.Mesh(g,mat(m)),...args)}
function box(p,m,x,y,z,w,h,d,r=0){return obj(p,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)}
function ball(p,m,x,y,z,a,b=a,c=a){let s=obj(p,new T.SphereGeometry(1,28,20),m,x,y,z);s.scale.set(a,b,c);return s}
function disk(p,m,x,y,z,r,h,r2=r,n=80){return obj(p,new T.CylinderGeometry(r,r2,h,n),m,x,y,z)}
function loop(p,m,x,y,z,r,d=.012,arc=TAU,flat=true){
 const a=obj(p,new T.TorusGeometry(r,d,7,Math.ceil(100*arc/TAU)),m,x,y,z);if(flat)a.rotation.x=-PI/2;return a
}
function line(p,m,path,r){
 return obj(p,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a))),22,r,8,false),m)
}
function repeats(p,geo,m,n,transform){
 const b=at(p,new T.InstancedMesh(geo,mat(m),n)),temp=new T.Object3D();
 for(let i=0;i<n;i++){transform(temp,i,i*TAU/n);temp.updateMatrix();b.setMatrixAt(i,temp.matrix)}
 b.frustumCulled=false;return b
}

const roles={bunny31:{name:'聆聽兔',color:0x7959ee,fur:0xf5eaff,light:0x64ffef,suit:7},fox31:{name:'引航狐',color:0x006575,fur:0xff752b,light:0xffc85c,suit:5}};
const fleet32={
 sport:{color:0x0968de,fur:0x183865,light:0x76ebff,suit:2},
 mecha:{color:0xd43b28,fur:0xfff7e7,light:0xffdc72,suit:11},
 explorer:{color:0x168574,fur:0xf99a3e,light:0xa2ffcc,suit:6}
};
function animal(L){
 const rabbit=L.style==='bunny31',theme=roles[L.style]||fleet32[L.style],fur=mat(theme.fur,.65,.01),white=mat(pearl,.34,.09),navy=mat(ink,.24,.27);
 const shell=mat(L.suit===theme.suit?theme.color:pilotKit.SUIT[L.suit][1],.29,.3),accent=lamp(theme.light),brass=mat(0xffbc61,.25,.48),eye=mat(0x100c27,.1,.07);
 const model=new T.Group(),root=grp(model),tor=grp(root,0,.242),head=grp(tor,0,.199,.002);
 const peng=L.style==="sport",panda=L.style==="mecha",cat=L.style==="explorer",fox=L.style==="fox31";
 const arms=[],ears=[],eyes=[],legs=[],smiles=[];
 const tail=grp(root,.074,.19,-.08);
 if(peng)ball(tail,fur,-.074,-.023,-.038,.067,.037,.087);
 else if(panda)ball(tail,navy,-.074,-.038,-.054,.048);
 else if(cat){
  if(L.acc==='jet'){
   tail.position.set(.108,.132,-.198);
   line(root,fur,[[.06,.135,-.054],[.079,.127,-.122],[.108,.132,-.198]],.033)
  }
  let pts=[[0,0,0],[.085,-.045,-.073],[.18,-.006,-.082],[.235,.093,-.05],[.21,.154,-.05]];
  line(tail,fur,pts,.035);
  ball(tail,white,.21,.154,-.05,.036);
  for(const [x,y,z,a] of [[.224,.048,-.063,-.44],[.232,.114,-.05,.24],[.183,0,-.08,-.81]])disk(tail,0xad4723,x,y,z,.036,.021,.036,30).rotation.z=a;
 }else if(rabbit)ball(tail,white,0,0,-.022,.064);
 else{
  line(tail,fur,[[0,0,0],[.065,-.05,-.05],[.16,0,-.081],[.21,.10,-.06]],.058);
  const tip=disk(tail,white,.211,.12,-.06,.003,.139,.059,20);tip.rotation.z=-.33
 }
 // Flight harness, boot soles, tether studs
 box(tor,navy,0,.014,-.108,.22,.226,.115,.035);
 ball(tor,shell,0,-.015,0,.134,.145,.11);
 disk(tor,navy,0,-.079,0,.126,.035,.116,40);
 box(tor,white,0,.017,.083,.183,.109,.06,.022);
 box(tor,navy,0,.025,.116,.102,.069,.019,.007);
 for(let i=-2;i<3;i++)box(tor,accent,i*.016,.025,.127,.008,.04-.012*Math.abs(i),.004);
 box(tor,brass,0,-.076,.114,.064,.031,.014,.004);
 for(const s of [-1,1]){
  let leg=grp(root,s*.071,.133);legs.push(leg);
  ball(leg,navy,0,-.042,0,.057,.08,.06);box(leg,white,0,-.084,.018,.118,.083,.158,.032);
  box(leg,shell,0,-.113,.022,.121,.037,.162,.012);box(leg,accent,0,-.106,.104,.067,.007,.004);
  let a=grp(tor,s*.136,.058,0);arms.push(a);
  ball(a,white,0,-.035,0,.062,.066,.064);ball(a,navy,0,-.083,.007,.047,.066,.048);
  disk(a,shell,0,-.113,.007,.056,.054,.052,28);disk(a,accent,0,-.13,.007,.054,.008,.055,28);
  ball(a,white,0,-.163,.012,.05,.057,.055);ball(a,white,-s*.034,-.146,.05,.022,.026,.02);
  let pin=disk(a,brass,s*.058,-.031,0,.025,.009,.025,22);pin.rotation.z=PI/2;
 }
 // Broad scarf, two ear profiles and headset
 loop(tor,navy,0,.097,0,.127,.037);loop(tor,accent,0,.085,0,.149,.006);
 if(fox){
  loop(tor,mat(0xe83b1e),0,.101,0,.14,.023);
  line(tor,0xe83b1e,[[-.11,.097,-.07],[-.18,.081,-.088],[-.28,.01,-.1],[-.33,.054,-.11]],.024)
 }
 ball(head,shell,0,.053,-.029,.209,.194,.173);ball(head,fur,0,.052,.025,.195,.178,.163);
 for(const s of [-1,1]){
  const ear=grp(head,s*.097,.168,-.025);ears.push(ear);
  if(rabbit){
   ball(ear,fur,0,.108,0,.054,.151,.046);ball(ear,0xf9a6c4,0,.121,.026,.035,.113,.026);
   if(s===1){disk(ear,brass,0,.158,0,.054,.018,.055,28);disk(ear,accent,0,.17,0,.051,.007,.052,28)}
  }else if(peng){
   ball(head,white,s*.064,.032,.102,.106,.122,.089);
   ball(head,white,s*.039,-.019,.092,.112,.084,.094);
   ball(ear,fur,0,.013,0,.032);
   if(s===1){
    line(head,navy,[[.188,.097,-.006],[.208,.171,-.018],[.225,.246,-.016]],.006);
    ball(head,brass,.225,.244,-.016,.023);ball(head,accent,.224,.251,-.002,.012);
   }
  }else if(panda){
   ear.position.set(s*.13,.186,-.021);
   ball(ear,navy,0,.024,0,.078,.078,.047);
   ball(ear,0x73545b,0,.032,.02,.052,.052,.034);
   const patch=ball(head,0x162237,s*.083,.052,.157,.061,.071,.027);
   patch.rotation.order='YXZ';patch.rotation.y=s*.46;patch.rotation.z=s*.51;
   let plate=grp(arms[s<0?0:1],s*.024,-.034);
   box(plate,shell,0,0,0,.145,.114,.146,.029);
   box(plate,brass,0,-.026,.073,.101,.015,.009,.004);
   box(plate,navy,0,-.131,.021,.136,.11,.133,.025);
   for(let k=-1;k<=1;k++)box(plate,white,k*.033,-.137,.084,.027,.059,.035,.011);
   disk(tor,brass,s*.086,.035,-.172,.036,.192,.037,18);
   for(let h of [-.051,.113])disk(tor,navy,s*.086,h,-.172,.039,.029,.039,18);
   disk(tor,accent,s*.086,-.071,-.172,.028,.012,.028,18);
   for(let h=0;h<3;h++)box(tor,accent,0,.015+.024*h,-.168,.07,.008,.008,.002);

  }else if(cat){
   ear.position.set(s*.118,.172,0);
   let ext=disk(ear,fur,0,.052,0,.017,.159,.093,4);ext.scale.z=.78;
   let spot=disk(ear,0xff9486,0,.058,.038,.006,.109,.058,4);spot.scale.z=.69;
   ball(head,white,s*.062,-.021,.121,.091,.067,.053);
   for(let i=0;i<2;i++){
    ball(head,0xab471e,s*.157,.084-i*.034,.11,.032,.01,.012).rotation.y=s*.67;
    line(head,0x763c38,[[s*.102,-.016+i*.016,.166],[s*.15,-.018+i*.024,.175],[s*.191,-.029+i*.033,.164]],.0026)
   }
   let lens=grp(head,s*.069,.173,.139);
   lens.rotation.x=-.46;lens.rotation.y=s*.28;
   ball(lens,brass,0,0,0,.065,.056,.027);ball(lens,0x073445,0,0,.012,.055,.046,.023);
   ball(lens,0x168ea0,0,0,.024,.047,.038,.013);ball(lens,accent,-.019,.012,.036,.013,.005,.003).rotation.z=.58;
   let bag=box(tor,0x945331,s*.123,-.043,-.113,.07,.11,.094,.016);
   box(bag,brass,0,.019,-.05,.022,.022,.01);
  }else{
   let outer=disk(ear,fur,0,.057,0,.005,.205,.096,3);outer.rotation.y=PI;outer.scale.z=.74;
   let center=disk(ear,0x753142,0,.073,.028,.001,.14,.064,3);center.rotation.y=PI;center.scale.z=.48;
   ball(head,white,s*.109,-.004,.08,.09,.071,.068).rotation.z=s*.35;
   for(let j=0;j<2;j++)disk(head,white,s*(.159+j*.004),-.02+j*.03,.058,.002,.097,.044,12).rotation.z=-s*1.08
  }
  const side=grp(head,s*.192,.048,0);side.rotation.z=-s*PI/2;
  disk(side,navy,0,0,0,.094,.046,.089,32);disk(side,white,0,.025,0,.083,.035,.086,32);
  disk(side,shell,0,.045,0,.072,.025,.074,32);loop(side,accent,0,.059,0,.053,.006);
  disk(side,brass,0,.061,0,.031,.012,.031,24);
  const e=grp(head,s*.076,.054,panda?.183:peng?.181:.172);eyes.push(e);e.rotation.y=s*.35;
  let wink=grp(head,e.position.x,e.position.y,e.position.z+.005);wink.rotation.y=e.rotation.y;
  line(wink,panda?white:navy,[[-.023,0,.009],[0,.014,.013],[.023,0,.009]],.006);
  wink.visible=false;smiles.push(wink);
  if(panda)ball(e,white,0,0,-.005,.033,.045,.017);ball(e,eye,0,0,0,.032,.044,.018);ball(e,lamp(0xffffff),-.009,.014,.016,.011);
  ball(e,accent,.009,-.02,.014,.005);ball(head,rabbit?0xff98ae:0xffbd85,s*.116,panda?-.007:.007,peng?.173:.15,.026,.012,.009);
  if(fox||cat)ball(head,navy,s*.08,.115,.15,.029,.009,.009).rotation.z=s*.31;
  if(!peng)ball(head,white,s*.023,-.003,.174,.042,.035,.032)
 }
 if(peng){
  const cap=grp(head,0,.205,-.009);cap.rotation.z=-.105;
  disk(cap,navy,0,0,0,.156,.044,.157,48);
  ball(cap,white,0,.032,0,.194,.053,.179);
  ball(cap,shell,0,-.018,.118,.15,.015,.104);
  ball(cap,brass,0,.015,.17,.034,.034,.009);ball(cap,navy,0,.015,.177,.021,.02,.006);
  for(const s of [-1,1])box(cap,brass,s*.043,.017,.161,.046,.01,.01).rotation.y=s*.35;
  ball(head,0xed6819,0,-.015,.197,.045,.016,.034);
  ball(head,0xffb22b,0,.002,.202,.055,.018,.041);
 }else{
 ball(head,rabbit||cat?0xc8517c:navy,0,.007,.206,.019,.012,.01);
 line(head,navy,[[-.021,-.027,.197],[0,-.035,.198],[.021,-.027,.197]],.0035);
 }
 if(cat){
  for(let s=-1;s<=1;s++)ball(head,0xbe5129,s*.028,.125,.165,.009,.033,.008).rotation.x=-.44;
  loop(tor,0xe86c24,0,.089,0,.16,.024);
  ball(tor,brass,0,.066,.146,.035,.038,.013);ball(tor,0x0c6673,0,.066,.158,.028,.03,.007);
  box(tor,white,0,.068,.166,.009,.044,.004).rotation.z=-.47;
 }
 if(!cat){
 line(head,navy,[[-.225,.012,.024],[-.222,-.017,.13],[-.15,-.044,.189],[-.093,-.042,.204]],.008);
 ball(head,navy,-.088,-.042,.204,.029,.017,.017);ball(head,accent,-.075,-.04,.219,.006);
 }
 if(rabbit)for(let i=-1;i<2;i++)ball(head,white,i*.032,.193,.084,.032,.064,.033).rotation.z=i*.5;
 // Keep wardrobe swatches, equipment and jobs functional with the short rig.
 const shape={buff:[1.12,1],round:[1.13,.95],tall:[1,1.06],mini:[.86,.86],slim:[.89,1]}[L.body]||[1,1];
 root.scale.set(shape[0],shape[1],shape[0]);
 const visor=mat(pilotKit.VISOR[L.visor][1],.24,.48),binding=mat(pilotKit.SUIT[L.trim][1],.26,.5);
 loop(tor,binding,0,.11,0,.157,.012);
 for(let s of [-1,1])ball(head,visor,s*.22,.051,-.04,.032,.07,.064);
 if(L.helm==='box'&&panda){
  box(head,shell,0,.182,-.114,.274,.1,.136,.032);
  for(let s of [-1,1])box(head,brass,s*.055,.214,-.052,.027,.046,.032,.007);
 }else if(L.helm==='box')box(head,shell,0,.162,-.087,.388,.146,.234,.035);
 if(L.helm==='ant'){disk(head,navy,0,.27,0,.009,.16,.01,15);ball(head,accent,0,.344,0,.026)}
 if(L.helm==='bowl'){const bubble=lamp(0x69dcff,.137);ball(head,bubble,0,.052,.02,.272,.237,.25)}
 const hair=mat(pilotKit.HAIRC[L.hairc][1],.57,.01);
 if(!(peng&&L.hair==='quiff'||cat&&L.hair==='tuft')){
 if(L.hair==='flat')box(head,hair,0,.199,.085,.19,.054,.087,.022);
 if(L.hair==='twin'||L.hair==='pony'){
  for(let s of (L.hair==='twin'?[-1,1]:[0]))ball(head,hair,s*.16,.04,-.166,.067,.154,.066).rotation.z=.4*s
 }
 if(['bun','quiff','tuft'].includes(L.hair))ball(head,hair,0,.229,L.hair==='bun'?-.088:.086,.06,L.hair==='bun'?.076:.054,.062).rotation.z=.36;
 }
 switch(L.acc){
  case 'flag':disk(tor,brass,-.22,.159,-.16,.009,.51,.009,12);box(tor,0xfa4939,-.284,.361,-.16,.144,.102,.008);break;
  case 'jet':for(let s of [-1,1]){
   disk(tor,steel,s*.15,-.017,-.114,.066,.24,.057,24);
   for(let h of [-.11,.066])disk(tor,shell,s*.15,h,-.114,.068,.044,.064,24);
   disk(tor,brass,s*.15,-.137,-.114,.067,.017,.059,24);
   ball(tor,accent,s*.15,-.149,-.114,.046,.063,.046);
   box(tor,accent,s*.15,-.024,-.176,.016,.084,.008,.004);
  }break;
  case 'cape':box(tor,0xea3d2f,0,-.02,-.182,.313,.345,.032,.016).rotation.x=.45;break;
  case 'bot':ball(tor,white,.281,.114,-.011,.068);ball(tor,navy,.281,.11,.028,.054,.041,.043);for(let s of [-1,1])ball(tor,accent,.281+s*.02,.11,.066,.009);break;
  case 'belt':loop(tor,brass,0,-.06,0,.126,.023);break;
  case 'scarf':loop(tor,0xea512d,0,.099,0,.162,.031);line(tor,0xea512d,[[.08,.11,.022],[.14,.04,.09],[.16,-.072,.12]],.034);break;
  case 'guitar':ball(tor,0xdb7126,0,-.055,-.186,.109,.139,.045);box(tor,brass,.142,.098,-.211,.042,.435,.032).rotation.z=-.81;break;
  case 'planet':ball(head,0x5188ff,0,.315,0,.057);loop(head,brass,0,.315,0,.103,.008).rotation.x+=.62;break;
  case 'stache':for(let s of [-1,1])ball(head,navy,s*.031,-.013,.205,.044,.016,.011).rotation.z=-s*.27;break;
  case 'tie':disk(tor,0xe43e26,0,-.018,.143,.012,.155,.029,4);break;
  case 'flower':for(let i=0;i<5;i++)ball(head,0xff4995,.12+.039*sin(i*TAU/5),.193+.039*cos(i*TAU/5),.121,.031);ball(head,brass,.12,.193,.144,.031);break;
  case 'bow':for(let s of [-1,1])ball(head,0xf04d92,s*.045,.194,.132,.055,.04,.031);ball(head,brass,0,.194,.145,.029);break
 }
 if(L.job&&L.job!=='none'){
  const donor=prior.build({...L,style:'sport'}, {hi:true});
  if(donor.userData.prop){
   let tool=donor.userData.prop.clone();
   tool.traverse(part=>{if(part.isMesh){part.geometry=part.geometry.clone();part.material=part.material.clone()}});
   at(arms[0],tool,0,-.036,.042)
  }
  prior.dispose(donor)
 }
 model.userData={neo:true,v2:true,root,tor,head,arms,legs,ears,tail,eyes,smiles,look:L,top:.84,seed:0,em:null,job:L.job,armL:arms[0],armR:arms[1],legL:legs[0],legR:legs[1]};
 return model
}
function animateAnimal(g,ph,mv=0,wave=0,t=0){
 const u=g.userData,rabbit=u.look.style==='bunny31',s=sin(t*2.7),c=cos(t*2.7);
 let em=u.em;if(em&&em.t0==null)em.t0=t;
 let pct=em?clamp((t-em.t0)/em.d):0;if(pct>=1)em=u.em=null;
 const k=sin(pct*PI),n=em?.n,call=n==='work'||n==='phone',tired=n==='tired',hop=n==='pop'||n==='dance'||n==='tap';
 u.tor.position.y=.242+.006*s-(tired?k*.037:0);
 u.root.position.y=hop?k*(rabbit?.086:.044):0;
 const peng=u.look.style==='sport',panda=u.look.style==='mecha',cat=u.look.style==='explorer';
 u.root.rotation.y=hop&&!rabbit?(cat?.84*sin(pct*TAU):peng?-.3*k:panda?.24*k:TAU*pct):0;
 u.root.rotation.z=hop&&peng?k*.08:0;
 if(hop&&cat)u.root.position.y+=k*.062;
 u.head.rotation.set(.055*c+(u.ly||0)*.36+(tired?.32*k:0),.087*s+(u.lx||0)*.52-(call?.23*k:0),.041*s+(rabbit?k*.22:0));
 u.tail.rotation.z=.21*sin(t*4);
 for(let i=0;i<2;i++){
  const j=i*2-1,w=sin(ph)*j*mv;
  u.arms[i].rotation.set(-.22-(!i&&u.job&&u.job!=="none"?.62:0)+w*.61-(!i&&call?1.71*k:0),0,j*(.23+.08*c+(i?wave*1.6:0)+(call||tired?0:k*(i?1.81+.4*sin(t*19):.64))));
  u.legs[i].rotation.x=-.76*w;u.ears[i].rotation.z=-j*((rabbit?.16:.34)+.074*sin(t*3+i)+k*.42);
  if(hop&&peng&&i===1)u.arms[i].rotation.set(-.22-1.07*k,0,.26+2.2*k);
  if(hop&&panda)u.arms[i].rotation.set(-.2-1.51*k,0,j*(.23+.46*k));
  if(hop&&cat)u.arms[i].rotation.z=j*(.22+k*1.39);
  let happy=hop&&k>.8&&(!cat||i===0);
  u.eyes[i].visible=!happy;u.smiles[i].visible=happy;
  u.eyes[i].scale.y=.08+.92*clamp(Math.abs((t+.1)%3.3-2.81)*14)
 }
}

legacy62={animal,animateAnimal}
})();
}
function studioFox(renderer,scene,night){
 const T=THREE,rig=new T.Group();scene.add(rig)
 rig.add(new T.HemisphereLight(night?0x889aca:0xfffaff,0xc1b1aa,night?.18:.27))
 for(const [color,x,y,z,k] of [[0xffede3,-4,5,5,1.01],[night?0x67baff:0xd9e7ff,5,1,4,.32],[night?0x4fcfff:0xf8fcff,3,4,-4,1.28]]){
 let l=new T.DirectionalLight(color,k);l.position.set(x,y,z);rig.add(l)}
 const box=new T.Scene();box.background=new T.Color(night?0x050811:0x19191d)
 for(let [x,y,z,w,h,k] of [[-4,2,3,2.3,6,3.5],[3,4,-3,4,3,2.6],[3,1,4,1.3,5,1.65],[0,-4,0,10,8,.52],[0,5,1,5,2,3],[-4,0,-3,.48,7,2],[0,-1,4,8,.26,.76]]){
 let q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(night&&x>0?.23:1,night?.75:.986,night?1.3:.97).multiplyScalar(k)}));q.position.set(x,y,z);q.lookAt(0,0,0);box.add(q)}
 const pm=new T.PMREMGenerator(renderer),rt=pm.fromScene(box,0,.1,16);pm.dispose();box.children.forEach(o=>{o.geometry.dispose();o.material.dispose()});scene.environment=rt.texture
 return ()=>{scene.remove(rig);rt.dispose();scene.environment=null}
}

function studio62(renderer,scene,night,lead=false){
 const T=THREE
 let rig=new T.Group();scene.add(rig)
 if(lead){let rim=new T.DirectionalLight(0xffad42,2.8);rim.position.set(-1,2,-4);rig.add(rim)}
 rig.add(new T.HemisphereLight(night?0xbad2ff:0xe6efff,0xffd4ba,night?.42:.58))
 for(let [c,x,y,z,p] of [[0xffe0c4,-4,6,5,.92],[0x95d9ff,5,1,3,.48],[night?0x59cfff:0xabcdef,2,4,-4,2.3],[0xffdbac,-3,2,-4,1.12]]){let l=new T.DirectionalLight(c,p);if(lead&&z>0)l.intensity*=.84;l.position.set(x,y,z);rig.add(l)}
 const stage=new T.Scene()
 stage.background=new T.Color(night?0x1e2849:0x59647c)
 for(let x of [-1,1]){
 let soft=new T.Mesh(new T.PlaneGeometry(3,7),new T.MeshBasicMaterial({color:x>0?0xb8efff:0xffedd3}));soft.position.set(x*4,2,1);soft.lookAt(0,0,0);stage.add(soft)
 }
 const p=new T.PMREMGenerator(renderer),rt=p.fromScene(stage,0,.1,20)
 p.dispose();stage.children.forEach(x=>{x.geometry.dispose();x.material.dispose()});scene.environment=rt.texture
 let b=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++)b.set([8,18,34,195*Math.exp(-((i%64-32)**2+((i>>6)-32)**2)/224)],i*4)
 let map=new T.DataTexture(b,64,64);map.needsUpdate=true
 let shadow=new T.Mesh(new T.PlaneGeometry(2.48,1.54),new T.MeshBasicMaterial({transparent:true,map,depthWrite:false}));shadow.rotation.x=-Math.PI/2;rig.add(shadow)
 return ()=>{scene.remove(rig);shadow.geometry.dispose();shadow.material.dispose();map.dispose();rt.dispose();scene.environment=null}
}
const pages={
  "intro": {
    "day": [
      {
        "file": "素材/portSun.6d540ae1.jpg",
        "bytes": 125897
      },
      {
        "file": "素材/portSun.6abd4ee5.mp4",
        "bytes": 138976
      }
    ],
    "night": [
      {
        "file": "素材/port.9669068f.jpg",
        "bytes": 216078
      },
      {
        "file": "素材/port.aed4ef1e.mp4",
        "bytes": 354422
      }
    ]
  },
  "home": {
    "day": [
      {
        "file": "素材/guideSun.313b58f3.jpg",
        "bytes": 270854
      },
      {
        "file": "素材/guideSun.b6de4d8f.mp4",
        "bytes": 234107
      }
    ],
    "night": [
      {
        "file": "素材/port.9669068f.jpg",
        "bytes": 216078
      },
      {
        "file": "素材/port.aed4ef1e.mp4",
        "bytes": 354422
      }
    ]
  },
  "scenes": {
    "day": [
      {
        "file": "素材/pickSun.638b2e12.jpg",
        "bytes": 127315
      },
      {
        "file": "素材/pickSun.79d16a15.mp4",
        "bytes": 222246
      }
    ],
    "night": [
      {
        "file": "素材/pickMoon.9f938216.jpg",
        "bytes": 152492
      },
      {
        "file": "素材/pickMoon.f377fe72.mp4",
        "bytes": 176958
      }
    ]
  },
  "deal": {
    "day": [
      {
        "file": "素材/briefSun.465837e9.jpg",
        "bytes": 196008
      },
      {
        "file": "素材/briefSun.fb506a63.mp4",
        "bytes": 142743
      }
    ],
    "night": [
      {
        "file": "素材/briefMoon.a407ebd8.jpg",
        "bytes": 224947
      },
      {
        "file": "素材/briefMoon.72212e31.mp4",
        "bytes": 206533
      }
    ]
  },
  "ringing": {
    "day": [
      {
        "file": "素材/cmdSun.3d275884.jpg",
        "bytes": 149586
      },
      {
        "file": "素材/cmdSun.5fb5d228.mp4",
        "bytes": 137417
      }
    ],
    "night": [
      {
        "file": "素材/cmdMoon.cbac7d45.jpg",
        "bytes": 173297
      },
      {
        "file": "素材/cmdMoon.16212c73.mp4",
        "bytes": 164060
      }
    ]
  },
  "call": {
    "day": [
      {
        "file": "素材/officeSun.d0ba6efd.jpg",
        "bytes": 200362
      },
      {
        "file": "素材/officeSun.19c2f7b7.mp4",
        "bytes": 255333
      }
    ],
    "night": [
      {
        "file": "素材/office.519567f4.jpg",
        "bytes": 277612
      },
      {
        "file": "素材/office.ea5d4a70.mp4",
        "bytes": 743694
      }
    ]
  },
  "duel": {
    "day": [
      {
        "file": "素材/cmdSun.3d275884.jpg",
        "bytes": 149586
      },
      {
        "file": "素材/cmdSun.5fb5d228.mp4",
        "bytes": 137417
      }
    ],
    "night": [
      {
        "file": "素材/arena.223136b3.jpg",
        "bytes": 307296
      },
      {
        "file": "素材/arena.682eea9a.mp4",
        "bytes": 1157932
      }
    ]
  },
  "setup": {
    "day": [
      {
        "file": "素材/match.f8b52a29.jpg",
        "bytes": 25017
      }
    ],
    "night": [
      {
        "file": "素材/match.f8b52a29.jpg",
        "bytes": 25017
      }
    ]
  },
  "result": {
    "day": [
      {
        "file": "素材/scoreSun.befc7298.jpg",
        "bytes": 191367
      },
      {
        "file": "素材/scoreSun.64cd5625.mp4",
        "bytes": 307367
      }
    ],
    "night": [
      {
        "file": "素材/scoreMoon.80ec3545.jpg",
        "bytes": 177007
      },
      {
        "file": "素材/scoreMoon.92ce0d32.mp4",
        "bytes": 320683
      }
    ]
  },
  "award": {
    "day": [
      {
        "file": "素材/reward.d78cdd79.jpg",
        "bytes": 57213
      },
      {
        "file": "素材/reward.772b2443.mp4",
        "bytes": 845624
      }
    ],
    "night": [
      {
        "file": "素材/reward.d78cdd79.jpg",
        "bytes": 57213
      },
      {
        "file": "素材/reward.772b2443.mp4",
        "bytes": 845624
      }
    ]
  },
  "other": {
    "day": [
      {
        "file": "素材/guideSun.313b58f3.jpg",
        "bytes": 270854
      },
      {
        "file": "素材/guideSun.b6de4d8f.mp4",
        "bytes": 234107
      }
    ],
    "night": [
      {
        "file": "素材/guideMoon.e8bb0e39.jpg",
        "bytes": 216123
      },
      {
        "file": "素材/guideMoon.dd51b95c.mp4",
        "bytes": 214807
      }
    ]
  },
  "flyby": {
    "file": "素材/flyby.5cd529bb.mp4",
    "bytes": 1821824
  }
}
let teardown,seen=new Set(),flew=false
function unmount(){teardown?.();teardown=null}
function Crew(L={},low=false){
 const T=THREE,V=T.Vector3,P=Math.PI,F=L.zone==='f',S=low?20:36
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p?.add(g);g.position.set(x,y,z);return g}
 const root=group(),body=group(root,0,.58),tor=group(body),neck=group(body,0,1.31),head=group(neck),mask=group(head,0,-.06,.119)
 function mat(hex,r=.53,m=.04,e=0){return new (hex===0xdedee3?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({...(hex===0xdedee3?{clearcoat:1,clearcoatRoughness:.135}:{}),envMapIntensity:m>.45?1.04:.38,color:new T.Color(hex).convertSRGBToLinear(),roughness:r,metalness:m,emissive:new T.Color(e).convertSRGBToLinear()})}
 const snow=mat(0xdedee3,.21,.12),sky=mat(0x9ab7d2,.23,.42),dark=mat(0x2b2b33,.52,.38),steel=mat(0xeeeef2,.128,.97),gold=mat(0xffd29f,.17,.88),weave=mat(0x59616e,.91),trim=mat(F?0x19768f:0x426281,.34,.28),light=mat(0x89faff,.21,.18,0x50ddec),milk=mat(0xe1cfbb,.89),orange=mat(0xf37822,.76),ink=mat(0x24141f,.64),nose=mat(0x231a22,.34),burnt=mat(0x692e20,.88),ear=mat(0xffaf82,.82),gloss=mat(0x050f21,.14),jade=mat(F?0x107977:0x045d7a,.26),mint=mat(0x31ac9a,.24,0,0x216e83),shine=new T.MeshBasicMaterial({color:0xffffff})
 function put(p,g,c,x=0,y=0,z=0){let a=new T.Mesh(g,c);p.add(a);a.position.set(x,y,z);return a}
 function ball(p,c,x,y,z,w,h=w,d=w){let a=put(p,new T.SphereGeometry(1,S,S*.66|0),c,x,y,z);a.scale.set(w,h,d);return a}
 function ring(p,c,x,y,z,r,t,axis='y'){let a=put(p,new T.TorusGeometry(r,t,8,S*2),c,x,y,z);if(axis==='y')a.rotation.x=P/2;if(axis==='x')a.rotation.y=P/2;return a}
 function wire(p,c,t,...v){return put(p,new T.TubeGeometry(new T.CatmullRomCurve3(v.map(a=>new V(...a))),Math.max(14,v.length*5),t,8,false),c)}
 function band(p,c,y,up,down,h){return put(p,new T.CylinderGeometry(up,down,h,S),c,0,y,0)}
 function tile(p,c,x,y,z,w,h,d,r){
  let q=new T.Shape(),a=w/2-r,b=h/2-r;q.moveTo(-a,-h/2);q.lineTo(a,-h/2);q.quadraticCurveTo(w/2,-h/2,w/2,-b);q.lineTo(w/2,b);q.quadraticCurveTo(w/2,h/2,a,h/2);q.lineTo(-a,h/2);q.quadraticCurveTo(-w/2,h/2,-w/2,b);q.lineTo(-w/2,-b);q.quadraticCurveTo(-w/2,-h/2,-a,-h/2)
  return put(p,new T.ExtrudeGeometry(q,{depth:d,bevelSize:.007,bevelThickness:.009,bevelSegments:2,curveSegments:5}),c,x,y,z-d/2)
 }
 // Oval cross sections, shaped along a curved spine.
 function loft(p,c,rows){
  if(p.name==='plume'){
 let curves=[0,1,2,3,4].map(i=>new T.CatmullRomCurve3(rows.map((a,k)=>new V(k,a[i],0))))
 rows=Array.from({length:low?12:31},(_,n)=>curves.map(c=>c.getPoint(n/(low?11:30)).y))
 }
 let g=new T.BufferGeometry(),v=[],idx=[]
  rows.forEach(([x,y,z,w,d],i)=>{for(let j=0;j<S;j++){
   let a=j*P*2/S;v.push(x+w*Math.cos(a),y,z+d*Math.sin(a))
   if(i){let k=i*S+j,n=i*S+(j+1)%S;idx.push(k-S,k,n,n,n-S,k-S)}
  }})
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();return put(p,g,c)
 }
 // Independent face meshes in the shared flight-suit coordinate frame.
 const peng=L.style==='sport',bun=L.style==='bunny31',cat=L.style==='explorer',bear=L.style==='mecha'
 const suit=peng?0x1862ae:bun?0x9161c8:cat?0x028e81:0xb43e32
 const candy=peng?0xffa83a:bun?0xff879e:cat?0xffba40:0x8fd570
 const tone=(m,c)=>m.color.setHex(c).convertSRGBToLinear()
 tone(trim,suit);tone(sky,F?(cat?0x72ddbe:bun?0xeab2e4:peng?0x7dc6fa:0xffaaa1):suit)
 tone(milk,0xfff4e6);tone(orange,cat?0xe98023:peng?0x233b64:0xffedde)
 const blush=mat(0xfe998d,.82),fur=mat(0xffede0,.86),coal=mat(0x232338,.74),amber=mat(candy,.27,.22),salmon=mat(0xfa8593,.51)
 const eyes=[],brows=[],pupils=[],arms=[],legs=[],hands=[],digits=[],smiles=[],ears=[]
 mask.position.set(0,.015,.122)
 const geo=new T.SphereGeometry(1,low?110:192,low?72:128),p=geo.attributes.position,cols=[]
 let seed=229,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const colors=[0xfff5e7,0x272538,0xf79328,0x9e3b14,0xffa79a,0x182e55,0xffecdf].map(c=>new T.Color(c).convertSRGBToLinear())
 const soft=(x,k=21)=>Math.max(0,Math.min(1,.5+x*k))
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=Math.abs(x)
  let c=colors[bun?6:0].clone().multiplyScalar(bun?.912:.95)
  if(peng)c.lerp(colors[5],soft(Math.hypot((u-.36)*1.43,(y+.16)*1.16)-.85+(1-z)*.27))
  if(bear)c.lerp(colors[1],soft(.97-Math.hypot((u-.445+y*.25)/.342,(y+.01)/.444)-(1-z)*.25))
  if(cat){
   c.copy(colors[2]).lerp(colors[0],soft(-y-.38+.26*u*u+.61*Math.exp(-u*u*27)+(z-1)*.22))
   const stripe=Math.min(u-.106*(y-.35)*2.2,Math.abs(u-.30-.17*(y-.44))-.072*(y-.44)*2.5)
   if(y>.32)c.lerp(colors[3],soft(-stripe)*soft(y-(u<.14?.37:.49)))
   for(let k=0;k<2;k++)c.lerp(colors[3],soft(u-.72-.065*k)*soft(.067-Math.abs(y+.19+k*.25-.30*(u-.7))))
  }
  if(z>.23&&!bear)c.lerp(colors[4],.91*Math.exp(-(((u-.615)/.152)**2+((y+.248)/.088)**2)))
  c.multiplyScalar(.953+.074*rand());cols.push(c.r,c.g,c.b)
  p.setXYZ(i,x*(peng?.715:bear?.776:.755)*(1-.069*y+.06*Math.exp(-((y+.27)**2)*10)),y*(peng?.69:.636),z*.608)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals()
 const fluff=mat(0xffffff,.88);fluff.vertexColors=true
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256
 const cx=canvas.getContext('2d');cx.fillStyle='#888';cx.fillRect(0,0,512,256)
 for(let i=0;i<34000;i++){const x=rand()*512,y=rand()*256;cx.strokeStyle=rand()>.5?'#fff6':'#1116';cx.lineWidth=.54;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.sin(x*.024)*2.6,y+rand()*4);cx.stroke()}
 fluff.bumpMap=new T.CanvasTexture(canvas);fluff.bumpScale=.0019;fur.bumpMap=fluff.bumpMap;fur.bumpScale=.001
 put(mask,geo,fluff)
 const irisShade=mat(peng?0x216cc4:bun?0x843f6c:cat?0x00604f:0x763822,.19)
 const gleam=mat(peng?0x79faff:bun?0xff8ca4:cat?0x7aeca6:0xffbe69,.26,.13)
 for(const j of [-1,1]){
  const socket=group(mask,j*(peng?.298:.32),.005,.52);socket.rotation.y=j*.32
  const eye=group(socket);eyes.push(eye)
  eye.scale.z=.805;const iris=group(eye,-.013*j,0,.016);pupils.push(iris)
  ball(eye,ink,0,.01,-.007,.153,.185,.065)
  ball(eye,milk,0,0,0,.149,.174,.068)
  ball(iris,irisShade,0,0,.04,.133,.166,.087)
  ball(iris,gleam,0,-.063,.075,.111,.091,.051)
  ball(iris,gloss,0,.021,.072,.112,.131,.069)
  ball(iris,shine,-.044,.08,.136,.038,.042,.012)
  ball(iris,shine,.051,-.048,.135,.015)
  if(F)wire(eye,ink,.012,[j*.083,.157,.02],[j*.144,.116,.021],[j*.183,.145,0])
  let brow=group(mask,j*.316,.276,.445);brows.push(brow);brow.rotation.y=j*.35
  wire(brow,bear?coal:cat?burnt:peng?ink:mat(0x976051),.019,[-.075,0,0],[0,.022,.014],[.073,.002,0])
  if(!peng){
   ball(mask,fur,j*.086,-.158,.56,bear?.167:.143,.122,.099)
   if(cat)for(let k=0;k<3;k++)ball(mask,burnt,j*(.138+.033*k),-.158+.022*(k%2),.653-.013*k,.009)
  }
  let a=group(head,j*(bun?.344:bear?.662:.55),bun?.739:bear?.69:.65,-.059);ears.push(a)
  if(bear){
   ball(a,coal,0,.061,0,.305,.318,.231);ball(a,mat(0x76566a),j*.017,.101,.129,.21,.217,.11)
   ring(a,gold,0,.075,.114,.253,.012,'z')
  }else if(bun){
   a.rotation.z=-j*(j<0?.245:.09)
   let bend=j<0?-.21:.085
   for(const inner of [false,true]){
    let factor=inner?.63:1
    const earMesh=loft(a,inner?blush:fur,Array.from({length:35},(_,k)=>{
     let u=k/34,v=inner?.135+.784*u:u
     let w=.197*Math.sin(P*u)**.49*factor
     return [bend*v*v,v*(j<0?.8:1.014),.03+.25*v**4+(inner?.105:0),.002+w,.003+w*(inner?.37:.71)]
    }))
    earMesh.material.side=T.DoubleSide
   }
   ring(a,trim,0,.185,.035,.172,.033).scale.y=.76
   ring(a,gold,0,.217,.036,.183,.012).scale.y=.76
  }else if(cat){
   a.rotation.z=-j*.31
   for(const inside of [false,true]){
    let mesh=loft(a,inside?salmon:orange,Array.from({length:23},(_,k)=>{
     let v=k/22,w=.295*(inside?.64:1)*Math.pow(1-v,.74)*(.78+.28*Math.sin(P*v))
     return [j*.058*v,v*(inside?.445:.54),.05+(inside?.123-.077*v:0),w+.006,w*.64+.005]
    }));mesh.material.side=T.DoubleSide
   }
   if(j<0)ring(a,gold,-.151,.25,.063,.069,.017,'z')
  }
 }
 if(bun){
 const bow=group(head,-.505,.846,.194);bow.rotation.z=.43
 for(let j of [-1,1]){
  ball(bow,salmon,j*.098,0,0,.106,.092,.063).rotation.z=-j*.23
  wire(bow,blush,.009,[j*.029,0,.06],[j*.095,.018,.061],[j*.147,.026,.05])
 }
 ball(bow,gold,0,0,.052,.058)
 }
 if(peng){
  let tuft=group(head,.012,.982,-.08)
  for(let j of [-1,0,1])ball(tuft,j===0?amber:orange,j*.099,.09,.018,.081,j===0?.206:.144,.087).rotation.z=-j*.56-.22
  ball(mask,mat(0xed671c,.38),0,-.173,.619,.158,.063,.115)
  ball(mask,mat(0xffb433,.38),0,-.115,.631,.174,.085,.127)
  wire(mask,burnt,.009,[-.14,-.14,.702],[0,-.16,.746],[.14,-.14,.702])
 }else{
  let n=ball(mask,bun||cat?salmon:nose,0,-.1,.66,bun?.065:.083,.054,.046)
  n.scale.y=bear?.061:.049
  for(let j of [-1,1])wire(mask,ink,.011,[0,-.137,.664],[j*.052,-.185,.66],[j*.116,-.189,.655],[j*.153,-.157,.652])
 }
 for(let k=0;k<3;k++){let m=group(mask);smiles.push(m);if(k===2&&!peng){
  ball(m,ink,0,-.21,.636,.095,.068,.016);ball(m,salmon,0,-.241,.646,.067,.034,.013)
 }}

 // Helmet dome with a precision double rim, ear cups and off-axis reflection.
 ball(head,snow,0,0,-.139,1.01,.994,.878)
 ball(head,dark,0,.006,.022,.967,.94,.693)
 // Open the shell in front. The ears and face sit inside the glass.
 for(let o of head.children.filter(o=>o.isMesh)){
  const g=o.geometry,at=g.attributes.position
  for(let i=0;i<at.count;i++)if(at.getZ(i)>0)at.setZ(i,at.getZ(i)*.06)
  g.computeVertexNormals()
 }
 ring(head,steel,0,0,.138,.944,.058,'z')
 ring(head,gold,0,0,.173,.901,.027,'z');ring(head,steel,0,0,.215,.888,.023,'z')
 ring(head,dark,0,0,.184,.868,.036,'z')
 const glass=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying vec3 v;varying vec3 n;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 v;varying vec3 n;void main(){vec3 N=normalize(n);float a=1.-max(0.,dot(normalize(v),N));float k=smoothstep(.965,.988,dot(N,normalize(vec3(-.49,.68,.53))));float l=smoothstep(.991,.998,dot(N,normalize(vec3(.63,.51,.59))));gl_FragColor=vec4(mix(vec3(.72,.85,.98),vec3(1.),k+l),.014+.55*pow(a,2.5)+.22*k+.14*l+.14*smoothstep(.6,.95,a));}'})
 const inner=ball(head,new T.MeshBasicMaterial({side:T.BackSide,color:0x241911,opacity:.088,transparent:true,depthWrite:false}),0,0,.146,.894,.894,.876);inner.renderOrder=2
 const rimGlass=new T.MeshPhysicalMaterial({roughness:.07,metalness:.05,clearcoat:1,transparent:true,opacity:.19,color:0xccdeee,depthWrite:false})
 ring(head,rimGlass,0,0,.254,.876,.037,'z').renderOrder=3
 const visor=ball(head,glass,0,.005,.147,.923,.924,.91);visor.renderOrder=4
 for(let j of [-1,1]){
  for(let [x,r,c] of [[.907,.242,dark],[.97,.218,snow],[1.015,.17,steel],[1.052,.116,trim],[1.074,.075,light]])ball(head,c,x*j,-.022,-.026,.066,r,r)
  wire(head,light,.014,[j*.613,-.68,.22],[j*.48,-.79,.22],[j*.336,-.866,.22])
 }
 ring(tor,steel,0,.409,0,.493,.029);ring(tor,light,0,.356,0,.49,.024)
 // A cream ruff bridges the jaw to the seals.
 ball(head,milk,0,-.607,.087,.42,.319,.33)
 for(let j of [-1,1]){
  let side=ball(head,fur,j*.448,-.568,0,.148,.29,.237);side.rotation.z=-j*.51
  ball(head,gold,j*.758,-.586,.198,.047)
  for(let n=0;n<3;n++)ball(head,steel,j*(.19+n*.053),.907-.013*n,.171,.014,.032,.02)
 }
 ball(tor,snow,0,-.088,0,.439,.226,.36)
 ball(tor,snow,0,.151,0,.515,.428,.421)
 band(tor,steel,-.138,.47,.443,.084).scale.z=.85
 tile(tor,steel,0,-.132,.381,.179,.079,.03,.023)
 tile(tor,light,0,-.132,.402,.093,.018,.012,.007)
 for(let j of [-1,1]){
  tile(tor,sky,j*.277,-.114,.311,.132,.109,.035,.022).rotation.y=j*.54
  ring(tor,gold,j*.332,.055,.335,.039,.013,'z')
  wire(tor,sky,.02,[j*.22,.32,.335],[j*.286,.247,.335],[j*.322,.119,.326])
 }
 tile(tor,dark,0,.124,.42,.51,.291,.07,.072)
 tile(tor,steel,0,.124,.461,.464,.255,.031,.063)
 tile(tor,trim,0,.124,.486,.412,.209,.024,.046)
 if(bear){
 for(let j of [-1,1])ball(tor,amber,j*.052,.13,.514,.032,.078,.018).rotation.z=-j*.72
 }else if(cat){
 ball(tor,gold,0,.103,.517,.06,.047,.015)
 for(let j of [-1,0,1])ball(tor,amber,j*.059,.165-Math.abs(j)*.014,.517,.02,.026,.016)
 }else if(bun){
 ball(tor,fur,0,.093,.515,.055,.042,.017)
 for(let j of [-1,1])ball(tor,fur,j*.025,.161,.515,.018,.048,.017).rotation.z=-j*.18
 }else for(let j of [-1,0,1])wire(tor,light,.009,[-.083,.135+j*.045,.516],[-.03,.155+j*.045,.516],[.033,.12+j*.045,.516],[.083,.135+j*.045,.516])
 
 tile(tor,snow,0,.221,-.414,.966,.813,.373,.15)
 tile(tor,dark,0,.262,-.608,.738,.566,.035,.081)
 for(let i=0;i<3;i++)tile(tor,steel,0,.119+i*.103,-.641,.58,.037,.018,.016)
 for(let j of [-1,1]){
  
  let pack=group(tor,j*.472,.213,-.346);band(pack,sky,.01,.134,.134,.56)
  for(let k of [-1,1])ball(pack,steel,0,k*.28,0,.133,.089,.133)
  wire(tor,steel,.037,[j*.334,-.029,.264],[j*.57,-.19,.218],[j*.68,-.127,-.028],[j*.588,.041,-.236])
  let leg=group(root,j*.266,.466,0);legs.push(leg)
  ball(leg,weave,0,-.022,0,.196,.298,.19);band(leg,steel,.02,.197,.192,.05);band(leg,sky,-.038,.195,.198,.069);tile(leg,snow,0,-.125,.173,.228,.151,.053,.057)
  band(leg,steel,-.19,.197,.194,.073);band(leg,sky,-.23,.213,.225,.071)
  ball(leg,snow,0,-.322,.063,.235,.152,.314)
  ball(leg,dark,0,-.398,.069,.238,.061,.321)
  tile(leg,sky,0,-.285,.363,.178,.05,.024,.021)
  let arm=group(tor,j*.49,.212,0);arms.push(arm)
  ball(arm,snow,0,-.122,0,.174,.27,.17)
  band(arm,trim,-.16,.177,.177,.08)
  ball(arm,weave,0,-.302,0,.144,.14,.145)
  const elbow=group(arm,0,-.296,0)
  ball(elbow,snow,0,-.121,0,.161,.211,.163)
  band(elbow,steel,-.23,.158,.146,.07);band(elbow,light,-.207,.162,.164,.02)
  let hand=group(elbow,0,-.324,0);hands.push(hand)
  ball(hand,snow,0,-.018,0,.138,.125,.125)
  ball(hand,sky,-j*.112,-.018,.055,.06,.093,.064)
  for(let k=-1;k<=1;k++){let finger=ball(hand,snow,k*.071,-.095,.053,.044,.094,.064);if(k===1)digits.push(finger)}
 }

 const tail=group(body,.21,-.27,-.36)
 if(cat){
  tail.scale.x=-1;tail.position.x=-.21;const path=new T.CatmullRomCurve3([[0,0,0],[.63,.004,-.19],[1.02,.26,-.25],[1.17,.61,-.37],[1.107,.842,-.42],[.961,.893,-.42]].map(q=>new V(...q)))
  const g=new T.TubeGeometry(path,78,.138,18,false),c=[]
  for(let i=0;i<g.attributes.position.count;i++){
    let t=Math.floor(i/19)/78
    const clr=new T.Color(t>.865?0xffefdc:Math.cos(t*32)>.23?0x8c3816:0xf79632).convertSRGBToLinear()
    c.push(clr.r,clr.g,clr.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));put(tail,g,fluff)
  ball(tail,milk,.96,.893,-.42,.138)
 }else if(bun||bear)ball(tail,fur,.14,.049,-.278,bun?.224:.167)
 for(let i=0;i<5;i++)ball(tor,i===3?gold:light,-.164+i*.082,.474,-.645,.021)
 ring(head,steel,0,.021,-.782,.46,.025,'z')
 tile(head,trim,0,.005,-.994,.21,.159,.021,.06)
 for(let k=0;k<3;k++)tile(head,sky,-.05+k*.05,.01,-1.011,.02,.092,.016,.009)
 if(bear){
 let sprig=group(hands[0],0,-.03,.095);sprig.rotation.set(1.19,.11,-.23)
 let leaf=mat(0x68b947,.52),stem=mat(0x459354,.53)
 band(sprig,stem,0,.019,.026,.68)
 for(let i of [-1,0,1])ring(sprig,amber,0,i*.21,0,.024,.006)
 for(let j of [-1,1])ball(sprig,leaf,j*.068,.304,0,.046,.146,.026).rotation.z=-j*.63
 }
 const pad=group(hands[0],0,-.1,.12);tile(pad,trim,0,0,0,.36,.444,.049,.046)
 for(let i=0;i<3;i++)tile(pad,light,0,.082-i*.089,.032,.26,.014,.01,.006)
 const pen=group(hands[1],0,-.114,.065);band(pen,trim,0,.021,.021,.52);band(pen,gold,.171,.022,.022,.056);band(pen,steel,-.287,.021,.001,.06)

tor.scale.set(1.19,1.29,1.135)
 for(let j of [-1,1]){
 let leg=legs[j>0?1:0],arm=arms[j>0?1:0],el=hands[j>0?1:0].parent
 leg.position.x=j*.311;leg.position.y=.50;leg.scale.set(1.19,1.06,1.19)
 ball(leg,snow,0,.192,0,.229,.279,.218)
 band(leg,steel,.089,.224,.217,.042)
 tile(leg,steel,0,-.072,.194,.253,.211,.044,.072)
 tile(leg,snow,0,-.071,.218,.227,.179,.038,.061)
 for(let k=-2;k<=2;k++)tile(leg,weave,k*.082,-.441,.103,.06,.035,.52-.044*k*k,.012)
 ring(leg,gold,0,-.216,0,.204,.012)
 ring(arm,steel,0,-.115,0,.167,.017)
 ring(el,gold,0,-.193,0,.153,.009)
 tile(el,steel,0,-.114,.154,.163,.112,.026,.026)
 tile(el,j===1?light:sky,0,-.114,.172,.125,.068,.012,.016)
 tile(arm,sky,0,-.036,.157,.116,.083,.018,.023)
 let pouch=group(tor,j*.313,-.125,.313);pouch.rotation.y=j*.61
 tile(pouch,weave,0,0,0,.185,.151,.062,.032)
 tile(pouch,snow,0,.006,.033,.171,.139,.041,.028)
 tile(pouch,steel,0,.038,.056,.158,.021,.011,.008)
 ball(pouch,gold,0,.011,.073,.017)
 let conn=group(tor,j*.315,.039,.351);conn.rotation.y=j*.62
 for(let [z,r,c] of [[0,.067,steel],[.023,.049,gold],[.048,.032,weave]])ball(conn,c,0,0,z,r,r,.028)
 wire(tor,steel,.023,[j*.344,.045,.398],[j*.47,-.013,.362],[j*.57,-.04,.15],[j*.575,.09,-.31])
 for(let k=0;k<3;k++)ring(tor,gold,j*.472,.404+k*.031,-.346,.134,.009)
 for(let k=0;k<3;k++)tile(tor,dark,j*.165,.259+k*.028,.399,.116,.013,.02,.005)
 ball(tor,steel,j*.201,.114,.503,.05,.052,.024)
 ball(tor,gold,j*.201,.114,.525,.035,.036,.014)
 tile(tor,dark,j*.201,.114,.543,.007,.037,.004,.002).rotation.z=.52
 for(let k of [-1,1])ball(tor,gold,j*.22,.124+k*.097,.485,.013)
 ring(head,gold,j*1.064,-.022,-.026,.121,.012,'x')
 for(let k=0;k<4;k++)ball(head,steel,j*.807,.368-.058*k,.194,.016)
 }
 tile(tor,gold,0,-.128,.399,.267,.124,.051,.025)
 tile(tor,steel,0,-.128,.431,.186,.096,.028,.014)
 tile(tor,trim,0,-.128,.45,.121,.034,.012,.009)
 band(tor,weave,.446,.456,.504,.111)
 band(tor,steel,.483,.499,.508,.065)
 ring(tor,gold,0,.522,0,.476,.014)
 for(let i=-2;i<=2;i++)ball(tor,light,i*.094,.477,Math.sqrt(.502**2-(i*.094)**2),.027,.012,.012)
 for(let [x,y,z,w,h,d] of [[0,.013,0,.91,.011,.48],[-.3,.018,.09,.31,.014,.395],[.3,.018,.09,.31,.014,.395]]){
 let cv=document.createElement('canvas');cv.width=cv.height=64;let ct=cv.getContext('2d'),grad=ct.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#0d142197');grad.addColorStop(1,'#14233700');ct.fillStyle=grad;ct.fillRect(0,0,64,64)
 let sh=put(root,new T.PlaneGeometry(2*w,2*d),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),x,y,z);sh.rotation.x=-P/2}

 const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
 function pose(t,name='idle',u=0,still=false){
  let idle=['idle','enter','tap'].includes(name),dial=name==='listen',ok=name==='yes'||name==='happy',no=name==='no'||name==='encourage',win=name==='howl',lose=name==='loss',fight=name==='duel'
  if(still){t=0;u=win||lose?1.48:ok?.5:no?.37:dial?.76:.9}
  let f=idle||dial?0:1
  const pulse=(a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
  const hit=ok?pulse(0,.37,.69,1.02):0,shrug=no?pulse(0,.25,.44,.84):0,note=lose?smooth((u-.69)*2.6):0
  const call=dial?smooth(u*3.6):name==='focus'?1-smooth(u*3.8):0,cheer=win?smooth(u*2.8):0
  const breathe=still?0:Math.sin(2.7*t),glance=idle&&!still?Math.sin(t*1.59)*.055:0
  const smirk=idle||dial||ok||win,shut=!still&&((t%4.6)>4.46||(ok&&u>.29&&u<.38))
  body.position.set(idle?-.061:0,.992+.012*breathe+shrug*.053,0)
  body.rotation.set(note*.149,0,idle?.055:0)
  neck.rotation.set(0,0,0)
  head.rotation.set(.015+.133*note+.043*f-.08*hit,glance+(idle?.04:0),idle?(peng?.075:bun?-.102:cat?.095:-.045):dial?-.18:shrug*.16-hit*.118)
  tail.rotation.set(0,.08*breathe,.078*breathe+.12*hit-.12*shrug)
  smiles.forEach((o,i)=>o.visible=i===(hit>.21||win?2:smirk?1:0))
  for(let i=0;i<2;i++){
   let j=i*2-1
   eyes[i].scale.y=shut?.064:f&&!ok?.895:idle?(i?.98:.927):1
   pupils[i].position.x=-j*.018+glance*.65+(idle?.014:0)
   pupils[i].position.y=note?-.038:idle?.017:0
   brows[i].position.y=.275+shrug*.04+.016*hit
   brows[i].rotation.z=j*(dial?.29:shrug?-.28:.045)
   let arm=arms[i],elbow=hands[i].parent
   arm.position.y=.205+.091*shrug+.271*call*i+.156*shrug*i
   arm.rotation.set(-.17,0,j*(.44+.03*breathe))
   elbow.rotation.set(-.41,0,0)
   hands[i].rotation.set(0,0,0)
   digits[i].scale.y=.09;digits[i].rotation.z=0
   if(idle){
 if(peng){arm.rotation.set(-.32,0,j*(1.01+.056*breathe));elbow.rotation.set(-.18,0,j*.14)}
 if(bun){arm.rotation.set(-.92,0,j*.11);elbow.rotation.set(-.49,0,-j*1.27)}
 if(bear){arm.rotation.set(-.44,0,j*.36);elbow.rotation.set(-.68,0,-j*.5)}
 if(cat&&i===1){arm.rotation.set(-.84,0,1.22);elbow.rotation.set(-.46,0,1.16+.085*breathe)}
 }
   arm.position.x=j*(.49+.116*i*Math.max(call,shrug));arm.position.z=.19*i*Math.max(call,shrug)
   if(i===1&&(call||shrug)){
    let v=Math.max(call,shrug)
    arm.rotation.z=.44+v*1.47+.20*call
    elbow.rotation.z=v*(1.145+.12*call+.17*Math.sin(u*22)*shrug)
    elbow.rotation.x=-.34
   }
   if(i===1&&(ok||win)){
    let v=hit||cheer;arm.rotation.z=.26+v*(win?1.74:.94);elbow.rotation.set(-.72,0,1.32*v)
    digits[i].scale.y=.09+.083*v;digits[i].rotation.z=-.33*v;hands[i].rotation.y=hit*Math.sin(15*u);hands[i].rotation.x=-.47*hit
   }
   if(lose){
    let v=smooth(u*3.7)*(1-note)
    arm.rotation.set(-.22-.58*note,0,j*(.31+.87*v-.76*note))
    elbow.rotation.set(-.47-.47*note-.8*v,0,j*(.62*v-.42*note))
    hands[i].rotation.set(0,0,i?note*(.47+.18*Math.sin(u*18)):0)
   }
   if(fight){arm.rotation.set(-.96,0,j*.43);elbow.rotation.set(-.75,0,0)}
   legs[i].rotation.set(0,j*.14,j*.068)
  }
  if(ok)hands[1].rotation.z=.76*pulse(.16,.27,.31,.43)-.35*hit
  if(win){digits[1].rotation.z=-.54*cheer;digits[1].scale.y=.15;hands[1].rotation.y=.63}
  pen.visible=false;pen.rotation.z=idle?(still?.8:.54+P*2*smooth(((t+1)%4)/1.46)):-.98
  pad.visible=note>.24;pad.rotation.set(1.01,0,.05)
 }
 head.scale.setScalar(bun?.775:.82);neck.position.y=1.255
 arms.forEach(o=>o.scale.multiply(new T.Vector3(1.06,.94,1.06)))
 pose(0)
 root.userData={id:L.style,head,body,armL:arms[0],armR:arms[1],legL:legs[0],legR:legs[1],pose,tail,look:L}
 return root
}


function FoxMid(L={},low=false){
 const T=THREE,V=T.Vector3,P=Math.PI,F=L.zone==='f',S=low?14:44
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p?.add(g);g.position.set(x,y,z);return g}
 const root=group(),body=group(root,0,.58),tor=group(body),neck=group(body,0,1.31),head=group(neck),mask=group(head,0,-.06,.119)
 function mat(hex,r=.53,m=.04,e=0){return new (hex===0xdedee3?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({...(hex===0xdedee3?{clearcoat:1,clearcoatRoughness:.135}:{}),envMapIntensity:m>.45?1.04:.38,color:new T.Color(hex).convertSRGBToLinear(),roughness:r,metalness:m,emissive:new T.Color(e).convertSRGBToLinear()})}
 const snow=mat(0xdedee3,.21,.12),sky=mat(0x9ab7d2,.23,.42),dark=mat(0x2b2b33,.52,.38),steel=mat(0xeeeef2,.128,.97),gold=mat(0xffd29f,.17,.88),weave=mat(0x59616e,.91),trim=mat(F?0x19768f:0x426281,.34,.28),light=mat(0x89faff,.21,.18,0x50ddec),milk=mat(0xe1cfbb,.89),orange=mat(0xf37822,.76),ink=mat(0x24141f,.64),nose=mat(0x231a22,.34),burnt=mat(0x692e20,.88),ear=mat(0xffaf82,.82),gloss=mat(0x050f21,.14),jade=mat(F?0x107977:0x045d7a,.26),mint=mat(0x31ac9a,.24,0,0x216e83),shine=new T.MeshBasicMaterial({color:0xffffff})
 function put(p,g,c,x=0,y=0,z=0){let a=new T.Mesh(g,c);p.add(a);a.position.set(x,y,z);return a}
 function ball(p,c,x,y,z,w,h=w,d=w){let a=put(p,new T.SphereGeometry(1,S,S*.66|0),c,x,y,z);a.scale.set(w,h,d);return a}
 function ring(p,c,x,y,z,r,t,axis='y'){let a=put(p,new T.TorusGeometry(r,t,8,S*2),c,x,y,z);if(axis==='y')a.rotation.x=P/2;if(axis==='x')a.rotation.y=P/2;return a}
 function wire(p,c,t,...v){return put(p,new T.TubeGeometry(new T.CatmullRomCurve3(v.map(a=>new V(...a))),Math.max(14,v.length*5),t,8,false),c)}
 function band(p,c,y,up,down,h){return put(p,new T.CylinderGeometry(up,down,h,S),c,0,y,0)}
 function tile(p,c,x,y,z,w,h,d,r){
  let q=new T.Shape(),a=w/2-r,b=h/2-r;q.moveTo(-a,-h/2);q.lineTo(a,-h/2);q.quadraticCurveTo(w/2,-h/2,w/2,-b);q.lineTo(w/2,b);q.quadraticCurveTo(w/2,h/2,a,h/2);q.lineTo(-a,h/2);q.quadraticCurveTo(-w/2,h/2,-w/2,b);q.lineTo(-w/2,-b);q.quadraticCurveTo(-w/2,-h/2,-a,-h/2)
  return put(p,new T.ExtrudeGeometry(q,{depth:d,bevelSize:.007,bevelThickness:.009,bevelSegments:2,curveSegments:5}),c,x,y,z-d/2)
 }
 // Oval cross sections, shaped along a curved spine.
 function loft(p,c,rows){
  if(p.name==='plume'){
 let curves=[0,1,2,3,4].map(i=>new T.CatmullRomCurve3(rows.map((a,k)=>new V(k,a[i],0))))
 rows=Array.from({length:low?12:31},(_,n)=>curves.map(c=>c.getPoint(n/(low?11:30)).y))
 }
 let g=new T.BufferGeometry(),v=[],idx=[]
  rows.forEach(([x,y,z,w,d],i)=>{for(let j=0;j<S;j++){
   let a=j*P*2/S;v.push(x+w*Math.cos(a),y,z+d*Math.sin(a))
   if(i){let k=i*S+j,n=i*S+(j+1)%S;idx.push(k-S,k,n,n,n-S,k-S)}
  }})
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();return put(p,g,c)
 }
 // Curved russet cap and cream cheek mask. The boundary follows the muzzle.
 let coat=mat(0xffffff,.83);coat.vertexColors=true
 let skull=new T.SphereGeometry(1,low?60:104,low?42:76),col=[],pos=skull.attributes.position
 let colors=[0xe8d7c6,0xe87618,0xbd3d09,0xffb755].map(x=>new T.Color(x).convertSRGBToLinear())
 for(let i=0;i<pos.count;i++){
  let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),u=Math.abs(x),v=y*.609+.006
  let seam=v+.142-.285*u*u+.042*Math.cos(u*5)+.19*(1-z)
  let q=colors[1].clone().lerp(colors[2],Math.min(1,.28+u*.49-y*.17)).lerp(colors[0],T.MathUtils.clamp(.5-seam*55,0,1))
  let fur=.967+.015*Math.sin(167*x+9*y+3*Math.sin(y*4))
  fur*=1-.48*Math.pow(Math.max(y,0),2)-.21*u*u;col.push(q.r*fur,q.g*fur,q.b*fur)
  pos.setXYZ(i,x*(.665-.04*y+.073*Math.exp(-((y+.28)**2)*13)),v,z*.55+.035)
 }
 skull.setAttribute('color',new T.Float32BufferAttribute(col,3));skull.computeVertexNormals();put(mask,skull,coat)
 // Directional strand field in surface coordinates, batched into a single mesh.
 let seed=541,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let fibers=[],tints=[]
 function tuft(x,y,z,dx,dy,dz,w,c){
 let b=new T.Color(c).convertSRGBToLinear().multiplyScalar(.52+.64*rand())
 fibers.push(x,y-w,z,x+dx,y+dy,z+dz,x,y+w,z)
 for(let k=0;k<3;k++)tints.push(b.r,b.g,b.b)
 }
 for(let i=0;i<(low?2200:23500);i++){
 let x=2*rand()-1,y=2*rand()-1,z=Math.sqrt(1-x*x-y*y);if(!(z>.06))continue
 let u=Math.abs(x),v=y*.609+.006,s=v+.142-.285*u*u+.042*Math.cos(u*5)+.19*(1-z)
 let X=x*(.665-.04*y+.073*Math.exp(-((y+.28)**2)*13)),Y=v,Z=z*.55+.039
 let dx=Math.sign(x)*(.012+u*.021),dy=.035*y-.023*u+.012*(rand()-.5)
 tuft(X,Y,Z,dx,dy,.004-(dx*x+dy*y)*.67/z,.0017,s<0?0xffedd5:u>.6?0xbd4412:0xf7852a)
 }
 for(let j of [-1,1])for(let i=0;i<(low?600:6000);i++){
 let x=rand(),a=rand()*6.28,r=.148*Math.sin(x*3.14)**.72
 tuft(j*(.29+.45*x),-.27+.125*x+r*Math.cos(a),.32-.13*x+r*Math.sin(a),j*(.04+rand()*.055),.01+rand()*.043,-.012,.003,0xffefdc)
 }
 if(!low){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512
 let ctx=cv.getContext('2d');ctx.fillStyle='#808080';ctx.fillRect(0,0,1024,512)
 for(let i=0;i<85000;i++){let a=rand()*1024,b=rand()*512,d=(a-256)/100,k=rand()*14+4;ctx.strokeStyle=rand()<.5?'#ffffff50':'#00000044';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(a+Math.sin(d)*k*.6,b+(b-248)*.028,a+Math.sin(d)*k,b+(b-248)*.044+2);ctx.stroke()}
 const grain=new T.CanvasTexture(cv);coat.bumpMap=grain;coat.bumpScale=.0017;milk.bumpMap=grain;milk.bumpScale=.00085
 }
 const fg=new T.BufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute(fibers,3));fg.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 fg.computeVertexNormals();put(mask,fg,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.33,depthWrite:false})).renderOrder=1

 const eyes=[],brows=[],pupils=[],arms=[],legs=[],hands=[],digits=[]
 for(let j of [-1,1]){
  const a=group(mask,j*.398,.272,-.045);a.rotation.z=-j*(F?.335:.255)
  loft(a,burnt,[[0,-.17,0,.25,.17],[0,.05,0,.25,.168],[0,.26,0,.165,.12],[0,.47,0,.063,.057],[0,.54,0,.006,.005]])
  loft(a,orange,[[0,-.13,.05,.23,.16],[0,.08,.065,.224,.126],[0,.3,.045,.128,.093],[0,.43,.03,.044,.03],[0,.47,.02,.003,.003]])
  loft(a,ear,[[0,-.07,.15,.14,.05],[0,.065,.167,.145,.05],[0,.205,.14,.096,.038],[0,.364,.082,.006,.009]])
  for(let k=0;k<2;k++){
   let tu=group(mask,0,-k*.092,k?.176:.138)
   loft(tu,milk,[[j*.39,-.39,.01,.025,.02],[j*.505,-.307,0,.12,.15],[j*.598,-.205,0,.135,.188],[j*.668,-.119,0,.106,.113],[j*.773,-.009,0,.012,.01]])
  }
  let socket=group(mask,j*.281,.048,.513)
  socket.rotation.y=j*.29
  let eye=group(socket);socket.scale.setScalar(.91);eyes.push(eye)
  ball(eye,ink,0,.012,-.002,.169,.206,.089)
  ball(eye,milk,0,0,.005,.163,.192,.092)
  let iris=group(eye,-j*.019,0,.061);pupils.push(iris)
  ball(iris,gloss,0,0,0,.134,.169,.074)
  ball(iris,jade,0,-.015,.019,.128,.15,.066)
  ball(iris,mint,0,-.063,.039,.098,.094,.049)
  ball(iris,gloss,0,.016,.046,.104,.136,.058)
  ball(iris,shine,-.044,.079,.098,.038,.044,.016)
  ball(iris,shine,.047,-.046,.096,.014)
  if(F)wire(eye,ink,.013,[j*.1,.16,.023],[j*.152,.115,.032],[j*.201,.145,.014])
  let brow=group(mask,j*.28,.336,.469);brows.push(brow);brow.rotation.y=j*.32
  let arch=ball(brow,burnt,0,0,0,.112,.035,.026);arch.rotation.z=-j*.105
 }
 for(let j of [-1,1])ball(mask,milk,j*.108,-.18,.521,.209,.142,.151).rotation.z=j*.13
 const snout=ball(mask,nose,0,-.079,.687,.109,.071,.068)
 for(let i=0;i<snout.geometry.attributes.position.count;i++){let a=snout.geometry.attributes.position;a.setX(i,a.getX(i)*(1+a.getY(i)*.34))}
 ball(mask,shine,-.032,-.052,.745,.023,.009,.006)
 const smiles=[]
 for(let k of [0,1,2]){
  let g=group(mask);smiles.push(g)
  wire(g,ink,.011,[-.113,-.253,.65],[-.065,-.27,.642],[0,-.264,.626],[.099,-.262,.652],[.169,-.239+k*.026,.657],[.22,-.225+k*.045,.643])
  if(k===2)ball(g,ink,.088,-.259,.648,.098,.043,.013).rotation.z=.23
 }
 for(let k=0;k<3;k++){
  const a=group(mask,(k-1)*.104,.442,.202)
  a.rotation.z=(F?-1:1)*(.28+k*.18)
  loft(a,k===1?orange:mat(0xff9832,.75),[[0,-.018,.038,.114,.119],[0,.108,.024,.089,.09],[0,.204-k*.026,.002,.037,.044],[.028,.248-k*.025,-.018,.001,.001]])
 }
 // Helmet dome with a precision double rim, ear cups and off-axis reflection.
 ball(head,snow,0,0,-.139,1.01,.994,.878)
 ball(head,dark,0,.006,.022,.967,.94,.693)
 // Open the shell in front. The ears and face sit inside the glass.
 for(let o of head.children.filter(o=>o.isMesh)){
  const g=o.geometry,at=g.attributes.position
  for(let i=0;i<at.count;i++)if(at.getZ(i)>0)at.setZ(i,at.getZ(i)*.06)
  g.computeVertexNormals()
 }
 ring(head,steel,0,0,.138,.944,.058,'z')
 ring(head,gold,0,0,.173,.901,.027,'z');ring(head,steel,0,0,.215,.888,.023,'z')
 ring(head,dark,0,0,.184,.868,.036,'z')
 const glass=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{},vertexShader:'varying vec3 v;varying vec3 n;void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 v;varying vec3 n;void main(){vec3 N=normalize(n);float a=1.-max(0.,dot(normalize(v),N));float k=smoothstep(.965,.988,dot(N,normalize(vec3(-.49,.68,.53))));float l=smoothstep(.991,.998,dot(N,normalize(vec3(.63,.51,.59))));gl_FragColor=vec4(mix(vec3(.72,.85,.98),vec3(1.),k+l),.014+.55*pow(a,2.5)+.22*k+.14*l+.14*smoothstep(.6,.95,a));}'})
 const inner=ball(head,new T.MeshBasicMaterial({side:T.BackSide,color:0x241911,opacity:.088,transparent:true,depthWrite:false}),0,0,.146,.894,.894,.876);inner.renderOrder=2
 const rimGlass=new T.MeshPhysicalMaterial({roughness:.07,metalness:.05,clearcoat:1,transparent:true,opacity:.19,color:0xccdeee,depthWrite:false})
 ring(head,rimGlass,0,0,.254,.876,.037,'z').renderOrder=3
 const visor=ball(head,glass,0,.005,.147,.923,.924,.91);visor.renderOrder=4
 for(let j of [-1,1]){
  for(let [x,r,c] of [[.907,.242,dark],[.97,.218,snow],[1.015,.17,steel],[1.052,.116,trim],[1.074,.075,light]])ball(head,c,x*j,-.022,-.026,.066,r,r)
  wire(head,light,.014,[j*.613,-.68,.22],[j*.48,-.79,.22],[j*.336,-.866,.22])
 }
 ring(tor,steel,0,.409,0,.493,.029);ring(tor,light,0,.356,0,.49,.024)
 // A cream ruff bridges the jaw to the seals.
 ball(head,milk,0,-.607,.087,.42,.319,.33)
 for(let j of [-1,1]){
  let side=ball(head,orange,j*.448,-.568,0,.148,.29,.237);side.rotation.z=-j*.51
  ball(head,gold,j*.758,-.586,.198,.047)
  for(let n=0;n<3;n++)ball(head,steel,j*(.19+n*.053),.907-.013*n,.171,.014,.032,.02)
 }
 ball(tor,snow,0,-.088,0,.439,.226,.36)
 ball(tor,snow,0,.151,0,.515,.428,.421)
 band(tor,steel,-.138,.47,.443,.084).scale.z=.85
 tile(tor,steel,0,-.132,.381,.179,.079,.03,.023)
 tile(tor,light,0,-.132,.402,.093,.018,.012,.007)
 for(let j of [-1,1]){
  tile(tor,sky,j*.277,-.114,.311,.132,.109,.035,.022).rotation.y=j*.54
  ring(tor,gold,j*.332,.055,.335,.039,.013,'z')
  wire(tor,sky,.02,[j*.22,.32,.335],[j*.286,.247,.335],[j*.322,.119,.326])
 }
 tile(tor,dark,0,.124,.42,.51,.291,.07,.072)
 tile(tor,steel,0,.124,.461,.464,.255,.031,.063)
 tile(tor,trim,0,.124,.486,.412,.209,.024,.046)
 tile(tor,gold,-.105,.126,.511,.104,.104,.02,.02).rotation.z=.785
 for(let i=0;i<3;i++)tile(tor,i===2?gold:light,.034+i*.045,.112,.507,.018,.038+i*.027,.01,.008)
 tile(tor,snow,0,.221,-.414,.966,.813,.373,.15)
 tile(tor,dark,0,.262,-.608,.738,.566,.035,.081)
 for(let i=0;i<3;i++)tile(tor,steel,0,.119+i*.103,-.641,.58,.037,.018,.016)
 for(let j of [-1,1]){
  
  let pack=group(tor,j*.472,.213,-.346);band(pack,sky,.01,.134,.134,.56)
  for(let k of [-1,1])ball(pack,steel,0,k*.28,0,.133,.089,.133)
  wire(tor,steel,.037,[j*.334,-.029,.264],[j*.57,-.19,.218],[j*.68,-.127,-.028],[j*.588,.041,-.236])
  let leg=group(root,j*.266,.466,0);legs.push(leg)
  ball(leg,weave,0,-.022,0,.196,.298,.19);band(leg,steel,.02,.197,.192,.05);band(leg,sky,-.038,.195,.198,.069);tile(leg,snow,0,-.125,.173,.228,.151,.053,.057)
  band(leg,steel,-.19,.197,.194,.073);band(leg,sky,-.23,.213,.225,.071)
  ball(leg,snow,0,-.322,.063,.235,.152,.314)
  ball(leg,dark,0,-.398,.069,.238,.061,.321)
  tile(leg,sky,0,-.285,.363,.178,.05,.024,.021)
  let arm=group(tor,j*.49,.212,0);arms.push(arm)
  ball(arm,snow,0,-.122,0,.174,.27,.17)
  band(arm,trim,-.16,.177,.177,.08)
  ball(arm,weave,0,-.302,0,.144,.14,.145)
  const elbow=group(arm,0,-.296,0)
  ball(elbow,snow,0,-.121,0,.161,.211,.163)
  band(elbow,steel,-.23,.158,.146,.07);band(elbow,light,-.207,.162,.164,.02)
  let hand=group(elbow,0,-.324,0);hands.push(hand)
  ball(hand,snow,0,-.018,0,.138,.125,.125)
  ball(hand,sky,-j*.112,-.018,.055,.06,.093,.064)
  for(let k=-1;k<=1;k++){let finger=ball(hand,snow,k*.071,-.095,.053,.044,.094,.064);if(k===1)digits.push(finger)}
 }
 let aerial=group(head,-.921,.114,-.115);aerial.rotation.z=.24
 band(aerial,steel,.26,.021,.024,.56);ball(aerial,gold,0,.566,0,.055)
 const tail=group(body,.21,-.27,-.29);tail.name="plume";tail.visible=L.tail!==false&&window.foxTail70!==false
 loft(tail,orange,[[0,0,0,.08,.09],[.314,.044,-.07,.2,.2],[.623,.145,-.09,.31,.26],[.809,.342,-.11,.325,.31],[.908,.561,-.14,.26,.263],[.937,.731,-.143,.205,.223]])
 loft(tail,milk,[[.937,.72,-.143,.207,.225],[.949,.839,-.127,.178,.182],[.916,.986,-.12,.122,.13],[.81,1.121,-.144,.006,.006]])
 for(let i=0;i<5;i++)ball(tor,i===3?gold:light,-.164+i*.082,.474,-.645,.021)
 ring(head,steel,0,.021,-.782,.46,.025,'z')
 tile(head,trim,0,.005,-.994,.21,.159,.021,.06)
 for(let k=0;k<3;k++)tile(head,sky,-.05+k*.05,.01,-1.011,.02,.092,.016,.009)
 const pad=group(hands[0],0,-.1,.12);tile(pad,trim,0,0,0,.36,.444,.049,.046)
 for(let i=0;i<3;i++)tile(pad,light,0,.082-i*.089,.032,.26,.014,.01,.006)
 const pen=group(hands[1],0,-.114,.065);band(pen,trim,0,.021,.021,.52);band(pen,gold,.171,.022,.022,.056);band(pen,steel,-.287,.021,.001,.06)

tor.scale.set(1.19,1.29,1.135)
 for(let j of [-1,1]){
 let leg=legs[j>0?1:0],arm=arms[j>0?1:0],el=hands[j>0?1:0].parent
 leg.position.x=j*.311;leg.position.y=.50;leg.scale.set(1.19,1.06,1.19)
 ball(leg,snow,0,.192,0,.229,.279,.218)
 band(leg,steel,.089,.224,.217,.042)
 tile(leg,steel,0,-.072,.194,.253,.211,.044,.072)
 tile(leg,snow,0,-.071,.218,.227,.179,.038,.061)
 for(let k=-2;k<=2;k++)tile(leg,weave,k*.082,-.441,.103,.06,.035,.52-.044*k*k,.012)
 ring(leg,gold,0,-.216,0,.204,.012)
 ring(arm,steel,0,-.115,0,.167,.017)
 ring(el,gold,0,-.193,0,.153,.009)
 tile(el,steel,0,-.114,.154,.163,.112,.026,.026)
 tile(el,j===1?light:sky,0,-.114,.172,.125,.068,.012,.016)
 tile(arm,sky,0,-.036,.157,.116,.083,.018,.023)
 let pouch=group(tor,j*.313,-.125,.313);pouch.rotation.y=j*.61
 tile(pouch,weave,0,0,0,.185,.151,.062,.032)
 tile(pouch,snow,0,.006,.033,.171,.139,.041,.028)
 tile(pouch,steel,0,.038,.056,.158,.021,.011,.008)
 ball(pouch,gold,0,.011,.073,.017)
 let conn=group(tor,j*.315,.039,.351);conn.rotation.y=j*.62
 for(let [z,r,c] of [[0,.067,steel],[.023,.049,gold],[.048,.032,weave]])ball(conn,c,0,0,z,r,r,.028)
 wire(tor,steel,.023,[j*.344,.045,.398],[j*.47,-.013,.362],[j*.57,-.04,.15],[j*.575,.09,-.31])
 for(let k=0;k<3;k++)ring(tor,gold,j*.472,.404+k*.031,-.346,.134,.009)
 for(let k=0;k<3;k++)tile(tor,dark,j*.165,.259+k*.028,.399,.116,.013,.02,.005)
 ball(tor,steel,j*.201,.114,.503,.05,.052,.024)
 ball(tor,gold,j*.201,.114,.525,.035,.036,.014)
 tile(tor,dark,j*.201,.114,.543,.007,.037,.004,.002).rotation.z=.52
 for(let k of [-1,1])ball(tor,gold,j*.22,.124+k*.097,.485,.013)
 ring(head,gold,j*1.064,-.022,-.026,.121,.012,'x')
 for(let k=0;k<4;k++)ball(head,steel,j*.807,.368-.058*k,.194,.016)
 }
 tile(tor,gold,0,-.128,.399,.267,.124,.051,.025)
 tile(tor,steel,0,-.128,.431,.186,.096,.028,.014)
 tile(tor,trim,0,-.128,.45,.121,.034,.012,.009)
 band(tor,weave,.446,.456,.504,.111)
 band(tor,steel,.483,.499,.508,.065)
 ring(tor,gold,0,.522,0,.476,.014)
 for(let i=-2;i<=2;i++)ball(tor,light,i*.094,.477,Math.sqrt(.502**2-(i*.094)**2),.027,.012,.012)
 for(let [x,y,z,w,h,d] of [[0,.013,0,.91,.011,.48],[-.3,.018,.09,.31,.014,.395],[.3,.018,.09,.31,.014,.395]]){
 let cv=document.createElement('canvas');cv.width=cv.height=64;let ct=cv.getContext('2d'),grad=ct.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#0d142197');grad.addColorStop(1,'#14233700');ct.fillStyle=grad;ct.fillRect(0,0,64,64)
 let sh=put(root,new T.PlaneGeometry(2*w,2*d),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}),x,y,z);sh.rotation.x=-P/2}

 const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>sat(x)**2*(3-2*sat(x))
 function pose(t,name='idle',u=0,still=false){
  let idle=['idle','enter','tap'].includes(name),dial=name==='listen',ok=name==='yes'||name==='happy',no=name==='no'||name==='encourage',win=name==='howl',lose=name==='loss',fight=name==='duel'
  if(still){t=0;u=win||lose?1.48:ok?.5:no?.37:dial?.76:.9}
  let f=idle||dial?0:1
  const pulse=(a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)))
  const hit=ok?pulse(0,.37,.69,1.02):0,shrug=no?pulse(0,.25,.44,.84):0,note=lose?smooth((u-.69)*2.6):0
  const call=dial?smooth(u*3.6):name==='focus'?1-smooth(u*3.8):0,cheer=win?smooth(u*2.8):0
  const breathe=still?0:Math.sin(2.7*t),glance=idle&&!still?Math.sin(t*1.59)*.055:0
  const smirk=idle||dial||ok||win,shut=!still&&((t%4.6)>4.46||(ok&&u>.29&&u<.38))
  body.position.set(idle?-.061:0,.992+.012*breathe+shrug*.053,0)
  body.rotation.set(note*.149,0,idle?.055:0)
  neck.rotation.set(0,0,0)
  head.rotation.set(.015+.133*note+.043*f-.08*hit,glance+(idle?.04:0),idle?-.112:dial?-.18:shrug*.16-hit*.118)
  tail.rotation.set(0,.08*breathe,.078*breathe+.12*hit-.12*shrug)
  smiles.forEach((o,i)=>o.visible=i===(hit>.21||win?2:smirk?1:0))
  for(let i=0;i<2;i++){
   let j=i*2-1
   eyes[i].scale.y=shut?.064:f&&!ok?.895:idle?(i?.98:.927):1
   pupils[i].position.x=-j*.018+glance*.65+(idle?.014:0)
   pupils[i].position.y=note?-.038:idle?.017:0
   brows[i].position.y=.29+(smirk&&i===1?.102:.007)+.028*hit*(i?1:0)+shrug*.035
   brows[i].rotation.z=j*(smirk?(i?.42:-.13):.37)
   let arm=arms[i],elbow=hands[i].parent
   arm.position.y=.205+.091*shrug+.271*call*i+.156*shrug*i
   arm.rotation.set(-.17,0,j*(.44+.03*breathe))
   elbow.rotation.set(-.41,0,0)
   hands[i].rotation.set(0,0,0)
   digits[i].scale.y=.09;digits[i].rotation.z=0
   if(idle&&i===1){arm.rotation.set(-.45,0,.6);elbow.rotation.x=-1.35}
   arm.position.x=j*(.49+.116*i*Math.max(call,shrug));arm.position.z=.19*i*Math.max(call,shrug)
   if(i===1&&(call||shrug)){
    let v=Math.max(call,shrug)
    arm.rotation.z=.44+v*1.47+.20*call
    elbow.rotation.z=v*(1.145+.12*call+.17*Math.sin(u*22)*shrug)
    elbow.rotation.x=-.34
   }
   if(i===1&&(ok||win)){
    let v=hit||cheer;arm.rotation.z=.26+v*(win?1.74:.94);elbow.rotation.set(-.72,0,1.32*v)
    digits[i].scale.y=.09+.083*v;digits[i].rotation.z=-.33*v;hands[i].rotation.y=hit*Math.sin(15*u);hands[i].rotation.x=-.47*hit
   }
   if(lose){
    let v=smooth(u*3.7)*(1-note)
    arm.rotation.set(-.22-.58*note,0,j*(.31+.87*v-.76*note))
    elbow.rotation.set(-.47-.47*note-.8*v,0,j*(.62*v-.42*note))
    hands[i].rotation.set(0,0,i?note*(.47+.18*Math.sin(u*18)):0)
   }
   if(fight){arm.rotation.set(-.96,0,j*.43);elbow.rotation.set(-.75,0,0)}
   legs[i].rotation.set(0,j*.14,j*.068)
  }
  if(ok)hands[1].rotation.z=.76*pulse(.16,.27,.31,.43)-.35*hit
  if(win){digits[1].rotation.z=-.54*cheer;digits[1].scale.y=.15;hands[1].rotation.y=.63}
  pen.visible=idle||note>.24;pen.rotation.z=idle?(still?.8:.54+P*2*smooth(((t+1)%4)/1.46)):-.98
  pad.visible=note>.24;pad.rotation.set(1.01,0,.05)
 }
 head.scale.setScalar(.727);neck.position.y=1.21
 arms.forEach(o=>o.scale.multiply(new T.Vector3(1.06,.94,1.06)))
 pose(0)
 root.userData={id:'fox_mid',head,body,armL:arms[0],armR:arms[1],legL:legs[0],legR:legs[1],pose,tail,look:L}
 return root
}


const final73=new WeakMap(),memo72=new WeakMap()
function mount(ctx){
 if(teardown)return
 const {root}=ctx,T=window.THREE,small=matchMedia('(max-width:760px),(pointer:coarse)').matches,rm=ctx.still70??matchMedia('(prefers-reduced-motion:reduce)').matches
 ISLK=ctx.pilot;install()
 const ac=new AbortController(),signal=ac.signal,tasks=new Set(),off=[],added=new Set(),painted=new Set()
 const listen=(target,event,f)=>target.addEventListener(event,f,{signal})
 const later=(fn,t)=>{let id=setTimeout(()=>{tasks.delete(id);if(!signal.aborted)fn()},t);tasks.add(id);return id}
 const add=(tag,name,parent)=>{let el=document.createElement(tag);el.className=name;parent?.append(el);added.add(el);return el}
 const emit=(name,detail)=>root.dispatchEvent(new CustomEvent('hrgview-'+name,{detail}))
 function issue(種類,做了什麼){emit('pause',true);queueMicrotask(()=>{emit('pause',false)});let {screen,theme}=ctx.state();emit('issue',{種類,畫面:screen,外觀:'lux',日夜:theme,裝置和系統版本:navigator.userAgent,做了什麼})}
 function weak(reason){emit('weak',{reason})}
 const host=add('div','orbit62'),fallback=add('img','',host),pre=new Image()
 fallback.alt='';host.hidden=true
 let renderer,scene,camera,light,cast=[],video,mediaKey='',gen=0,current='',mode='',action='',start=0,hidden=false,lost=false,keep=false,stopped=false,flat=false
 let ratio=2,raf=0,count=0,last=0,touch=performance.now(),slow=0,asked=false,staticBg=!!ctx.low,restoreTimer,watch=true
 const dispose=m=>{if(!m)return
 if(m.userData.duck){ISLK.dispose(m);return}
 m.userData.sk?.dispose();let materials=new Set()
 m.traverse(n=>{n.geometry?.dispose();if(n.material)materials.add(n.material)})
 materials.forEach(mat=>{mat.map?.dispose();mat.normalMap?.dispose();mat.bumpMap?.dispose();mat.dispose()})}
 function empty(){for(let m of cast)if(m){scene.remove(m);dispose(m)}cast=[]}
 function dropVideo(){if(video){video.pause();video.removeAttribute('src');video.load();video.remove();added.delete(video);video=null}}
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;slow=0;video?.pause()}
 teardown=()=>{
 ac.abort();stop();off.forEach(f=>f());tasks.forEach(clearTimeout);tasks.clear();dropVideo()
 empty();light?.();pre.removeAttribute('src')
 if(renderer){renderer.dispose();renderer.forceContextLoss();renderer.domElement.width=renderer.domElement.height=0;renderer.domElement.remove()}
 added.forEach(el=>el.remove());painted.forEach(el=>el.classList.remove('safe62','rescue73'));root.style.removeProperty('--vista')
 for(let k of ['art','room','orbit','view'])delete root.dataset[k]
 }
 root.dataset.view='lux';root.dataset.art='orbit'
 const horizonMedia=matchMedia('(min-width:761px)')
 function horizon(){
   let landscape=host.querySelector('.ridge67')
   if(mode!=='home'||!horizonMedia.matches||!ctx.state().look.style.startsWith('wolf_')){
     if(landscape){landscape.remove();added.delete(landscape)}
     return
   }
   if(landscape)return
   landscape=add('div','ridge67',host)
   landscape.setAttribute('aria-hidden','true')
   const profile='M3 71Q9 53 19 48L30 37 46 36 58 31 67 19 68 11 73 15 75 6 80 12 87 11 99 2 101 5 96 12 90 16 98 12 96 16 86 23 82 33 85 40 81 39 78 49 74 54 74 74 79 78 69 78 66 57 63 57 58 74 62 78 53 78 58 54 41 53 35 62 41 75 44 78 36 78 28 64 28 58 22 65 17 75 21 78 12 78 16 63 24 51 23 46 20 56 13 66Z'
   landscape.innerHTML=[0,1].map(()=>'<svg viewBox="0 0 105 82"><path d="'+profile+'"/></svg>').join('')
 }
 listen(horizonMedia,'change',horizon)
 listen(window,'resize',()=>{horizon();wake()})

 const visible=()=>!signal.aborted&&!document.hidden&&!hidden&&host.isConnected&&!host.hidden&&host.clientWidth&&host.clientHeight&&watch&&root.getClientRects().length
 let endCue=0
 const pose=name=>{
 clearTimeout(endCue)
 if(cast[0]?.userData.id==='fox_mid'){
   if(mode==='call'&&name==='idle')name='focus'
   if(mode==='result'&&name==='encourage')name='loss'
 }
 action=name;host.dataset.pose=name;start=performance.now();wake()
 if(['yes','no','listen'].includes(name)&&!(name==='listen'&&cast[0]?.userData.id==='fox_mid'))endCue=setTimeout(()=>{if(!signal.aborted&&action===name)pose('idle')},1120)
 }
 off.push(()=>clearTimeout(endCue))
 function onLoss(e){e.preventDefault();lost=true;stop();fallback.hidden=false;renderer.domElement.hidden=true;issue('3D 斷線','換靜態角色');restoreTimer=later(()=>{if(lost){keep=true;weak('contextlost')}},2000)}
 function gpu(){
 if(renderer||lost)return
 try{
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.outputEncoding=T.sRGBEncoding;host.append(renderer.domElement);scene=new T.Scene()
 camera=new T.OrthographicCamera(-2,2,1.9,-1.9,.01,40);camera.position.set(0,1.97,9);camera.lookAt(0,1.35,0)
 listen(renderer.domElement,'webglcontextlost',onLoss)
 listen(renderer.domElement,'webglcontextrestored',()=>{if(!keep){clearTimeout(restoreTimer);lost=false;renderer.domElement.hidden=false;current='';sync()}})
 }catch(e){lost=true;issue('3D 無法啟動','使用靜態角色');weak('webgl')}
 }
 function actor(L){if(L.style==='wolf_lead'&&window.Lead3?.build)return Lead3.build(THREE,L,small);
 if(['sport','mecha','explorer','bunny31'].includes(L.style))return Crew(L,small)
 if(L.style==='fox31'||L.style==='fox_mid')return FoxMid(L,small)
 if(!['duck','sport','mecha','explorer','bunny31','fox31','wolf_lead','wolf_pack','wolf_cub'].includes(L.style))return ISLK.build({...L},{hi:!small})
 if(L.style.startsWith('wolf_'))return Wolf62(L.style,small,L)
 let look={...ISLK.fixLook({...L,style:L.style==='duck'?'duck':'sport'}),style:L.style}
 let m=L.style==='duck'?ISLK.build(look,{hi:!small}):legacy62.animal(look)
 m.scale.multiplyScalar(2.5/Math.max(.1,new T.Box3().setFromObject(m).getSize(new T.Vector3()).y));return m
 }
 function quality(seconds){
 
 if(seconds<3)return
 if(!staticBg){staticBg=true;dropVideo();issue('太慢','停止背景動態');weak('slow');return}
 if(asked)return;asked=true;issue('太慢','詢問簡易版')
 const msg=add('div','soft62',root)
 for(let [text,fn] of [['簡易版',()=>HRGView.use('lite')],['華麗版',()=>{}]]){let b=add('button','',msg);b.textContent=text;listen(b,'click',()=>{msg.remove();fn()})}
 }

// Screen-space targeting. Undo the previous additive pose before the next rig update.
let aim=null
const sight=new WeakMap(),point=new T.Vector3()
listen(window,'pointermove',e=>{if(!rm&&e.pointerType!=='touch'){aim={x:e.clientX,y:e.clientY,end:Infinity};if(!raf)wake()}})
listen(document.documentElement,'pointerleave',e=>{if(e.pointerType!=='touch'&&aim?.end===Infinity)aim=null})
listen(root,'pointerdown',e=>{
 if(rm||e.pointerType!=='touch')return
 const r=e.target.closest('button,input,.hg-opt,[role=button]')?.getBoundingClientRect()
 aim={x:r?r.x+r.width/2:e.clientX,y:r?r.y+r.height/2:e.clientY,end:performance.now()+1450}
 wake()
})
function target(m,t,dt){
 const a=m.userData,head=a.bones?.head||a.head
 if(!head||rm)return
 const r=renderer.domElement.getBoundingClientRect()
 head.getWorldPosition(point).project(camera)
 const x=r.left+r.width*(1+point.x)/2,y=r.top+r.height*(1-point.y)/2
 let k=sight.get(m)||{yaw:0,pitch:0,mix:0}
 const focus=aim&&aim.end>t&&!['howl','yes','no','report'].includes(action)
 const ease=1-Math.exp(-Math.min(110,dt||16)/76)
 // Use the projected head and available travel towards the near window edge.
 const span=Math.max(44,Math.min(r.height*.39,aim?.x<x?x*.56:(innerWidth-x)*.56))
 k.mix+=((focus?1:0)-k.mix)*ease
 k.yaw+=((focus?.77*Math.tanh((aim.x-x)/span):0)-k.yaw)*ease
 k.pitch+=((focus?.34*Math.tanh((aim.y-y)/Math.max(54,r.height*.4)):0)-k.pitch)*ease
 k.x=x;k.y=y;k.rest=head.rotation.clone()
 head.rotation.y+=(k.yaw-(head.rotation.y+(a.bones?.body.rotation.y||0))*k.mix)
 head.rotation.x+=k.pitch
 sight.set(m,k)
}
const battle=root.querySelector('#hgBattle'),arena=()=>mode==='duel'||mode==='award'
const desk=add('section','desk72')
desk.setAttribute('aria-live','polite')
let active72=null,marks72=new Map(),review72=null,board72,stage72='',key72=''
function cell72(el,tag,cls,text){
 const n=document.createElement(tag);n.className=cls;if(text!=null)n.textContent=text;el.append(n);return n
}
const valid72=a=>Array.isArray(a)&&a.length===3&&a.every(v=>typeof v==='boolean'||Number.isFinite(v))
function paint72(){
 if(!arena()||!battle||signal.aborted)return
 const wrap=battle.querySelector('.hg-wrap'),tbl=battle.querySelector('#hgTbl'),st=battle.querySelector('#hgStage')
 if(!wrap)return
 const d=window.HRGView.duel?.()||{},people=ctx.state().players||[],ps=d.players||people
 const state=mode==='award'?'summary':st?.querySelector('#hgSkip')?'think':st?.querySelector('.hg-turn.now')?'talk':st?.querySelector('#hgJ')?'judge':st?.querySelector('#hgAsk')?'debate':'listen'
 for(const box of wrap.querySelectorAll('#hgCo,.finish38')){
  if(box.parentElement.matches('details.more72')||!box.firstElementChild)continue
  const h=box.querySelector('h4,strong')
  if(!h)continue
  const more=document.createElement('details');more.className='more72'
  cell72(more,'summary','',h.textContent);box.before(more);more.append(box)
  off.push(()=>{if(more.isConnected){more.before(box);more.remove()}})
 }
 if(board72!==wrap){
  board72=wrap;key72='';stage72='';battle.scrollTop=0
  marks72.clear();active72=null;review72=null
  for(const [i,p] of ps.entries())if(valid72(p.items))marks72.set(p.id??i,p)
  if(tbl&&!tbl.classList.contains('flat')&&memo72.has(tbl))review72=memo72.get(tbl)
  if(Array.isArray(d.review))review72={...d,round:mode!=='award',rounds:d.rounds??d.round?.rounds}
  if(mode==='award'&&!review72&&ps.every(p=>valid72(p.k)))review72={round:false,rounds:d.round?.rounds,review:ps.map(p=>({...p,items:p.k,total:p.score}))}
  if(d.turn)active72=typeof d.turn==='object'?d.turn.id:ps.findIndex(p=>p.name===d.turn)
 }
 if(stage72!==state){
  stage72=state;battle.scrollTop=0
  if(state==='think'||state==='talk'){review72=null;if(tbl)memo72.delete(tbl);if(key72)marks72.clear()}
  if(state!=='talk')active72=null
  else {const nm=st.querySelector('.hg-turn.now .nmx')?.firstChild?.textContent;active72=ps.findIndex(p=>p.name===nm)}
 }
 if(!review72&&state==='summary')review72={round:false}
 const key=JSON.stringify([ps,state,active72,[...marks72],review72,ctx.state().theme,people.map(p=>p.look)])
 if(key===key72&&desk.parentNode===wrap)return
 key72=key
 if(desk.parentNode!==wrap)wrap.insertBefore(desk,wrap.querySelector('.hg-3d,.hg-awards')||wrap.firstChild)
 const out=review72,rows=Array.isArray(out?.review)?out.review:[]
 const detailed=(out?.rubric||d.round?.rubric)?.length===3&&rows.length&&rows.every(p=>valid72(p.items))
 const strip=cell72(document.createDocumentFragment(),'div','people72')
 desk.dataset.view=out?(out.round?'round':'final'):state
 for(let [i,p] of ps.entries()){
  const id=p.id??i,m=marks72.get(id),hot=id===active72
  const row=cell72(strip,'div','person72'+(hot?' active72':active72!=null?' dim72':''))
  row.dataset.action=out?'clap':hot?'talk':state==='think'?'think':'listen'
  const frame=cell72(row,'span','avatar72'),img=cell72(frame,'img','')
  img.alt='';img.src=window.HRGView.thumb(people[i]?.look||ctx.state().look)
  cell72(row,'strong','',p.name)
  if(p.team)cell72(row,'small','',p.team===1?'A 隊':'B 隊')
  if((!out||out.round&&detailed)&&valid72(m?.items)){
   let dots=cell72(row,'span','dots72')
   m.items.forEach((x,j)=>{let dot=cell72(dots,'i',!m.skipped&&x?'ok72':'');dot.title=d.round?.rubric?.[j]||'';dot.setAttribute('aria-label',dot.title+(dot.className?' ✓':' —'))})
   if(m.best&&m.points!==0)cell72(row,'small','best72','最佳解答')
  }
  if(!out)cell72(row,'b','score72',(m?.total??p.score??0)+' 分')
 }
 desk.replaceChildren(strip)
 if(!out)return
 const rubric=out.rubric?.length===3?out.rubric:d.round?.rubric?.length===3?d.round.rubric:[]
 const panel=cell72(desk,'section','panel72'),cols=detailed?['',...rubric,out.round?'小計':'總分','最佳解答']:['','總分']
 const table=cell72(panel,'table',''),head=table.createTHead().insertRow(),body=table.createTBody()
 if(out.round&&out.roundNo)table.createCaption().textContent='第 '+out.roundNo+' / '+(out.rounds||d.round?.rounds)+' 回合'
 for(let title of cols)cell72(head,'th','',title)
 const n=out.rounds??d.round?.rounds
 for(let [i,p] of ps.entries()){
  const id=p.id??i,r=rows.find(a=>a.id===id)||rows.find(a=>a.name===p.name),tr=body.insertRow()
  cell72(tr,'th','',p.name)
  function field(j,text,cls=''){const td=cell72(tr,'td',cls,text);td.dataset.label=cols[j]}
  if(detailed&&r){
   let counts=r.items.map(Number),min=Math.min(...counts)
   counts.forEach((v,j)=>field(j+1,out.round?v?'✓':'—':n?v+'／'+n:v,!out.round&&v===min&&(!n||v<n)?'weak72':v?'yes72':''))
   field(4,r.total??'—');field(5,out.round?Number(r.best)>0?'✓':'—':Number(r.best??0))
  }else field(1,out.scoresById?.[id]??out.scores?.[p.name]??r?.total??p.score??0)
 }
 if(!out.round&&final73.has(wrap)){
  const a=final73.get(wrap),item=cell72(panel,'details','last73')
  cell72(item,'summary','','第 '+a.roundNo+' / '+a.rounds+' 回合')
  const tb=cell72(item,'table',''),tr=tb.createTHead().insertRow()
  for(const h of ['',...a.rubric,'小計','最佳解答'])cell72(tr,'th','',h)
  const body=tb.createTBody()
  a.review.forEach(p=>{
   const row=body.insertRow();cell72(row,'th','',p.name)
   ;[...p.items.map(v=>v?'✓':'—'),p.total,p.best?'✓':'—'].forEach((v,j)=>cell72(row,'td',v==='✓'?'yes72':'',v).dataset.label=tr.cells[j+1].textContent)
  })
 }
 if(!out.round){let slot=cell72(panel,'div','demo72');slot.id='hgDemo72';slot.setAttribute('aria-label','看示範講法')}
}
for(const type of ['turn','score','winner'])off.push(ctx.on(type,x=>{
 if(!arena()||!x)return
 paint72()
 if(type==='turn'){active72=x.id??x.index;review72=null}
 if(type==='score'){marks72.set(x.id,x);active72=null}
 if(type==='winner'){const t=battle.querySelector('#hgTbl');if(x.round&&x.roundNo===x.rounds&&x.rubric?.length===3&&x.review?.every(p=>valid72(p.items)))final73.set(board72,x);if(x.round&&t)memo72.set(t,x);if(x.round&&Array.isArray(x.review))for(const r of x.review)marks72.set(r.id,r);review72=x;active72=null;battle.scrollTop=0}
 paint72()
}))
if(battle){
 listen(battle,'click',e=>{if(e.target.closest('#hgRv,#hgRvA,#hgPk')){const t=battle.querySelector('#hgTbl');if(t)memo72.delete(t);review72=null;marks72.clear();paint72()}})
 const observer=new MutationObserver(ms=>{if(ms.some(m=>!desk.contains(m.target)))paint72()})
 observer.observe(battle,{childList:true,subtree:true});off.push(()=>observer.disconnect())
}

 function tick(t){
 raf=0;if(!visible()||!renderer||lost)return
 let idle=t-touch,dt=t-last
 if(!arena()&&small&&idle>10000){stop();return}
 if(!arena()&&small&&idle>3500&&dt<67){raf=requestAnimationFrame(tick);return}
 if(!rm&&last&&idle<3500&&dt>40){slow+=dt;if(slow>=3000){quality(slow/1000);slow=0}}else slow=0
 last=t;let u=(t-start)/1000
 if(!(cast[0]?.userData.id==='fox_mid'&&['listen','focus','loss','howl'].includes(action))&&u>(action==='enter'?3.5:action==='howl'?5:2.2))action='idle'
 let w=host.clientWidth,h=host.clientHeight,cv=renderer.domElement;ratio=arena()&&w>950?1.25:2
 if(cv.width!==Math.floor(w*ratio)||cv.height!==Math.floor(h*ratio)){renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)}
 let size=Math.max(1.79,cast.length*(window.innerWidth>1100?1.66:1.39)*h/w)
 let hero=cast.length===1&&cast[0].userData.id
 let height=hero==='bunny31'?3.61:['mecha','sport','explorer'].includes(hero)?3.27:hero==='fox_mid'?2.92:hero==='wolf_lead'?2.84:hero==='wolf_cub'?1.84:2.37
 if(hero&&mode==='home')size=Math.max(height*.549,(horizonMedia.matches?1.68:1.03)*h/w)
 camera.position.y=hero&&mode==='home'?height*.505+.62:1.97
 camera.top=size;camera.bottom=-size;camera.left=-size*w/h;camera.right=-camera.left;camera.updateProjectionMatrix()
 camera.updateMatrixWorld();cast.forEach((m,i)=>{
 let a=m.userData
 let k=sight.get(m);if(k?.rest)(a.bones?.head||a.head).rotation.copy(k.rest)
 if(a.pose)a.pose(t/1000,rm&&['enter','tap','idle','duel'].includes(action)?'idle':action,Math.max(0,u),rm)
 else if(!rm){if(a.neo)legacy62.animateAnimal(m,0,0,0,t/1000);else ISLK.pose(m,0,0,0,t/1000)}
 target(m,t,dt)
 })
 renderer.render(scene,camera);fallback.hidden=true;count++
 if(!rm)raf=requestAnimationFrame(tick)
 }
 function wake(){if(!visible()||lost)return;touch=performance.now();if(!raf)raf=requestAnimationFrame(tick);video?.play().catch(()=>{})}
 function movie(url,fly=false){
 if(staticBg||small||rm||navigator.connection?.saveData||signal.aborted||hidden)return
 dropVideo();let el=video=add('video','',host);el.playsInline=true;el.muted=true;el.loop=!fly;el.src=ctx.asset(url)
 let attempts=0;el.onerror=()=>{if(el!==video||signal.aborted)return;if(attempts++<2)el.load();else{issue('影片下載失敗','保留靜態圖');dropVideo()}}
 if(fly)el.onended=()=>{if(el===video)dropVideo()}
 el.play().catch(()=>{})
 }
 async function background(screen,theme){
 let key=screen+theme;if(key===mediaKey)return;mediaKey=key
 let token=++gen,list=pages[screen]?.[theme]||pages.other[theme];dropVideo()
 for(let i=0;i<3;i++){
 let im=new Image();im.src=ctx.asset(list[0].file)
 try{await im.decode();if(signal.aborted||token!==gen)return
 root.style.setProperty('--vista','url("'+im.src+'")')
 if(screen==='home'&&!flew&&!small&&!rm&&!navigator.connection?.saveData){flew=true;later(()=>{if(token===gen&&visible())movie(pages.flyby.file,true)},700)}
 else if(!host.hidden&&!host.closest('.hg-top')&&list[1])movie(list[1].file)
 let next={home:'scenes',scenes:'deal',deal:'ringing',ringing:'call',call:'result',setup:'duel',duel:'award'}[screen]
 if(next)pre.src=ctx.asset(pages[next][theme][0].file)
 return}catch{if(signal.aborted||token!==gen)return}
 }
 issue('素材下載失敗','重試兩次，切換簡易版');weak('assets');HRGView.use('lite')
 }
 let renderJob=0;off.push(()=>cancelAnimationFrame(renderJob))
 function sync(){cancelAnimationFrame(renderJob);
 let {screen,theme,look,players}=ctx.state();if(screen==='home')flat=false;if(screen!==mode){painted.forEach(x=>{if(!x.isConnected)painted.delete(x)});added.forEach(x=>{if(x.className==='assist62'&&!x.isConnected)added.delete(x)})}
 root.dataset.room=screen;mode=screen;horizon()
 if(arena()){host.hidden=true;stop();dropVideo();mediaKey='';gen++;paint72();return}
 desk.remove();board72=null
 let box=root.querySelector(({call:'.hg-top',home:'#hgLobby .hg-lobby',duel:'#hgTbl',setup:'#hgPL',result:'#hgPhone .hg-res',award:'#hgBattle .hg-res',ringing:'.hg-ring',scenes:'#hgScn'})[screen]||'.no-stage62')
 if(screen==='other'&&root.querySelector('#hgDaily.on'))box=root.querySelector('.hg-top');
 if(!box){host.hidden=true;stop();background(screen,theme);return}
 if(screen==='duel')box=box.parentNode;
 if(screen==='award'&&host.parentElement!==box){box.prepend(host);battle.scrollTop=0}
 if(box!==host.parentElement&&box!==host.nextElementSibling){if(screen==='home')box.prepend(host);else if(box.matches('.hg-top'))box.append(host);else box.before(host)}
 host.hidden=false;fallback.src=look.style==='wolf_lead'&&window.Lead3?Lead3.thumb(look):ctx.asset('../靜態角色/'+look.style+'_'+look.zone+(look.style.startsWith('wolf_')||look.style==='fox_mid'?'_'+theme+'_idle_0'+(look.style==='wolf_lead'&&window.leadAura==='A'?'_A':''):'')+'.webp')
 background(screen,theme)
 if(!root.getClientRects().length||hidden||document.hidden)return
 renderJob=requestAnimationFrame(()=>{
 if(signal.aborted||hidden||document.hidden||!host.clientWidth||!host.clientHeight)return
 if(look.style==='wolf_lead'&&window.Lead3&&!Lead3.build){if((Lead3.miss||0)<2)Lead3.need().then(()=>{if(!signal.aborted)sync()});stop();fallback.hidden=false;if(renderer)renderer.domElement.style.visibility='hidden';return}gpu();if(lost)return;renderer.domElement.style.visibility=''
 let lineup=[look]
 let key=JSON.stringify([theme,lineup,window.leadAura,arena()]);if(key!==current){
 empty();light?.();light=(lineup.some(v=>['sport','mecha','explorer','bunny31','fox_mid','fox31'].includes(v.style))?studioFox:studio62)(renderer,scene,theme!=='day',look.style==='wolf_lead');if(look.style==='wolf_lead'&&window.Lead3?.light){const previous=light,clearLead=Lead3.light(THREE,scene,theme!=='day');light=()=>{clearLead();previous?.()}}current=key
 lineup.forEach((L,i)=>{let m=actor(L)
 cast.push(m);scene.add(m)})
 }
 if(screen==='home'&&!seen.has(look.style)){seen.add(look.style);pose('enter')}else pose(screen==='result'&&ctx.state().feedback!==false?'howl':screen==='result'&&cast[0]?.userData.id==='fox_mid'?'loss':screen==='ringing'?'listen':'idle')
 })
 }
 const originals73=new WeakMap(),pending73=new WeakSet()
 function safe(card){if(!card.classList.contains('safe62'))card.classList.add('safe62');painted.add(card)}
 function flatten(){flat=true;root.querySelectorAll('#hgDB .hc:not(.flip),#hgTbl .hc:not(.flip)').forEach(card=>repair73(card,false))}
 function repair73(card,log=true){
  const cached=originals73.get(card),old=card.querySelector('.fc')
  if(!cached&&!old)return
  if(log)issue('卡面異常','自動平面卡')
  safe(card);card.classList.add('rescue73')
  const face=(cached||old).cloneNode(true)
  for(const x of [face,...face.querySelectorAll('*')]){x.removeAttribute('style');x.removeAttribute('hidden')}
  if(old)old.replaceWith(face);else card.prepend(face)
  for(const im of face.querySelectorAll('img'))im.decode?.().catch(()=>{})
 }
 function inspect(card,retry=false,settle=0){
  if(signal.aborted||!card.isConnected||card.classList.contains('flip')||!card.closest('#hgPhone.on,#hgBattle.on'))return
  const face=card.querySelector('.fc'),name=face?.querySelector('.nm'),art=face?.querySelector('.art'),im=art?.querySelector('img')
  const hidden=x=>{
   if(!x)return true
   const s=getComputedStyle(x),r=x.getBoundingClientRect()
   return !r.width||!r.height||s.visibility!=='visible'||+s.opacity<.1||s.filter.includes('brightness(0)')||s.maskImage&&s.maskImage!=='none'
  }
  const covered=face&&[...face.children].some(x=>{
   if(x.matches('.gw,.nm,.kw,.art,.dg,.hlb,.hmd'))return false
   const r=x.getBoundingClientRect(),f=face.getBoundingClientRect()
   return r.width>=f.width*.94&&r.height>=f.height*.94&&getComputedStyle(x).backgroundColor!=='rgba(0, 0, 0, 0)'
  })
  const broken=covered||!name?.textContent.trim()||!art?.firstElementChild||[face,name,art,art?.firstElementChild].some(hidden)||
   (im&&(!im.complete||!im.naturalWidth))||/^rgb\(25[0-5], 25[0-5], 25[0-5]\)$/.test(getComputedStyle(name).color)
  if(!broken)return
  if(settle<2){later(()=>inspect(card,retry,settle+1),im&&!im.complete?240:90);return}
  if(!card.classList.contains('rescue73'))repair73(card)
 }
 function check73(card){
  const face=card.querySelector('.fc')
  if(face&&!originals73.has(card))originals73.set(card,face.cloneNode(true))
  if(card.classList.contains('flip'))return
  if(small||flat||/AppleWebKit/.test(navigator.userAgent)&&!window.chrome)safe(card)
  if(pending73.has(card))return
  pending73.add(card)
  later(()=>{pending73.delete(card);inspect(card)},180)
  face?.querySelector('img')?.decode?.().catch(()=>{})
 }
 // Catch late decode failures and stylesheet-only changes after the initial reveal.
 const timer73=setInterval(()=>{
  if(!document.hidden)root.querySelectorAll('#hgPhone.on #hgDB.flat .hc:not(.flip),#hgBattle.on #hgTbl.flat .hc:not(.flip)').forEach(c=>inspect(c))
 },900)
 off.push(()=>clearInterval(timer73))
 const watch73=new MutationObserver(rows=>{
  const cards=new Set()
  for(const row of rows){
   const card=row.target.closest?.('#hgDB .hc,#hgTbl .hc')
   if(card&&(row.attributeName!=="style"||row.target.closest(".fc")))cards.add(card)
   for(const node of row.addedNodes)if(node.nodeType===1){
    if(node.matches('#hgDB .hc,#hgTbl .hc'))cards.add(node)
    node.querySelectorAll('#hgDB .hc,#hgTbl .hc').forEach(c=>cards.add(c))
   }
  }
  cards.forEach(check73)
 })
 for(const box of root.querySelectorAll('#hgPhone,#hgBattle'))watch73.observe(box,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','src','style']})
 off.push(()=>watch73.disconnect())

 function reveal(){
 const box=root.querySelector('#hgPhone.on #hgDB,#hgBattle.on #hgTbl');if(!box)return
 if(!box.parentNode.parentNode.querySelector('.assist62')){let b=add('button','assist62');if(box.id==='hgTbl')box.parentNode.append(b);else box.parentNode.after(b);if(box.id==='hgDB')later(()=>root.querySelector('#hgDealGo button')?.scrollIntoView({block:'nearest',behavior:'instant'}),10);b.type='button';b.textContent='看不到內容';listen(b,'click',e=>{e.stopPropagation();issue('手動','平面卡');flatten()})}
 for(let card of box.querySelectorAll('.hc:not(.flip)')){check73(card)}
 }
 let ro=new ResizeObserver(()=>{if(!visible())stop();else wake()}),io=new IntersectionObserver(([entry])=>{watch=entry.isIntersecting;if(!watch)stop();else wake()})
 ro.observe(host);io.observe(host);off.push(()=>ro.disconnect(),()=>io.disconnect())
 for(let [name,fn] of Object.entries({screen:sync,theme:sync,look:sync,reveal,answer:x=>{if(mode==='call')pose(x?'yes':'no')},result:x=>pose(x?'howl':'encourage'),hide:()=>{hidden=true;stop()},show:()=>{hidden=false;sync()}}))off.push(ctx.on(name,fn))
 listen(document,'visibilitychange',()=>document.hidden?stop():sync());listen(host,'click',()=>mode==='home'&&pose(action==='enter'?'idle':'tap'))
 listen(host,'pointerenter',()=>{if(mode==='home'&&action!=='enter')pose('tap')})
 listen(root,'pointerdown',wake);listen(root,'keydown',wake);listen(root,'pointermove',()=>{if(small&&!raf)wake()});listen(root,'click',e=>{if(e.target.closest('#dySend'))pose('report')})
// Glossary hints may appear while the destination is scrolling into view.
 let navigation=0
 const interrupt=()=>navigation++
 for(const n of ['pointerdown','wheel','touchmove','keydown'])listen(root,n,interrupt)
 listen(root,'click',e=>{
 const button=e.target.closest('.jump49 button')
 if(!button)return
 const lobby=button.closest('#hgLobby'),nav=button.parentElement,target=document.getElementById(button.getAttribute('aria-controls'))?.parentElement
 if(!target||!lobby)return
 const run=++navigation
 const adjust=()=>{
 if(navigation!==run||!target.isConnected)return
 let delta=target.getBoundingClientRect().top-lobby.getBoundingClientRect().top-nav.offsetHeight-8
 if(delta>5&&delta<160&&lobby.scrollTop+lobby.clientHeight<lobby.scrollHeight-2)lobby.scrollBy({top:delta,behavior:'instant'})
 }
 later(adjust,rm?120:900);later(adjust,1300)
 })
 ctx.probe?.({get gaze(){return sight.get(cast[0])},get count(){return count},get ratio(){return ratio},get cast(){return cast},get flat(){return flat},quality,pose,inspect,actor,dispose})
 sync()
}
HRGView.register('lux',{load:async()=>{},mount,unmount})

})();