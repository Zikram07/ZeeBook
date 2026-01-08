let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

function tambahKeranjang(nama, harga) {
  keranjang.push({ nama, harga });
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
  updateCartCount();
  alert(nama + " ditambahkan ke keranjang!");
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if(el) el.textContent = keranjang.length;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});

// FILTER KATEGORI
document.querySelectorAll(".kategori-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    document.querySelectorAll(".kategori-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const kat = btn.dataset.kategori;
    document.querySelectorAll(".card").forEach(card => {
      card.style.display = (kat==="all" || card.dataset.kategori===kat) ? "block" : "none";
    });
  });
});

// SEARCH BUKU
function cariBuku() {
  const input = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const judul = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = judul.includes(input) ? "block" : "none";
  });
}
