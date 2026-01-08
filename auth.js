const USER = {
  username: "admin",
  password: "12345"
};

function login() {
  const u = document.getElementById("username").value;
  const p = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (!u || !p) {
    error.textContent = "Fields cannot be empty!";
    return;
  }

  if (u === USER.username && p === USER.password) {
    localStorage.setItem("user", u);
    window.location.href = "dashboard.html";
  } else {
    error.textContent = "Invalid username or password";
  }
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
