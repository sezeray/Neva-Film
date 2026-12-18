(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],C=window.NEVA||{};
const m=$('.menu'),nav=$('#nav');
const setMenu=o=>{nav.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Kapat':'Menü'};
m.onclick=()=>setMenu(!nav.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
$$('.yil').forEach(e=>e.textContent=new Date().getFullYear());
{const tel=(C.telefon||'').replace(/\D/g,''),ig=(C.instagram||'').trim(),links=[];
 if(tel.length>=10){const g=tel.startsWith('90')&&tel.length===12?'0'+tel.slice(2,5)+' '+tel.slice(5,8)+' '+tel.slice(8,10)+' '+tel.slice(10):'+'+tel;links.push(['tel:+'+tel,g,'Bizi arayın: '+g])}
 {const w=(C.whatsapp||'').replace(/\D/g,'');if(w.length>=10)links.push(['https://wa.me/'+w+'?text='+encodeURIComponent('Merhaba NEVA FILM, çekim hakkında bilgi almak istiyorum.'),'WhatsApp','WhatsApp ile yazın',1])}
 if(ig){const u=/^https?:\/\//i.test(ig)?ig:'https://www.instagram.com/'+ig.replace(/^@/,'').replace(/\/+$/,'')+'/';links.push([u,'Instagram','NEVA FILM Instagram sayfası',1])}
 $$('#sosyal,#dogrudan').forEach(c=>links.forEach(([h,t,l,ext])=>{const a=document.createElement('a');a.href=h;a.textContent=t;a.setAttribute('aria-label',l);if(ext){a.target='_blank';a.rel='noopener'}c.append(a)}))}
const io='IntersectionObserver'in window&&new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});
$$('.reveal').forEach(e=>io?io.observe(e):e.classList.add('in'));

const shots=$$('.shot');
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));shots.forEach(s=>{s.hidden=!!b.dataset.f&&s.dataset.cat!==b.dataset.f;s.classList.add('in')})});
if(shots.length&&window.HTMLDialogElement){
 const d=document.createElement('dialog');d.setAttribute('aria-label','Fotoğraf görüntüleyici');
 d.innerHTML='<button class="x" aria-label="Kapat">×</button><button class="p" aria-label="Önceki fotoğraf">‹</button><img alt=""><button class="n" aria-label="Sonraki fotoğraf">›</button><span aria-live="polite"></span>';
 document.body.append(d);let list=[],i=0,x=null;
 const show=n=>{i=(n+list.length)%list.length;const im=$('img',d);im.src=list[i].href;im.alt=$('img',list[i]).alt;$('span',d).textContent=(i+1)+' / '+list.length};
 shots.forEach(s=>s.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();list=shots.filter(a=>!a.hidden);show(list.indexOf(s));d.showModal();document.body.style.overflow='hidden'});
 d.onclose=()=>document.body.style.overflow='';
 $('.x',d).onclick=()=>d.close();$('.p',d).onclick=()=>show(i-1);$('.n',d).onclick=()=>show(i+1);
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};
 d.addEventListener('touchstart',e=>x=e.touches.length===1?e.touches[0].clientX:null,{passive:true});
 d.addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));x=null});
}

/* İletişim açılır kutusu: iletişim ve 404 sayfalarında çıkmaz; kapatılınca kenarda sekme kalır */
if(!$('#form')&&!document.body.hasAttribute('data-popup-yok')){
 const num=(C.whatsapp||'').replace(/\D/g,''),K='neva-pop';
 const wa=num?'<a class="btn" href="https://wa.me/'+num+'?text='+encodeURIComponent('Merhaba NEVA FILM, çekim hakkında bilgi almak istiyorum.')+'" target="_blank" rel="noopener">WhatsApp ile Yazın</a>':'';
 const box=document.createElement('aside');box.className='pop';box.setAttribute('aria-label','Hızlı iletişim');box.hidden=true;
 box.innerHTML='<div class="pop-card" id="pop-card"><button class="pop-x" type="button" aria-label="Kutuyu kapat">×</button><p class="kicker">Çekim Talebi</p><h2>Tarihiniz belli mi?</h2><p>Hayalinizdeki çekimi anlatın, size dönelim.</p>'+wa+'<a class="pop-link" href="iletisim.html">Formu doldurun</a></div><button class="pop-tab" type="button" aria-controls="pop-card" aria-expanded="false">İletişim</button>';
 document.body.append(box);
 const tab=$('.pop-tab',box),get=()=>{try{return sessionStorage.getItem(K)}catch{return null}},set=()=>{try{sessionStorage.setItem(K,'1')}catch{}};
 let auto=!!get();
 const busy=()=>!!$('dialog[open]')||nav.classList.contains('open');
 const open=v=>{box.classList.toggle('open',v);tab.setAttribute('aria-expanded',v)};
 const close=()=>{open(false);set();auto=true;tab.focus({preventScroll:true})};
 $('.pop-x',box).onclick=close;tab.onclick=()=>{open(true);$('.pop-x',box).focus({preventScroll:true})};
 $('.pop-link',box).onclick=()=>{set()};
 addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open')&&!busy())close()});
 const trigger=()=>{if(auto||busy())return;auto=true;open(true)};
 if(auto)setTimeout(()=>box.hidden=false,1500);
 else{box.hidden=false;setTimeout(trigger,14000);addEventListener('scroll',()=>{if(scrollY>innerHeight*1.1)trigger()},{passive:true})}
}

const f=$('#form');if(!f)return;
const el=f.elements,t=new Date(),today=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);el.tarih.min=today;
const check=c=>{const v=c.value.trim();let ok=!!v;if(c.name==='tel')ok=/^[+\d\s()-]+$/.test(v)&&v.replace(/\D/g,'').length>=10&&v.replace(/\D/g,'').length<=15;if(c.name==='tarih')ok=!!v&&v>=today;
 let s=c.parentNode.querySelector('.error');if(s)s.remove();c.setAttribute('aria-invalid',!ok);
 if(!ok){s=document.createElement('span');s.className='error';s.setAttribute('role','alert');s.textContent=c.dataset.err;c.parentNode.append(s)}return ok};
const fields=$$('[required]',f);
fields.forEach(c=>c.addEventListener('input',()=>{if(c.getAttribute('aria-invalid')==='true')check(c)}));
f.onsubmit=e=>{e.preventDefault();const bad=fields.filter(c=>!check(c));if(bad.length){bad[0].focus();return}
 const msg=['Merhaba NEVA FILM, çekim hakkında bilgi almak istiyorum.','','Ad Soyad: '+el.ad.value.trim(),'Telefon: '+el.tel.value.trim(),'Düğün Tarihi: '+el.tarih.value.split('-').reverse().join('.'),'Çekim Türü: '+el.tur.value,'Mesajım: '+el.mesaj.value.trim()].join('\n');
 const r=$('#sonuc'),w=$('#wa'),num=(C.whatsapp||'').replace(/\D/g,'');r.hidden=false;$('pre',r).textContent=msg;w.hidden=!num;
 if(num){w.href='https://wa.me/'+num+'?text='+encodeURIComponent(msg);$('.durum',r).textContent='WhatsApp açılmadıysa aşağıdaki düğmeye dokunun. Mesaj, siz gönder tuşuna basınca iletilir.';window.open(w.href,'_blank','noopener')}
 else $('.durum',r).textContent='WhatsApp hattımız henüz siteye eklenmedi. Mesajınız gönderilmedi; kopyalayıp saklayabilirsiniz.';
 r.scrollIntoView({block:'nearest'})};
f.addEventListener('input',()=>$('#sonuc').hidden=true);
$('#kopyala').onclick=async e=>{try{await navigator.clipboard.writeText($('#sonuc pre').textContent);e.target.textContent='Kopyalandı'}catch{e.target.textContent='Metni seçip kopyalayın'}};
})();
