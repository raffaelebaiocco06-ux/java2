/* ESERCIZIO 1
 Scrivi un algoritmo per trovare il più grande tra due numeri interi.
*/
/*
let prompt1 = window.prompt("inserire il primo numero");
let num1 = parseInt(prompt1);
let prompt2 = window.prompt("inserire il secondo numero");
let num2 = parseInt(prompt2);
if (num1 > num2) {
  console.log("il numero più grande è il primo");
} else {
  console.log("il numero più grande è il secondo");
  4;
}     
   */

/* ESERCIZIO 2
  Scrivi un algoritmo che mostri "not equal" in console se un numero intero fornito è diverso da 5.
*/
/*
let prompt3 = window.prompt("inserire numero");
let num3 = parseInt(prompt3);
if (num3 !== 5) {
  console.log("not equal");
}else{
  
}
   */

/* ESERCIZIO 3
  Scrivi un algoritmo che mostri "divisibile per 5" in console se un numero fornito è perfettamente divisibile per 5 (suggerimento: usa l'operatore modulo)
*/
/*
let prompt4 = window.prompt("inserire numero");
let num4 = parseInt(prompt4);20
if (num4 % 5 == 0) {
  console.log("il numero è divisibile per 5");
}
   */
/* ESERCIZIO 4
  Scrivi un algoritmo per verificare che, dati due numeri interi, il valore di uno di essi sia 8 oppure se la loro addizione/sottrazione sia uguale a 8.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
/*
let prompt5 = window.prompt("inserire il primo numero");
let a = parseInt(prompt5);
let prompt6 = window.prompt("inserire il secondo numero");
let b = parseInt(prompt6);
if (a === 8 || b === 8 || a + b === 8 || a - b === 8 || b - a === 8) {
  console.log("condizione giusta ");
} else {
  console.log("condizione insoddisfatta ");
}
                                                           */
/* ESERCIZIO 5
  Stai lavorando su un sito di e-commerce. Stai salvando il saldo totale del carrello dell'utente in una variabile "totalShoppingCart".
  C'è una promozione in corso: se il totale del carrello supera 50, l'utente ha diritto alla spedizione gratuita (altrimenti la spedizione ha un costo fisso pari a 10).
  Crea un algoritmo che determini l'ammontare totale che deve essere addebitato all'utente per il checkout.
*/
/*
let prompt7 = window.prompt("inserire l'importo da carrello");
let totalShoppingCart = parseInt(prompt7);
if (totalShoppingCart >= 50) {
  console.log("spedizione gratuita");
} else {
  console.log("spedizione  costa 10 euro aggiuntivi");
  totalShoppingCart = totalShoppingCart + 10;
  console.log("totale spesa:" + totalShoppingCart);
}
                                          */

/* ESERCIZIO 6
  Stai lavorando su un sito di e-commerce. Oggi è il Black Friday e viene applicato il 20% su ogni prodotto.
  Modifica la risposta precedente includendo questa nuova promozione nell'algoritmo, determinando come prima se le spedizioni sono gratuite oppure no e e calcolando il totale.
*/

/*  
let prompt7 = window.prompt("inserire l'importo da carrello");
let totalShoppingCart = parseInt(prompt7);
let sconto;
sconto = (totalShoppingCart * 20) / 100;
totalShoppingCart = totalShoppingCart - sconto;
if (totalShoppingCart >= 50) {
  console.log("spedizione gratuita");
} else {
  console.log("spedizione  costa 10 euro aggiuntivi");
  totalShoppingCart = totalShoppingCart + 10;
  console.log("totale spesa:" + totalShoppingCart);
}
                                                     */
/* ESERCIZIO 7
  Crea tre variabili, e assegna un valore numerico a ciascuna di esse.
  Utilizzando un blocco condizionale, crea un algoritmo per ordinarle secondo il loro valore, dal più alto al più basso.
  Alla fine mostra il risultato in console.
*/ /*
let c = 4,
  d = 6,
  e = 7;
if (c > d && c > e) {
  console.log(c + " è il maggiore");
} else if (d > c && d > e) {
  console.log(d + " è il maggiore");
} else if (e > c && e > d) {
  console.log(e + " è il maggiore");
}
                                  */
/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 8
  Crea un algoritmo per verificare che un valore fornito sia un numero oppure no (suggerimento: cerca su un motore di ricerca "typeof").
*/

/*
let prompt8 = window.prompt("inserire l'importo da carrello");
console.log(typeof prompt8); // sarà sempre una stringa a meno che non uso parseInt
                                                */
/* ESERCIZIO 9
  Crea un algoritmo per controllare se un numero fornito sia pari o dispari (suggerimento: cerca l'operatore modulo su un motore di ricerca)
*/
/*
let prompt9 = window.prompt("inserire numero");
let num9 = parseInt(prompt9);
if (num9 % 2 == 0) {
  console.log("il numero è pari");
} else {
  console.log("il numero è dispari");
}
                                                */

//ESERCIZIO 10
//Modifica la logica del seguente algoritmo in modo che mostri in console il messaggio corretto in ogni circostanza.
/*
let val = 7;
if (val < 10) {
  console.log("Meno di 10");
} else if (val > 5) {
  console.log("Meno di 5");
} else {
  console.log("Uguale a 10 o maggiore");
}
                */
/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 11
  Fornito il seguente oggetto, scrivi del codice per aggiungere una proprietà "city", il cui valore sarà "Toronto".
*/
/* ESERCIZIO 12
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere la proprietà "lastName".
*/
/* ESERCIZIO 13
  Lavorando sempre sull'oggetto precedentemente fornito, scrivi del codice per rimuovere l'ultimo elemento della proprietà "skills".
*/
/*
const me = {
  name: "John",
  lastName: "Doe",
  skills: ["javascript", "html", "css"],
};

me.city = "Toronto";
delete me.lastName;
delete me.skills.pop();
console.table(me);
                 */
/* ESERCIZIO 14
  Scrivi del codice per creare un array inizialmente vuoto. Riempilo successivamente con i numeri da 1 a 10.
*/
/* ESERCIZIO 15
  Scrivi del codice per sostituire l'ultimo elemento dell'array, ovvero il valore 10, con il valore 100.
*/
/*
let array = [];
let q = 1;
for (conta = 0; conta < 10; conta = conta + 1) {
  array[conta] = q;
  q = q + 1;
}
for (conta = 0; conta < 10; conta++) {
  console.log(array[conta]);
}
array.pop();
array.push(100);
for (conta = 0; conta < 10; conta++) {
  console.log(array[conta]);
}                      */
