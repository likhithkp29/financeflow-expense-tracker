let categoryChartInstance = null;
let comparisonChartInstance = null;

function initBudgetControls() {
  document.getElementById("saveBudgetBtn").addEventListener("click", () => {
    const val = parseFloat(document.getElementById("budgetInput").value);
    if (isNaN(val) || val <= 0) {
      alert("Enter a budget amount greater than 0.");
      return;
    }
    saveBudget(val);
    document.getElementById("budgetInput").value = "";
    renderChartsAndBudget();
  });
}

function renderChartsAndBudget() {
  const list = getTransactions();
  const totalIncome = list.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = list.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  // 1. Budget Bar
  const budget = getBudget();
  const fill = document.getElementById("budgetBarFill");
  const status = document.getElementById("budgetStatusText");

  if (budget <= 0) {
    fill.style.width = "0%";
    status.textContent = "No monthly budget set yet.";
  } else {
    const pct = Math.round((totalExpense / budget) * 100);
    fill.style.width = Math.min(pct, 100) + "%";

    if (pct >= 100) {
      fill.style.background = "var(--expense)";
      status.textContent = `Budget exceeded! Spent ${formatINR(totalExpense)} of ${formatINR(budget)} (${pct}%).`;
    } else if (pct >= 80) {
      fill.style.background = "var(--warning)";
      status.textContent = `Warning: You've used ${pct}% of your ${formatINR(budget)} budget (${formatINR(totalExpense)} spent).`;
    } else {
      fill.style.background = "var(--income)";
      status.textContent = `On track: Spent ${formatINR(totalExpense)} of ${formatINR(budget)} (${pct}%).`;
    }
  }

  // 2. Category Totals & Breakdown List
  const categoryTotals = {};
  list
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

  const summaryEl = document.getElementById("categorySummaryList");
  const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0) {
    summaryEl.innerHTML = `<li class="recent-meta">No expense data yet to summarize.</li>`;
  } else {
    summaryEl.innerHTML = entries
      .map(([cat, amt]) => {
        const share = totalExpense > 0 ? Math.round((amt / totalExpense) * 100) : 0;
        return `
          <li class="recent-item">
            <div>
              <strong>${escapeHtml(cat)}</strong>
              <div class="recent-meta">${share}% of total expenses</div>
            </div>
            <span class="amt-expense">${formatINR(amt)}</span>
          </li>
        `;
      })
      .join("");
  }

  if (typeof Chart === "undefined") return;

  const isDark = document.body.classList.contains("dark");
  const labelColor = isDark ? "#e2e8f0" : "#334155";
  const gridColor = isDark ? "#334155" : "#e2e8f0";

  // 3. Category Doughnut Chart
  const catLabels = Object.keys(categoryTotals);
  const catValues = Object.values(categoryTotals);

  if (categoryChartInstance) categoryChartInstance.destroy();
  categoryChartInstance = new Chart(document.getElementById("categoryChart"), {
    type: "doughnut",
    data: {
      labels: catLabels.length ? catLabels : ["No Expenses"],
      datasets: [
        {
          data: catValues.length ? catValues : [1],
          backgroundColor: catLabels.length
            ? ["#2563eb", "#16a34a", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"]
            : ["#cbd5e1"]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: labelColor } } }
    }
  });

  // 4. Income vs Expense Bar Chart
  if (comparisonChartInstance) comparisonChartInstance.destroy();
  comparisonChartInstance = new Chart(document.getElementById("comparisonChart"), {
    type: "bar",
    data: {
      labels: ["Income", "Expenses"],
      datasets: [
        {
          label: "Amount (₹)",
          data: [totalIncome, totalExpense],
          backgroundColor: ["#16a34a", "#dc2626"],
          borderRadius: 8
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: labelColor }, grid: { color: gridColor } },
        y: { beginAtZero: true, ticks: { color: labelColor }, grid: { color: gridColor } }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initBudgetControls();
  renderChartsAndBudget();
});
