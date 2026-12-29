/* 太空島｜圓形舞台。由外觀層單獨載入，檔案以本支 script 為基準。 */
(function () {
  'use strict'
  const script = document.currentScript
  if (!script?.src || document.getElementById('island-deck-skin')) return
  const file = path => new URL(path,script.src).href
  const url = path => 'url("' + path + '")'
  const skin = document.createElement('link')
  skin.rel='stylesheet'
  skin.id='island-deck-skin'
  skin.href=file('stage.css')
  document.head.append(skin)

  // 正交鏡頭垂直跨度、鞋底投影高度及補光係數。男女造型共用站位。
  const frames = {
    A:[3.34268,-.0282,.83], B:[3.34268,-.0282,.84], C:[3.36248,-.0282,.54],
    wolf_pack:[2.79362,-.01996,.124], fox31:[3.40629,-.0246,.18],
    wolf_cub:[2.2523,-.00718,.12], duck:[2.7062,.00089,.55],
    sport:[3.82028,-.02262,.165], bunny31:[4.13566,-.02497,.14],
    mecha:[3.63781,-.02262,.16], explorer:[3.80317,-.02262,.18]
  }
  function idOf(look) {
    if (!look) return ''
    if (look.style==='wolf_lead') return window.Lead3?.key(look)||'B'
    const id=look.style==='fox_mid'?'fox31':look.style
    return Object.hasOwn(frames,id) ? id+'_'+(look.zone==='f'?'f':'m') : ''
  }
  function imageKey(img) {
    const src=img.getAttribute('src')
    if (!src || /^(data|blob):/i.test(src)) return ''
    let path
    try { path=decodeURIComponent(new URL(src,document.baseURI).pathname) } catch { return '' }
    const lead=/\/領頭狼\/([ABC])(?:-pick)?\.webp$/.exec(path)
    if (lead) return lead[1]
    const role=/\/靜態角色\/(.+?)_([mf])(?:_(?:day|night)_[a-z]+_\d+(?:_A)?)?\.webp$/.exec(path)
    return role?idOf({style:role[1],zone:role[2],variant:path.endsWith('_A.webp')?'A':'B'}):''
  }
  function asset(id,th,type) {
    if (id.length===1 && type==='head') return file('../領頭狼/'+id+'-head'+(th==='night'?'-night':'')+'.webp')
    return file('images/'+id+'-'+th+'-'+type+'.webp')
  }
  const props=(el,key,value)=>{
    if (el.style.getPropertyValue(key)!==value) el.style.setProperty(key,value)
  }
  const pending=new WeakMap()
  // 下載成功後才換圖，原 src 留給核心。換照片與快速切換時舊請求不得回寫。
  function show(img,id,th,type) {
    const src=id?asset(id,th,type):''
    if (src && pending.get(img)===src) return
    if (!src && !pending.has(img)) return
    pending.delete(img)
    delete img.dataset.deckPic
    img.style.removeProperty('--deck-pic')
    if (!src) return
    pending.set(img,src)
    const preload=new Image()
    preload.onload=()=>{
      if (pending.get(img)!==src) return
      props(img,'--deck-pic',url(src))
      img.dataset.deckPic=type
    }
    preload.onerror=()=>{ if (pending.get(img)===src) pending.delete(img) }
    preload.src=src
  }
  let rig
  function detach() {
    if (!rig) return
    const {scene,lights,prev,draw,hidden,host}=rig
    scene.remove(lights)
    if (scene.onBeforeRender===draw) scene.onBeforeRender=prev
    hidden.forEach(m=>{m.visible=true})
    delete host.dataset.deck
    host.style.removeProperty('--deck-floor')
    rig=null
  }
  function attach(view,host,id,th) {
    const probe=view.probe, actor=probe?.cast?.[0],scene=actor?.parent,T=window.THREE
    if (host && id && rig && rig.actor===actor && rig.host===host && rig.tag===id+th && scene===rig.scene) return
    detach()
    if (!id || !host || !T || !scene?.isScene || probe.cast.length!==1) return
    const [span,foot,power]=frames[id.length===1?id:id.slice(0,-2)]
    const lights=new T.Group(),amp=power*(th==='day'?.44:1)
    lights.name='island-deck'
    // 只替三款領頭狼提高夜間亮度，四個光源依序為高位主光、臉部補光、輪廓光及台面反射光。
    const nightLead=th==='night' && id.length===1
    const powerScale=nightLead ? {A:.96,B:1,C:.62}[id] : amp
    const lamps=nightLead ? [
      [0xfff0dc,2.70,-4.7,7.8,5],[0xfff7ef,2.32,3.6,1.4,5],
      [0xa9dfff,4.75,-3.2,3.6,-4.3],[0xd3eaff,1.21,.35,-3.1,1.25]
    ] : [
      [0xffedd6,1.15,-3.7,5,5],[0xfff5eb,.56,2.6,1.55,5],
      [0x92ddff,1.95,-3.2,2.25,-4.3],[0xaadfff,.17,.35,-3.1,1.25]
    ]
    for (const [color,intensity,x,y,z] of lamps) {
      const light=new T.DirectionalLight(color,powerScale*intensity)
      light.position.set(x,y,z)
      lights.add(light)
    }
    const hidden=[]
    const prev=scene.onBeforeRender
    function draw(renderer,sc,camera) {
      prev?.apply(this,arguments)
      if (!camera?.isOrthographicCamera || renderer.domElement.parentElement!==host) return
      const aspect=(camera.right-camera.left)/(camera.top-camera.bottom)
      if (!(aspect>0)) return
      const fit=Math.min(1,aspect/(1136/860)),height=span/fit
      // 台面與角色用同一縮放率，腳底固定在畫面底部上方 9.3%。
      camera.top=foot+height-.093*span-(camera.position.y-.62)*Math.cos(camera.rotation.x)
      camera.bottom=camera.top-height
      camera.right=.5*height*aspect
      camera.left=-camera.right
      camera.updateProjectionMatrix()
    }
    rig={host,scene,actor,tag:id+th,lights,hidden,prev,draw}
    scene.add(lights)
    const src=asset(id,th,'floor'), floor=new Image(),current=rig
    floor.onload=()=>{
      if (current!==rig || actor.parent!==scene) return
      scene.traverse(o=>{
        if (o.isMesh && o.visible && o.geometry.type==='PlaneGeometry' && o.material?.isMeshBasicMaterial && o.material.transparent && o.material.map?.isDataTexture) {
          hidden.push(o)
          o.visible=false
        }
      })
      props(host,'--deck-floor',url(src))
      host.dataset.deck=id
      scene.onBeforeRender=draw
      // 開啟減少動態時也要喚醒已停止的畫布，保留當前演出。
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || probe.count===0) probe.pose(host.dataset.pose||'idle')
    }
    floor.src=src
  }
  function mount() {
    const root=document.querySelector('#hrg'),view=window.HRGView
    if (!view || !root) {
      // 網站可在進入遊戲後才裝入核心。只等首次出現，初始化後停止監看外層。
      const first=new MutationObserver(()=>{
        if (window.HRGView && document.getElementById('hrg')) {
          first.disconnect()
          mount()
        }
      })
      first.observe(document.body,{childList:true,subtree:true})
      return
    }
    const selectors='.hg-ava img,.avatar72 img,.hgm-ac.me>img,.hg-pilot-art img,.lead85 img,.v62-role img,#hgWdPh.still30,.hg-squad>img,img[data-deck-pic]'
    let lite,queued=false
    function sync() {
      queued=false
      const th=root.dataset.th==='day'?'day':'night',id=idOf(view.state().look)
      const host=root.querySelector('.orbit62:not([hidden])'),lobby=root.querySelector('#hgLobby.on .hg-lobby')
      const isLite=root.dataset.view==='lite'
      if (id) props(root,'--deck-face',url(asset(id,th,'head')))
      else root.style.removeProperty('--deck-face')
      if (isLite && id && lobby && window.HRG_LOOK?.ok) {
        if (!lite) {
          lite=document.createElement('img')
          lite.alt=''
          lite.className='deck-still'
          lite.setAttribute('aria-hidden','true')
          lite.onerror=()=>{lite.hidden=true}
          lite.onload=()=>{lite.hidden=false}
        }
        const src=asset(id,th,'full')
        if (lite.src!==src) lite.src=src
        if (lite.parentNode!==lobby) lobby.prepend(lite)
      } else lite?.remove()
      for (const img of root.querySelectorAll(selectors)) {
        if (img.closest('.orbit62')) continue
        const type=img.closest('.hg-ava,.avatar72')?'head':img.id==='hgWdPh'?'full':'thumb'
        show(img,imageKey(img),th,type)
      }
      const fallback=host?.querySelector('img')
      if (fallback && !fallback.hidden) show(fallback,id,th,'full')
      attach(view,!isLite && !host?.closest('.hg-top')?host:null,id,th)
    }
    function schedule() {
      if (!queued) {queued=true;queueMicrotask(sync)}
    }
    const watch=new MutationObserver(rows=>{
      for (const row of rows) {
        if (row.type==='attributes') {
          if (row.target===root || row.target.matches('.orbit62,.orbit62 img,'+selectors)) return schedule()
        } else if (row.target.matches('.orbit62,.hg-lobby,.hg-top,#hgLobby') ||
          Array.from(row.addedNodes).some(n=>n.nodeType===1 && (n.matches('img,.orbit62,.hg-lobby') || n.querySelector(selectors+',.orbit62,.hg-lobby')))) return schedule()
      }
    })
    watch.observe(root,{attributes:true,subtree:true,childList:true,attributeFilter:['data-th','data-room','data-view','src','hidden','data-pose']})
    for (const type of ['screen','look','theme','show']) view.on(type,schedule)
    Promise.resolve(view.ready).then(schedule)
    sync()
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',mount,{once:true})
  else mount()
})()
