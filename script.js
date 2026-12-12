
// ========================================
// WEBSITE BANDENG RASO
// SCRIPT.JS - SEMUA HALAMAN
// ========================================


// 1. MENU NAVIGASI MOBILE

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
        });

    });

}


// 2. NAVBAR AKTIF SESUAI HALAMAN

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});


// 3. PEMESANAN PRODUK MELALUI WHATSAPP

const orderButtons = document.querySelectorAll(".order-button, .home-product-card .btn-primary");

orderButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

        const productCard = button.closest(
            ".catalog-card, .home-product-card"
        );

        if (!productCard) return;

        const productName =
            productCard.querySelector("h3")?.textContent.trim() ||
            "Bandeng Presto";

        const productPrice =
            productCard.querySelector("strong")?.textContent.trim() ||
            "";

        const message =
            "Halo Bandeng Raso, saya ingin memesan produk:%0A%0A" +
            "Produk: " + encodeURIComponent(productName) + "%0A" +
            "Harga: " + encodeURIComponent(productPrice) + "%0A%0A" +
            "Mohon informasi lebih lanjut mengenai pemesanan.";

        const whatsappNumber = "6281364402735";

        window.open(
            "https://wa.me/" + whatsappNumber + "?text=" + message,
            "_blank"
        );

    });

});


// 4. FORM KONTAK KE WHATSAPP

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        const text =
            "Halo Bandeng Raso!%0A%0A" +
            "Nama: " + encodeURIComponent(name) + "%0A" +
            "Email: " + encodeURIComponent(email) + "%0A" +
            "Nomor HP: " + encodeURIComponent(phone) + "%0A" +
            "Subjek: " + encodeURIComponent(subject) + "%0A" +
            "Pesan: " + encodeURIComponent(message);

        const whatsappNumber = "6281364402735";

        window.open(
            "https://wa.me/" + whatsappNumber + "?text=" + text,
            "_blank"
        );

    });

}


// 5. FORM BERLANGGANAN

const newsletterForms = document.querySelectorAll(".newsletter");

newsletterForms.forEach(function (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput = form.querySelector("input[type='email']");

        if (!emailInput || !emailInput.value.trim()) {
            alert("Silakan masukkan alamat email terlebih dahulu.");
            return;
        }

        alert(
            "Terima kasih telah berlangganan informasi Bandeng Raso!"
        );

        form.reset();

    });

});


// 6. TOMBOL SCROLL KE ATAS

const scrollTopButton = document.querySelector(".scroll-top");

if (scrollTopButton) {

    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

