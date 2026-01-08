const user = localStorage.getItem("user");

if (!user) {
  window.location.href = "login.html";
} else {
  document.getElementById("user").textContent = "User: " + user;
}
