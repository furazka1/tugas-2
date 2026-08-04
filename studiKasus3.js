const platKendaraan = [242, 122, 621, 721, 215, 711]
const Tanggal = 16;

function cekGanjilGenap(platKendaraan, Tanggal) {
    for (let i = 0; i < platKendaraan.length; i++) {

        if (platKendaraan[i] % 2 === 0 && Tanggal % 2 === 0) {
        console.log(`platKendaraan: ${platKendaraan[i]}, Tanggal: ${Tanggal} = BOLEH MASUK KARENA KEDUA DUANYA GENAP`);{}
        } else {
            console.log(`platKendaraan: ${platKendaraan[i]}, Tanggal: ${Tanggal} = TIDAK BOLEH MASUK`);
        }

        }
    }


cekGanjilGenap(platKendaraan, Tanggal);
