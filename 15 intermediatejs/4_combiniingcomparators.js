var n = Math.random();
n *= 100;
n = Math.floor(n) + 1;
if(n > 70){
    console.log("You won!");
}
if(n > 30 && n <= 70){
    console.log(n);
}
if(n <=30){
    console.log("like oil and water");
}