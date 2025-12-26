const heroImages = document.getElementById("heroImages");

// Pizza
const pizza = document.createElement("img");
pizza.setAttribute("src", "./img/image.png");
pizza.className = "pizza";
heroImages.appendChild(pizza);

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", () => {
    // login.html sahifasiga o‘tish
    window.location.href = "login.html";
  });
});
const head = document.querySelector("#head");
const img = document.createElement("img");
const h1 = document.createElement("h1")
img.setAttribute("src", "./img/image copy.png");
img.className = "pizza2";
head.appendChild("pizza2");
h1.textContent = "dsfghghfght"
head.appendChild(h1)
