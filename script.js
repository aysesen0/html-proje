const DEPO_ANAHTARI="pinboard_pinler";

function pinleriGetir() {
    const kayitli=localStorage.getItem(DEPO_ANAHTARI);
    if (!kayitli) {
        return [];
    }
    return JSON.parse(kayitli);
}
function pinleriKaydet(pinler) { 
    const yazi=JSON.stringify(pinler);
    localStorage.setItem(DEPO_ANAHTARI,yazi);
}
function pinEkle(baslik,pano,link) {
    secenegePanoEkle(pano);
    const pinler=pinleriGetir();
    const yeniPin={
       id:Date.now(),
       baslik:baslik.trim(),
       pano:pano.trim() || "Genel",
       gorsel:link.trim()
     };
    pinler.unshift(yeniPin);
    pinleriKaydet(pinler);
    };
function kartlariCiz(hedefId){
    const kapsayici=document.getElementById(hedefId);
    if (!kapsayici) return;

    const pinler=pinleriGetir();
    kapsayici.innerHTML="";

    pinler.forEach(function(pin){
    const kart=document.createElement("div");
    kart.className ="kart";
    kart.innerHTML = `
            <img src="${pin.gorsel}" alt="${pin.baslik}">
            <p class="kart-baslik">${pin.baslik}</p>
            <span class="kart-pano">${pin.pano}</span>
            <button type="button" class="sil-btn">Sil</button>
        `;

        const silBtn=kart.querySelector(".sil-btn");
        silBtn.addEventListener("click",function(){
            pinSil(pin.id);
            kartlariCiz(hedefId);
        });

        kapsayici.appendChild(kart);
    });
    }

const panoSec = document.getElementById("pano-sec");
const yeniPanoAlani = document.getElementById("yeni-pano-alani");

if (panoSec && yeniPanoAlani) {
    panoSec.addEventListener("change", function () {
        if (panoSec.value === "yeni") {
            yeniPanoAlani.style.display = "flex";
            yeniPanoAlani.style.flexDirection = "column";
        } else {
            yeniPanoAlani.style.display = "none";
        }
    });
}


function pinSil(id) {
    const pinler = pinleriGetir();
    const kalanPinler = pinler.filter(function (pin) {
        return pin.id !== id;
    });
    pinleriKaydet(kalanPinler);
}
function secenegePanoEkle(panoAdi) {
    const panoSec = document.getElementById("pano-sec");
    if (!panoSec || !panoAdi) return;

    
    const varMi = Array.from(panoSec.options).some(
        (secenek) => secenek.value.toLowerCase() === panoAdi.toLowerCase()
    );
    if (varMi) return;

    const yeniSecenek = document.createElement("option");
    yeniSecenek.value = panoAdi;
    yeniSecenek.textContent = panoAdi;

    
    const yeniPanoSecenegi = panoSec.querySelector('option[value="yeni"]');
    panoSec.insertBefore(yeniSecenek, yeniPanoSecenegi);
}
function kayitliPanolarıYukle() {
    const pinler = pinleriGetir();
    pinler.forEach(function (pin) {
        if (pin.pano && pin.pano.toLowerCase() !== "genel") {
            secenegePanoEkle(pin.pano);
        }
    });
}

kayitliPanolarıYukle();