document.addEventListener("DOMContentLoaded", () => {
  const userName = localStorage.getItem("userName") || "Roommate";
  document.getElementById("userName").innerText = userName;

  // Simulated data — later connect to DB
  const totalSpent = 3400;
  const totalBudget = 5000;
  const upcoming = [
    { title: "Electricity Bill", date: "2025-10-20" },
    { title: "Groceries", date: "2025-10-25" },
  ];

  document.getElementById("totalSpent").innerText = `₹${totalSpent}`;
  document.getElementById("budgetRemaining").innerText = `₹${totalBudget - totalSpent}`;

  const alertBox = document.getElementById("alertBox");
  if (totalSpent > totalBudget) alertBox.style.display = "block";

  const upcomingList = document.getElementById("upcomingBills");
  upcomingList.innerHTML = upcoming
    .map(b => `<li>${b.title} - ${b.date}</li>`)
    .join("");
});
