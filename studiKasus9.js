const nama = ["Hanun", "Katon", "Fauzan", "Syafwan", "Marpel", "Farul"];
const skor = [1900, 750, 650, 500, 950, 945]

function hitungSkor (skor, nama) {
    let totalSkor = 0;
    for(let i = 0; i < skor.length; i++) {
        totalSkor += skor[i];
    }
    for(let i = 0; i < skor.length; i++) {
        if (skor[i] > 900) {
            console.log(`${nama[i]} | ${skor[i]}  =  RANK VALORANT ANDA SUDAH RADIANT `);
        }else if (skor[i] > 700) {
            console.log(`${nama[i]} | ${skor[i]}  =  RANK VALORANT ANDA SUDAH IMMORTAL `);
        } else if (skor[i] < 700) {
            console.log(`${nama[i]} | ${skor[i]}  =  RANK VALORANT ANDA SUDAH DI BRONZE `);

        
        }
        
    }
}

hitungSkor(skor, nama);