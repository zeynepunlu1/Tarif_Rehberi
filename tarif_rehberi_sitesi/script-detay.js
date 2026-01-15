const urlParams = new URLSearchParams(window.location.search); //window.location tarayıcıdaki mevcut sayfanın URL’si ile ilgili bilgileri verir.
//URL'de ? var ise ?'den sonraki kısma query string denir.
//URL oluştururken script.js'de ?'den sonraki kısım idyi verecek şekilde oluşturdum.
//.search ? ve ondan sonraki kısmı almamızı(örnek:?id=5) sağlar.
//URLSearchParams da bir sınıf gibi düşünülebilir new ile o sınıftan yeni bir nesne oluşturuyorum.
//URLSearchParams anahtar-değer çifti olarak ayırır.(örnek:?id=5 ise anahtar "id" değeri ise 5
const idMetin = urlParams.get('id'); 
//getle anahtar olan id'nin değeri alınır.
let secilenId; 
if (idMetin) { //eğer id boş değilse 
    secilenId = parseInt(idMetin); //getle alınan değer string ifade olduğu için parseIntle integera çevirilir.
}
else { //eğer id boşsa
    secilenId = 0; 
}

// HTML'de tarifi göstereceğimiz ana alanı seçme 
const detayAlani = document.getElementById('tarif-detay-alani');


function tarifiGoster() {
    // Geçersiz ID kontrolü
    if (secilenId==0 || isNaN(secilenId)) { //yukarda idnin boş olması durumunda secilenId=0 yapılmıştı
        // 2. kontrol de idnin sayıya çevrilememe durumu NaN=not a number
        detayAlani.innerHTML = '<h1 class="hata-mesaji-basligi">Hata! Geçersiz tarif ID\'si.</h1>';
        return; //fonksiyondan çık
    }
    
    let tarif = null; //const değiştirelemez verileri tanımlarken let ise değişebilir 

    for (let i = 0; i < tarifler.length; i++) {
        if (tarifler[i].id === secilenId) {
            tarif = tarifler[i]; 
            break; 
        }
    }

    if (!tarif) { // Tarif bulunamadıysa
        detayAlani.innerHTML = '<h1 class="hata-mesaji-basligi">Hata! Seçilen tarif verisi bulunamadı.</h1>';
        return;
    }
    

    let malzemelerListesi = ''; 
    for (let i = 0; i < tarif.malzemeler.length; i++) {
        // Her malzemeyi al ve <li> etiketi ekleyerek metin ekle
        malzemelerListesi += '<li>' + tarif.malzemeler[i] + '</li>';
        //<li> (Liste Öğesi) etiketinin temel görevi, içeriği altındaki 
        //diğer içeriklerden ayırıp blok haline getirmektir.
        //<ul> ise listenin başlangıcı ve sonunu belirler.
        //Ayrıca tarayıcıya "Bu listedeki her bir maddeye bir madde işareti koy" emrini verir.
    }
    
    
    let adimlarListesi = ''; 
    for (let i = 0; i < tarif.yapilisAdimlari.length; i++) {
        let adimNo = i + 1;
        adimlarListesi += '<li>' + tarif.yapilisAdimlari[i] + '</li>';
    }

    let beslenmeRozeti = '';
    if (tarif.beslenme && tarif.beslenme !== 'hepsi') {
    beslenmeRozeti = ` | <span>Beslenme: <span class="deger-vurgu">${tarif.beslenme.toUpperCase()}</span></span>`;
    }
    //beslenme rozeti diğerleri gibi span içine eklenmedi çünkü her yemek bir beslenme türünde olmak zorunda değil
    //Bu komut, o kutunun içindeki mevcut her şeyi siler ve ters tırnaklar (Template Literal) içindeki yeni HTML metniyle değiştirir.
    detayAlani.innerHTML = `
    <article class="tarif-detay">
        <h1 class="detay-baslik">${tarif.ad}</h1>
        
    <div class="tarif-meta">
        <span>Zorluk: <span class="deger-vurgu">${tarif.zorlukSeviyesi}</span></span> | 
        <span>Süre: <span class="deger-vurgu">${tarif.yapilisSuresi}</span></span>
        ${beslenmeRozeti} 
    </div>
        <img src="${tarif.gorsel}" alt="${tarif.ad}" class="detay-gorsel">
        
        <section class="tarif-bolum">
            <h2>Gerekli Malzemeler</h2>
            <ul class="malzeme-listesi">${malzemelerListesi}</ul>
        </section>
        
        <section class="tarif-bolum">
            <h2>Yapılış Adımları</h2>
            <ol class="adim-listesi">${adimlarListesi}</ol>
        </section>
        
        <a href="tarifler.html" class="geri-don-butonu">← Tüm Tariflere Geri Dön</a>
    </article>
`;
}//article kendi başına anlam ifade eden bir içerik parçasını sarmalamak için.Örnek:tarif

// Sayfa yüklendiğinde fonksiyonu çalıştırır
window.onload = tarifiGoster;