const UmurPasien  = [81,12,35,52,72,60];

function kategoriUmur(umur) {
    for (let i = 0; i < umur.length; i++) {
        if (umur[i] >= 60) {
            console.log(`Pasien ke-${i+1} = ${umur[i]} Pasien Prioritas`);
        }else {
            console.log(`Pasien ke-${i+1} = ${umur[i]} Pasien Reguler`);
        }
    }
}
 kategoriUmur(UmurPasien)
