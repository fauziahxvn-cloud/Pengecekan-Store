// Fungsi yang dipanggil saat tombol "Cek Stok" diklik (onclick)
function checkStock() {
    // Mengambil nilai dari input teks
    const productId = document.getElementById('productIdInput').value;

    // Output menggunakan console.log untuk debugging
    console.log("Mengecek stok untuk ID Produk:", productId);

    // Logika sederhana pengecekan stok
    if (productId.length === 0) {
        alert("Mohon masukkan ID Produk terlebih dahulu.");
    } else if (productId === 'A123' || productId === 'B456') {
        alert(`Produk dengan ID "${productId}" TERSEDIA dan siap dikirim!`);
    } else {
        alert(`Maaf, produk dengan ID "${productId}" TIDAK DITEMUKAN atau stok habis.`);
    }
}

// Fungsi yang dipanggil setiap kali tombol keyboard dilepas di input (onkeyup)
function checkInputLength() {
    const productId = document.getElementById('productIdInput').value;
    const statusElement = document.getElementById('lengthStatus');
    const length = productId.length;

    // Memperbarui teks status panjang karakter di halaman
    statusElement.textContent = `Panjang ID: ${length} karakter`;

    // Output opsional ke console
    console.log("Input berubah, panjang saat ini:", length);
}
