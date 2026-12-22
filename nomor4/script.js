// ambil tag yang dipakai
const form = document.getElementById("form");
const totalField = document.getElementById("total");
const diskonField = document.getElementById("diskon");
const bayarField = document.getElementById("bayar");
const DISCOUNT_RATE = 0.1;
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const role = formData.get("role");
  const jumlah = Number(formData.get("jumlah"));
  const harga = Number(formData.get("harga"));
  const discountRate = role === "pelanggan" ? DISCOUNT_RATE : 0;
  const total = jumlah * harga;
  const discountAmount = total * discountRate;
  const bayar = total - discountAmount;

  totalField.value = total.toFixed(2);
  diskonField.value = discountAmount.toFixed(2);
  bayarField.value = bayar.toFixed(2);
});


// reset form
form.addEventListener("reset", () => {
  totalField.value = "";
  diskonField.value = "";
  bayarField.value = "";
});
