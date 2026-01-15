document.addEventListener("DOMContentLoaded", function() { //HTML yüklenmeden JavaScript çalışmasın diye
    const tablar = document.querySelectorAll(".tablar .tab");
    //burda querySelectorAll sekmeleri dizi şeklinde alır.
    //tablar[0] → Giriş sekmesi
    //tablar[1] → Kaydol sekmesi
    const formlar = document.querySelectorAll(".form");

    tablar.forEach(tab => {
        tab.addEventListener("click", function() {
            // sekmeleri aktif/pasif yap
            tablar.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            // formları göster/gizle
            formlar.forEach(f => f.classList.remove("aktif"));
            const hedef = document.getElementById(this.dataset.target); //this.dataset.target = tıklanan butonda (this) bulunan
                                                                        // data-target değerini
                                                                        //oku demek. 
                                                                        //dataset de htmlde data ile başlayan bilgileri jsde okumaya yarar.
                                                                        //jsde otomatik olarak data-target  dataset.target a çevrilir.
            hedef.classList.add("aktif"); //classList jsde sınıf ekleme özelliği
        });                               //cssde örneğin .tablar .tab.active olarak kullandım
    });

    // Giriş ve Kaydol alertleri
    document.getElementById("girisFormu").addEventListener("submit", function(e) {
        e.preventDefault(); //e.preventDefault() formun sayfayı yenilemesini engeller,sadece mesaj gösterir.

        const kullaniciAdi = document.getElementById("kullanici").value; //giris.htmldeki "kullanici" değişkenine gider içindeki değeri alır ve kullaniciAdi değişkenine o değeri atar
        
        //tarayıcı hafızasına(LocalStorage) kaydeder
        localStorage.setItem("kullaniciIsmi", kullaniciAdi);
        
        alert("Hoş geldiniz " + kullaniciAdi + "! Giriş başarılı.");
        
        //profil sayfasına yönlendirir
        window.location.href = "profil.html"; 
    });

    document.getElementById("kaydolFormu").addEventListener("submit", function(e) {
        e.preventDefault();
        const yeniKullanici = document.getElementById("yeniKullanici").value;
        
        localStorage.setItem("kullaniciIsmi", yeniKullanici);
        
        alert("Kaydınız başarıyla oluşturuldu! Profilinize yönlendiriliyorsunuz.");
        
        window.location.href = "profil.html";
    });

    document.getElementById("sifreUnuttum").addEventListener("click", function(e) {
        e.preventDefault();
        alert("Mailinize yeni şifre gönderildi. Lütfen onaylayın.");
    });
});