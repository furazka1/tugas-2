const kaloriHarian = [2900, 800, 2500, 1800, 2200, 1600]

function hitungkalori(kaloriHarian){
    let totalKalori = 0
    for (let i = 0; i < kaloriHarian.length; i++) {
        if (kaloriHarian[i] > 2000) {
            console.log(`Kalori harian ke-${i+1} = ${kaloriHarian[i]} | melibihi target`)
        } else if (kaloriHarian[i] > 1500) {
            console.log(`Kalori harian ke-${i+1} = ${kaloriHarian[i]} | Pas`)
        } else {
            console.log(`Kalori harian ke-${i+1} = ${kaloriHarian[i]}  | kurang dari target`)
        }
    }

}

hitungkalori(kaloriHarian)
