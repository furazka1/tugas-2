const jamKerja = [10,20,5,2,12]

function hitungGaji(jam) {
    let totalJam = 0;
    for (let i = 0; i < jam.length; i++) {
        totalJam += jam[i];
    }

    if (totalJam <= 40) {
        gajiPerjam = (40 * 50000) + ((totalJam - 40)* 75000);
        
    } else {
        gajiPerjam = totalJam * 50000;
    }

    return gajiPerjam;

}

console.log(`Total gaji yang di terima ${hitungGaji(jamKerja)}`)