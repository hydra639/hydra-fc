const ADMIN_PASSWORD = "Hydra@092023";

document.getElementById("adminForm").addEventListener("submit", function(e){
  e.preventDefault();

  const password = document.getElementById("adminPassword").value;

  if(password === ADMIN_PASSWORD){
    alert("HYDRA Admin Login Successful 🔥");
    window.location.href = "admin.html";
  }else{
    alert("Invalid Admin Password ❌");
  }
});