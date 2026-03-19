// 1️⃣ Pedir diámetro al usuario
let diametro = prompt("Ingrese el diámetro del círculo:");

// Convertimos a número
diametro = Number(diametro);

// 2️⃣ Calcular radio
let radio = diametro / 2;

// 3️⃣ Calcular área usando Math.PI y Math.pow()
let area = Math.PI * Math.pow(radio, 2);

// 4️⃣ Mostrar resultado en consola
console.log("El área del círculo es: " + area);

// 5️⃣ Mostrar resultado en alerta
window.alert("El área del círculo es: " + area);

// 6️⃣ Mostrar resultado en el HTML
let resultado = document.getElementById("resultado");

resultado.innerHTML = 
  "El diámetro ingresado es: " + diametro + "<br>" +
  "El radio calculado es: " + radio + "<br>" +
  "El área del círculo es: " + area;