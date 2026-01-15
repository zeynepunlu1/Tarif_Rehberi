document.addEventListener("DOMContentLoaded", function() { //DOMContentLoaded bu HTML sayfasındaki tüm yazılar ve butonlar yüklenene kadar bekleyip her şey hazır olduğunda içindeki kodları çalıştırmasını sağlar
    const isim = localStorage.getItem("kullaniciIsmi"); //hafızadaki girilmiş kullanıcı ismi getItem ile alınır(kullaniciIsmi giris.jsde oluşturulmuştu)
    const favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];
    //tarayıcı hafızasına gidip favorilere bakar ama hafıza verileri sadece string olarak saklayabildiğinden js bunun eleman sayısını ölçemez.".parse bu stringin bir listeye çevrilmesini sağlar."

    if (isim) { //giriş yapıldıysa
        document.getElementById("kullaniciSelamlama").innerText = isim; //profil.htmlde oluşturulan kullaniciSelamlamanın içine geröek kullanıcı adı yazılır
    } else { //giriş yapılmadıysa giris yap/kaydol sayfasına yönlendirir.
        window.location.href = "giris.html";
    }

    
    const favSayisiEl = document.getElementById("favSayisi");
    if (favSayisiEl) { //bu idli değişkenin varlığı kontrol edilir.Yanlışlıkla değişirse tüm sayfanın çökmesi engellenmiş olur
        favSayisiEl.innerText = favoriler.length; //.lenght sayesinde listenin uzunluğu ölçülür ve fav sayisi elementinin içine bu değer yazılmış olur
    }

    // Çıkış Butonu
    document.getElementById("cikisButonu").addEventListener("click", function() {
        localStorage.removeItem("kullaniciIsmi"); //cikisButonuna tıklandığında hafızadaki kullanıcı adı silinir
        alert("Başarıyla çıkış yapıldı!");
        window.location.href = "index.html"; //ve kullanıcı geri anasayfaya yönlendirilir
    });
});