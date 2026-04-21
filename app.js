//1

let son = prompt('"Son kiriting: "');
if(son % 2 == 0){
    alert("Juft son");
}
else{
   alert("Toq son");
}
 //2
let e = prompt ("1-son: ");
let m = prompt ("2-son: ");
if ( e > m){
    alert(" katta son" + e);
}
else{
    alert(" katta son" + m );
}
//3
let yil = prompt(" tugilgan yilingizni kiriting: ");
let hozirgiYil = new Date( ) .getFullYear( );
let yosh = hozirgiYil - yil;
 alert(" sizning yoshingiz  " +yosh);
//4
 let d = prompt("1-son: ");
 let f = prompt("2-son: ");
 let g = prompt("3-son: ");
 let max = d ;
 if(f > max) max = f;
 if(g > max) max = g;
  alert(" eng katta son: " + max);
//5
let k1 = Number(prompt("1-son:"));
let j1 = Number(prompt("2-son:"));
let amal = prompt("Amal tanlang (+, -, *, /):");
if (amal == "+") alert(k1 + j1);
else if (amal == "-") alert(k1 - j1);
else if (amal == "*") alert(k1 * j1);
else if (amal == "/") alert(k1 / j1);
else alert("Noto'g'ri amal");
//6
let n = Number(prompt(" n sonni kiriting: "));
let yegindi = 0 ;
for ( let i = 1; i <=n ; i++){
   yegindi+=1;
}
alert("yegindi = " + yegindi);
//7
let n1= Number(prompt("son kiriting: "));
for (let i =1 ; i<=10; i++){
    console.log( n1 + "x"  + i + "=" +(n1 * i));
}