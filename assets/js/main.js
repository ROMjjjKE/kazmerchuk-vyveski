
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';document.body.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');lock(false);if(b)b.setAttribute('aria-expanded','false');}
  function open(){if(!d)return;d.classList.add('is-open');lock(true);if(b)b.setAttribute('aria-expanded','true');var f=d.querySelector('a');if(f)f.focus();}
  if(b)b.addEventListener('click',function(){d&&d.classList.contains('is-open')?close():open();});
  if(d)d.addEventListener('click',function(e){if(e.target===d||e.target.tagName==='A')close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  if(d){d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    d.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=d.querySelectorAll('a,button'),n=f.length;if(!n)return;
      var first=f[0],last=f[n-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});}
})();
(function(){
  var box=document.getElementById('calc'); if(!box) return;
  var T={
    korob:{n:'Световой короб', u:'area', p:299, min:0.5, max:80, step:0.5, v:6, hint:'лайтбокс с LED и плёнкой'},
    fasad:{n:'Фасадная вывеска', u:'area', p:250, min:0.5, max:60, step:0.5, v:4, hint:'композит, акрил, подсветка'},
    bukvy:{n:'Объёмные буквы', u:'letters', p:5, min:10, max:150, step:5, v:40, cnt:6, hint:'от 5 р. за 1 см высоты'},
    banner:{n:'Баннер / растяжка', u:'area', p:12, min:1, max:200, step:1, v:12, hint:'баннерная ткань, люверсы'},
    vitrina:{n:'Оклейка витрины', u:'area', p:25, min:1, max:60, step:0.5, v:8, hint:'монтажная плёнка, печать'},
    avto:{n:'Оклейка авто', u:'area', p:30, min:1, max:60, step:0.5, v:10, hint:'винил, брендирование'},
    kronshteyn:{n:'Панель-кронштейн', u:'area', p:300, min:0.5, max:20, step:0.5, v:2, hint:'консольная вывеска'},
    neon:{n:'Неоновая вывеска', u:'pcs', p:120, min:1, max:20, step:1, v:1, hint:'гибкий неон'},
    krysha:{n:'Крышная установка', u:'area', p:350, min:1, max:120, step:1, v:6, hint:'каркас, монтаж, согласование'},
    vhod:{n:'Входная группа', u:'area', p:380, min:1, max:60, step:0.5, v:5, hint:'козырёк, маркиза, облицовка'},
    montazh:{n:'Монтаж конструкции', u:'pcs', p:100, min:1, max:20, step:1, v:1, hint:'выезд бригады, крепёж'},
    maket:{n:'Дизайн-макет', u:'pcs', p:50, min:1, max:10, step:1, v:1, hint:'вектор, отрисовка'},
    frez:{n:'Фрезеровка / резка', u:'lm', p:1.3, min:1, max:200, step:1, v:20, hint:'плоттер, фрезер'},
    shtender:{n:'Штендер / мимоход', u:'pcs', p:150, min:1, max:20, step:1, v:1, hint:'складная конструкция'},
    tablichka:{n:'Табличка на дверь', u:'pcs', p:10, min:1, max:100, step:1, v:4, hint:'офисная, с гравировкой'},
    soglasovanie:{n:'Согласование, паспорт', u:'pcs', p:190, min:1, max:10, step:1, v:1, hint:'паспорт вывески в Минске'}
  };
  var st={k:'korob', area:6, cnt:6, hei:40, pcs:1, lm:20};
  var types=box.querySelector('[data-types]'), inWrap=box.querySelector('[data-in]'),
      sum=box.querySelector('[data-sum]'), br=box.querySelector('[data-br]'), note=box.querySelector('[data-note]');
  function money(n){var s=Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');return s+' р.';}
  function num(n,d){return (Math.round(n*10)/10).toString().replace('.',',')+(d||'');}
  function render(){
    var t=T[st.k], out=0, lines=[];
    if(t.u==='area'){ out=st.area*t.p; lines.push('площадь '+num(st.area)+' м² × '+t.p+' р.'); }
    else if(t.u==='letters'){ out=st.cnt*st.hei*t.p; lines.push(st.cnt+' букв × '+st.hei+' см × '+t.p+' р.'); }
    else if(t.u==='pcs'){ out=st.pcs*t.p; lines.push(st.pcs+' шт. × '+t.p+' р.'); }
    else { out=st.lm*t.p; lines.push(num(st.lm)+' пог. м × '+t.p+' р.'); }
    sum.textContent='от '+money(out);
    br.textContent=t.n+': '+lines.join(', ');
    note.textContent='Это ориентир по прайсу: точную сумму считаем после замера и выбора материала. Макет в векторе — бесплатно при заказе изготовления.';
    inWrap.innerHTML = t.u==='letters'
      ? '<p class="calc__row"><span>Количество букв</span><b>'+st.cnt+' шт.</b></p><input type="range" data-f="cnt" min="1" max="30" step="1" value="'+st.cnt+'" aria-label="Количество букв">'
        +'<p class="calc__row" style="margin-top:8px"><span>Высота буквы</span><b>'+st.hei+' см</b></p><input type="range" data-f="hei" min="10" max="150" step="5" value="'+st.hei+'" aria-label="Высота буквы">'
      : (t.u==='pcs'
        ? '<p class="calc__row"><span>Количество</span><b>'+st.pcs+' шт.</b></p><input type="range" data-f="pcs" min="'+t.min+'" max="'+t.max+'" step="'+t.step+'" value="'+st.pcs+'" aria-label="Количество">'
        : (t.u==='lm'
          ? '<p class="calc__row"><span>Длина резки</span><b>'+num(st.lm)+' пог. м</b></p><input type="range" data-f="lm" min="'+t.min+'" max="'+t.max+'" step="'+t.step+'" value="'+st.lm+'" aria-label="Погонные метры">'
          : '<p class="calc__row"><span>Площадь изделия</span><b>'+num(st.area)+' м²</b></p><input type="range" data-f="area" min="'+t.min+'" max="'+t.max+'" step="'+t.step+'" value="'+st.area+'" aria-label="Площадь">'))
      + '<p class="calc__row" style="margin-top:6px;font-weight:500;color:var(--ink2)"><span>'+t.hint+'</span><b style="color:#3B2AA6">'+t.p+' р. за '+(t.u==='area'?'м²':(t.u==='pcs'?'шт.':'см/пог. м'))+'</b></p>';
    Array.prototype.forEach.call(inWrap.querySelectorAll('input'),function(r){
      r.addEventListener('input',function(){st[r.getAttribute('data-f')]=parseFloat(r.value);render();});
    });
  }
  function typesRender(){
    types.innerHTML=Object.keys(T).map(function(k){
      return '<button type="button" data-k="'+k+'" aria-pressed="'+(k===st.k)+'">'+T[k].n+'</button>';
    }).join('');
    Array.prototype.forEach.call(types.querySelectorAll('button'),function(btn){
      btn.addEventListener('click',function(){st.k=btn.getAttribute('data-k');typesRender();render();});
    });
  }
  typesRender(); render();
})();
