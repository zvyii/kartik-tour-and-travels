(function(){
  'use strict';
  var OWNER = "919521709448";
  var WIKI = {"maruti-swift": "Suzuki Swift", "maruti-wagonr": "Suzuki Wagon R", "maruti-celerio": "Suzuki Celerio", "maruti-alto": "Suzuki Alto", "maruti-dzire": "Maruti Suzuki Dzire", "toyota-etios": "Toyota Etios", "honda-amaze": "Honda Amaze", "hyundai-aura": "Hyundai Aura", "honda-city": "Honda City", "hyundai-verna": "Hyundai Verna", "maruti-ertiga": "Maruti Suzuki Ertiga", "maruti-xl6": "Maruti Suzuki XL6", "toyota-innova": "Toyota Innova", "toyota-innova-crysta": "Toyota Innova Crysta", "toyota-innova-hycross": "Toyota Innova Hycross", "mahindra-scorpio-classic": "Mahindra Scorpio", "mahindra-scorpio-n": "Mahindra Scorpio-N", "mahindra-bolero": "Mahindra Bolero", "mahindra-xuv700": "Mahindra XUV700", "toyota-fortuner": "Toyota Fortuner", "kia-carens": "Kia Carens", "tempo-traveller-9": "Force Traveller", "tempo-traveller-12": "Force Traveller", "tempo-traveller-13": "Force Traveller", "tempo-traveller-15": "Force Traveller", "tempo-traveller-17": "Force Traveller", "tempo-traveller-17-luxury": "Force Traveller", "tempo-traveller-20": "Force Traveller", "tempo-traveller-22": "Force Traveller", "tempo-traveller-26": "Force Traveller", "tempo-traveller-26-luxury": "Force Traveller", "mini-bus-32": "Tata Starbus", "mini-bus-35": "Tata Starbus", "bus-40-non-ac": "Ashok Leyland", "bus-40-ac": "Tata Starbus", "bus-45-ac": "Ashok Leyland", "bus-49-ac-pushback": "Ashok Leyland Viking", "bus-52-non-ac": "Ashok Leyland", "volvo-coach-45": "Volvo B9R", "volvo-coach-49": "Volvo B9R"};
  var PLACES = {"hawa-mahal": "Hawa Mahal", "amer": "Amer Fort", "pushkar": "Pushkar Lake", "udaipur": "Lake Pichola", "ranthambore": "Ranthambore National Park", "agra": "Taj Mahal", "haridwar": "Har Ki Pauri", "jaisalmer": "Jaisalmer Fort"};

  document.querySelectorAll('#yr').forEach(function(el){ el.textContent = new Date().getFullYear(); });

  // ---- drawer menu
  var drawer = document.getElementById('drawer');
  function openMenu(){ if(drawer){ drawer.classList.add('on'); document.documentElement.style.overflow='hidden'; } }
  function closeMenu(){ if(drawer){ drawer.classList.remove('on'); document.documentElement.style.overflow=''; } }
  document.querySelectorAll('[data-menu]').forEach(function(b){ b.addEventListener('click', openMenu); });
  document.querySelectorAll('[data-close]').forEach(function(b){ b.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeMenu(); });

  // ---- reveal on scroll
  var rv = document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && rv.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:0.12});
    rv.forEach(function(el){ io.observe(el); });
  } else { rv.forEach(function(el){ el.classList.add('in'); }); }

  // ---- animated counters
  document.querySelectorAll('[data-count]').forEach(function(el){
    var target = parseInt(el.getAttribute('data-count'),10);
    var suf = el.hasAttribute('data-suf') ? el.getAttribute('data-suf') : '+';
    var done = false;
    function run(){
      if(done) return; done = true;
      var dur = 1200, t0 = null;
      function step(t){
        if(t0===null) t0 = t;
        var p = Math.min(1,(t-t0)/dur);
        el.textContent = Math.round(target*p) + (p>=1?suf:'');
        if(p<1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if('IntersectionObserver' in window){
      var io2 = new IntersectionObserver(function(entries){ entries.forEach(function(e){ if(e.isIntersecting) run(); }); }, {threshold:0.4});
      io2.observe(el);
    } else run();
  });

  // ---- hero typer
  var typed = document.getElementById('typed');
  if(typed){
    var lines = ["40 vehicles — one call books it all.","4 seater sedan to 52 seater luxury coach.","Local Jaipur, outstation & all-India tours."];
    var li=0, ci=0, deleting=false;
    function tick(){
      var cur = lines[li];
      if(!deleting){ ci++; typed.textContent = cur.slice(0,ci); if(ci===cur.length){ deleting=true; setTimeout(tick,1700); return; } }
      else { ci--; typed.textContent = cur.slice(0,ci); if(ci===0){ deleting=false; li=(li+1)%lines.length; } }
      setTimeout(tick, deleting?26:40);
    }
    setTimeout(tick, 900);
  }

  // ---- hero slider (native CSS scroll-snap track; JS drives dots/arrows/autoplay)
  var slider = document.querySelector('.slider');
  if(slider){
    var slidesWrap = slider.querySelector('.slides');
    var slideEls = Array.prototype.slice.call(slider.querySelectorAll('.slide'));
    var dotsWrap = slider.querySelector('.sdots');
    var idx = 0, N = slideEls.length, timer;
    slideEls.forEach(function(s,i){
      var d = document.createElement('button');
      d.setAttribute('aria-label','Go to slide ' + (i+1));
      d.addEventListener('click', function(){ goTo(i); });
      dotsWrap.appendChild(d);
    });
    var dotBtns = dotsWrap.querySelectorAll('button');
    function render(){
      slideEls.forEach(function(s,i){ s.classList.toggle('cur', i===idx); });
      dotBtns.forEach(function(d,i){ d.classList.toggle('on', i===idx); });
    }
    function goTo(i){
      idx = (i + N) % N;
      // Scroll only the slider's own horizontal track — never the page.
      // (scrollIntoView() here was also nudging the whole page's vertical
      // scroll back up every few seconds on some browsers/phones.)
      slidesWrap.scrollTo({ left: idx * slidesWrap.clientWidth, behavior: 'smooth' });
      render();
    }
    var prevBtn = slider.querySelector('.sprev'), nextBtn = slider.querySelector('.snext');
    if(prevBtn) prevBtn.addEventListener('click', function(){ goTo(idx-1); });
    if(nextBtn) nextBtn.addEventListener('click', function(){ goTo(idx+1); });
    if('IntersectionObserver' in window){
      var sio = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting && e.intersectionRatio > 0.6){
            var i = slideEls.indexOf(e.target);
            if(i > -1){ idx = i; render(); }
          }
        });
      }, {root: slidesWrap, threshold: [0.6]});
      slideEls.forEach(function(s){ sio.observe(s); });
    }
    render();
    function stopTimer(){ clearInterval(timer); }
    function startTimer(){ stopTimer(); timer = setInterval(function(){ goTo(idx+1); }, 5500); }
    startTimer();
    slider.addEventListener('mouseenter', stopTimer);
    slider.addEventListener('mouseleave', startTimer);
    // Also pause autoplay while the page itself is being scrolled (covers
    // touch devices, which have no mouseenter/mouseleave) so a slide change
    // never fires while someone is mid-scroll.
    var scrollResume;
    window.addEventListener('scroll', function(){
      stopTimer();
      clearTimeout(scrollResume);
      scrollResume = setTimeout(startTimer, 2000);
    }, { passive: true });
  }

  // ---- marquee
  var mq = document.getElementById('mqIn');
  if(mq){
    var items = ["Local Jaipur","Outstation trips","Airport transfer","Tempo Traveller","Mini Bus","Luxury Coach","All India tours","Pilgrimage yatra","Corporate travel","Weddings & events","5.0★ on Google","24x7 availability"];
    var html = items.map(function(t){ return '<span>'+t+'</span>'; }).join('<i>•</i>');
    mq.innerHTML = html + html;
  }

  // ---- real-photo resolve system (local override -> Wikipedia -> shimmer placeholder)
  var CACHE_KEY = 'ktt_wiki_v2';
  var cache = {};
  try{ cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}'); }catch(e){ cache = {}; }
  function saveCache(){ try{ localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); }catch(e){} }
  function probe(url){
    return new Promise(function(resolve){
      var img = new Image();
      img.onload = function(){ resolve(url); };
      img.onerror = function(){ resolve(null); };
      img.src = url;
    });
  }
  function wikiLoad(title){
    if(cache[title] !== undefined) return Promise.resolve(cache[title]);
    var api = 'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=original&format=json&origin=*&titles=' + encodeURIComponent(title);
    return fetch(api).then(function(r){ return r.json(); }).then(function(data){
      var pages = data && data.query && data.query.pages, url = null;
      if(pages){ for(var k in pages){ if(pages[k] && pages[k].original && pages[k].original.source) url = pages[k].original.source; } }
      cache[title] = url; saveCache();
      return url;
    }).catch(function(){ cache[title] = null; saveCache(); return null; });
  }
  function resolvePhoto(key){
    var parts = key.split(':'), kind = parts[0], id = parts[1];
    var local = '/images/' + (kind === 'place' ? 'places/' : '') + id + '.jpg';
    return probe(local).then(function(ok){
      if(ok) return ok;
      var title = kind === 'place' ? PLACES[id] : WIKI[id];
      if(!title) return null;
      return wikiLoad(title);
    });
  }
  function fillPhotos(){
    document.querySelectorAll('[data-photo]').forEach(function(el){
      if(el.classList.contains('has') || el.dataset.loading) return;
      el.dataset.loading = '1';
      var key = el.getAttribute('data-photo');
      resolvePhoto(key).then(function(url){
        if(!url) return;
        var img = new Image();
        img.alt = el.getAttribute('data-alt') || '';
        img.onload = function(){
          el.appendChild(img);
          el.classList.add('has');
          requestAnimationFrame(function(){ img.classList.add('on'); });
        };
        img.src = url;
      });
    });
  }
  fillPhotos();

  // ---- fleet listing: search + category filter (with #hash deep link)
  var grid = document.getElementById('fleetGrid');
  if(grid){
    var chips = document.querySelectorAll('#chips .chip');
    var search = document.getElementById('fsearch');
    var countEl = document.getElementById('fcount');
    var emptyEl = document.getElementById('fempty');
    var activeCat = '';
    var hash = location.hash ? decodeURIComponent(location.hash.slice(1)) : '';
    if(hash){ chips.forEach(function(c){ if(c.getAttribute('data-c') === hash) activeCat = hash; }); }
    function refresh(){
      var q = ((search && search.value) || '').trim().toLowerCase();
      var cards = grid.querySelectorAll('.fcard');
      var shown = 0;
      cards.forEach(function(card){
        var h3 = card.querySelector('h3'), catEl = card.querySelector('.cat');
        var name = h3 ? h3.textContent.toLowerCase() : '';
        var cat = catEl ? catEl.textContent : '';
        var matchCat = !activeCat || cat.indexOf(activeCat) === 0;
        var matchQ = !q || name.indexOf(q) > -1;
        var show = matchCat && matchQ;
        card.style.display = show ? '' : 'none';
        if(show) shown++;
      });
      if(countEl) countEl.textContent = shown + (shown === 1 ? ' vehicle available' : ' vehicles available');
      if(emptyEl) emptyEl.style.display = shown ? 'none' : '';
      chips.forEach(function(c){ c.classList.toggle('on', c.getAttribute('data-c') === activeCat); });
    }
    chips.forEach(function(c){ c.addEventListener('click', function(){ activeCat = c.getAttribute('data-c'); refresh(); }); });
    if(search) search.addEventListener('input', refresh);
    refresh();
  }

  // ---- contact / enquiry form -> WhatsApp
  var ef = document.getElementById('ef');
  if(ef){
    var toField = document.getElementById('eTo');
    try{
      var params = new URLSearchParams(location.search);
      if(params.get('dest') && toField) toField.value = params.get('dest');
    }catch(e){}
    function toast(msg){
      var t = document.getElementById('toast');
      if(!t) return;
      t.textContent = msg; t.classList.add('on');
      setTimeout(function(){ t.classList.remove('on'); }, 2600);
    }
    ef.addEventListener('submit', function(ev){
      ev.preventDefault();
      var name = (document.getElementById('eName').value || '').trim();
      var mob = (document.getElementById('eMob').value || '').trim();
      if(!name){ toast('Please enter your name'); return; }
      if(!/^[6-9]\d{9}$/.test(mob)){ toast('Enter a valid 10-digit mobile number'); return; }
      var from = (document.getElementById('eFrom').value || '').trim();
      var to = (document.getElementById('eTo').value || '').trim();
      var date = document.getElementById('eDate').value;
      var pax = document.getElementById('ePax').value;
      var veh = document.getElementById('eVeh').value;
      var note = (document.getElementById('eNote').value || '').trim();
      var lines = ['🚐 *Trip Enquiry — Kartik Tour & Travels*','', '👤 Name: ' + name, '📱 Mobile: ' + mob];
      if(from) lines.push('📍 From: ' + from);
      if(to) lines.push('🏁 To: ' + to);
      if(date) lines.push('📅 Date: ' + date);
      if(pax) lines.push('👥 Passengers: ' + pax);
      if(veh) lines.push('🚘 Vehicle: ' + veh);
      if(note) lines.push('📝 Note: ' + note);
      lines.push('', 'Please share availability and best price. Thank you!');
      var msg = lines.join('\n');
      var url = 'https://wa.me/' + OWNER + '?text=' + encodeURIComponent(msg);
      var main = document.getElementById('efMain');
      if(main){
        main.innerHTML = '<div class="done"><h3>Thanks, ' + name.replace(/</g,'') + '! 🎉</h3>' +
          '<p>Tap below to open WhatsApp with your trip details ready to send — we will confirm the vehicle and price right away.</p>' +
          '<a class="btn bo" href="' + url + '" target="_blank" rel="noopener">' +
          '<svg fill="currentColor" viewbox="0 0 24 24" style="width:20px;height:20px"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5l-.8-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"></path></svg>' +
          ' Open WhatsApp</a></div>';
      }
      window.open(url, '_blank');
    });
  }
})();
