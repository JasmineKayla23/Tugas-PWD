const DISCOUNT_MIN_PURCHASE = 100000;
const DISCOUNT_RATE = 0.1;

const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const harga = Number(document.getElementById("harga").value);
  const jumlah = Number(document.getElementById("jumlah").value);

  calculateTotal(harga, jumlah);
});

function calculateTotal(harga, jumlah) {
  const total = harga * jumlah;
  const discount = total >= DISCOUNT_MIN_PURCHASE ? total * DISCOUNT_RATE : 0;
  const pay = total - discount;

  document.getElementById("total").value = total;
  document.getElementById("diskon").value = discount;
  document.getElementById("bayar").value = pay;
}
