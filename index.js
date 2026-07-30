// ================= ADMIN LOGIN =================
const ADMIN_PASSWORD = "Hydra@092023";

const adminForm = document.getElementById("adminForm");

adminForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const password = document.getElementById("adminPassword").value.trim();

  if (password === ADMIN_PASSWORD) {
    // save admin session
    localStorage.setItem("hydraAdmin", "true");

    alert("HYDRA Admin Login Successful 🔥");

    // redirect to admin page
    window.location.href = "admin.html";
  } else {
    alert("Invalid Admin Password ❌");
  }
});