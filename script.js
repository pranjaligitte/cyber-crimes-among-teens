// Save report in localStorage
document.addEventListener("DOMContentLoaded", () => {
  const crimeForm = document.getElementById("crimeForm");
  const loginForm = document.getElementById("loginForm");
  const reportTable = document.getElementById("reportTable");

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
      window.location.href = "index7.html";
    });
  }

  // Handle admin login
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      // Hardcoded credentials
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
