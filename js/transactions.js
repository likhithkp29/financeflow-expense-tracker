let editingId = null;

function initTransactions() {
  const form = document.getElementById("txForm");
  const dateInput = document.getElementById("txDate");
  const cancelBtn = document.getElementById("cancelEditBtn");
  dateInput.value = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("txTitle").value.trim();
    const amount = parseFloat(document.getElementById("txAmount").value);
    const type = document.getElementById("txType").value;
    const category = document.getElementById("txCategory").value;
    const date = dateInput.value;
    const errorEl = document.getElementById("formError");

    if (!title || isNaN(amount) || amount <= 0) {
      errorEl.textContent = "Please enter a valid title and amount greater than 0.";
      return;
    }

    errorEl.textContent = "";

    if (editingId !== null) {
      updateTransaction({ id: editingId, title, amount, type, category, date });
      resetFormMode();
    } else {
      addTransaction({ id: Date.now(), title, amount, type, category, date });
    }

    form.reset();
    dateInput.value = new Date().toISOString().split("T")[0];
    renderTransactions();
  });

  cancelBtn.addEventListener("click", () => {
    form.reset();
    dateInput.value = new Date().toISOString().split("T")[0];
    resetFormMode();
  });

  document.getElementById("searchInput").addEventListener("input", renderTransactions);
  document.getElementById("filterType").addEventListener("change", renderTransactions);
  document.getElementById("filterCategory").addEventListener("change", renderTransactions);
}

function resetFormMode() {
  editingId = null;
  document.getElementById("formHeading").textContent = "Add Transaction";
  document.getElementById("txSubmitBtn").textContent = "Add Transaction";
  document.getElementById("cancelEditBtn").classList.add("hidden");
}

function handleEdit(id) {
  const tx = getTransactions().find((item) => item.id === id);
  if (!tx) return;

  editingId = id;
  document.getElementById("txTitle").value = tx.title;
  document.getElementById("txAmount").value = tx.amount;
  document.getElementById("txType").value = tx.type;
  document.getElementById("txCategory").value = tx.category;
  document.getElementById("txDate").value = tx.date;
  document.getElementById("formHeading").textContent = "Edit Transaction";
  document.getElementById("txSubmitBtn").textContent = "Update Transaction";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleDelete(id) {
  if (editingId === id) {
    document.getElementById("txForm").reset();
    document.getElementById("txDate").value = new Date().toISOString().split("T")[0];
    resetFormMode();
  }
  deleteTransaction(id);
  renderTransactions();
}

function renderTransactions() {
  const tbody = document.getElementById("txList");
  const search = document.getElementById("searchInput").value.trim().toLowerCase();
  const typeFilter = document.getElementById("filterType").value;
  const catFilter = document.getElementById("filterCategory").value;

  const filtered = getTransactions().filter((tx) => {
    const matchText = tx.title.toLowerCase().includes(search);
    const matchType = typeFilter === "all" || tx.type === typeFilter;
    const matchCat = catFilter === "all" || tx.category === catFilter;
    return matchText && matchType && matchCat;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--muted);">No transactions found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((tx) => {
      const sign = tx.type === "income" ? "+" : "-";
      const amtClass = tx.type === "income" ? "amt-income" : "amt-expense";
      const badgeClass = tx.type === "income" ? "badge-income" : "badge-expense";
      return `
        <tr>
          <td>${escapeHtml(tx.date)}</td>
          <td>${escapeHtml(tx.title)}</td>
          <td>${escapeHtml(tx.category)}</td>
          <td><span class="badge ${badgeClass}">${tx.type}</span></td>
          <td class="${amtClass}">${sign}${formatINR(tx.amount)}</td>
          <td>
            <div class="action-btns">
              <button class="edit-btn" onclick="handleEdit(${tx.id})">Edit</button>
              <button class="delete-btn" onclick="handleDelete(${tx.id})">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  initTransactions();
  renderTransactions();
});
