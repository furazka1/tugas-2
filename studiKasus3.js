const platKendaraan = [2, 2, 6, 7, 5, 7]
const Tanggal = [2, 4, 16, 25, 30 ,36]

function cekGanjilGenap(platKendaraan, Tanggal) {
    for (let i = 0; i < platKendaraan.length; i++) {

        if (platKendaraan[i] % 2 === 0 && Tanggal[i] % 2 === 0) {
console.log(`platKendaraan: ${platKendaraan[i]}, Tanggal: ${Tanggal[i]} = BOLEH MASUK KARENA KEDUA DUANYA GENAP`);{}

        } else if (platKendaraan[i] % 2 !== 0 && Tanggal[i] % 2 !== 0) {
console.log(`platKendaraan: ${platKendaraan[i]}, Tanggal: ${Tanggal[i]} = BOLEH MASUK KARENA KEDUA DUANYA GANJIL`);

        } else {
            console.log(`platKendaraan: ${platKendaraan[i]}, Tanggal: ${Tanggal[i]} = TIDAK BOLEH MASUK`);
        }

        }
    }


cekGanjilGenap(platKendaraan, Tanggal);
