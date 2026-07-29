const IPK = [3.8, 2.9, 3.6, 2.5, 3.0, 3.7]
const gajiOrtu = [4000000, 3000000, 6500000, 2500000, 6700000, 4500000]

function  hitungKeadilan (IPK, gajiOrtu) {
    for (let i = 0; i < IPK.length; i++) {
        if (IPK[i] > 3.5 && gajiOrtu[i] < 5000000) {
        console.log(`ANDA LULUS = ${IPK[i]} & ${gajiOrtu[i]}`); 
        
        }else {
        console.log(`ANDA TIDAK LULUS = ${IPK[i]} & ${gajiOrtu[i]}`)
        }
    }


}

hitungKeadilan(IPK, gajiOrtu)