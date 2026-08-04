email = ['yakumo@gmail.com','kirisame.com','tsukasa@gmailcom','tes']

function validasiemail(email){
    for(i = 0; i < email.length;i++){
        karakter = email[i].slice(0)
        cekEmail1 = ''
        cekEmail2 = ''
        for(a = 0; a < karakter.length;a++){
            if(karakter[a] =='@'){
                cekEmail1 = karakter[a]
            }
            if(karakter[a] == '.'){
                cekEmail2 = karakter[a]
            }
        }
        if(cekEmail1 == '@' && cekEmail2 == '.'){
            console.log(`email user ${email[i]} Valid!`)
        }else{
            console.log(`email user ${email[i]} tidak Valid!`)
        }
    }
}
validasiemail(email)