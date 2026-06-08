// note :
// 1. tipe data : string, number, boolean, null, undefined
// 2. variable : var, let, const

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log ("====KALKULATOR SEDERHANA====");

readline.question("masukan angka pertama anda : ", function(input1) {
   

readline.question("masukan angka kedua anda : ", function(input2) { 
    

 readline.question("masukan operator yang anda inginkan : ", function(operator) {

    let angkapertama = Number(input1);
    let angkakedua = Number(input2);

   
// operator 

if (operator === "+") {
    console.log("hasil dari " + angkapertama + " + " + angkakedua + " = " + (angkapertama + angkakedua));
}
else if (operator === "-") {
    console.log("hasil dari " + angkapertama + " - " + angkakedua + " = " + (angkapertama - angkakedua));
}  
else if (operator === "*") {
    console.log("hasil dari " + angkapertama + " * " + angkakedua +  " = " + (angkapertama * angkakedua));
}
else if (operator === "/") {
    console.log("hasil dari " + angkapertama + " / " + angkakedua + " = " + (angkapertama / angkakedua));
}

else {
    console.log("wrong operator");
}

readline.close();
});
});
});