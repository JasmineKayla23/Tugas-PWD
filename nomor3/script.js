// ambil tag form
const form = document.getElementById("form");

// tambahin event handler
form.addEventListener("submit", (event) => {
  event.preventDefault(); // biar browser gak refresh
  // ambil input dari setiap value
  const jumlah = Number(document.getElementById("jumlah").value);
  const harga = Number(document.getElementById("harga").value);

  calculateTotal(jumlah, harga);
});

// function buat itung total

const calculateTotal = (jumlah, harga) => {
  // hitung total rumus jumlah * harga
  const total = jumlah * harga;
  document.getElementById("total").value = total;
};
