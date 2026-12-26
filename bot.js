(function(){
  var FIRMS = [
    ["Yurtiçi Kargo","https://www.yurticikargo.com/tr/online-servisler/gonderi-sorgula"],
    ["Aras Kargo","https://www.araskargo.com.tr/tr/tracking"],
    ["MNG Kargo","https://www.mngkargo.com.tr/gonderi-takip"],
    ["PTT Kargo","https://gonderitakip.ptt.gov.tr/"],
    ["Sürat Kargo","https://www.suratkargo.com.tr/KargoTakip"],
    ["Trendyol Express","https://www.trendyol.com/hesabim/kargolarim"],
    ["Hepsiburada","https://www.hepsiburada.com/siparislerim"],
    ["Amazon","https://www.amazon.com.tr/gp/css/order-history"]
  ];
  var chat=document.getElementById('chat'), sel=document.getElementById('firma'), input=document.getElementById('tno');
  FIRMS.forEach(function(f,i){var o=document.createElement('option');o.value=i;o.textContent=f[0];sel.appendChild(o);});
  var count=0, loading=null;

  function say(text,cls){
    var d=document.createElement('div');d.className='msg'+(cls?' '+cls:'');d.textContent=text;
    chat.appendChild(d);d.scrollIntoView({block:'nearest'});return d;
  }
  function loadWidget(){
    if(window.YQV5)return Promise.resolve();
    if(!loading)loading=new Promise(function(ok,fail){
      var s=document.createElement('script');s.src='https://www.17track.net/externalcall.js';
      s.onload=ok;s.onerror=function(){loading=null;s.remove();fail();};
      document.body.appendChild(s);
    });
    return loading;
  }
  function official(box,i){
    var a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener noreferrer';
    a.href=FIRMS[i][1];a.textContent=FIRMS[i][0]+' sitesinde aç ↗';box.appendChild(a);
  }

  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    var no=input.value.replace(/[\s-]+/g,'').toUpperCase(), i=sel.value;
    if(!/^[A-Z0-9]{5,40}$/.test(no)){say('Bu numara geçerli görünmüyor. 5-40 karakter, sadece harf ve rakam olmalı.');input.focus();return;}
    say(no+(i!==''?' · '+FIRMS[i][0]:''),'me');
    var box=say('Sorguluyorum… Sonuç aşağıda açılacak.','result');
    var frame=document.createElement('div');frame.className='frame';frame.id='yq'+(++count);box.appendChild(frame);
    if(i!=='')official(box,i);
    var alt=document.createElement('a');alt.textContent='Sonuç görünmüyorsa 17TRACK sitesinde aç ↗';alt.href='https://t.17track.net/tr#nums='+no;alt.target='_blank';alt.rel='noopener noreferrer';alt.style.display='block';alt.style.marginTop='8px';box.appendChild(alt);
    input.value='';
    loadWidget().then(function(){
      window.YQV5.trackSingle({YQ_ContainerId:frame.id,YQ_Height:560,YQ_Fc:'0',YQ_Lang:'tr',YQ_Num:no});
      box.firstChild.textContent='Sonuç aşağıda. Kayıt çıkmazsa firmanın resmî sayfasından kontrol et.';
      box.scrollIntoView({block:'start',behavior:'smooth'});
    }).catch(function(){
      box.firstChild.textContent='Sorgu servisine şu an ulaşamadım. Biraz sonra tekrar dene'+(i!==''?' ya da resmî sayfadan bak.':', ya da firmayı seçip resmî sayfasını aç.');
    });
  });
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');}
})();
