// === IMPORT / EXPORT (ES6 MODULES) ===
import message, { PI, carre } from "./mathUtils.js";

message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

console.log("\n" + "=".repeat(40) + "\n");

// === VARIABLES ET PORTÉE ===
console.log("🔹 Exercice 1 : Variables");
var x = 5;
let y = 10;
const z = 15;

x = 6;
y = 11;
// z = 20; // ❌ Décommenter pour voir l'erreur

console.log({ x, y, z });

console.log("\n🔹 Exercice 2 : Portée");
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a); // ✅ OK
  // console.log(b); // ❌ ReferenceError – décommenter pour tester
}
testScope();

console.log("\n" + "=".repeat(40) + "\n");

// === FONCTIONS CLASSIQUES ET FLÉCHÉES ===
console.log("🔹 Exercice 3 : Fonctions");
function sayHello(name) {
  return `Bonjour ${name}`;
}
const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Ali"));
console.log(sayHelloArrow("Nadia"));

console.log("\n🔹 Exercice 4 : this");
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name); // ✅ Sara
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name); // ❌ undefined
  },
};
person.sayHello();
person.sayHelloArrow();

console.log("\n" + "=".repeat(40) + "\n");

// === TABLEAUX MODERNES ===
console.log("🔹 Exercice 5 : Tableaux de base");
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log("Fruits :", fruits);

console.log("\n🔹 Exercice 6 : map / filter / reduce");
const nums = [1, 2, 3, 4, 5];
console.log("×2 :", nums.map(n => n * 2));
console.log("Pairs :", nums.filter(n => n % 2 === 0));
console.log("Somme :", nums.reduce((sum, n) => sum + n, 0));

console.log("\n🔹 Exercice 7 : find / some / every");
console.log("Premier > 3 :", nums.find(n => n > 3));
console.log("Un négatif ? :", nums.some(n => n < 0));
console.log("Tous positifs ? :", nums.every(n => n > 0));

console.log("\n" + "=".repeat(40) + "\n");

// === OBJETS ET DÉSTRUCTURATION ===
console.log("🔹 Exercice 8 : Objets");
const user = { id: 1, name: "Ali", city: "Rabat" };
const { name, city } = user;
console.log(`${name} habite à ${city}`);

const { name: fullName, ...rest } = user;
console.log("Nom complet :", fullName);
console.log("Autres :", rest);

console.log("\n" + "=".repeat(40) + "\n");

// === ASYNCHRONE : PROMESSES & FETCH ===
console.log("🔹 Exercice 9 : Promise simple");
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});
p.then(result => console.log(result));

console.log("\n🔹 Exercice 10 : async/await (API)");
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Nombre d’utilisateurs :", data.length);
    console.log("Premier utilisateur :", data[0].name);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}
getUsers();

console.log("\n" + "=".repeat(40) + "\n");

// === OPÉRATEURS MODERNES ===
console.log("🔹 Exercice 11 : Template literals");
const nameEx = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${nameEx}, il est ${hour}h`);

console.log("\n🔹 Exercice 12 : Spread / Rest");
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log("Spread :", arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log("Somme (1,2,3,4) :", sum(1, 2, 3, 4));

console.log("\n🔹 Exercice 13 : Optional chaining & Nullish coalescing");
const settings = { theme: null };
console.log("Thème (??) :", settings.theme ?? "light");

const user2 = { profile: { email: "x@y.com" } };
console.log("Email :", user2.profile?.email);
console.log("Ville (inexistante) :", user2.address?.city);

console.log("\n" + "=".repeat(40) + "\n");

// === GESTION DES PRODUITS ===
console.log("🔹 Gestion des produits");
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date(); // Aujourd'hui : 30 octobre 2025

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("✅ Produits valides :", valides.map(p => p.nom));
console.log("💰 Total :", total, "DH");