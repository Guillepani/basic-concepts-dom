// Ejercicio 1.1
console.log("1.1 - Botón con clase .showme:");
const showmeButton = document.querySelector('.showme');
console.log(showmeButton);

// Ejercicio 1.2
console.log("1.2 - h1 con id #pillado:");
const pilladoH1 = document.querySelector('#pillado');
console.log(pilladoH1);

// Ejercicio1.3
console.log("1.3 - Todos los p:");
const allParagraphs = document.querySelectorAll('p');
console.log(allParagraphs);

// Ejercicio 1.4
console.log("1.4 - Todos los elementos con clase .pokemon:");
const pokemons = document.querySelectorAll('.pokemon');
console.log(pokemons);

// Ejercicio 1.5
console.log('1.5 - Elementos con data-function="testMe":');
const testMeElements = document.querySelectorAll('[data-function="testMe"]');
console.log(testMeElements);

// Ejercicio 1.6
console.log('1.6 - 3er personaje con data-function="testMe":');
const thirdTestMe = document.querySelectorAll('[data-function="testMe"]')[2];
console.log(thirdTestMe);