const heroImages = document.getElementById("heroImages");

// Pizza
const pizza = document.createElement("img");
pizza.setAttribute("src" ,"./img/image.png") 
pizza.className = "pizza";
heroImages.appendChild(pizza);

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", () => {
    // login.html sahifasiga o‘tish
    window.location.href = "login.html";
  });
});


