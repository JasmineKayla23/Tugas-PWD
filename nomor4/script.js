const form = document.getElementById("form");
const totalField = document.getElementById("total");
const diskonField = document.getElementById("diskon");
const bayarField = document.getElementById("bayar");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const role = formData.get("role");
  const jumlah = Number(formData.get("jumlah"));
  const harga = Number(formData.get("harga"));
  const discountRate = role === "pelanggan" ? 0.1 : 0;
  const total = jumlah * harga;
  const discountAmount = total * discountRate;
  const bayar = total - discountAmount;

  totalField.value = total.toFixed(2);
  diskonField.value = discountAmount.toFixed(2);
  bayarField.value = bayar.toFixed(2);
});

form.addEventListener("reset", () => {
  totalField.value = "";
  diskonField.value = "";
  bayarField.value = "";
});
