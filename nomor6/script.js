const DISCOUNT_RATE = 0.10;
const CREDIT_INTEREST_RATE = 0.15;
const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const hargaMotor = Number(document.getElementById("merk").value);
    const aksesoris = [...form.querySelectorAll('input[type="checkbox"]:checked')]
        .reduce((sum, item) => sum + Number(item.value), 0);
    const pembayaran = form.querySelector('input[name="bayar"]:checked');
    if (!pembayaran) return;

    hitungTotal(hargaMotor, pembayaran, aksesoris);
});

function hitungTotal(harga, payment, accesories) {
    const price = harga + accesories;
    const penyesuaian = payment.value === "tunai"
        ? -harga * DISCOUNT_RATE
        : harga * CREDIT_INTEREST_RATE;

    document.getElementById("harga").value = price.toFixed(2);
    document.getElementById("bungadiskon").value = Math.abs(penyesuaian).toFixed(2);
    document.getElementById("total").value = (price + penyesuaian).toFixed(2);
}

form.addEventListener("reset", () => {
    document.getElementById("harga").value = "";
    document.getElementById("bungadiskon").value = "";
    document.getElementById("total").value = "";
});
