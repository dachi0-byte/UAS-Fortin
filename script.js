// =====================================
// GlowSkin Skincare
// Tracking Jumlah Klik Iklan
// =====================================

// Variabel untuk menyimpan jumlah klik
let jumlahKlik = 0;

// Mengambil elemen HTML
const tracking = document.getElementById("tracking");
const tombol = document.querySelector("button");
const footer = document.querySelector(".footer");

// =====================================
// Fungsi Saat Tombol Diklik
// =====================================

function klikIklan() {

    // Menambah jumlah klik
    jumlahKlik++;

    // Menampilkan jumlah klik
    tracking.textContent = jumlahKlik;

    // Efek animasi pada angka klik
    tracking.style.transform = "scale(1.2)";
    tracking.style.backgroundColor = "#C2185B";
    tracking.style.transition = "0.3s ease";

    setTimeout(function () {

        tracking.style.transform = "scale(1)";
        tracking.style.backgroundColor = "#E91E63";

    }, 300);

    // Menampilkan pesan
    alert(
        "✨ Terima kasih telah memilih GlowSkin Skincare.\n\n" +
        "Jumlah Klik : " + jumlahKlik
    );

    // Menampilkan jumlah klik di Console
    console.log("Jumlah Klik :", jumlahKlik);

    // Redirect setelah 1 detik
    setTimeout(function () {

        window.location.href = "https://www.tokopedia.com/";

    }, 1000);

}

// =====================================
// Animasi Saat Halaman Dibuka
// =====================================

window.onload = function () {

    const card = document.querySelector(".ads-container");

    card.style.opacity = "0";
    card.style.transform = "translateY(25px)";

    setTimeout(function () {

        card.style.transition = "0.8s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, 200);

};

// =====================================
// Efek Hover Tombol
// =====================================

tombol.addEventListener("mouseenter", function () {

    tombol.style.boxShadow =
        "0 10px 25px rgba(233,30,99,0.35)";

});

tombol.addEventListener("mouseleave", function () {

    tombol.style.boxShadow = "none";

});

// =====================================
// Footer Otomatis
// =====================================

const tahun = new Date().getFullYear();

footer.innerHTML =
    "🚚 Gratis Ongkir Seluruh Indonesia <br> © " +
    tahun +
    " GlowSkin Official";

// =====================================
// Pesan di Console Browser
// =====================================

console.log("==================================");
console.log(" GlowSkin Skincare");
console.log(" Tracking Jumlah Klik Aktif");
console.log("==================================");