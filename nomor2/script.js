const CHILD_ALLOWANCE_RATE = 0.1; // tunjangan anak
const MAX_CHILD_LIMIT = 3; // max anak yang dpaat tunjangan

const form = document.getElementById("form"); // ambil tag form
form.addEventListener("submit", (event) => {
  // event handler
  event.preventDefault(); // fungsinya biar browser ga refresh
  const workingHour = Number(document.getElementById("jam").value);
  const wage = Number(document.getElementById("upah").value);
  const child = Number(document.getElementById("anak").value);
  const salary = workingHour * wage;
  document.getElementById("gaji").value = salary;
  //   hitung tunjangan anak == Gaji x Tunjangan x banyak anak (MAX 3)
  let tunjangan;
  child < MAX_CHILD_LIMIT
    ? (tunjangan =
        salary * CHILD_ALLOWANCE_RATE * (child - (child - MAX_CHILD_LIMIT)))
    : (tunjangan = salary * CHILD_ALLOWANCE_RATE * child);
  document.getElementById("tunjangan").value = tunjangan;

  const total = salary + tunjangan;

  document.getElementById("totalgaji").value = total;
});
