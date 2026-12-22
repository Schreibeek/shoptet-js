// Lukáš Lederer - skripty webu (shoptet-js/lederer.js), načítá se v patičce přes HTML kódy Shoptetu.
// Nahoře původní úpravy (bannery, věrnostní box, objemové slevy, kupony, doprava), na konci doplňky vzhledu podle design systému v2.
// Původní verze je zálohovaná v backup/puvodni-vzhled-2026-11-03/.

// Banner svíčka zdarma

document.addEventListener('DOMContentLoaded', function () {
  var headline = document.querySelector('.p-info-headline h1');
  var infoGrid = document.querySelector('.p-info-grid');

  if (!headline || !infoGrid) return;

  var title = headline.textContent.trim();
  var isAuthenticXmas = /^Vánoční balíček .* Authentic Beauty Concept$/i.test(title);

  if (!isAuthenticXmas) return;

  var banner = document.createElement('div');
  banner.innerHTML = `
    <a href="https://www.lukaslederer.cz/authentic-beauty-concept/?pv54=649">
      <img 
        src="https://www.lukaslederer.cz/user/documents/upload/bannery/Svicka.jpg"
        alt="Authentic Beauty Concept – dárek"
        style="width:100%; border-radius:10px; margin-bottom:20px; display:block;">
    </a>
  `;

  infoGrid.parentNode.insertBefore(banner, infoGrid.nextSibling);
});

// Banner u produktů se štítkem

document.addEventListener('DOMContentLoaded', function () {
  var infoGrid = document.querySelector('.p-info-grid');
  var flagContainer = document.querySelector('#main-slider .flags');

  if (!infoGrid || !flagContainer) return;

  var hasExtraGiftFlag = flagContainer.querySelector('.flag-darek-extra');

  if (!hasExtraGiftFlag) return;

  var banner = document.createElement('div');
  banner.innerHTML = `
    <a href="https://www.lukaslederer.cz/majovy-ulovek-od-authentic-beauty-concept/">
      <img 
        src="https://www.lukaslederer.cz/user/documents/upload/bannery/AkceABC2.jpg"
        alt="Authentic Beauty Concept – dárek navíc"
        style="width:100%; border-radius:10px; margin-bottom:20px; display:block;">
    </a>
  `;

  infoGrid.parentNode.insertBefore(banner, infoGrid.nextSibling);
});

// Badge „Přírodní složení“ – pouze pro produkty LERDEE (detail + kategorie výpis #products)

(function(){
  const BADGE_IMG="https://www.lukaslederer.cz/user/documents/upload/odznaky/prirodni-slozeni5-pad.png";
  const K="lerdee";

  const hasLerdee=s=>s&&s.toLowerCase().includes(K);

  function detail(){
    const h1=document.querySelector(".p-info-headline h1");
    if(!hasLerdee(h1&&h1.textContent))return;
    const main=document.querySelector(".gallery-new #main-slider");
    if(!main||main.querySelector(".js-product-badge--detail"))return;
    if(getComputedStyle(main).position==="static")main.style.position="relative";
    const b=document.createElement("img");
    b.className="js-product-badge js-product-badge--detail";
    b.src=BADGE_IMG;
    b.alt="Přírodní složení";
    main.appendChild(b);
  }

  function category(){
    const list=document.querySelector("#products.products-page:not(.products-additional):not(.products-related)");
    if(!list)return;
    list.querySelectorAll(".p").forEach(p=>{
      if(p.querySelector(".js-product-badge--cat"))return;
      const n=p.querySelector(".p-in-in .name span");
      if(!hasLerdee(n&&n.textContent))return;
      const a=p.querySelector("a.image");
      if(!a)return;
      if(getComputedStyle(a).position==="static")a.style.position="relative";
      const b=document.createElement("img");
      b.className="js-product-badge js-product-badge--cat";
      b.src=BADGE_IMG;
      b.alt="Přírodní složení";
      a.appendChild(b);
    });
  }

  function init(){ detail(); category(); }

  document.readyState==="loading"
    ? document.addEventListener("DOMContentLoaded",init)
    : init();

  new MutationObserver(init).observe(document.documentElement,{childList:true,subtree:true});
})();


// ===== Přesunuto z admin HTML kódů (2026-07-21) =====

// Věrnostní box na detailu produktu
document.addEventListener('DOMContentLoaded',function(){
  var t=document.querySelector('.p-info-grid');
  var b=document.body;
  var x=[];
  var m=document.querySelector('meta[itemprop="productID"]');
  var id=m?m.getAttribute('content'):null;
  if(x.includes(id))return;
  if(t){
    var l=b.classList.contains('is-logged');
    var d=document.createElement('div');
    d.className='loyalty-box-wrapper';
    d.innerHTML=`<div class="loyalty-box-content"><div class="loyalty-box-text">${l?'Věrnostní sleva je <strong>aktivní</strong>!':'Získejte <strong>2%</strong> slevu po <a href="/login/">přihlášení</a>.'}</div></div>`;
    t.parentNode.insertBefore(d,t.nextSibling);
  }
  var s=document.createElement('style');
  s.innerHTML=`
  .loyalty-box-wrapper{margin-top:-5px;width:100%}
  .loyalty-box-content{border-radius:10px;background:#faf0e4;padding:12px 10px;display:flex;align-items:center;justify-content:center;font-size:16px;color:#333;text-align:center;margin-bottom:20px}
  .loyalty-box-text a{color:var(--color-primary,#e67e22);text-decoration:underline}
  .loyalty-box-text strong{color:#000}`;
  document.head.appendChild(s);
});

// Blok objemových slev (flag-objemove-slevy)
document.addEventListener('DOMContentLoaded', function () {
  const flagExists = [...document.querySelectorAll('.flag-objemove-slevy')].some(el => !el.closest('.product'));
  const descBlock = document.querySelector('.p-short-description-block');
  if (flagExists && descBlock) {
    const newBlock = document.createElement('div');
    newBlock.className = 'custom-discount-block';
    newBlock.innerHTML = `
      <div class="discount-title">🔥 Nakup <span style="color:#fb4061;">víc</span>, zaplať <span style="color:#fb4061;">méně!</span></div>
      <div class="discount-desc">
        <div><strong>✅ Sleva 5%</strong> při nákupu nad <strong>500 Kč</strong></div>
        <div><strong>✅ Sleva 10%</strong> při nákupu nad <strong>1000 Kč</strong></div>
        <div><strong>✅ Sleva 15%</strong> při nákupu nad <strong>2000 Kč</strong></div>
         <div class="discount-note">Akce se vztahuje na celou objednávku.</div>
      </div>
    `;
    descBlock.insertAdjacentElement('afterend', newBlock);
  }
});

// ===== Sdílená logika kupónových cen (detail produktu + výpis) ==============
// Cena se vždycky bere z právě zobrazené ceny, ne z data layeru — tím sedí
// i u přihlášeného zákazníka s věrnostní slevou a u zvolené varianty.
var LedererCoupon = (function() {

    // ===== Kampaně s kódem (DS v2: ll-code-note, ll-card__code, ll-promo--campaign) =====
    // Produkt v kampani má v adminu příznak s platností od-do; text příznaku je jen název
    // kampaně (štítek), procenta a kód jsou tady. Rozšířit akci = přidat příznak dalším
    // produktům. Kupón v adminu omezuje šablona (Black Friday 2026: šablona Autentic Beauty).
    // brand slouží jen náhledu ?nahled-akce=1: před začátkem Shoptet příznak nevykreslí,
    // tak ho náhled doplní produktům té značky.
    var CAMPAIGNS = [
        {
            flag: "flag-black10",
            label: "Black Friday",
            percent: 10,
            code: "BLACKFRIDAY10",
            from: "2026-11-15T00:00:00+01:00",
            to: "2026-12-01T00:00:00+01:00",
            brand: "AUTHENTIC BEAUTY CONCEPT",
            bar: {
                html: "-10&nbsp;% na celou značku <strong>Authentic Beauty Concept</strong> s&nbsp;kódem",
                shortHtml: "-10&nbsp;% na <strong>Authentic Beauty Concept</strong> s&nbsp;kódem",
                href: "/akcni-nabidka/",
                link: "Nakupovat"
            },
            // Záhlaví stránky akce (DS CampaignHead A): místo titulku kategorie, jen po dobu kampaně
            page: {
                path: "/akcni-nabidka/",
                title: "Black Friday: -10&nbsp;% na Authentic Beauty Concept",
                perex: "Šampony, masky, styling i vánoční sady Authentic Beauty Concept teď o&nbsp;10&nbsp;% levněji. Stačí v&nbsp;košíku zadat kód, akce platí do pondělí 30.&nbsp;11."
            }
        },
        // AKCE10, blesková akce -10 % na téměř celý e-shop (DS v2, varianta D „šampaň a zlato“, David 15. 12. 2026).
        // Příznak v adminu se nepoužívá: scope "all" ho doplní všem produktům, na které kupón platí. Výjimky odpovídají
        // šabloně kupónu id 105 (výrobci ZENZ, Ma vie element, Lukáš Lederer, příznaky Akce a Výprodej) + produkt bez
        // značky (Dýško). Na detailu se značka bere z data layeru, v kartách z adres produktů (excludePaths, stav 15. 12. 2026).
        // live: false = na webu nic, jen náhled ?nahled-akce=1. Spuštění: termín from/to + texty s datem, live: true,
        // a v adminu kupónu AKCE10 stejné Platný od/do. Termín níž je ZÁSTUPNÝ, čeká na schválení Lukášem.
        {
            flag: "flag-akce10",
            theme: "flash",
            live: true,
            label: "Blesková akce",
            percent: 10,
            code: "AKCE10",
            // Schváleno 15. 12. 2026 večer, platí do pondělí 21. 12. včetně (kupón v adminu 15.–21. 12. 2026)
            from: "2026-12-15T00:00:00+01:00",
            to: "2026-12-22T00:00:00+01:00",
            scope: "all",
            excludeBrands: ["ZENZ", "MA VIE ELEMENT", "LUKÁŠ LEDERER"],
            // flag-discount (přeškrtnutá cena): v blocích „Nejprodávanější“ Shoptet nekreslí příznak Výprodej, jen slevu;
            // zboží, které zákazník vidí zlevněné, akcí s kódem raději neoznačujeme vůbec.
            excludeFlags: ["flag-action", "flag-vyprodej", "flag-discount"],
            excludePaths: [
                "/vlasova-pece-2/zenz-shampoo-pure-no-01/", "/vlasova-pece-2/zenz-conditioner-pure-no-02/",
                "/vlasova-pece-2/zenz-treatment-pure-no-03/", "/vlasova-pece-2/zenz-shampoo-sweet-sense-no-04/",
                "/vlasova-pece-2/zenz-conditioner-sweet-sense-no-05/", "/vlasova-pece-2/zenz-shampoo-deep-wood-no-07-osetrujici-hydratacni-sampon/",
                "/vlasova-pece-2/zenz-conditioner-deep-wood-no-08/", "/vlasova-pece-2/zenz-shampoo-menthol-no-10/",
                "/vlasova-pece-2/zenz-conditioner-menthol-no-11/", "/vlasova-pece-2/zenz-treatment-shampoo-rhassoul-no-16/",
                "/vlasova-pece-2/zenz-shampoo-cactus-no-17/", "/vlasova-pece-2/zenz-conditioner-cactus-no-18/",
                "/styling-2/zenz-styling-gel-sweet-orange-no-12/", "/styling-2/zenz-hair-styling-mousse-orange-no-91-extra-volume/",
                "/styling-2/zenz-hair-styling-mousse-pure-no-90-extra-volume/", "/styling-2/zenz-finishing-hair-spray-pure-no-88-strong-hold/",
                "/styling-2/zenz-volume-hair-spray-no-86-medium-hold/", "/styling-2/zenz-salt-spray-sweet-orange-no-15-medium-hold/",
                "/styling-2/zenz-salt-spray-water-pure-no-14-medium-hold/", "/styling-2/zenz-styling-wax-pure-no-09/",
                "/styling-2/zenz-styling-paste-pure-no-06/", "/styling-2/zenz-copenhagen-hair-powder-pure-no-89/",
                "/vlasova-pece-2/zenz-hair-rinse-treatment-fresh-herbs-no-87/", "/plet-a-pokozka/zenz-oil-treatment-deep-wood-no-99/",
                "/plet-a-pokozka/zenz-oil-treatment-healing-sense-no-98/", "/plet-a-pokozka/zenz-oil-treatment-pure-no-97/",
                "/plet-a-pokozka/zenz-oil-treatment-sweet-mint-no-96/", "/plet-a-pokozka/zenz-face-cream-pure-no-101/",
                "/plet-a-pokozka/zenz-antiage-face-cream-deep-wood-no-100/", "/zenz/darkovy-balicek-zenz-cactus-intenzivni-hydratace-a-vyziva/",
                "/zenz/stylingovy-gel-s-cistym-slozenim-zenz-styling-gel-sweet-orange-no-13-130-ml/", "/vlasova-pece-2/intenzivne-hydratacni-sampon-s-cistym-slozenim--zenz-shampoo-cactus-pure-no-20-250-ml/",
                "/vlasova-pece-2/intenzivne-hydratacni-kondicioner-s-cistym-slozenim--zenz--conditioner-cactus-pure-no-21-250-ml/", "/vlasova-pece-2/vyzivujici-jilovy-sampon-s-cistym-slozenim-zenz-treatment-shampoo-rhassoul-no-19-230-ml/",
                "/styling-2/stylingovy-gel-zenz-styling-gel-pure-no-13-130-ml/", "/zenz/prirodni-sprchovy-gel-bez-parfemace-zenz-body-wash-pure-no-40/",
                "/zenz/prirodni-mydlo-na-ruce-bez-parfemace-zenz-hand-wash-pure-no--44--250-ml/", "/zenz/prirodni-mydlo-na-ruce-s-jemnou-kvetinovou-vuni-zenz-hand-wash-bloossom-no--45-250-ml/",
                "/zenz/prirodni-krem-na-ruce-s-jemnou-kvetinovou-vuni-zenz-hand-cream-blossom-no--47-130-ml/", "/zenz/prirodni-krem-na-ruce-bez-parfemace-zenz-hand-cream-pure-no-46-130ml/",
                "/zenz/vanocni-balicek-zenz-sweet-sense-pro-posileni-jemnych-vlasu-2/", "/zenz/vanocni-balicek-zenz-pure-pro-citlivou-pokozku-hlavy/",
                "/vlasova-pece-2/sampon-proti-vypadavani-vlasu-stimulating-hair-shampoo-pure-no-22-250-ml/", "/vlasova-pece-2/bezoplachove-tonikum-proti-vypadavani-vlasu-zenz-anti-hair-loss-scalp-tonic-pure-no-23/",
                "/vlasova-pece-2/sampon-pro-blond-a-sede-vlasy-silver-shampoo-purple-pure-no--24-250-ml/", "/doplnky-stravy-ma-vie-element/kyselina-hyaluronova-ma-vie-element-intelligent-ha-15-kapsli/",
                "/doplnky-stravy-ma-vie-element/kyselina-hyaluronova-ma-vie-element-intelligent-ha-30-kapsli/", "/doplnky-stravy-ma-vie-element/kyselina-hyaluronova-ma-vie-element-intelligent-ha-90-kapsli/",
                "/ma-vie-element/kloubni-pripravek-ma-vide-element-enzo-chondr/", "/ma-vie-element/hydratacni-krem-ma-vie-element-derma-vie/",
                "/ma-vie-element/hydratacni-zklidnujici-serum-ma-vie-element-derma-vie/", "/ma-vie-element/hydratacni-serum-ma-vie-element-derma-vie/",
                "/ma-vie-element/balzam-na-rty-ma-vie-element-derma-vie/", "/kosmetika-ma-vie-element/telove-mleko-ma-vie-element-derma-vie-400-ml/",
                "/kosmetika-ma-vie-element/myci-gel-na-oblicej-a-telo-ma-vie-element-derma-vie-400-ml/", "/doplnky-stravy-ma-vie-element/podpora-imunity-a-vitality-ma-vie-element-re-genesis-60-kapsli/",
                "/kosmetika-ma-vie-element/vyzivujici-tonikum-s-kyselinou-hyaluronovou-ma-vie-element-derma-vie---nourishing-tonic-toner-200-ml/", "/kosmetika-ma-vie-element/dokonale-cistici-odlicovaci-mleko-ma-vie-element-derma-vie---perfect-clean-removing-milk-200-ml/",
                "/doplnky-stravy-ma-vie-element/ma-vie-element-intelligent-beast-ha-60-kapsli/", "/ma-vie-element/ocni-krem-derma-vie-age-control/",
                "/doplnky-stravy-ma-vie-element/horcik-ma-vie-element-magnesium-day-active-60-kapsli/", "/doplnky-stravy-ma-vie-element/horcik-ma-vie-element-magnesium-night-relax-60-kapsli/",
                "/zvyhodnene-balicky/poukaz-na-500-kc/", "/zvyhodnene-balicky/poukaz-na-1000-kc/",
                "/zvyhodnene-balicky/poukaz-na-2000-kc/", "/zvyhodnene-balicky/poukaz-na-3000-kc/",
                "/zvyhodnene-balicky/poukaz-na-4000-kc/", "/zvyhodnene-balicky/poukaz-na-5000-kc/",
                "/nastroje-hrebeny-a-kartace/kartac-na-vlasy-black/", "/nastroje-hrebeny-a-kartace/kartac-na-vlasy-black-2/",
                "/sluzby/dysko-pro-eshop/"
            ],
            bar: {
                html: "<strong>na téměř celý e-shop</strong> s&nbsp;kódem",
                tailHtml: " · jen do pondělí 21.&nbsp;12.",
                shortHtml: "s&nbsp;kódem",
                href: "/akcni-nabidka/",
                link: "Nakupovat"
            },
            // Stránka akce = kategorie „Akční nabídka“ v menu (AKCE, id 1626, /akcni-nabidka/), plní ji skrytý příznak
            // „Blesková akce AKCE10“ (id 222, nezobrazuje se, štítek kreslí tento skript). Odkazují na ni lišta, NWL i bannery (David 16. 12.).
            page: {
                path: "/akcni-nabidka/",
                title: "Blesková akce: \u221210&nbsp;% s&nbsp;kódem AKCE10",
                perex: "Šampony, péče, styling i dárkové sady o&nbsp;10&nbsp;% výhodněji. Stačí v&nbsp;košíku zadat kód, akce platí do pondělí 21.&nbsp;12."
            }
        }
    ];
    // Starší příznaky s textem „-9% s kódem DEVITKA“ (procenta a kód se čtou z textu)
    var LEGACY_FLAGS = [".flag-kupon-sleva", ".flag-black20"];

    // ?nahled-akce=1 zapne náhled kampaní pro tenhle prohlížeč (do zavření okna),
    // ?nahled-akce=0 ho vypne. Zákazníci bez parametru nic nevidí.
    var previewOn = (function() {
        var on = false;
        try {
            var m = location.search.match(/[?&]nahled-akce=([01])/);
            if (m) sessionStorage.setItem("llCampaignPreview", m[1]);
            on = sessionStorage.getItem("llCampaignPreview") === "1";
        } catch (e) {}
        return on;
    })();

    function started(c) { return Date.now() >= Date.parse(c.from); }
    function running(c) { var now = Date.now(); return c.live !== false && now >= Date.parse(c.from) && now < Date.parse(c.to); }
    function active(c) { return running(c) || (previewOn && Date.now() < Date.parse(c.to)); }
    function activeCampaigns() { return CAMPAIGNS.filter(active); }

    function flagSelectors() {
        return CAMPAIGNS.map(function(c) { return "." + c.flag; }).concat(LEGACY_FLAGS).join(", ");
    }

    // Příznak → { percent, code, label, campaign }
    function campaignFor(flagEl) {
        if (!flagEl) return null;
        for (var i = 0; i < CAMPAIGNS.length; i++) {
            var c = CAMPAIGNS[i];
            if (flagEl.classList.contains(c.flag)) {
                return active(c) ? { percent: c.percent, code: c.code, label: c.label, campaign: c } : null;
            }
        }
        var legacy = parseFlag(flagEl);
        if (legacy) legacy.label = "Akce";
        return legacy;
    }

    function separators() {
        var cfg = (window.shoptet && shoptet.config) || {};
        var dec = cfg.decSeparator;
        var thou = cfg.thousandSeparator;
        var places = cfg.decPlaces;
        try {
            var ci = getShoptetDataLayer("currencyInfo");
            if (ci) {
                if (dec === undefined) dec = ci.decimalSeparator;
                if (thou === undefined) thou = ci.thousandSeparator;
                if (places === undefined) places = ci.priceDecimalPlaces;
            }
        } catch (e) {}
        places = parseInt(places, 10);
        return {
            dec: dec || ",",
            thou: thou === undefined ? " " : thou,
            places: isNaN(places) ? 2 : Math.abs(places)
        };
    }

    // Text nečteme přes innerText — Shoptet drží stránku v blank-mode
    // (visibility:hidden), kde innerText vrací prázdno. Procházíme uzly ručně
    // a přeskakujeme jen skutečně skryté varianty.
    function readVisibleText(el) {
        var out = "";
        var nodes = el.childNodes;
        for (var i = 0; i < nodes.length; i++) {
            var n = nodes[i];
            if (n.nodeType === 3) { out += n.nodeValue; continue; }
            if (n.nodeType !== 1) continue;
            if (n.classList && (n.classList.contains("no-display") || n.classList.contains("noDisplay"))) continue;
            if (window.getComputedStyle && getComputedStyle(n).display === "none") continue;
            out += readVisibleText(n);
        }
        return out;
    }

    // "1 234,50 Kč" → [1234.5] ; "749 Kč – 899 Kč" → [749, 899] (rozsah = neukazujeme)
    function extractNumbers(text, sep) {
        var s = String(text).replace(/[\u00a0\u202f\u2009]/g, " ");
        s = s.replace(/(\d)[ ](?=\d)/g, "$1");
        if (sep.thou && sep.thou.trim()) {
            s = s.replace(new RegExp("(\\d)" + escapeRe(sep.thou) + "(?=\\d)", "g"), "$1");
        }
        var out = [];
        var re = /\d+(?:[.,]\d+)?/g;
        var m;
        while ((m = re.exec(s)) !== null) {
            var value = parseFloat(m[0].replace(",", "."));
            if (!isNaN(value)) out.push(value);
        }
        return out;
    }

    function round(value, sep, mode) {
        switch (mode) {
            case "ceil": return Math.ceil(value);
            case "floor": return Math.floor(value);
            case "round": return Math.round(value);
            default:
                var f = Math.pow(10, sep.places);
                return Math.round(value * f) / f;
        }
    }

    // Primárně Shoptetí formátovač — drží se nastavení měny e-shopu
    // (celé číslo bez desetinných míst, jinak 749,50 Kč).
    function format(value, sep) {
        try {
            if (typeof Number.prototype.ShoptetFormatAsCurrency === "function") {
                return value.ShoptetFormatAsCurrency();
            }
        } catch (e) {}
        var cfg = (window.shoptet && shoptet.config) || {};
        var symbol = cfg.currencySymbol;
        if (symbol === undefined) {
            try { symbol = getShoptetDataLayer("currencyInfo").symbol; } catch (e) { symbol = "Kč"; }
        }
        var left = false;
        try {
            left = cfg.currencySymbolLeft !== undefined
                ? Boolean(parseInt(cfg.currencySymbolLeft, 10))
                : Boolean(parseInt(getShoptetDataLayer("currencyInfo").symbolLeft, 10));
        } catch (e) {}
        var places = value % 1 === 0 ? 0 : sep.places;
        var chunks = Math.abs(value).toFixed(places).split(".");
        chunks[0] = chunks[0].replace(/\B(?=(\d{3})+(?!\d))/g, sep.thou);
        var number = (value < 0 ? "-" : "") + chunks.join(sep.dec);
        return (left ? symbol + number : number + " " + symbol).trim();
    }

    // "-9% s kódem DEVITKA" → { percent: 9, code: "DEVITKA" }
    function parseFlag(flagEl) {
        if (!flagEl) return null;
        var m = flagEl.textContent.trim().match(/-?(\d+)%\s+s kódem\s+(\S+)/i);
        if (!m) return null;
        var percent = parseFloat(m[1]);
        if (!(percent > 0) || percent >= 100) return null;
        return { percent: percent, code: m[2] };
    }

    // Z prvku s cenou spočítá cenu po kupónu. Vrátí null, když cena není
    // jednoznačná (rozsah "od–do", nezvolená varianta, nula) — radši nic než nesmysl.
    function priceAfterCoupon(priceEl, percent, rounding) {
        if (!priceEl) return null;
        var sep = separators();
        var raw = readVisibleText(priceEl).trim();
        var numbers = extractNumbers(raw, sep);
        if (numbers.length !== 1 || !(numbers[0] > 0)) return null;
        var base = numbers[0];
        var value = round(base * (1 - percent / 100), sep, rounding);
        if (!(value > 0) || value >= base) return null;
        return {
            base: base,
            value: value,
            prefix: /^\s*od\b/i.test(raw) ? "od " : "",
            baseText: format(base, sep),
            valueText: format(value, sep)
        };
    }

    function escapeRe(s) {
        return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    // Kampaň na celý e-shop (scope "all"): platí na produkt? Na detailu podle značky z data layeru a příznaků
    // v nákupní části, v kartě podle adresy produktu a příznaků karty.
    function eligibleDetail(c) {
        var p = null;
        try { p = getShoptetDataLayer("product"); } catch (e) {}
        if (!p) return false;
        var brand = String(p.manufacturer || "").trim().toUpperCase();
        if (!brand || (c.excludeBrands || []).indexOf(brand) >= 0) return false;
        if (pathExcluded(c, location.pathname)) return false;
        var box = document.querySelector(".p-image-wrapper") || document.querySelector(".p-detail-inner") || document;
        return !hasFlag(box, c, true);
    }
    function eligibleCard(c, card) {
        var a = card.querySelector("a.name") || card.querySelector("a.image") || card.querySelector("a[href]");
        if (!a) return false;
        var path = "";
        try { path = new URL(a.getAttribute("href"), location.href).pathname; } catch (e) { return false; }
        if (pathExcluded(c, path)) return false;
        return !hasFlag(card, c, false);
    }
    function pathExcluded(c, path) {
        return (c.excludePaths || []).indexOf(path) >= 0;
    }
    function hasFlag(scope, c, skipCards) {
        var sel = (c.excludeFlags || []).map(function(f) { return "." + f; }).join(", ");
        if (!sel) return false;
        var els = scope.querySelectorAll(sel);
        for (var i = 0; i < els.length; i++) {
            if (skipCards && (els[i].closest(".p") || els[i].closest(".product"))) continue;
            return true;
        }
        return false;
    }

    // Štítek kampaně jako příznak Shoptetu (třída c.flag, ať ho najde zbytek skriptů). Blesková akce: dělený štítek
    // „BLESKOVÁ AKCE | -10 %“ (DS v2, varianta D).
    function makeFlag(c, extraClass) {
        var s = document.createElement("span");
        s.className = "flag " + c.flag + (extraClass ? " " + extraClass : "");
        if (c.theme === "flash") {
            s.className += " ll-flag-split";
            s.innerHTML = '<span class="ll-flag-split__label">' + c.label + '</span><span class="ll-flag-split__pct">\u2212' + c.percent + '\u00a0%</span>';
            s.setAttribute("aria-label", c.label + " -" + c.percent + " % s kódem " + c.code);
        } else {
            s.textContent = c.label;
        }
        return s;
    }

    return {
        separators: separators,
        readVisibleText: readVisibleText,
        extractNumbers: extractNumbers,
        round: round,
        format: format,
        parseFlag: parseFlag,
        priceAfterCoupon: priceAfterCoupon,
        campaigns: CAMPAIGNS,
        activeCampaigns: activeCampaigns,
        campaignFor: campaignFor,
        flagSelectors: flagSelectors,
        started: started,
        eligibleDetail: eligibleDetail,
        eligibleCard: eligibleCard,
        makeFlag: makeFlag,
        preview: function() { return previewOn; }
    };
})();

// Náhled kampaně (?nahled-akce=1): před začátkem Shoptet příznak nevykreslí, tak ho
// doplníme produktům značky kampaně na detailu i v kartách. Jen pro tenhle prohlížeč.
document.addEventListener("DOMContentLoaded", function() {
    if (!LedererCoupon.preview()) return;
    LedererCoupon.activeCampaigns().forEach(function(c) {
        if (c.scope === "all" || LedererCoupon.started(c) || !c.brand) return;
        var brand = c.brand.toUpperCase();
        var make = function() { return LedererCoupon.makeFlag(c, "ll-preview-flag"); };
        try {
            var p = getShoptetDataLayer("product");
            if (p && String(p.manufacturer || "").toUpperCase() === brand && !document.querySelector("#main-slider ." + c.flag + ", .p-detail-inner ." + c.flag)) {
                var box = document.querySelector("#main-slider .flags, .p-image-wrapper .flags, .p-image .flags");
                if (box) box.appendChild(make());
            }
        } catch (e) {}
        var addToCards = function() {
            var cards = document.querySelectorAll(".p");
            for (var i = 0; i < cards.length; i++) {
                var card = cards[i];
                if (card.querySelector("." + c.flag)) continue;
                var name = card.querySelector(".name");
                if (!name || name.textContent.toUpperCase().indexOf(brand) < 0) continue;
                var flags = card.querySelector(".flags");
                if (!flags) {
                    var img = card.querySelector(".image");
                    if (!img) continue;
                    flags = document.createElement("div");
                    flags.className = "flags flags-default";
                    img.appendChild(flags);
                }
                flags.insertBefore(make(), flags.firstChild);
            }
        };
        addToCards();
        ["ShoptetDOMPageContentLoaded", "ShoptetDOMPageMoreProductsLoaded"].forEach(function(evt) {
            document.addEventListener(evt, function() { setTimeout(addToCards, 50); });
        });
    });
});

// Kampaň na celý e-shop (scope "all", např. AKCE10): příznak kampaně doplníme každému produktu, na který kupón
// platí, na detailu i v kartách (výjimky v LedererCoupon.eligibleDetail/eligibleCard). Zbytek (akce v nákupním
// panelu, cena s kódem v kartě) pak jede přes příznak jako u kampaní z adminu. Jen po dobu kampaně nebo v náhledu.
document.addEventListener("DOMContentLoaded", function() {
    LedererCoupon.activeCampaigns().forEach(function(c) {
        if (c.scope !== "all") return;
        if (document.body && document.body.classList.contains("type-detail") && LedererCoupon.eligibleDetail(c)
            && !document.querySelector(".p-image-wrapper ." + c.flag + ", #main-slider ." + c.flag)) {
            var box = document.querySelector("#main-slider .flags, .p-image-wrapper .flags, .p-image .flags");
            if (!box) {
                var holder = document.querySelector(".p-image-wrapper") || document.querySelector(".p-image");
                if (holder) {
                    box = document.createElement("div");
                    box.className = "flags flags-default flags-inline";
                    holder.insertBefore(box, holder.firstChild);
                }
            }
            if (box) box.insertBefore(LedererCoupon.makeFlag(c), box.firstChild);
        }
        var addToCards = function() {
            var cards = document.querySelectorAll(".p");
            for (var i = 0; i < cards.length; i++) {
                var card = cards[i];
                if (card.querySelector("." + c.flag) || !LedererCoupon.eligibleCard(c, card)) continue;
                var flags = card.querySelector(".flags");
                if (!flags) {
                    var img = card.querySelector(".image");
                    if (!img) continue;
                    flags = document.createElement("div");
                    flags.className = "flags flags-default";
                    img.appendChild(flags);
                }
                flags.insertBefore(LedererCoupon.makeFlag(c), flags.firstChild);
            }
        };
        addToCards();
        var t = null;
        var later = function() { clearTimeout(t); t = setTimeout(addToCards, 50); };
        ["ShoptetDOMPageContentLoaded", "ShoptetDOMPageMoreProductsLoaded", "ShoptetDOMSearchResultsLoaded", "ShoptetDOMContentChanged"].forEach(function(evt) {
            document.addEventListener(evt, later);
        });
    });
});

// Kupónová akce z flagu (kampaně v LedererCoupon + starší flag-kupon-sleva, flag-black20)
// 2026-11 (DS v2): akce s kódem v nákupním panelu jako ll-code-note (BuyboxPrice).
// FIX 2026-07-22: flag nemusí být uvnitř .p-image — u produktů s gallery-new/splide
// ho Shoptet vykresluje v .p-image-wrapper (flags-inline). Hledáme proto v celém
// dokumentu a vylučujeme jen flagy z produktových karet (související produkty, výpisy).
// NOVÉ 2026-09-03: štítek propisuje i reálnou cenu po uplatnění kupónu. Cena se bere
// z aktuálně zobrazené ceny na detailu (tj. včetně věrnostní slevy i zvolené varianty)
// a přepočítá se při každé změně varianty / příplatku.
document.addEventListener("DOMContentLoaded", function() {

    var CONFIG = {
        // 'auto'  = zaokrouhlit na počet desetinných míst e-shopu (CZK → 681,59 Kč)
        // 'round' | 'ceil' | 'floor' = zaokrouhlit na celé koruny
        rounding: "auto",
        // vypsat i přeškrtnutou původní cenu
        showOriginal: true,
        label: "Cena s kódem",
        // kliknutím na štítek uplatnit kupón (Shoptet AJAX /action/Cart/addDiscountCoupon/)
        clickToApply: true,
        // Shoptet kupón k prázdnému košíku nepřijme. "copy" = jen zkopírovat kód do
        // schránky; "addToCart" = vložit tenhle produkt a hned uplatnit kód.
        emptyCartAction: "copy"
    };

    if (document.querySelector(".ll-code-note")) return;

    var info = null;
    var flagEls = document.querySelectorAll(LedererCoupon.flagSelectors());
    for (var i = 0; i < flagEls.length && !info; i++) {
        if (flagEls[i].closest(".product") || flagEls[i].closest("#products") || flagEls[i].closest(".p")) continue;
        info = LedererCoupon.campaignFor(flagEls[i]);
    }
    if (!info) return;

    var discount = info.percent;
    var code = info.code;
    var campaign = info.campaign || null;

    var anchor = document.querySelector(".p-info-grid") || document.querySelector(".p-final-price-wrapper");
    if (!anchor) return;

    // --- sestavení podle DS (BuyboxPrice: ll-code-note) ---------------------------
    // Obal drží boky nákupního panelu (díl mezi .p-info-grid a věrnostním boxem).
    var wrap = document.createElement("div");
    wrap.className = "ll-code-note-wrap";
    var banner = document.createElement("div");
    banner.className = "ll-code-note";

    var flash = !!(campaign && campaign.theme === "flash");
    var main = span("ll-code-note__main", "");
    var txt = document.createElement("span");
    if (flash) {
        // Blesková akce (DS v2, varianta D): lístek se zlatým útržkem „-10 %“, nad kódem titulek kampaně
        banner.className += " ll-code-note--flash";
        banner.appendChild(span("ll-code-note__stub", "\u2212" + discount + "\u00a0%"));
        main.appendChild(span("ll-code-note__eyebrow", info.label || "Akce"));
        txt.className = "ll-code-note__line";
        txt.appendChild(document.createTextNode("S\u00a0kódem "));
    } else {
        main.appendChild(span("ll-badge ll-badge--campaign", info.label || "Akce"));
        txt.appendChild(document.createTextNode("-" + discount + "\u00a0% s\u00a0kódem "));
    }
    txt.appendChild(span("ll-code-note__code", code));
    main.appendChild(txt);
    banner.appendChild(main);

    var priceWrap = span("ll-code-note__price", "");
    priceWrap.style.display = "none";
    priceWrap.appendChild(span("ll-code-note__label", CONFIG.label));
    var priceNow = span("ll-code-note__now", "");
    priceWrap.appendChild(priceNow);
    banner.appendChild(priceWrap);

    var hint = span("ll-code-note__hint", "");
    hint.style.display = "none";
    banner.appendChild(hint);

    wrap.appendChild(banner);
    // Akce patří hned pod cenu a dostupnost, nad garanci doručení do Vánoc (David 15. 12. 2026): je-li panel
    // .p-info-grid, jde do něj jako celý řádek (pořadí řeší CSS), jinak za cenu jako dřív.
    var grid = document.querySelector(".p-info-grid");
    if (grid) {
        wrap.className += " ll-code-note-wrap--grid";
        grid.insertBefore(wrap, grid.querySelector(".ll-xmas, .ll-notice"));
    } else {
        anchor.parentNode.insertBefore(wrap, anchor.nextSibling);
    }

    // POZOR: deklarace musi byt nad volanim init funkci — `var x = ...` se vykonava
    // az na svem radku a prepsalo by referenci nastavenou uvnitr enableApply().
    var busy = false;
    var pending = null;
    var ICON_TICKET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M9 9h.01"/><path d="m15 9-6 6"/><path d="M15 15h.01"/></svg>';
    var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

    updatePrice();
    watchPrice();
    if (CONFIG.clickToApply) enableApply();

    // --- cena po kupónu ------------------------------------------------------

    function updatePrice() {
        var sep = separators();
        var el = visiblePriceElement();
        var raw = el ? readPriceText(el).trim() : "";
        var numbers = extractNumbers(raw, sep);

        // jedna jednoznačná cena = můžeme počítat; rozsah („od–do“) nebo nepřečtená
        // cena = necháme štítek v původní podobě, ať nikdy nesvítí nesmysl
        if (numbers.length !== 1 || !(numbers[0] > 0) || !(discount > 0) || discount >= 100) {
            priceWrap.style.display = "none";
            return;
        }

        var base = numbers[0];
        var discounted = round(base * (1 - discount / 100), sep);
        if (!(discounted > 0) || discounted >= base) {
            priceWrap.style.display = "none";
            return;
        }

        var prefix = /^\s*od\b/i.test(raw) ? "od " : "";

        // Původní cenu neopakujeme, stojí v panelu přímo nad akcí (DS BuyboxPrice)
        priceNow.textContent = prefix + format(discounted, sep);
        priceWrap.style.display = "";
    }

    // Cenu hlídáme na cenovém bloku (štítek leží mimo něj, takže nehrozí smyčka)
    // + na Shoptet událostech kolem variant a příplatků.
    function watchPrice() {
        var scope = document.querySelector(".p-final-price-wrapper")
            || document.querySelector(".p-info-grid")
            || document.querySelector("#product-detail-form");
        if (scope && window.MutationObserver) {
            new MutationObserver(schedule).observe(scope, {
                childList: true,
                subtree: true,
                characterData: true,
                attributes: true,
                attributeFilter: ["class", "style"]
            });
        }
        [
            "ShoptetSimpleVariantChange",
            "ShoptetSplitVariantParameterChange",
            "ShoptetSelectedParametersReset",
            "ShoptetVariantAvailable",
            "ShoptetVariantUnavailable",
            "ShoptetSurchargesPriceUpdated"
        ].forEach(function(evt) {
            document.addEventListener(evt, schedule);
        });
        window.addEventListener("load", schedule);
    }

    function schedule() {
        clearTimeout(pending);
        pending = setTimeout(updatePrice, 50);
    }

    function readPriceText(el) {
        return LedererCoupon.readVisibleText(el);
    }

    function visiblePriceElement() {
        // POZOR: cena NENÍ uvnitř .p-detail-info (tam jsou jen flagy, hodnocení a h1) —
        // leží v sourozeneckém sloupci .p-info-wrapper uvnitř #product-detail-form.
        var scope = document.querySelector("#product-detail-form")
            || document.querySelector(".p-detail-inner")
            || document.querySelector(".p-info-wrapper")
            || document;
        var selectors = [
            ".p-final-price-wrapper .price-final-holder",
            ".p-final-price-wrapper .price-final",
            ".price-final-holder"
        ];
        for (var s = 0; s < selectors.length; s++) {
            var nodes = scope.querySelectorAll(selectors[s]);
            for (var n = 0; n < nodes.length; n++) {
                var el = nodes[n];
                if (el.offsetWidth || el.offsetHeight || el.getClientRects().length) return el;
            }
        }
        return null;
    }

    // --- uplatnění kupónu kliknutím -----------------------------------------
    // Shoptet ma na to vlastni endpoint i vlastni hlasku: pri neprazdnem kosiku
    // vrati "Slevovy kupon byl uspesne pridan.", pri prazdnem kosiku odmitne
    // ("neni pouzitelny pro zadnou polozku v kosiku"). Prazdny kosik proto resime
    // sami — zkopirujeme kod do schranky, at zakaznik nedostane cervenou chybu.

    function enableApply() {
        if (!window.shoptet || !shoptet.config || !shoptet.config.addDiscountCouponUrl) return;
        if (!shoptet.cart || typeof shoptet.cart.ajaxSubmitForm !== "function") return;

        banner.classList.add("is-clickable");
        banner.setAttribute("role", "button");
        banner.setAttribute("tabindex", "0");
        banner.setAttribute("aria-label", "Uplatnit slevový kód " + code + " v košíku");
        hint.style.display = "";

        banner.addEventListener("click", activate);
        banner.addEventListener("keydown", function(e) {
            if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
                e.preventDefault();
                activate(e);
            }
        });
        document.addEventListener("ShoptetCartUpdated", refreshApplied);
        document.addEventListener("ShoptetCartAddDiscountCoupon", refreshApplied);
        refreshApplied();
    }

    function activate(e) {
        if (e) e.preventDefault();
        if (busy || isApplied()) return;
        // Náhled před začátkem kampaně: kupón ještě neplatí, Shoptet by ho odmítl
        if (campaign && LedererCoupon.preview() && !LedererCoupon.started(campaign)) {
            notify("Náhled akce: kód " + code + " začne platit " + new Date(campaign.from).toLocaleDateString("cs-CZ") + ".", "info");
            return;
        }
        busy = true;
        setTimeout(function() { busy = false; }, 3000);
        if (cartIsEmpty()) {
            if (CONFIG.emptyCartAction === "copy") { busy = false; copyCode(); return; }
            addToCartThenApply();
            return;
        }
        applyCoupon();
    }

    // Kupón se váže na položky košíku, ne na session — s prázdným košíkem ho Shoptet
    // odmítne ("není použitelný pro žádnou položku v košíku"). Vložíme proto nejdřív
    // tenhle produkt (přes skutečný formulář, takže platí zvolená varianta i množství)
    // a kód uplatníme až na úspěšné vložení.
    function addToCartThenApply() {
        var form = document.getElementById("product-detail-form");
        if (!form || !shoptet.config.addToCartUrl) { busy = false; copyCode(); return; }

        var fallback = null;
        var onAdded = function() {
            document.removeEventListener("ShoptetCartAddCartItem", onAdded);
            clearTimeout(fallback);
            setTimeout(applyCoupon, 300);
        };
        // varianta nezvolená / vyprodáno → Shoptet vypíše svou chybu a událost nepřijde
        fallback = setTimeout(function() {
            document.removeEventListener("ShoptetCartAddCartItem", onAdded);
            busy = false;
        }, 8000);

        document.addEventListener("ShoptetCartAddCartItem", onAdded);
        try {
            shoptet.cart.ajaxSubmitForm(shoptet.config.addToCartUrl, form, "functionsForCart", "cart", true);
        } catch (err) {
            clearTimeout(fallback);
            document.removeEventListener("ShoptetCartAddCartItem", onAdded);
            busy = false;
            copyCode();
        }
    }

    function applyCoupon() {
        var url = shoptet.config.addDiscountCouponUrl;
        var form = document.createElement("form");
        form.setAttribute("method", "post");
        form.setAttribute("action", url);
        form.className = "csrf-enabled";
        form.style.display = "none";
        form.appendChild(hiddenInput("discountCouponCode", code));
        if (shoptet.csrf && shoptet.csrf.token) {
            form.appendChild(hiddenInput("__csrf__", shoptet.csrf.token));
        }
        document.body.appendChild(form);
        try {
            shoptet.cart.ajaxSubmitForm(url, form, "functionsForCart", "cart", true);
        } catch (err) {
            copyCode();
        }
        setTimeout(function() {
            if (form.parentNode) form.parentNode.removeChild(form);
        }, 5000);
    }

    // Kosik hlida hlavicka — updateCartButton() do #header .cart-count doplnuje <i>
    // s poctem polozek a tridu full. DataLayer je zaloha.
    function cartIsEmpty() {
        var btn = document.querySelector("#header .cart-count");
        if (btn) {
            var counter = btn.querySelector("i");
            if (counter && parseFloat(counter.textContent) > 0) return false;
            return !btn.classList.contains("full");
        }
        try {
            var cart = getShoptetDataLayer("cart");
            if (Array.isArray(cart)) return cart.length === 0;
        } catch (e) {}
        return true;
    }

    function isApplied() {
        try {
            var info = getShoptetDataLayer("cartInfo");
            var coupon = info && info.discountCoupon;
            if (coupon && !Array.isArray(coupon) && coupon.code) {
                return String(coupon.code).toUpperCase() === code.toUpperCase();
            }
        } catch (e) {}
        return false;
    }


    function refreshApplied() {
        var applied = isApplied();
        banner.classList.toggle("is-applied", applied);
        hint.innerHTML = applied
            ? ICON_CHECK + "Kód je uplatněný v košíku"
            : ICON_TICKET + "Kliknutím kód uplatníte v košíku";
    }

    function copyCode() {
        var report = function(ok) {
            notify(ok
                ? "Kód " + code + " je zkopírovaný. Vlož ho v košíku do pole „Slevový kupón\"."
                : "Slevový kód " + code + " zadej v košíku do pole „Slevový kupón\".",
                ok ? "success" : "info");
        };
        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(code).then(
                function() { report(true); },
                function() { report(legacyCopy()); }
            );
        } else {
            report(legacyCopy());
        }
    }

    function legacyCopy() {
        try {
            var ta = document.createElement("textarea");
            ta.value = code;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.top = "-1000px";
            document.body.appendChild(ta);
            ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            return ok;
        } catch (e) {
            return false;
        }
    }

    // Shoptetuv vlastni notifikacni system, at hlaska vypada jako od e-shopu
    function notify(text, type) {
        if (typeof window.showMessage === "function") {
            try {
                window.showMessage(text, type || "success");
                return;
            } catch (e) {}
        }
    }

    function hiddenInput(name, value) {
        var el = document.createElement("input");
        el.type = "hidden";
        el.name = name;
        el.value = value;
        return el;
    }

    // --- pomocné (výpočet ceny je ve sdíleném LedererCoupon) ----------------

    function separators() {
        return LedererCoupon.separators();
    }

    function extractNumbers(text, sep) {
        return LedererCoupon.extractNumbers(text, sep);
    }

    function round(value, sep) {
        return LedererCoupon.round(value, sep, CONFIG.rounding);
    }

    function format(value, sep) {
        return LedererCoupon.format(value, sep);
    }

    function strong(text, className) {
        var el = document.createElement("strong");
        if (className) el.className = className;
        el.textContent = text;
        return el;
    }

    function span(className, text) {
        var el = document.createElement("span");
        el.className = className;
        el.textContent = text;
        return el;
    }

});

// Cena po kupónu i ve výpisu produktů (kategorie, vyhledávání, související)
// Chip se vkládá pod cenu na kartě. Barvu si bere z kupónového flagu té karty —
// kampaňové CSS v adminu flag přebarvuje, takže se cena barví spolu s kampaní.
(function() {

    var CONFIG = {
        rounding: "auto",
        label: "s kódem",
        // podíl barvy flagu v pozadí chipu
        backgroundAlpha: 0.1
    };

    var FLAGS = LedererCoupon.flagSelectors();
    var CLASS = "p-coupon-price";

    function decorate(card) {
        if (card.querySelector("." + CLASS)) return;
        var flag = card.querySelector(FLAGS);
        if (!flag) return;
        var info = LedererCoupon.campaignFor(flag);
        if (!info) return;
        var priceBox = card.querySelector(".prices .price-final") || card.querySelector(".price-final");
        if (!priceBox) return;

        // U zlevněných produktů je uvnitř .price-final i přeškrtnutá původní cena
        // (.price-standard) — výsledná částka je v <strong>, tak počítáme z něj.
        var priceSource = priceBox.querySelector("strong") || priceBox;

        // null = cena není jednoznačná (rozsah, nezvolená varianta, nula) → nic nepíšeme
        var price = LedererCoupon.priceAfterCoupon(priceSource, info.percent, CONFIG.rounding);
        if (!price) return;

        // DS ProductCard: ll-card__code „S kódem 674,10 Kč“ na gold-soft (barva z CSS)
        var chip = document.createElement("span");
        chip.className = CLASS + " ll-card__code";
        chip.appendChild(document.createTextNode("S kódem "));
        var val = document.createElement("strong");
        val.textContent = price.prefix + price.valueText;
        chip.appendChild(val);
        priceBox.parentNode.insertBefore(chip, priceBox.nextSibling);
    }

    // Kampaňové CSS obarvuje flag gradientem, tak sáhneme po jeho první barvě;
    // jinak po background-color (Shoptet ho dává inline z nastavení štítku).
    function paint(chip, flag) {
        var rgb = flagColor(flag);
        if (!rgb) return; // necháme výchozí barvu z CSS
        rgb = darkenForContrast(rgb);
        chip.style.color = "rgb(" + rgb.join(",") + ")";
        chip.style.backgroundColor = "rgba(" + rgb.join(",") + "," + CONFIG.backgroundAlpha + ")";
    }

    function flagColor(flag) {
        if (!window.getComputedStyle) return null;
        var cs = getComputedStyle(flag);
        var gradient = String(cs.backgroundImage || "").match(/rgba?\([^)]+\)/);
        return (gradient && parseRgb(gradient[0])) || parseRgb(cs.backgroundColor);
    }

    function parseRgb(value) {
        var m = String(value).match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+))?/i);
        if (!m) return null;
        if (m[4] !== undefined && parseFloat(m[4]) === 0) return null; // průhledné
        return [Math.round(+m[1]), Math.round(+m[2]), Math.round(+m[3])];
    }

    // Světlý štítek by na bílé kartě nebyl čitelný — ztmavíme na kontrast 4,5:1.
    function darkenForContrast(rgb) {
        var out = rgb.slice();
        for (var i = 0; i < 12 && contrastOnWhite(out) < 4.5; i++) {
            out = [Math.round(out[0] * 0.85), Math.round(out[1] * 0.85), Math.round(out[2] * 0.85)];
        }
        return out;
    }

    function contrastOnWhite(rgb) {
        var lum = 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
        return 1.05 / (lum + 0.05);
    }

    function channel(value) {
        value = value / 255;
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    }

    function run() {
        var cards = document.querySelectorAll(".p");
        for (var i = 0; i < cards.length; i++) decorate(cards[i]);
    }

    var pending = null;
    function schedule() {
        clearTimeout(pending);
        pending = setTimeout(run, 120);
    }

    function init() {
        run();
        [
            "ShoptetDOMPageContentLoaded",
            "ShoptetDOMPageMoreProductsLoaded",
            "ShoptetDOMSearchResultsLoaded",
            "ShoptetDOMContentChanged"
        ].forEach(function(evt) {
            document.addEventListener(evt, schedule);
        });
        // stránkování, filtry a "načíst další" dosypávají karty i mimo Shoptet události
        if (window.MutationObserver && document.body) {
            new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
        }
    }

    document.readyState === "loading"
        ? document.addEventListener("DOMContentLoaded", init)
        : init();
})();

// Kampaňová lišta nad hlavičkou (DS PromoBar: ll-promo--campaign). Na celém webu po dobu
// kampaně (termín v LedererCoupon), v náhledu ?nahled-akce=1 i před začátkem. Zavřená se
// do konce návštěvy nevrací. V objednávce (doprava a platba, údaje) se neukazuje.
document.addEventListener("DOMContentLoaded", function() {
    var list = LedererCoupon.activeCampaigns().filter(function(c) { return c.bar; });
    if (!list.length || document.querySelector(".ll-promo")) return;
    var c = list[0];
    var key = "llPromoClosed:" + c.code;
    try { if (sessionStorage.getItem(key)) return; } catch (e) {}
    var b = document.body;
    // V košíku ano (tam se kód zadává), v dalších krocích objednávky ne
    if (b.classList.contains("ordering-process") && !b.classList.contains("in-kosik")) return;
    // Úplně nahoru: nad horní informační lištu (.top-navigation-bar je před #header)
    var header = document.querySelector(".overall-wrapper > .top-navigation-bar") || document.getElementById("header");
    if (!header || !header.parentNode) return;

    var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    var codeHtml = ' <span class="ll-promo__code">' + c.code + '</span>';
    var flash = c.theme === "flash";
    var bar = document.createElement("div");
    bar.className = "ll-promo ll-promo--campaign" + (flash ? " ll-promo--flash" : "");
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Aktuální akce");
    bar.innerHTML =
        (flash ? LedererCoupon.makeFlag(c, "ll-promo__badge").outerHTML : '<span class="ll-badge ll-badge--campaign">' + c.label + '</span>') +
        '<span class="ll-promo__text"><span class="ll-promo__long">' + c.bar.html + codeHtml + (c.bar.tailHtml || "") + '</span>' +
        '<span class="ll-promo__short">' + (c.bar.shortHtml || c.bar.html) + codeHtml + '</span></span>' +
        (c.bar.href ? '<a class="ll-promo__link" href="' + c.bar.href + '">' + (c.bar.link || "Nakupovat") + '</a>' : '') +
        '<button class="ll-promo__close" type="button" aria-label="Zavřít">' + X + '</button>';
    header.parentNode.insertBefore(bar, header);
    b.classList.add("ll-has-promo");
    // Výška lišty pro okna Přihlášení a košíku (šablona je staví pevně od vrchu stránky)
    var setH = function() { document.documentElement.style.setProperty("--ll-promo-h", (bar.parentNode ? bar.offsetHeight : 0) + "px"); };
    setH();
    window.addEventListener("resize", setH);

    bar.querySelector(".ll-promo__close").addEventListener("click", function(e) {
        e.stopPropagation();
        try { sessionStorage.setItem(key, "1"); } catch (err) {}
        bar.parentNode.removeChild(bar);
        b.classList.remove("ll-has-promo");
        setH();
    });
    // Na mobilu je odkaz schovaný, vede celá lišta
    if (c.bar.href) {
        bar.addEventListener("click", function(e) {
            if (e.target.closest(".ll-promo__close") || e.target.closest("a")) return;
            if (window.matchMedia && window.matchMedia("(max-width: 767px)").matches) location.href = c.bar.href;
        });
    }
});

// Záhlaví stránky akce (DS CampaignHead, varianta A): titulek s akcí, věta a lístek s kódem.
// Jen po dobu kampaně (termín v LedererCoupon) a jen na její stránce (c.page.path, i další strany výpisu);
// titulek a popis kategorie v administraci zůstávají, po konci akce se stránka vrátí sama.
document.addEventListener("DOMContentLoaded", function() {
    var path = location.pathname;
    var c = LedererCoupon.activeCampaigns().filter(function(x) { return x.page && path.indexOf(x.page.path) === 0; })[0];
    if (!c) return;
    var h1 = document.querySelector("h1.category-title");
    if (!h1 || document.querySelector(".ll-cat-head__code")) return;
    h1.innerHTML = c.page.title;
    var perex = document.createElement("p");
    perex.className = "ll-cat-head__perex";
    perex.innerHTML = c.page.perex;
    var row = document.createElement("div");
    row.className = "ll-cat-head__code";
    row.innerHTML =
        '<button class="ll-ticket" type="button" aria-label="Zkopírovat kód ' + c.code + '">' +
        '<span class="ll-ticket__label">Kód</span><span class="ll-ticket__sep" aria-hidden="true"></span>' +
        '<span class="ll-ticket__code">' + c.code + '</span></button>' +
        '<span class="ll-cat-head__hint">Kliknutím kód zkopírujete</span>';
    h1.parentNode.insertBefore(perex, h1.nextSibling);
    h1.parentNode.insertBefore(row, perex.nextSibling);
    var hint = row.querySelector(".ll-cat-head__hint");
    function done(ok) {
        hint.textContent = ok ? "Zkopírováno, vložte ho v košíku do pole Slevový kupón" : "Kód zadejte v košíku do pole Slevový kupón";
        if (typeof window.showMessage === "function") {
            try { window.showMessage(ok ? "Kód " + c.code + " je zkopírovaný. Vložte ho v košíku do pole Slevový kupón." : "Slevový kód " + c.code + " zadejte v košíku do pole Slevový kupón.", ok ? "success" : "info"); } catch (e) {}
        }
    }
    function legacy() {
        try {
            var ta = document.createElement("textarea");
            ta.value = c.code; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "-1000px";
            document.body.appendChild(ta); ta.select();
            var ok = document.execCommand("copy");
            document.body.removeChild(ta);
            return ok;
        } catch (e) { return false; }
    }
    row.querySelector(".ll-ticket").addEventListener("click", function() {
        if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
            navigator.clipboard.writeText(c.code).then(function() { done(true); }, function() { done(legacy()); });
        } else {
            done(legacy());
        }
    });
});

// Doprava 49 Kč / ZDARMA na detailu produktu (ZDARMA od 1999 Kč včetně)
// FIX 2026-07-21: cena se čte primárně ze Shoptet data layeru — u přihlášených
// s věrnostní slevou je cena desetinná (489,02 Kč) a původní parsování přes
// replace(/[^\d]/g,"") z ní udělalo 48902 → falešná "Doprava ZDARMA".
document.addEventListener("DOMContentLoaded", function() {
  var box = document.querySelector(".availability-value");
  var priceBox = document.querySelector(".price-final-holder");
  if (box && box.textContent.includes("Skladem") && priceBox) {
    var price = NaN;
    try {
      var dl = getShoptetDataLayer("product");
      if (dl && dl.priceWithVat) price = parseFloat(dl.priceWithVat);
    } catch (e) {}
    if (isNaN(price)) {
      var t = priceBox.textContent.replace(/[\s ]/g, "").replace(",", ".");
      price = parseFloat(t.replace(/[^\d.]/g, ""));
    }
    var doprava = document.createElement("div");
    doprava.style.fontWeight = "600";
    doprava.style.marginTop = "-5px";
    doprava.style.marginBottom = "5px";
    doprava.style.color = "#dfb072";
    doprava.textContent = price >= 1999 ? "Doprava ZDARMA!" : "Doprava jen za 49 Kč!";
    box.insertAdjacentElement("afterend", doprava);
  }
});

/* ===== Vzhled podle design systému v2 (ostrý od 3. 11. 2026, dřív lederer-test.js) =====
   Doplňky šablony, které samotné CSS neudělá: pilíře a popisky sekcí na homepage, pruh značek, ikony výhod,
   hodnocení s číslem, mobilní filtr, pomoc a termín v košíku, Zdarma v objednávce a drobné opravy textů. */
(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;

  function onReady(fn) { if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fn); else fn(); }

  // ---------- Homepage: doplnění podle šablony PageHome v design systému ----------
  function qsa(sel) { return Array.prototype.slice.call(d.querySelectorAll(sel)); }
  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  // Pilíře (TrustBar): ikona Lucide v kruhu a krátký text pod titulkem. Texty jsou z design systému.
  var TRUST = [
    { icon: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
      text: 'Nabízíme produkty, které sami používáme a známe z praxe.' },
    { icon: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
      text: 'Šampony, masky, styling i doplňky stravy pro zdravé vlasy.' },
    { icon: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
      text: 'Napište nám nebo využijte vlasovou poradnu.' }
  ];
  // Popisky nad nadpisy sekcí (SectionHeader).
  var EYEBROWS = { 'Doporučujeme': 'Výběr ze salonu', 'Novinky': 'Právě dorazilo', 'Nové články': 'Z blogu', 'Recenze': 'Ověřeno zákazníky' };

  function homepage() {
    if (!(d.body.classList.contains('type-index') || location.pathname === '/')) return;
    qsa('.list-icon.top .list-icon-detail').forEach(function (item, i) {
      if (!TRUST[i] || item.querySelector('.ll-trust-icon')) return;
      var ic = d.createElement('span');
      ic.className = 'll-trust-icon';
      ic.innerHTML = icon(TRUST[i].icon);
      item.insertBefore(ic, item.firstChild);
      var p = d.createElement('p');
      p.className = 'll-trust-text';
      p.textContent = TRUST[i].text;
      item.appendChild(p);
    });
    qsa('.homepage-group-title').forEach(function (h) {
      var label = EYEBROWS[(h.textContent || '').replace(/\s+/g, ' ').trim()];
      var prev = h.previousElementSibling;
      if (!label || (prev && prev.classList.contains('ll-eyebrow'))) return;
      var e = d.createElement('span');
      e.className = 'll-eyebrow';
      e.textContent = label;
      h.parentNode.insertBefore(e, h);
    });
  }

  // Značky: místo plovoucího karuselu klidný pruh mezi linkami (každá značka jednou, odkaz na všechny značky).
  function brands() {
    var block = d.querySelector('.partners-block');
    if (!block || d.querySelector('.ll-brands')) return;
    var seen = {}, items = [];
    qsa('.partners-block .partners__item a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var img = a.querySelector('img');
      if (!img || !href || seen[href]) return;
      var src = img.currentSrc || img.getAttribute('data-src') || img.getAttribute('src') || '';
      if (!src || /^data:/.test(src)) return;
      seen[href] = 1;
      items.push({ href: href, src: src, alt: img.getAttribute('alt') || a.getAttribute('title') || '' });
    });
    if (items.length < 4) return;
    var wrap = d.createElement('div');
    wrap.className = 'container';
    var sec = d.createElement('section');
    sec.className = 'll-brands';
    sec.setAttribute('aria-label', 'Značky');
    var head = d.createElement('div');
    head.className = 'll-brands__head';
    var eb = d.createElement('span');
    eb.className = 'll-brands__eyebrow';
    eb.textContent = 'Značky, které používáme';
    var all = d.createElement('a');
    all.className = 'll-brands__all';
    all.href = '/znacky/';
    all.textContent = 'Všechny značky';
    head.appendChild(eb);
    head.appendChild(all);
    var ul = d.createElement('ul');
    ul.className = 'll-brands__list';
    items.slice(0, 10).forEach(function (it) {
      var li = d.createElement('li');
      var a = d.createElement('a');
      a.href = it.href;
      a.setAttribute('aria-label', it.alt || it.href);
      var im = d.createElement('img');
      im.src = it.src;
      im.alt = it.alt;
      im.loading = 'lazy';
      a.appendChild(im);
      li.appendChild(a);
      ul.appendChild(li);
    });
    sec.appendChild(head);
    sec.appendChild(ul);
    wrap.appendChild(sec);
    block.parentNode.insertBefore(wrap, block.nextSibling);
    root.classList.add('ll-has-brands');
  }

  // Pruh výhod (benefitBanner): barevné obrázky nahradí ikony Lucide podle názvu výhody. Neznámou výhodu nechá s obrázkem.
  var BENEFIT_ICONS = [
    { re: /dárek|darek/i, icon: '<path d="M12 7v14"/><path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"/><rect x="3" y="7" width="18" height="4" rx="1"/>' },
    { re: /doprav|doruč|doruc/i, icon: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>' },
    { re: /věrnost|vernost|slev/i, icon: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>' },
    { re: /eko|přírod|prirod|zabal/i, icon: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>' }
  ];
  function benefits() {
    qsa('.benefitBanner__item').forEach(function (item) {
      var pic = item.querySelector('.benefitBanner__picture');
      if (!pic || pic.classList.contains('ll-has-icon')) return;
      var img = pic.querySelector('img');
      var title = item.querySelector('.benefitBanner__title');
      var label = (title ? title.textContent : '') + ' ' + (img ? img.getAttribute('alt') || '' : '');
      for (var i = 0; i < BENEFIT_ICONS.length; i++) {
        if (BENEFIT_ICONS[i].re.test(label)) {
          pic.insertAdjacentHTML('beforeend', icon(BENEFIT_ICONS[i].icon));
          pic.classList.add('ll-has-icon');
          return;
        }
      }
    });
  }

  // Sleva po přihlášení na detailu produktu: ikona Lucide před textem (buybox__note v design systému).
  function loyalty() {
    qsa('.loyalty-box-content').forEach(function (box) {
      var t = box.querySelector('.loyalty-box-text');
      if (!t || box.querySelector('.ll-loyalty-icon')) return;
      var ic = d.createElement('span');
      ic.className = 'll-loyalty-icon';
      ic.innerHTML = icon(BENEFIT_ICONS[0].icon);
      box.insertBefore(ic, t);
    });
  }

  // Upozornění na delší doručení v nákupním panelu (DS DeliveryNotice, varianta A): celý řádek na konci .p-info-grid,
  // pod cenou a dostupností, nad věrnostní slevou. Dočasně od 4. 11. 2026 pro GelaVis Dual Hyaluronate 30, 90 a 360
  // (výchozí kategorie /gelavis/, body.in-gelavis): dodavatel pro český trh má potíže s dodávkami.
  // Po vyřešení dodávek smazat tuto funkci, její volání a pravidla .ll-notice v lederer.css.
  // 4. 12. 2026 vypnuto (David: ostatní obchody se stejným dodavatelem hlášku nemají), show vrací false.
  var NOTICE = {
    show: function () { return false && d.body.classList.contains('type-detail') && d.body.classList.contains('in-gelavis'); },
    title: 'Doručení se může o několik dní opozdit',
    text: 'Dodavatel GelaVis pro český trh má potíže s dodávkami. Týká se to celého českého trhu, ne jen našeho obchodu. Objednat můžete jako obvykle.'
  };
  function deliveryNotice() {
    if (!d.body || !NOTICE.show()) return;
    var grid = d.querySelector('.p-info-grid');
    if (!grid || grid.querySelector('.ll-notice')) return;
    var n = d.createElement('div');
    n.className = 'll-notice ll-notice--soft';
    n.setAttribute('role', 'note');
    n.innerHTML = '<span class="ll-notice__icon">' + icon('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>') +
      '</span><div class="ll-notice__body"><strong class="ll-notice__title"></strong><span class="ll-notice__text"></span></div>';
    n.querySelector('.ll-notice__title').textContent = NOTICE.title;
    n.querySelector('.ll-notice__text').textContent = NOTICE.text;
    grid.appendChild(n);
  }

  // Garance doručení do Vánoc (DS XmasDelivery, varianta 4 Jedle): pás na jeden řádek na konci .p-info-grid
  // (pod cenou a dostupností, nad věrnostní slevou), jen u zboží skladem a jen do termínu (XMAS.to), pak zmizí sám.
  // Termín 21. 12. potvrdil David 4. 12. 2026 (PPL: předání do 22. 12. = doručení do Štědrého dne).
  // Náhled bez zapnutí: live false a ?nahled-vanoce=1 (pro tento prohlížeč do zavření okna), ?nahled-vanoce=0 vypne.
  // 15. 12. 2026 večer David: garance doručení do Vánoc se ruší → live: false (pás v panelu i lišta zmizí).
  // Znovu zapnout = live: true (a případně nové datum v textech a XMAS.to).
  var XMAS = {
    live: false,
    to: '2026-12-22T00:00:00+01:00',
    longHtml: '<strong>Doručíme do Vánoc</strong> · objednejte do <span class="ll-xmas__date">21.&nbsp;12.</span>',
    shortHtml: '<strong>Doručíme do Vánoc</strong> · do <span class="ll-xmas__date">21.&nbsp;12.</span>',
    // Lišta nad hlavičkou (DS PromoBar ll-promo--xmas), 21. 12. 2026 je pondělí
    topLongHtml: '<strong>Doručíme do Vánoc</strong> · objednejte do pondělí <span class="ll-promo__date">21.&nbsp;12.</span>',
    topShortHtml: '<strong>Doručíme do Vánoc</strong> · do <span class="ll-promo__date">21.&nbsp;12.</span>',
    topHref: '/zvyhodnene-balicky/',
    topLink: 'Vybrat dárek'
  };
  // Poslední záchrana: lišta na dárkové poukazy (22. 12. 2026), stejný vzhled jako lišta garance. Poukaz posílá e-mailem
  // doplněk Digitální produkty. Mimo /poukazy/ a objednávku, po Štědrém dni zmizí sama. Vypnout = live: false.
  var VOUCHER = {
    live: true,
    to: '2026-12-25T00:00:00+01:00',
    topLongHtml: '<strong>Poslední záchrana pod stromeček</strong> · dárkový poukaz přijde e-mailem',
    topShortHtml: '<strong>Poslední záchrana</strong> · poukaz do e-mailu',
    topHref: '/poukazy/',
    topLink: 'Vybrat poukaz'
  };
  var GIFT = '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>';
  var XMAS_TREE = '<path d="M12 2.5 7.5 9H10l-4.5 6.5h13L14 9h2.5z"/><path d="M12 15.5V21"/>';
  var xmasPreview = (function () {
    try {
      var m = location.search.match(/[?&]nahled-vanoce=([01])/);
      if (m) sessionStorage.setItem('llXmasPreview', m[1]);
      return sessionStorage.getItem('llXmasPreview') === '1';
    } catch (e) { return false; }
  })();
  var xmasWatched = false;
  function xmasDelivery() {
    if (!d.body || !d.body.classList.contains('type-detail')) return;
    if (!(XMAS.live || xmasPreview) || Date.now() >= Date.parse(XMAS.to)) return;
    var grid = d.querySelector('.p-info-grid');
    if (!grid) return;
    var bar = grid.querySelector('.ll-xmas');
    if (!bar) {
      bar = d.createElement('div');
      bar.className = 'll-xmas ll-xmas--pine';
      bar.setAttribute('role', 'note');
      bar.innerHTML = '<span class="ll-xmas__icon">' + icon(XMAS_TREE) + '</span>' +
        '<span class="ll-xmas__text"><span class="ll-xmas__long">' + XMAS.longHtml + '</span><span class="ll-xmas__short">' + XMAS.shortHtml + '</span></span>';
      grid.appendChild(bar);
    }
    // Jen skladem; u variant se dostupnost mění po výběru, proto hlídat změny v panelu (atributy ne, ať se to necyklí)
    var check = function () {
      var av = grid.querySelector('.availability-value') || d.querySelector('.availability-value');
      bar.hidden = !(av && /skladem/i.test(av.textContent));
    };
    check();
    if (!xmasWatched && window.MutationObserver) {
      xmasWatched = true;
      new MutationObserver(check).observe(grid, { childList: true, characterData: true, subtree: true });
    }
  }

  // Vánoční lišta nad hlavičkou (DS PromoBar ll-promo--xmas): na celém webu do cfg.to, v košíku ano, v dalších krocích
  // objednávky ne. Kampaň s kódem a lištou (LedererCoupon) má přednost, nejvýš jedno promo. Zavřená se do konce návštěvy
  // nevrací. Na mobilu kratší text bez odkazu, vede celá lišta. Výška do --ll-promo-h kvůli oknům Přihlášení a košíku.
  // Bez garance (XMAS) se ve stejné liště ukazuje poukaz (VOUCHER), ten ale v celé objednávce a na /poukazy/ ne.
  function xmasTopBar() {
    var b = d.body, now = Date.now();
    var delivery = (XMAS.live || xmasPreview) && now < Date.parse(XMAS.to);
    var cfg = delivery ? XMAS : VOUCHER;
    var KEY = delivery ? 'llPromoClosed:xmas2026' : 'llPromoClosed:poukaz2026';
    if (!b || d.querySelector('.ll-promo')) return;
    if (!delivery && (!VOUCHER.live || now >= Date.parse(VOUCHER.to) || location.pathname.indexOf(VOUCHER.topHref) === 0)) return;
    if (window.LedererCoupon && LedererCoupon.activeCampaigns().some(function (c) { return c.bar; })) return;
    if (b.classList.contains('ordering-process') && !(delivery && b.classList.contains('in-kosik'))) return;
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
    var header = d.querySelector('.overall-wrapper > .top-navigation-bar') || d.getElementById('header');
    if (!header || !header.parentNode) return;
    var bar = d.createElement('div');
    bar.className = 'll-promo ll-promo--xmas';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', delivery ? 'Doručení do Vánoc' : 'Dárkové poukazy');
    bar.innerHTML = '<span class="ll-promo__inner"><span class="ll-promo__icon">' + icon(delivery ? XMAS_TREE : GIFT) + '</span>' +
      '<span class="ll-promo__text"><span class="ll-promo__long">' + cfg.topLongHtml + '</span><span class="ll-promo__short">' + cfg.topShortHtml + '</span></span>' +
      '<a class="ll-promo__link" href="' + cfg.topHref + '">' + cfg.topLink + '</a></span>' +
      '<button class="ll-promo__close" type="button" aria-label="Zavřít">' + icon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>') + '</button>';
    header.parentNode.insertBefore(bar, header);
    b.classList.add('ll-has-promo');
    var setH = function () { d.documentElement.style.setProperty('--ll-promo-h', (bar.parentNode ? bar.offsetHeight : 0) + 'px'); };
    setH();
    window.addEventListener('resize', setH);
    bar.querySelector('.ll-promo__close').addEventListener('click', function (e) {
      e.stopPropagation();
      try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      b.classList.remove('ll-has-promo');
      setH();
    });
    bar.addEventListener('click', function (e) {
      if (e.target.closest('.ll-promo__close') || e.target.closest('a')) return;
      if (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) location.href = cfg.topHref;
    });
  }

  // Hodnocení jako v DS (ll-rating__value): hodnota s desetinnou čárkou do data-ll-value, CSS ji vypíše za hvězdy.
  // Karty ji mají v data-micro-rating-value, detail jen ve skrytém textu ("Průměrné hodnocení produktu je 4,6 z 5 hvězdiček").
  function ratings() {
    qsa('.stars-wrapper:not([data-ll-value])').forEach(function (el) {
      var v = parseFloat(el.getAttribute('data-micro-rating-value'));
      if (!(v > 0)) {
        var sr = el.querySelector('.sr-only');
        var m = sr && sr.textContent.match(/(\d+(?:[.,]\d+)?)\s*z\s*5/);
        v = m ? parseFloat(m[1].replace(',', '.')) : 0;
      }
      if (v > 0) el.setAttribute('data-ll-value', v.toFixed(1).replace('.', ','));
    });
  }

  // Otevřený filtr na mobilu (MobileFilters): tlačítko „Zobrazit produkty (32)“ v patičce je počet .filter-total-count,
  // klik na něj zavře list stejně jako křížek (tlačítko šablony Zavřít filtr). „Vymazat filtry“ vedle něj zůstává odkazem.
  // Filtr se po překreslení vyměňuje, proto delegace.
  function filtersSheet() {
    var mq = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;
    var html = d.documentElement;
    var lastTop = 0;
    function unveil() { return d.querySelector('.filters-unveil-button-wrapper .unveil-button'); }
    // List přes celou obrazovku jen po kliknutí na Otevřít filtr (třída ll-filters-sheet), ne když filtr otevře šablona sama
    d.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('.filters-unveil-button-wrapper .unveil-button')) return;
      lastTop = 0;
      setTimeout(function () { html.classList.toggle('ll-filters-sheet', d.body.classList.contains('filters-visible')); }, 0);
    });
    // Stránka s vybraným filtrem se načte s otevřeným filtrem: na mobilu ho zavřeme, ať jsou vidět produkty
    function closeOnLoad() {
      if (mq && mq.matches && d.body.classList.contains('filters-visible') && !html.classList.contains('ll-filters-sheet')) {
        var b = unveil();
        if (b) b.click();
      }
    }
    if (d.readyState === 'complete') setTimeout(closeOnLoad, 300); else window.addEventListener('load', closeOnLoad);
    // Po zaškrtnutí šablona filtr překreslí i s listem a ten by odskočil nahoru: pozici posunu si pamatujeme a vrátíme
    d.addEventListener('scroll', function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains('filters-wrapper')) lastTop = t.scrollTop;
    }, true);
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (!lastTop || !d.body.classList.contains('filters-visible')) return;
        var w = d.querySelector('#filters-wrapper .filters-wrapper');
        if (w && !w.llKept) { w.llKept = true; if (w.scrollTop !== lastTop) w.scrollTop = lastTop; }
      }).observe(d.body, { childList: true, subtree: true });
    }
    d.addEventListener('click', function (e) {
      if (!d.body.classList.contains('filters-visible')) return;
      if (!window.matchMedia || !window.matchMedia('(max-width: 767px)').matches) return;
      if (!e.target.closest || !e.target.closest('#filters .filter-total-count')) return;
      var b = unveil();
      if (!b) return;
      e.preventDefault();
      b.click();
    });
  }

  // Filtry v kategorii na počítači jako akordeon (DS Filters, verze 53): skupina se otevře a zavře kliknutím na nadpis (třída is-active jako v šabloně).
  // Skupiny s vybranou volbou otevírá šablona (initFilterActiveStates). Co zákazník otevřel nebo zavřel, se vrátí i po filtrování:
  // Shoptet skupiny překreslí a pošle ShoptetDOMPageContentLoaded, stav se drží podle klíče skupiny.
  function filtersAccordion() {
    if (!d.body.classList.contains('type-category') || !window.matchMedia) return;
    var mq = window.matchMedia('(min-width: 992px)');
    var HEAD = 'aside.sidebar-left #filters .slider-wrapper > h4, aside.sidebar-left #filters .filter-section > h4';
    var state = {};
    function key(g) {
      if (g.classList.contains('slider-wrapper')) return 'cena';
      var m = /filter-section-(boolean|manufacturer|parametric-id-\d+)/.exec(g.className);
      return m ? m[1] : null;
    }
    function sync() {
      // Třída ll-acc zapne v CSS sbalování: bez skriptu zůstanou skupiny rozbalené
      root.classList.toggle('ll-acc', mq.matches);
      if (!mq.matches) return;
      qsa(HEAD).forEach(function (h) {
        var g = h.parentElement, k = key(g);
        if (!k) return;
        if (Object.prototype.hasOwnProperty.call(state, k)) g.classList.toggle('is-active', state[k]);
        h.setAttribute('role', 'button');
        h.setAttribute('tabindex', '0');
        h.setAttribute('aria-expanded', g.classList.contains('is-active') ? 'true' : 'false');
      });
    }
    function toggle(h) {
      var g = h.parentElement, k = key(g);
      if (!k) return;
      var open = !g.classList.contains('is-active');
      g.classList.toggle('is-active', open);
      state[k] = open;
      h.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function target(e) { return mq.matches && e.target.closest ? e.target.closest(HEAD) : null; }
    d.addEventListener('click', function (e) { var h = target(e); if (h) toggle(h); });
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var h = target(e);
      if (h) { e.preventDefault(); toggle(h); }
    });
    d.addEventListener('ShoptetDOMPageContentLoaded', function () { setTimeout(sync, 0); });
    if (mq.addEventListener) mq.addEventListener('change', sync);
    sync();
  }

  // Levý panel v kategorii lepicí bez posuvníku uvnitř (DS Filters, verze 53). Vejde-li se do okna, drží se 24 px pod horním okrajem
  // (pod zobrazenou hlavičkou šablony 24 px pod ní). Vyšší jede se stránkou a zastaví se, když při posunu dolů dojede jeho konec
  // (24 px nad spodním okrajem okna) a při posunu nahoru jeho začátek. CSS dělá position: sticky, tady se počítá jen top.
  function floatingSidebar() {
    if (!d.body.classList.contains('type-category') || !window.matchMedia) return;
    var el = d.querySelector('aside.sidebar-left .sidebar-inner');
    if (!el) return;
    var mq = window.matchMedia('(min-width: 992px)');
    var GAP = 24, HEADER = 117;
    var top = GAP, lastY = window.pageYOffset, shown = false, raf = 0, ease = 0;
    function headerShown() { var c = d.body.classList; return c.contains('is-header-hidden') && c.contains('is-header-scrolling'); }
    function update() {
      raf = 0;
      var y = window.pageYOffset, dy = y - lastY;
      lastY = y;
      if (!mq.matches) { el.classList.remove('ll-float'); return; }
      el.classList.add('ll-float');
      var sh = headerShown();
      var upper = sh ? HEADER + GAP : GAP;
      // Poloha, kdy je konec panelu 24 px nad spodním okrajem okna. Vejde-li se panel pod horní mez, stojí na ní a nehýbe se;
      // jinak jede mezi touto polohou a horní mezí
      var bottom = window.innerHeight - el.offsetHeight - GAP;
      var lower = bottom >= upper ? upper : bottom;
      // Nahoru nejvýš k horní mezi; když je panel níž (hlavička právě zajela), jen jede se stránkou
      var cap = Math.max(upper, Math.min(top, HEADER + GAP));
      // Dolů nejvýš k dolní mezi; když je panel po sbalení skupiny výš, nechá se a srovná se až posunem nahoru
      var floor = Math.min(lower, top);
      var t = Math.max(floor, Math.min(cap, top - dy));
      // Hlavička se právě ukázala a panel stojí nahoře: sjede pod ni spolu s ní
      if (sh && !shown && top >= GAP - 1 && t < upper) {
        t = upper;
        el.classList.add('ll-float--ease');
        clearTimeout(ease);
        ease = setTimeout(function () { el.classList.remove('ll-float--ease'); }, 460);
      }
      shown = sh;
      top = t;
      el.style.setProperty('--ll-float-top', Math.round(t) + 'px');
    }
    function req() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    if (window.MutationObserver) new MutationObserver(req).observe(d.body, { attributes: true, attributeFilter: ['class'] });
    update();
  }

  // Košík (DS PageCart): kontakt z hlavičky košíku („Potřebujete pomoci?“) jako pomoc dole v panelu se souhrnem.
  // Košík se po změně množství překresluje, proto se pomoc vkládá znovu.
  function cartHelp() {
    if (!d.getElementById('cart-wrapper')) return;
    function tel(n) { var m = n.replace(/\s+/g, '').match(/^(\+\d{3})(\d{3})(\d{3})(\d{3})$/); return m ? m.slice(1).join(' ') : n; }
    function place() {
      var sum = d.querySelector('#cart-wrapper .cart-summary');
      if (!sum || sum.querySelector('.ll-cart-help')) return;
      var src = d.querySelector('.cart-header__contact');
      var mail = src && src.querySelector('a[href^="mailto:"]');
      var phone = src && src.querySelector('a[href^="tel:"]');
      if (!mail && !phone) return;
      var title = src.querySelector('h2, .h4');
      var box = d.createElement('div');
      box.className = 'll-cart-help';
      var t = d.createElement('span');
      t.textContent = title ? title.textContent.trim() : 'Potřebujete pomoci?';
      box.appendChild(t);
      [mail, phone].forEach(function (a) {
        if (!a) return;
        var href = a.getAttribute('href');
        var link = d.createElement('a');
        link.href = href;
        link.textContent = /^tel:/.test(href) ? tel(href.slice(4)) : href.replace(/^mailto:/, '');
        box.appendChild(link);
      });
      sum.appendChild(box);
    }
    // Kopie termínu doručení do souhrnu pod dopravu zdarma (pořadí dá CSS order), originál nad souhrnem CSS schová.
    // Hned v observeru (bez čekání), ať po překreslení košíku termín neproblikne na původním místě.
    function date() {
      var src = d.querySelector('#cart-wrapper .cart-content > .text-center > .delivery-time');
      var wrap = d.querySelector('#cart-wrapper .cart-summary .extras-wrapper');
      if (!src || !wrap) return;
      var cur = wrap.querySelector('.ll-cart-date');
      if (cur && cur.textContent === src.textContent) return;
      var box = d.createElement('div');
      box.className = 'll-cart-date';
      var copy = src.cloneNode(true);
      copy.removeAttribute('data-testid');
      box.appendChild(copy);
      if (cur) wrap.replaceChild(box, cur); else wrap.appendChild(box);
    }
    // Prázdný košík (i po odebrání poslední položky): telefon v kontaktu ve tvaru +420 724 000 360
    function empty() {
      qsa('#cart-wrapper .cart-empty .contact-box a[href^="tel:"]').forEach(function (a) {
        var v = tel(a.getAttribute('href').slice(4));
        if (a.textContent !== v) a.textContent = v;
      });
    }
    empty();
    date();
    place();
    if (!window.MutationObserver) return;
    var t = 0;
    new MutationObserver(function () { date(); clearTimeout(t); t = setTimeout(function () { place(); empty(); }, 50); }).observe(d.body, { childList: true, subtree: true });
  }

  // Kroky objednávky: ZDARMA jako Zdarma (Shoptet píše verzálkami; rekapitulaci po změně dopravy překresluje, proto hned v observeru)
  function zdarma() {
    if (!d.body.classList.contains('ordering-process')) return;
    function run() {
      qsa('.payment-shipping-price, .recapitulation-shipping-billing-info > span, .cart-summary .price, .extra-delivery-price').forEach(function (e) {
        // jen textové uzly: na mobilu šablona vkládá do ceny i logo platby
        for (var n = e.firstChild; n; n = n.nextSibling) {
          if (n.nodeType === 3 && /^\s*ZDARMA\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace('ZDARMA', 'Zdarma');
        }
      });
    }
    run();
    if (window.MutationObserver) new MutationObserver(run).observe(d.body, { childList: true, subtree: true });
  }

  // Použitý kupón v souhrnu košíku: „Slevový kupon č. KÓD - Sleva 10%“ se nevešel na řádek s křížkem.
  // Zkrátit na „Kupón KÓD“ a slevu dát vpravo jako „-10 %“ (DS CartCoupon); původní text zůstane v title.
  function appliedCoupon() {
    if (!d.body.classList.contains('ordering-process')) return;
    function run() {
      qsa('.cart-summary .applied-coupon > strong').forEach(function (s) {
        if (s.getAttribute('data-ll-coupon')) return;
        var box = s.parentNode, inp = box.querySelector('input[name="internalCode"]');
        var txt = s.textContent.replace(/\s+/g, ' ').trim();
        var code = inp && inp.value ? inp.value : (txt.match(/č\.\s*(\S+)/) || [])[1];
        if (!code) return;
        var m = txt.match(/Sleva\s*([\d\s.,]+?)\s*(%|Kč)/i);
        s.setAttribute('data-ll-coupon', '1');
        s.title = txt;
        s.textContent = '';
        var l = d.createElement('span'); l.className = 'll-coupon__label'; l.textContent = 'Kupón ';
        var c = d.createElement('span'); c.className = 'll-coupon__code'; c.textContent = code;
        s.appendChild(l); s.appendChild(c);
        if (m) {
          var v = d.createElement('span'); v.className = 'll-coupon__value';
          v.textContent = '-' + m[1].trim() + ' ' + m[2];
          box.insertBefore(v, s.nextSibling);
        }
      });
    }
    run();
    if (window.MutationObserver) new MutationObserver(run).observe(d.body, { childList: true, subtree: true });
  }

  onReady(cartHelp);
  onReady(appliedCoupon);
  onReady(zdarma);
  onReady(filtersSheet);
  onReady(filtersAccordion);
  onReady(floatingSidebar);
  onReady(homepage);
  onReady(benefits);
  onReady(loyalty);
  deliveryNotice(); // hned, ať panel neposkočí (skript je v patičce, panel už je v HTML)
  onReady(deliveryNotice);
  xmasDelivery(); // hned, ať panel neposkočí
  onReady(xmasDelivery);
  xmasTopBar(); // hned, ať se stránka po načtení neposune
  onReady(xmasTopBar);
  // Prázdné odstavce z editoru (jen &nbsp;) na textových stránkách a v článcích dělají díry: označit a schovat (třída ll-blank v CSS).
  function blankParas() {
    qsa('body.type-page .pageArticleDetail [itemprop="about"] p, body.type-post .news-item-detail .text p').forEach(function (p) {
      if (p.querySelector('img, iframe, video, picture, svg, input, button')) return;
      if (!p.textContent.replace(/[\s\u00a0]+/g, '')) { p.classList.add('ll-blank'); return; }
      // mezera (&nbsp;) na začátku odstavce posouvala oddíly o znak doprava
      var f = p.firstChild;
      while (f && f.nodeType === 3 && !f.nodeValue.replace(/[\s\u00a0]+/g, '')) { var n = f.nextSibling; p.removeChild(f); f = n; }
      if (f && f.nodeType === 3) f.nodeValue = f.nodeValue.replace(/^[\s\u00a0]+/, '');
    });
  }
  onReady(blankParas);
  // Kroužek focusu jen při ovládání klávesnicí. Shoptet po zavření okna košíku nebo přihlášení (po najetí myší) vrací focus
  // na tlačítko a Chrome to bere jako :focus-visible, tlačítko pak zůstalo obtažené. Myš a dotyk drží třídu ll-pointer,
  // klávesy pro pohyb po stránce (Tab, šipky, Enter, mezerník, Esc…) ji odeberou.
  function focusMode() {
    var KEYS = /^(Tab|Arrow|Enter|Escape|Home|End|PageUp|PageDown| $)/;
    var on = function () { root.classList.add('ll-pointer'); };
    on();
    d.addEventListener('pointerdown', on, true);
    d.addEventListener('mousemove', on, { capture: true, passive: true });
    d.addEventListener('keydown', function (e) { if (KEYS.test(e.key)) root.classList.remove('ll-pointer'); }, true);
  }
  focusMode();
  // Texty recenzí vypisuje Shoptet s odřádkováním a mezerami na začátku; se zachovanými řádky (pre-line) by začínaly prázdným řádkem.
  function reviewText() {
    qsa('#ratingsList .vote-content').forEach(function (el) {
      var f = el.firstChild, l = el.lastChild;
      if (f && f.nodeType === 3) f.nodeValue = f.nodeValue.replace(/^\s+/, '');
      if (l && l.nodeType === 3) l.nodeValue = l.nodeValue.replace(/\s+$/, '');
      el.classList.add('ll-pre');
    });
  }
  onReady(reviewText);
  // Přidat hodnocení rozbaluje formulář třídou visible, ale aria-expanded nechává false; srovnáme ho se stavem formuláře.
  function rateFormExpanded() {
    var btn = d.querySelector('[data-testid="buttonAddRating"]'), form = d.getElementById('rate-form');
    if (!btn || !form) return;
    var sync = function () { btn.setAttribute('aria-expanded', form.classList.contains('visible') ? 'true' : 'false'); };
    sync();
    new MutationObserver(sync).observe(form, { attributes: true, attributeFilter: ['class'] });
  }
  onReady(rateFormExpanded);
  // Okno po přidání do košíku: Shoptet dává #colorbox třídu colorbox--order až po doběhnutí animace (asi 250 ms),
  // takže při prvním otevření je chvíli vidět klasické okno uprostřed a až pak se změní na postranní panel. Obsah
  // .advanced-order je v okně hned od otevření: třídu podle něj přidáme dřív, než se okno vykreslí (MutationObserver
  // běží před překreslením). Šablona třídu po zavření nechává, takže jiná okna (galerie, Hlídat cenu) by vypadala jako
  // panel: u jiného obsahu ji odebereme. Prázdné okno (při zavírání) nechává třídu beze změny.
  function orderDrawerEarly() {
    var watch = function (box) {
      var sync = function () {
        var loaded = box.querySelector('#cboxLoadedContent');
        if (!loaded || !loaded.firstElementChild) return;
        box.classList.toggle('colorbox--order', !!loaded.querySelector('.advanced-order'));
      };
      new MutationObserver(sync).observe(box, { childList: true, subtree: true });
      sync();
    };
    var box = d.getElementById('colorbox');
    if (box) { watch(box); return; }
    var wait = new MutationObserver(function () {
      var el = d.getElementById('colorbox');
      if (el) { wait.disconnect(); watch(el); }
    });
    wait.observe(d.body, { childList: true });
  }
  onReady(orderDrawerEarly);
  onReady(function () { if (d.body.classList.contains('type-index') || location.pathname === '/') brands(); });
  onReady(function () {
    ratings();
    // Karty donačtené filtrem, řazením nebo stránkováním
    if (!window.MutationObserver) return;
    var t = 0;
    new MutationObserver(function () { clearTimeout(t); t = setTimeout(ratings, 60); }).observe(d.body, { childList: true, subtree: true });
  });


  // Uvítací sleva 10 % (4. 12. 2026): LeadHub pop-up „Bublina: sleva 10 % na první nákup“ vykresluje teaser
  // (.LEAD_GENERATION) a okno s formulářem přímo do stránky s generovanými třídami. Dáme jim třídy ll-lh*, vzhled podle
  // návrhu je v lederer.css. Teaser LeadHub ukazuje jen neznámým návštěvníkům mimo kroky objednávky. Křížek u teaseru
  // bublinu nezavře, jen ji zmenší na kolečko s dárkem (pamatuje si to localStorage), sleva tak zůstane po ruce.
  // Zavřené okno se vrací rovnou jako kolečko. Patička: dokud je teaser na stránce, newsletter slibuje slevu a e-mail
  // pošle přes formulář LeadHubu, takže kód přijde stejně jako z bubliny.
  var LH_MINI = 'llLhMini';
  function lhMini(v) {
    try {
      if (v === undefined) return localStorage.getItem(LH_MINI) === '1';
      localStorage.setItem(LH_MINI, '1');
    } catch (e) {}
    return false;
  }
  // Zavření okna křížkem: LeadHub si do localStorage zapíše zákaz (bublina by na dalších stránkách zmizela na den,
  // ostatní pop-upy na hodinu). Nově přidané zákazy hned smažeme, bublina pak zůstane jako kolečko.
  function lhUnban() {
    var K = '_lhis_popup', before;
    try { before = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { return; }
    var same = function (a, b) { return JSON.stringify(a || null) === JSON.stringify(b || null); };
    setTimeout(function () {
      try {
        var o = JSON.parse(localStorage.getItem(K) || '{}'), ch = false;
        Object.keys(o).forEach(function (k) {
          ['ban', 'generalBan'].forEach(function (f) {
            if (o[k] && o[k][f] && !same(o[k][f], before[k] && before[k][f])) { delete o[k][f]; ch = true; }
          });
        });
        if (ch) localStorage.setItem(K, JSON.stringify(o));
      } catch (e) {}
    }, 400);
  }
  function lhInput() { return d.querySelector('body > div > div > input[placeholder="Váš e-mail"]'); }
  function welcomeBubble() {
    var host = null, busy = false;
    var tag = function () {
      if (busy) return;
      busy = true;
      var t = d.querySelector('body > div > .LEAD_GENERATION'), inp = lhInput(), p = inp && inp.parentElement;
      var el = t || p;
      if (el) { host = el.parentElement; host.classList.add('ll-lh-host'); }
      if (t && !t.classList.contains('ll-lh--teaser')) {
        t.classList.add('ll-lh', 'll-lh--teaser');
        if (t.children[0]) t.children[0].classList.add('ll-lh__open');
        if (t.children[1]) { t.children[1].classList.add('ll-lh__close'); t.children[1].setAttribute('role', 'button'); t.children[1].setAttribute('aria-label', 'Zmenšit'); }
      }
      if (t) t.classList.toggle('ll-lh--mini', lhMini());
      if (p && !p.classList.contains('ll-lh--panel')) p.classList.add('ll-lh', 'll-lh--panel');
      var open = false;
      if (host) Array.prototype.forEach.call(host.children, function (c) {
        if (c === t) return;
        open = true;
        if (c !== p && !c.classList.contains('ll-lh--done')) c.classList.add('ll-lh', 'll-lh--panel', 'll-lh--done');
      });
      d.body.classList.toggle('ll-lh-open', open);
      busy = false;
    };
    // Křížek u teaseru: místo zavření (LeadHub by bublinu schoval na 3 dny) jen zmenšit na kolečko
    d.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.ll-lh--teaser .ll-lh__close');
      if (c) {
        e.preventDefault();
        e.stopImmediatePropagation();
        lhMini(true);
        c.parentNode.classList.add('ll-lh--mini');
        return;
      }
      var x = e.target.closest && e.target.closest('.ll-lh--panel > span:first-child');
      if (x && !x.parentNode.classList.contains('ll-lh--done')) { lhMini(true); lhUnban(); }
    }, true);
    tag();
    if (window.MutationObserver) new MutationObserver(tag).observe(d.body, { childList: true, subtree: true });
  }
  onReady(welcomeBubble);
  // Patička: newsletter se slevou jen pro návštěvníky, kterým LeadHub ukazuje bublinu (neznámí); ostatním zůstává
  // obyčejný formulář Shoptetu. E-mail se vyplní do okna LeadHubu a odešle se jeho tlačítkem.
  function lhSend(email, done) {
    var tries = 0;
    var fill = function () {
      var inp = lhInput(), btn = inp && inp.parentElement.querySelector('button');
      if (!btn) return false;
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, email);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      setTimeout(function () { btn.click(); done(true); }, 60);
      return true;
    };
    if (fill()) return;
    var open = d.querySelector('.ll-lh--teaser .ll-lh__open');
    if (!open) return done(false);
    open.click();
    var iv = setInterval(function () {
      if (fill()) clearInterval(iv);
      else if (++tries > 40) { clearInterval(iv); done(false); }
    }, 50);
  }
  function welcomeFooter() {
    var box = d.querySelector('#footer .custom-footer__newsletter'), form = box && box.querySelector('form');
    if (!form) return;
    var orig = null;
    var sync = function () {
      var on = !!d.querySelector('.ll-lh--teaser, .ll-lh--panel:not(.ll-lh--done)');
      if (on === box.classList.contains('ll-lh-footer')) return;
      var h = box.querySelector('.pageElement__heading span'), p = box.querySelector('.accordion__content > p'), b = form.querySelector('button[type="submit"]');
      if (!orig) orig = { h: h && h.textContent, p: p && p.textContent, b: b && b.textContent };
      box.classList.toggle('ll-lh-footer', on);
      if (h) h.textContent = on ? 'Odebírejte novinky a získejte 10 % na první nákup' : orig.h;
      if (p) p.textContent = on ? 'Kód vám pošleme e-mailem hned po přihlášení. Pak už jen akce a tipy na péči o vlasy.' : orig.p;
      if (b) b.textContent = on ? 'Poslat slevu' : orig.b;
    };
    d.addEventListener('submit', function (e) {
      if (e.target !== form || !box.classList.contains('ll-lh-footer')) return;
      var email = form.querySelector('input[name="email"]');
      if (!email || !email.value || !email.checkValidity()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      lhSend(email.value.trim(), function (ok) {
        if (!ok) { form.submit(); return; }
        var msg = d.createElement('p');
        msg.className = 'll-lh-footer__done';
        msg.textContent = 'Hotovo. Kód je na cestě do vaší schránky, v košíku ho zadejte do pole Slevový kupón.';
        form.parentNode.replaceChild(msg, form);
      });
    }, true);
    sync();
    if (window.MutationObserver) new MutationObserver(sync).observe(d.body, { childList: true, subtree: true });
  }
  onReady(welcomeFooter);
})();
