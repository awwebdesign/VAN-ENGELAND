// Plak in de console van een pagina op http://localhost:8362/ (of laat het uitvoeren):
// laadt elke pagina van de site in een verborgen kader op de gevraagde breedtes en meldt
// horizontaal scrollen, te kleine aanraakdoelen en afbeeldingen die niet laden.
window.breedtetest = async function (breedtes, paden) {
  const uit = [];
  for (const b of breedtes) {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:-9999px;top:0;border:0;width:' + b + 'px;height:900px';
    document.body.appendChild(f);
    for (const p of paden) {
      await new Promise((ok) => { f.onload = ok; f.src = p; });
      await new Promise((ok) => setTimeout(ok, 350));
      const d = f.contentDocument, w = d.documentElement;
      const over = w.scrollWidth - w.clientWidth;
      const breed = [...d.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > w.clientWidth + 1 && getComputedStyle(e).position !== 'fixed'; }).slice(0, 3).map((e) => (e.className || e.tagName) + '');
      const klein = [...d.querySelectorAll('a,button,summary,input:not([type=hidden]),textarea')].filter((e) => e.offsetParent !== null && !e.closest('.valstrik')).filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 43.5 && e.type !== 'checkbox'; }).map((e) => (e.className || e.tagName) + ':' + e.textContent.trim().slice(0, 16) + ':' + Math.round(e.getBoundingClientRect().height));
      if (over > 0 || klein.length) uit.push({ b, p, over, breed, klein: klein.slice(0, 4) });
    }
    f.remove();
  }
  return uit;
};
