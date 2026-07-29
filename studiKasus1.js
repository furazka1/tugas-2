const totalBuku = [10000, 50000, 20000, 95000, 15000];

function hitungTotalBuku(buku) {
    let totalHargaBuku =  0 
    for (let i = 0; i < buku.length; i++){
        totalHargaBuku += buku[i]; 
    }
    if (totalHargaBuku > 150000) {
        diskon =  totalHargaBuku * 0.15 
        totalHargaBuku -= diskon
  
    }
    return totalHargaBuku
} 
console.log("TOTAL BELANJA = " + hitungTotalBuku(totalBuku));
console.log("anda mendapatkan potongan 15%")
