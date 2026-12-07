const DEPO_ANAHTARI="pinboard_pinler";

function pinleriGetir() {
    const kayitli=localStorage.getItem(DEPO_ANAHTARI);
    if (!kayitli) {
        return [];
    }
    return JSON.parse(kayitli);
}
function pinleriKaydet(pinler) { 
    try {
        localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(pinler));
        return true;
    } catch (hata) {
        alert("Kayıt başarısız: tarayıcı depolama alanı dolu olabilir. Daha küçük bir görsel dene veya eski pinleri sil.");
        return false;
    }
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
    return pinleriKaydet(pinler);
    }
function kartlariCiz(hedefId){
    const kapsayici=document.getElementById(hedefId);
    if (!kapsayici) return;

    const pinler=pinleriGetir();
    kapsayici.innerHTML="";

    pinler.forEach(function(pin){
    const kart=document.createElement("div");
    kart.className ="kart";
    kart.innerHTML = `
            <img src="${pin.gorsel}" alt="${pin.baslik}" onerror="this.src='https://via.placeholder.com/150?text=G%C3%B6rsel+Bulunamad%C4%B1';">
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
    const liste = document.getElementById("pano-sec-liste");
    if (!liste || !panoAdi) return;

    const varMi = Array.from(liste.querySelectorAll("li")).some(function (li) {
        return li.getAttribute("data-value").toLowerCase() === panoAdi.toLowerCase();
    });
    if (varMi) return;

    const yeniLi = document.createElement("li");
    yeniLi.setAttribute("data-value", panoAdi);
    yeniLi.textContent = panoAdi;

    const yeniPanoSecenegi = liste.querySelector('li[data-value="yeni"]');
    liste.insertBefore(yeniLi, yeniPanoSecenegi);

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

const ozelSelect = document.getElementById("pano-ozel-select");
const panoSecButon = document.getElementById("pano-sec-buton");
const panoSecListe = document.getElementById("pano-sec-liste");

if (ozelSelect && panoSecButon && panoSecListe && panoSec) {
    panoSecButon.addEventListener("click", function () {
        ozelSelect.classList.toggle("acik");
    });

    panoSecListe.addEventListener("click", function (olay) {
    const item = olay.target.closest("li");
    if (!item) return;

    const deger = item.getAttribute("data-value");
    panoSec.value = deger;
    ozelSelect.querySelector(".secili-metin").textContent = item.textContent;

    panoSecListe.querySelectorAll("li").forEach(function (li) {
        li.classList.remove("secili");
    });
    item.classList.add("secili");

    ozelSelect.classList.remove("acik");
    panoSec.dispatchEvent(new Event("change"));
});

    document.addEventListener("click", function (olay) {
        if (!ozelSelect.contains(olay.target)) {
            ozelSelect.classList.remove("acik");
        }
    });
}
function dosyayiVeriyeCevir(dosya) {
    return new Promise(function (resolve, reject) {
        const okuyucu = new FileReader();
        okuyucu.onerror = function () { reject(okuyucu.error); };
        okuyucu.onload = function () {
            const resim = new Image();
            resim.onerror = function () { reject(new Error("Görsel okunamadı")); };
            resim.onload = function () {
                const maksGenislik = 600;
                const oran = Math.min(1, maksGenislik / resim.width);
                const tuval = document.createElement("canvas");
                tuval.width = resim.width * oran;
                tuval.height = resim.height * oran;
                tuval.getContext("2d").drawImage(resim, 0, 0, tuval.width, tuval.height);
                resolve(tuval.toDataURL("image/jpeg", 0.7));
            };
            resim.src = okuyucu.result;
        };
        okuyucu.readAsDataURL(dosya);
    });
}
const pinFormu = document.getElementById("pin-form");

if (pinFormu) {
   pinFormu.addEventListener("submit", async function (olay) {
        olay.preventDefault();

        const baslikKutusu = document.getElementById("baslik");
        const dosyaKutusu = document.getElementById("gorsel-dosya");
        const yeniPanoKutusu = document.getElementById("pano");

        const baslik = baslikKutusu ? baslikKutusu.value.trim() : "";
        const seciliDosya = dosyaKutusu && dosyaKutusu.files ? dosyaKutusu.files[0] : null;

        let pano = "Genel";
        if (panoSec && panoSec.value === "yeni") {
            pano = yeniPanoKutusu && yeniPanoKutusu.value.trim() !== ""
                ? yeniPanoKutusu.value.trim()
                : "Genel";
        } else if (panoSec && panoSec.value) {
            pano = panoSec.value;
        }

        if (!baslik) {
            alert("Lütfen bir pin başlığı gir!");
            if (baslikKutusu) baslikKutusu.focus();
            return;
        }

        if (!seciliDosya) {
            alert("Lütfen bilgisayardan bir görsel seç!");
            return;
        }

        const gorselVerisi =  await dosyayiVeriyeCevir(seciliDosya)


        const basarili = pinEkle(baslik, pano, gorselVerisi);
        if (!basarili) return;
        kartlariCiz("eklenen-pinler");

        pinFormu.reset();
        if (panoSec) {
            panoSec.value = "genel";
        }
        if (ozelSelect) {
            const seciliMetin = ozelSelect.querySelector(".secili-metin");
            if (seciliMetin) seciliMetin.textContent = "Genel";
            ozelSelect.querySelectorAll("li").forEach(function (li) {
                li.classList.toggle("secili", li.getAttribute("data-value") === "genel");
            });
        }
        if (yeniPanoAlani) {
            yeniPanoAlani.style.display = "none";
        }
    });
    
}
kartlariCiz("eklenen-pinler");