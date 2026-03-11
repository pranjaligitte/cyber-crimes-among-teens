document.addEventListener("DOMContentLoaded", () => {
  const crimeForm = document.getElementById("crimeForm");
  const loginForm = document.getElementById("loginForm");
  const reportTable = document.getElementById("reportTable");
  
  // Dynamically add Logout button to admin page
  if (reportTable) { // Only on admin page
    let logoutBtn = document.createElement("button");
    logoutBtn.textContent = "Logout";
    logoutBtn.id = "logoutBtn";
    logoutBtn.style.margin = "20px";
    logoutBtn.style.padding = "10px 20px";
    logoutBtn.style.backgroundColor = "#ff4d4d";
    logoutBtn.style.color = "white";
    logoutBtn.style.border = "none";
    logoutBtn.style.borderRadius = "5px";
    logoutBtn.style.cursor = "pointer";
    logoutBtn.style.fontSize = "1rem";
    
    // Append logout button above the table
    reportTable.parentNode.insertBefore(logoutBtn, reportTable);

    // Add click event for logout
    logoutBtn.addEventListener("click", () => {
      // Optional: clear any session or localStorage data here
      window.location.href = "index7.html"; // Redirect to first random page
    });
  }

  // Handle crime report form
  if (crimeForm) {
    crimeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const type = document.getElementById("type").value;
      const description = document.getElementById("description").value;

      let reports = JSON.parse(localStorage.getItem("reports")) || [];
      reports.push({
        id: reports.length + 1,
        name,
        email,
        type,
        description,
        date: new Date().toLocaleString()
      });

      localStorage.setItem("reports", JSON.stringify(reports));
      alert("Report submitted successfully!");
      crimeForm.reset();
      window.location.href = "index7.html"; // Redirect after submit
    });
  }

  // Handle admin login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === "admin" && password === "admin123") {
        window.location.href = "admin.html";
      } else {
        alert("Invalid login!");
      }
    });
  }

  // Load reports in admin dashboard
  if (reportTable) {
    let reports = JSON.parse(localStorage.getItem("reports")) || [];
    reports.forEach(r => {
      let row = reportTable.insertRow();
      row.innerHTML = `
        <td>${r.id}</td>
        <td>${r.name}</td>
        <td>${r.email}</td>
        <td>${r.type}</td>
        <td>${r.description}</td>
        <td>${r.date}</td>
      `;
    });
  }
});
