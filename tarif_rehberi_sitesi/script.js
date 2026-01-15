//profil ve giriş kontrolü başlangıç
document.addEventListener("DOMContentLoaded", function() {
    const kullaniciIsmi = localStorage.getItem("kullaniciIsmi"); //giriş yaparken kullanıcı adını localStorage'e kaydettik bu satırda içeride kullaniciIsmi etiketiyle saklanan bir veri var mı kontrolü yapılıyo.Eğer varsa daha önce giriş yapıldığı bilgisine ulaşmış oluyoruz.
    const girisLink = document.getElementById("girisLink"); //eğer giriş yapıldıysa giriş yap menüsünün adını değiştirebilmek için bir nesne oluşturuyoruz

    if (kullaniciIsmi && girisLink) { //hafızada bir isim varsa ve sayfada idsi girisLink olan bir ifade bulunduysa
        //linkin içini ikon ve isimle değiştir
        girisLink.innerHTML = `<i class="fa-solid fa-user"></i> ${kullaniciIsmi}`;
        girisLink.setAttribute("href", "profil.html"); //Linkin gittiği adresi değiştirir
        //setAttribute JS'de bir HTML etiketinin bir özelliğini (attribute) değiştirmek veya yeni bir özellik eklemek için kullanılan bir komuttur
    }

    //giris yapılmadan favoriler veya tarif öner sayfasına gitmeye çalışılırsa
    const suAnkiSayfa = window.location.pathname; //.pathname tarayıcının o an hangi sayfada olduğunu anlamamızı sağlayan bir adres okuyucudur
    if (!kullaniciIsmi && (suAnkiSayfa.includes("favoriler.html") || suAnkiSayfa.includes("tarif_oner.html"))) { //hafızada kullanıcı ismi yoksa yani giriş yapılmamışsa ve o anki sayfa favoriler ya da tarif_öner sayfasıysa
        alert("Bu özelliği kullanmak için önce giriş yapmalısınız!"); 
        window.location.href = "giris.html"; //giriş yap/kaydol sayfasına atar ve alert ile uyarı vermemizi sağlar
    }
});
//profil ve giriş kontrolü bitiş


// Alt kategorileri açıp kapatan fonksiyon
function toggleAlt(id) {
  const alt = document.getElementById(id);     
  const icon = alt.previousElementSibling;      // Üçgen ikonunu(bir önceki kardeş)

  if (alt.style.display === "flex") {          // Eğer alt kategori zaten açıksa
    alt.style.display = "none";                // Kapat
    icon.style.transform = "rotate(0deg)";     // Üçgen ikon eski konumuna dönsün
  } else {                                     // Eğer alt kategori kapalıysa
    alt.style.display = "flex";                // Aç
    icon.style.transform = "rotate(90deg)";    // Üçgen sağdan aşağı döner
  }
}




//JavaScript, HTML sayfasını görmez. 
//Sayfadaki her şeyi bir yapı (Ağaç yapısı gibi, buna DOM - Document Object Model denir) olarak algılar.
//Bir şeyi değiştirmek istiyorsak, önce o nesneyi id veya class kullanarak bulup seçmeliyiz.
//getElementById ve querySelectorAll fonksiyonları bu görevi yapar.
//Aralarındaki fark getElementById sadece Idye göre seçebiliyo
//querySelectorAll ise CSS seçicilerini kullanıyo .sınıf, id, etiket gibi
//ve getElementById kullanıyosam seçtiğim eleman tek olmalı 
//ama querySelectorAll kullanıyorsam tek bir eleman veya birden fazla eleman seçebiliyo.


const tarifBaslik=document.getElementById("tarif-başlık-id");
const tarifKutuContainer=document.getElementById("tarif-kutu-container-id");
const kategoriButonlari=document.querySelectorAll(".kategori-butonu")



//Veri Filtreleme Fonksiyonu
//Bu fonksiyonun temel amacı, kullanıcının tıkladığı kategoriye (örneğin "Balık Yemekleri") uygun olan tarifleri,
//tüm tarifler listesinden ayıklamak ve geriye sadece o kategoriye ait tarifleri içeren yeni bir liste göndermektir.
 
function tarifleriFiltrele(secilenKategori) {
    const filtrelenmisListe = []; //Filtrelenen tarifler buraya eklenecek.

    for (let i = 0; i < tarifler.length; i++) {
        const oAnkiTarif = tarifler[i];

        if (oAnkiTarif.altKategori === secilenKategori) {
            filtrelenmisListe.push(oAnkiTarif);
        }
    }
    return filtrelenmisListe;
}




 //Filtrelenmiş tarif listesini alır, her tarif için bir kart oluşturur ve 
 //tarifKutuContainer içine ekler.
function tarifleriEkranaYerlestir(filtrelenmisTarifler, baslikMetni) {
    
    tarifKutuContainer.innerHTML = ""; //yeni kategori seçildiğinde eskileri silmek için
    
    tarifBaslik.textContent = baslikMetni;
    tarifBaslik.style.display = "block"; //style.csste başlangıçta #tarif-başlık-id display:none block görünür yapıyo

    if (filtrelenmisTarifler.length === 0) {
        tarifKutuContainer.innerHTML = "<p>Henüz " + baslikMetni.toLowerCase() + " kategorisinde tarif bulunmamaktadır.</p>";
        //eğer liste boşsa daha önceden içine tarifleri yazmak için oluşturulan
        //kapsayıcı alana tarif bulunmadığı bilgisi yazdırmak için
        //toLowerCase fonksiyonu tüm harfleri küçük yapar.
        return; // Fonksiyondan çık
    }

    //her bir tarif için HTML kartı oluşturulur
    filtrelenmisTarifler.forEach(tarif => {
        const favlar = JSON.parse(localStorage.getItem("favoriler")) || [];
        const isFav = favlar.includes(tarif.id);
        const tarifKutu = document.createElement('div');
        tarifKutu.classList.add('tarif-kutu-sınıf'); //tarif-kutu-sınıfın tüm css özelliklerini tarifKutuya da eklemek için


        //// Eğer tarifin beslenme bilgisi varsa ve "hepsi" değilse bir HTML parçası oluştur
        let beslenmeHtml = "";
        if (tarif.beslenme && tarif.beslenme !== "hepsi") {
            beslenmeHtml = `<p class="beslenme-etiket">Beslenme: ${tarif.beslenme.toUpperCase()}</p>`;
        }


        tarifKutu.innerHTML = `
            <img src="${tarif.gorsel}" alt="${tarif.ad}" class="tarif-gorseli-sınıf">
            <div class="tarif-bilgi-sınıfı">
                <h3>${tarif.ad}</h3>
                <p>Süre: ${tarif.yapilisSuresi}</p>
                <p>Zorluk: ${tarif.zorlukSeviyesi}</p>
                ${beslenmeHtml}
                <button class="favori-btn ${isFav ? 'aktif' : ''}" onclick="favoriToggle(${tarif.id})">
            ${isFav ? '❤️ Favorilerde' : '⭐ Favorilere Ekle'}
        </button>
                <a href="detay.html?id=${tarif.id}" class="detay-goster-butonu">Tarifi Gör</a>
            </div>
        `; //tariflerin URL'si oluşturuldu
        
        tarifKutuContainer.appendChild(tarifKutu); // Oluşturulan tarif kutu kartı ana kapsayıcıya eklendi
    });
}


kategoriButonlari.forEach(buton => {
    
    buton.addEventListener('click', function() {

        const secilenKategori = this.textContent; //this.textContent o anki tıklanan kategori demek yani hangisine basarsam secilenKategori değişkenim o oluyo
        const baslikMetni = this.textContent + " Tarifleri"; 
        const filtrelenmisler = tarifleriFiltrele(secilenKategori);
        tarifleriEkranaYerlestir(filtrelenmisler, baslikMetni);
    });
});




//iletişim başlangıç
const form = document.getElementById("iletisim-formu");

form.addEventListener("submit", function(e) { //kullanıcı gönder butonuna bastığında bu fonksiyon devreye giriyo
    if (!form.checkValidity()) { //eğer form girdilerinde bir hata varsa
        form.reportValidity(); //Lütfen bu alanı doldurun” 
                              //“Lütfen geçerli bir e-posta girin” gibi uyarıları tarayıcı kendisi çıkarır.
        return;
    }

    e.preventDefault(); //Formun gerçekten gönderilmesini engeller.
                        //Sayfa yenilenmez, başka yere gitmez.
    alert("Mesajınız başarıyla gönderildi!");
    form.reset(); //Formdaki tüm yazıları temizler.
});

//iletişim bitiş



//arama kutusu ve beslenme çeşitleri için filtreleme başlangıç
function akilliFiltrele() {
    //kullanıcının girdiği arama metni ya da seçtiği beslenme türünü alıp toLowerCase ile alınan girdileri küçük harflere dönüştür
    //tarifteki bilgilere de aynı işlemler uygulandı ki karşılaştırma işlemi sağlıklı olsun,harf duyarlılığı kalkmış olsun
    const aramaMetni = document.getElementById("arama-kutusu").value.toLowerCase();
    const secilenBeslenme = document.getElementById("beslenme-secici").value.toLowerCase();

    const filtrelenmisler = tarifler.filter(tarif => {
        const beslenmeUygun = (secilenBeslenme === "hepsi" || (tarif.beslenme && tarif.beslenme.toLowerCase() === secilenBeslenme)); //beslenme türü hepsiyse bu kural direkt atlanır değilse(veya işareti)bir beslenme türü varsa bunu küçük harflere dönüştür ve bu tarifi filtrelenmişler listesine at

        //kullanıcı tarifin adını mı girmiş kontrolü
        const isimEslesti = tarif.ad.toLowerCase().includes(aramaMetni);
        
        // malzeme kontrolü(malzemeler dizisindeki herhangi bir eleman arama metnini içeriyor mu?)
        const malzemeEslesti = tarif.malzemeler.some(malzeme => //some metodu tarifin içindeki malzemeler listesini tek tek gezer 
            malzeme.toLowerCase().includes(aramaMetni) //eğer malzemedeki harfleri aramaMetnindeki harfler içeriyorsa includes true döner,some durur ve malzemeEslesti değişkenini true yapar
        );

        return beslenmeUygun && (isimEslesti || malzemeEslesti); //burdaki değişkenlerin değerine göre tarifler döndürülür
    });

    const baslik = aramaMetni ? `"${aramaMetni}" İçin Sonuçlar` : "Filtrelenmiş Tarifler";
    tarifleriEkranaYerlestir(filtrelenmisler, baslik);
}//aramaMetni ? arama kısmının dolu olup olmadığını sorar doluysa kullanıcı ne yazdıysa,diyelim ki x x için sonuçlar şeklinde başlık atılır,boşsa sadece beslenme türü seçmiş demektir ve "Filtrelenmiş Tarifler" başlığı atılır
//arama kutusu ve beslenme çeşitleri için filtreleme bitiş