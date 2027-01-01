const STORAGE_KEY = "financeflow_transactions";
const BUDGET_KEY = "financeflow_budget";
const THEME_KEY = "financeflow_theme";
let toastTimer = null;

function getTransactions() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveTransactions(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function addTransaction(tx) {
  const list = getTransactions();
  list.unshift(tx);
  saveTransactions(list);
}

function updateTransaction(updatedTx) {
  const list = getTransactions().map((item) =>
    item.id === updatedTx.id ? updatedTx : item
  );
  saveTransactions(list);
}

function deleteTransaction(id) {
  const list = getTransactions().filter((item) => item.id !== id);
  saveTransactions(list);
}

function getBudget() {
  return Number(localStorage.getItem(BUDGET_KEY)) || 0;
}

function saveBudget(limit) {
  localStorage.setItem(BUDGET_KEY, String(limit));
}

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* Floating toast so feedback works on every page */
function showToast(message) {
  let toast = document.getElementById("appToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "appToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* Refresh whichever page is currently open */
function refreshCurrentPage() {
  if (typeof renderDashboard === "function") renderDashboard();
  if (typeof renderTransactions === "function") renderTransactions();
  if (typeof renderChartsAndBudget === "function") renderChartsAndBudget();
  renderDataStatus();
}

/* Keep Dark Mode saved when switching between pages */
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }
  if (toggleBtn) {
    toggleBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
      toggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
      if (typeof renderChartsAndBudget === "function") {
        renderChartsAndBudget();
      }
    });
  }
}

/* Data & Export Page Controls (data.html) */
function showDataMessage(text) {
  const el = document.getElementById("dataMessage");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("hidden");
}

function renderDataStatus() {
  const countEl = document.getElementById("storedCount");
  const budgetEl = document.getElementById("storedBudget");
  if (!countEl || !budgetEl) return;

  countEl.textContent = getTransactions().length;
  const budget = getBudget();
  budgetEl.textContent = budget > 0 ? formatINR(budget) : "Not Set";
}

function loadSampleData() {
  const sample = [
    { id: 101, title: "Monthly Allowance / Stipend", amount: 15000, type: "income", category: "Salary", date: "2026-12-01" },
    { id: 102, title: "Metro & Bus Pass", amount: 650, type: "expense", category: "Travel", date: "2026-12-05" },
    { id: 103, title: "Groceries", amount: 2400, type: "expense", category: "Food", date: "2026-12-10" },
    { id: 104, title: "Internet & Mobile Bill", amount: 1200, type: "expense", category: "Bills", date: "2026-12-14" },
    { id: 105, title: "Canteen & Snacks", amount: 1850, type: "expense", category: "Food", date: "2026-12-20" },
    { id: 106, title: "Headphones", amount: 1999, type: "expense", category: "Shopping", date: "2026-12-24" }
  ];
  saveTransactions(sample);
  saveBudget(9000);
  refreshCurrentPage();
  showDataMessage("Sample data and ₹9,000 monthly budget loaded!");
  showToast("Sample data loaded (6 entries + ₹9,000 budget)");
}

function exportToCSV() {
  const list = getTransactions();
  if (list.length === 0) {
    alert("No transactions to export.");
    return;
  }
  const headers = ["Date", "Title", "Category", "Type", "Amount"];
  const rows = list.map((t) => [
    t.date,
    `"${t.title.replace(/"/g, '""')}"`,
    t.category,
    t.type,
    t.amount
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses.csv";
  a.click();
  URL.revokeObjectURL(url);
  showDataMessage("Downloaded expenses.csv successfully.");
  showToast("Exported expenses.csv");
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderDataStatus();

  const navLoadBtn = document.getElementById("navLoadSampleBtn");
  const loadBtn = document.getElementById("loadSampleBtn");
  const exportBtn = document.getElementById("exportCsvBtn");
  const clearBtn = document.getElementById("clearDataBtn");

  if (navLoadBtn) navLoadBtn.addEventListener("click", loadSampleData);
  if (loadBtn) loadBtn.addEventListener("click", loadSampleData);
  if (exportBtn) exportBtn.addEventListener("click", exportToCSV);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Clear all saved transactions and budget?")) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(BUDGET_KEY);
        refreshCurrentPage();
        showDataMessage("All saved data has been cleared.");
        showToast("All saved data cleared");
      }
    });
  }
});
