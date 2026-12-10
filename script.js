// Ambil elemen HTML
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");

// Ambil input form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

// Data paket wisata
const dataPaket = {
  "Bali Escape": {
    durasi: "3 hari 2 malam",
    harga: 2450000
  },
  "Bromo Sunrise Trip": {
    durasi: "2 hari 1 malam",
    harga: 1350000
  },
  "Raja Ampat Discovery": {
    durasi: "4 hari 3 malam",
    harga: 5750000
  },
  "Labuan Bajo Explorer": {
    durasi: "3 hari 2 malam",
    harga: 3950000
  }
};

// Format angka menjadi Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Format tanggal menjadi, misalnya, "20 November 2026"
function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Tangani pengiriman form
formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlah = Number(inputJumlah.value);
  const berangkat = inputBerangkat.value;
  const daftarError = [];

  // Validasi nama
  if (nama === "") {
    daftarError.push("Nama pemesan tidak boleh kosong.");
  } else if (nama.length < 3) {
    daftarError.push("Nama pemesan minimal 3 huruf.");
  }

  // Validasi paket
  if (paket === "") {
    daftarError.push("Silakan pilih paket wisata.");
  } else if (!dataPaket[paket]) {
    daftarError.push("Paket wisata tidak ditemukan.");
  }

  // Validasi jumlah peserta
  if (inputJumlah.value === "") {
    daftarError.push("Jumlah orang tidak boleh kosong.");
  } else if (!Number.isInteger(jumlah) || jumlah < 1) {
    daftarError.push("Jumlah orang minimal 1.");
  } else if (jumlah > 10) {
    daftarError.push("Jumlah orang maksimal 10.");
  }

  // Validasi tanggal keberangkatan
  if (berangkat === "") {
    daftarError.push("Tanggal berangkat tidak boleh kosong.");
  } else {
    const tanggalBerangkat = new Date(berangkat + "T00:00:00");
    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);

    if (tanggalBerangkat < hariIni) {
      daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini.");
    }
  }

  // Tampilkan pesan jika ada kesalahan
  if (daftarError.length > 0) {
    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");
    return;
  }

  pesanError.classList.add("d-none");

  // Siapkan data invoice
  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;
  const tanggalBerangkat = new Date(berangkat + "T00:00:00");

  document.getElementById("outNama").textContent = nama;
  document.getElementById("outPaket").textContent = paket;
  document.getElementById("outBerangkat").textContent =
    formatTanggal(tanggalBerangkat);
  document.getElementById("outDurasi").textContent = detail.durasi;
  document.getElementById("outPeserta").textContent = jumlah + " orang";
  document.getElementById("outHarga").textContent =
    formatRupiah(detail.harga);
  document.getElementById("outTotal").textContent = formatRupiah(total);

  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");
});

// Tombol untuk kembali dan membuat booking baru
const tombolKembali = document.getElementById("tombolKembali");

tombolKembali.addEventListener("click", function () {
  formBooking.reset();
  pesanError.classList.add("d-none");
  bagianInvoice.classList.add("d-none");
  bagianForm.classList.remove("d-none");
});