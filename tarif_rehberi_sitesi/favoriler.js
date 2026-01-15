//Tarayıcının hafızasına (localStorage) gidip "favoriler" isimli kutuyu getirir.
//eğer böyle bir kutu yoksa sondaki || [] sayesinde de yeni oluşturur ve içi boş bir liste gibi davranır.
//Hafızadaki veriler yazı (string) formatındadır.JSON.parse bunu tekrar bir JavaScript listesine çevirir.
const getFavs = () => JSON.parse(localStorage.getItem("favoriler")) || [];


// Fonksiyon window objesine bağlandığı için fonksiyona her yerden ulaşılabilir.
window.favoriToggle = function(id) {
    if (!localStorage.getItem("kullaniciIsmi")) {
        alert("Tarifleri favorilere eklemek için lütfen giriş yapın!");
        window.location.href = "giris.html";
        return; 
    }
    let favoriler = getFavs();
    const index = favoriler.indexOf(id);
    //indexOf(id):"Bu tarif listede kaçıncı sırada?" diye sorar.Eğer tarif listede yoksa sonuç -1 döner.

    if (index > -1) {
        favoriler.splice(index, 1); //splice zaten favlarda olan bir şeyi kaldırırken çalışır sondaki 1 de verilen indexten itibaren kaç tane tarif silinsinin cevabı(zaten sadece o tarif silineceği için 1 yazılmalı)
        console.log("Çıkarıldı:", id);
    } else {
        favoriler.push(id); //favoriler listesine eklemek için
        console.log("Eklendi:", id);
    }

    localStorage.setItem("favoriler", JSON.stringify(favoriler));
    //setItem:Güncel listeyi tekrar "yazı" haline getirir.
    
    location.reload(); 
    //Sayfayı yeniler. Böylece hem butonun rengi değişir hem de favoriler sayfası güncellenir.
};

// Favoriler sayfasında tarifleri gösteren fonksiyon
//bu kısım sadece favoriler.htmldeyken çalışıyo
window.favorileriGoster = function() {
    const alan = document.getElementById("favoriler-container-id");
    if (!alan) return; //eğer bu id yoksa(favoriler-container-id) yani başka sayfadaysak fonk çalışmaz.

    alan.innerHTML = "";
    const favoriIdler = getFavs();
    
    // data.js'deki 'tarifler' dizisinden sadece favori olanları seçer
    const favoriTarifler = tarifler.filter(t => favoriIdler.includes(t.id));
    //filter tarifler listesini tek tek dolaşır
    //t dolaşırken o anki bulunan tek bir tarif kartını temsil eder
    //eğer t'de tutulan tarifin idsi favoriIdler listesinde var includes True döner
    //yoksa False döner filter da dönüte göre o tarifi ekler veya siler 

    if (favoriTarifler.length === 0) {
        alan.innerHTML = "<p class='bos-liste-mesaji'>Favori listeniz henüz boş.</p>";
        return;
    }

    favoriTarifler.forEach(tarif => {
        const div = document.createElement("div");
        div.className = "tarif-kutu-sınıf";
        div.innerHTML = `
            <img src="${tarif.gorsel}" class="tarif-gorseli-sınıf">
            <div class="tarif-bilgi-sınıfı">
                <h3>${tarif.ad}</h3>
                <button class="favori-btn aktif" onclick="favoriToggle(${tarif.id})">❤️ Kaldır</button>
                <a href="detay.html?id=${tarif.id}" class="detay-goster-butonu">Tarifi Gör</a>
            </div>
        `;
        alan.appendChild(div); //tarifler listesinde sıraya göre favlar listesine tarif ekler
    });
};

// Sayfa yüklenince favorileri göster fonksiyonunu çalıştırır
document.addEventListener("DOMContentLoaded", favorileriGoster);
//DOMContentLoaded tüm html sayfası okunana kadar hata dönmeden tüm etiketleri okumayı sağlar