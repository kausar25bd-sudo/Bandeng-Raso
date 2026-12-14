// MENU NAVIGASI MOBILE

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

// NAVBAR AKTIF SESUAI HALAMAN

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});

// PEMESANAN PRODUK MELALUI WHATSAPP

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

// FORM KONTAK KE WHATSAPP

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

// FORM BERLANGGANAN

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

// TOMBOL SCROLL KE ATAS

const scrollTopButton = document.querySelector(".scroll-top");

if (scrollTopButton) {

    scrollTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// FORM TESTIMONI BANDENG RASO

const reviewForm = document.getElementById("review-form");

if (reviewForm) {
    reviewForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const rating = reviewForm.querySelector(
            'input[name="rating"]:checked'
        )?.value;
        const pesan = document.getElementById("pesan").value.trim();

        const message = document.getElementById("review-message");
        const submitButton = reviewForm.querySelector(
            'button[type="submit"]'
        );

        if (!nama || !rating || !pesan) {
            message.textContent = "Mohon lengkapi semua data.";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Mengirim...";

        const data = new URLSearchParams();
        data.append("nama", nama);
        data.append("rating", rating);
        data.append("pesan", pesan);

        try {
            await fetch(
                "https://script.google.com/macros/s/AKfycbzMAHjG6JfMz-r_t1nwiJ2MljfDdgwITov3o7KYEhxKWN77scaIrbGqjlp8C0rd_UZx/exec",
                {
                    method: "POST",
                    mode: "no-cors",
                    body: data
                }
            );

            message.textContent =
                "Permintaan pengiriman telah dilakukan. Terima kasih atas ulasan Anda!";

            reviewForm.reset();

        } catch (error) {
            message.textContent =
                "Pengiriman gagal. Silakan coba kembali.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Kirim Testimoni";
        }
    });
}

// POP-UP DETAIL DAN CAROUSEL PRODUK

function openProductModal(modalId) {
    const modal = document.getElementById(modalId);

    if (!modal) return;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    const images = modal.querySelectorAll(".modal-gallery img");

    images.forEach((img, index) => {
        img.classList.toggle("active", index === 0);
    });
}

function closeProductModal(modalId) {
    const modal = document.getElementById(modalId);

    if (!modal) return;

    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function changePhoto(button, direction) {
    const gallery = button.closest(".modal-gallery");
    const images = gallery.querySelectorAll("img");

    let currentIndex = Array.from(images).findIndex(
        img => img.classList.contains("active")
    );

    images[currentIndex].classList.remove("active");

    currentIndex = (currentIndex + direction + images.length) % images.length;

    images[currentIndex].classList.add("active");
}

// Menutup pop-up ketika area luar diklik
document.querySelectorAll(".product-modal").forEach(modal => {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
});

// Menutup pop-up menggunakan tombol Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".product-modal.active").forEach(modal => {
            modal.classList.remove("active");
        });

        document.body.style.overflow = "";
    }
});

// PENCARIAN PRODUK BANDENG RASO

document.addEventListener("DOMContentLoaded", function () {
    const searchToggle = document.getElementById("search-toggle");
    const searchInput = document.getElementById("product-search");
    const catalogGrid = document.querySelector(".catalog-grid");

    // Jalankan hanya jika elemen pencarian tersedia
    if (!searchToggle || !searchInput || !catalogGrid) return;

    const productCards = catalogGrid.querySelectorAll(".catalog-card");

    // Pesan jika produk tidak ditemukan
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "search-empty";
    emptyMessage.textContent = "Maaf, produk yang kamu cari tidak ditemukan.";
    catalogGrid.appendChild(emptyMessage);

    // Membuka dan menutup kolom pencarian
    searchToggle.addEventListener("click", function () {
        searchInput.classList.toggle("active");

        if (searchInput.classList.contains("active")) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            filterProducts("");
        }
    });

    // Mencari produk ketika pelanggan mengetik
    searchInput.addEventListener("input", function () {
        filterProducts(this.value);
    });

    function filterProducts(keyword) {
        let totalFound = 0;

        productCards.forEach(function (card) {
            const productText = card.textContent.toLowerCase();
            const isMatch = productText.includes(keyword.toLowerCase());

            card.classList.toggle("hidden", !isMatch);

            if (isMatch) {
                totalFound++;
            }
        });

        emptyMessage.classList.toggle("active", totalFound === 0);
    }
});

