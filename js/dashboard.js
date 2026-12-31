function renderDashboard() {
  const list = getTransactions();
  const income = list.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const expense = list.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;
  const savingsRate = income > 0 ? Math.max(0, Math.round(((income - expense) / income) * 100)) : 0;

  document.getElementById("totalBalance").textContent = formatINR(balance);
  document.getElementById("totalIncome").textContent = formatINR(income);
  document.getElementById("totalExpense").textContent = formatINR(expense);
  document.getElementById("savingsRate").textContent = `${savingsRate}%`;

  // Budget preview bar
  const budget = getBudget();
  const fill = document.getElementById("dashBudgetFill");
  const status = document.getElementById("dashBudgetText");
  if (budget <= 0) {
    fill.style.width = "0%";
    status.textContent = "No monthly budget set yet. Visit Analytics or click Load Sample Data.";
  } else {
    const pct = Math.round((expense / budget) * 100);
    fill.style.width = Math.min(pct, 100) + "%";
    fill.style.background = pct >= 100 ? "var(--expense)" : pct >= 80 ? "var(--warning)" : "var(--income)";
    status.textContent = `Spent ${formatINR(expense)} of ${formatINR(budget)} (${pct}%).`;
  }

  // Recent 5 transactions
  const recentEl = document.getElementById("recentList");
  const recent = list.slice(0, 5);

  if (recent.length === 0) {
    recentEl.innerHTML = `<li class="recent-meta">No transactions yet. Click <strong>Load Sample Data</strong> at the top right or <a href="transactions.html" class="text-link">add one</a>.</li>`;
    return;
  }

  recentEl.innerHTML = recent
    .map((tx) => {
      const sign = tx.type === "income" ? "+" : "-";
      const cls = tx.type === "income" ? "amt-income" : "amt-expense";
      return `
        <li class="recent-item">
          <div>
            <strong>${escapeHtml(tx.title)}</strong>
            <div class="recent-meta">${escapeHtml(tx.category)} • ${escapeHtml(tx.date)}</div>
          </div>
          <span class="${cls}">${sign}${formatINR(tx.amount)}</span>
        </li>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", renderDashboard);
