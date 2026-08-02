const id = ['A1', 'A2', 'A3', 'A4', 'A5']
const barang = ['40', '20', '10', '15', '25']

function cekBarang(id, barang) {
    for(let i = 0; i < id.length; i++) {
        if (barang[i] < 15 ){
            console.log(`Barang ID ${id[i]} dengan jumlah ${barang[i]} = Barang perlu di stok ulang`);
        } else {
            console.log(`Barang ID ${id[i]} dengan jumlah ${barang[i]} = Barang masih cukup`)
        }
    }
}

cekBarang(id, barang);