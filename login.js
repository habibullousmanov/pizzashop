function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  // oddiy login (demo)
  if (user === "admin" && pass === "1234") {
    localStorage.setItem("login", "true");
    window.location.href = "index.html";
  } else {
    error.textContent = "Username yoki password noto‘g‘ri!";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", () => {
    // login.html sahifasiga o‘tish
    window.location.href = "login.html";
  });
});

