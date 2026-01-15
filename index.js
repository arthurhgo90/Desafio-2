function rankeada (vitorias, derrotas){
    return vitorias - derrotas
}

let difVitDer = rankeada(1000, 986)

if (difVitDer <= 10){
    nivel = 'Ferro';
}else if (difVitDer <= 20){
    nivel = 'Bronze';
}else if (difVitDer <= 50){
    nivel = 'Prata';
}else if (difVitDer <= 80){
    nivel = 'Ouro';
}else if (difVitDer <= 90){
    nivel = 'Diamante';
}else if (difVitDer <= 100){
    nivel = 'Lendário';
}else{
    nivel = 'Imortal';
}

console.log("O Herói tem saldo de " + difVitDer + " está no nível de " + nivel);