function sumOfBill(field) {
  // Validasi input harus berupa object dan tidak boleh kosong
  if (!Array.isArray(field) || field.length === 0) {
    return console.log("Data Harus Berupa Object dan Tidak Boleh Kosong");
  }
  // Validasi input harus memiliki durasi lebih dari 0
  field = field.filter((item) => item.durasi > 0);

  // Validasi jenis lapangan harus futsal atau badminton
  field = field.filter(
    (item) => item.jenis === "futsal" || item.jenis === "badminton",
  );

  const fields = Object.keys(field).length;

  let totalBill = 0;

  for (i = 0; i < fields; i++) {
    let bill = 0;
    if (field[i].jenis === "futsal") {
      bill += 80000;
      if (field[i].durasi > 1) {
        bill += 50000 * (field[i].durasi - 1);
      }
    } else {
      bill += 40000;
      if (field[i].durasi > 1) {
        bill += 25000 * (field[i].durasi - 1);
      }
    }

    totalBill += bill;

    console.log(
      `Lapangan ${field[i].no_lapangan} (${field[i].jenis}) selama ${field[i].durasi} jam: Rp ${bill.toLocaleString("id-ID")}`,
    );
  }

  console.log(
    "===================================================================",
  );
  return console.log(
    `Total Tagihan Menjadi Rp ${totalBill.toLocaleString("id-ID")}`,
  );
}

let customer1 = [
  { jenis: "futsal", durasi: 3, no_lapangan: 1 },
  { jenis: "futsal", durasi: 1, no_lapangan: 2 },
  { jenis: "badminton", durasi: 2, no_lapangan: 1 },
  { jenis: "badminton", durasi: 4, no_lapangan: 2 },
  { jenis: "badminton", durasi: 1, no_lapangan: 3 },
];

sumOfBill(customer1);
