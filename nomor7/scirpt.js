const tarif = {
    Sosial: { abonemen: 10000, perKwh: 300, pajak: 0 },
    Rumah: { abonemen: 30000, perKwh: 500, pajak: 0.10 },
    Industri: { abonemen: 50000, perKwh: 1000, pajak: 0.30 }
};

const form = document.getElementById("form");
const hasil = document.getElementById("hasil");
const tbody = document.querySelector("#rincian tbody");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const kategori = document.getElementById("kategori").value;
    const pemakaian = Number(document.getElementById("pemakaian").value);
    const { abonemen, perKwh, pajak } = tarif[kategori];

    document.getElementById("h_nama").textContent = nama;
    document.getElementById("h_kategori").textContent = kategori;
    document.getElementById("h_pemakaian").textContent = pemakaian;

    tbody.replaceChildren();
    for (let i = 1; i <= pemakaian; i++) {
        const tarifJumlah = i * perKwh;
        const subtotal = tarifJumlah + abonemen;
        const row = tbody.insertRow();
        [i, tarifJumlah, abonemen, subtotal].forEach((nilai) => {
            row.insertCell().textContent = nilai;
        });
    }

    const subtotal = pemakaian * perKwh + abonemen;
    const biayaPajak = subtotal * pajak;
    document.getElementById("h_subtotal").textContent = subtotal;
    document.getElementById("h_pajak").textContent = biayaPajak;
    document.getElementById("h_bayar").textContent = subtotal + biayaPajak;
    hasil.hidden = false;
});

form.addEventListener("reset", () => {
    hasil.hidden = true;
    tbody.replaceChildren();
});
