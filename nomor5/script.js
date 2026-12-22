const  TAX_RATE = 0.1;
const form = document.getElementById("penjualan");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const harga = Number(document.getElementById("harga").value);
    const jumlah = Number(document.getElementById("jumlah").value);
    const aksesoris = [...form.querySelectorAll('input[type="checkbox"]:checked')]
        .reduce((sum, item) => sum + Number(item.value), 0); // pakai reduce agar bisa di akumulasi jika aksesoris lebih dari satu
    const total = harga * jumlah + aksesoris;
    const pajak = total * TAX_RATE;
    document.getElementById("total").value = total.toFixed(2);
    document.getElementById("pajak").value = pajak.toFixed(2);
    document.getElementById("bayar").value = (total + pajak).toFixed(2);
});
