const restoran = [true,false,false,true,true];
const rating = [4.8, 3.5, 2.6, 4.6, 5.0];

function filterRestoranFavorit(restoran, rating) {
    for (let i = 0; i < restoran.length; i++) {
        
        if (restoran[i] === true && rating[i] >= 4.5) {
            console.log(`RESTORAN ${i + 1} dengan rating ${rating[i]} rating tinggi sedang buka`);

        }else if (restoran[i] === true && rating[i] < 4.5) {
            console.log(`RESTORAN ${i + 1} dengan rating ${rating[i]} rating rendah sedang buka`);

        }else {
            console.log(`RESTORAN ${i + 1} sedang tutup`);
        }
    }
}
filterRestoranFavorit(restoran, rating);