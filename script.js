const menu = [
  {
    nome: "Margherita",
    ingredienti: "Pomodoro, mozzarella, basilico",
    prezzo: "€6.00"
  },
  {
    nome: "Diavola",
    ingredienti: "Pomodoro, mozzarella, salame piccante",
    prezzo: "€7.50"
  },
  {
    nome: "Quattro Formaggi",
    ingredienti: "Mozzarella, gorgonzola, fontina, parmigiano",
    prezzo: "€8.00"
  },
  {
    nome: "Capricciosa",
    ingredienti: "Pomodoro, mozzarella, funghi, prosciutto, olive",
    prezzo: "€8.50"
  }
];

const menuDiv = document.getElementById("menu");

menu.forEach(pizza => {
  const div = document.createElement("div");
  div.className = "menu-item";

  div.innerHTML = `
    <h2>${pizza.nome}</h2>
    <p>${pizza.ingredienti}</p>
    <p class="price">${pizza.prezzo}</p>
  `;

  menuDiv.appendChild(div);
});
