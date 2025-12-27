let total = 0;

function addExpense() {
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const note = document.getElementById("note").value;

  if (!amount || !category) return;

  const date = new Date().toLocaleDateString();

  const div = document.createElement("div");
  div.className = "expense";

  div.innerHTML = `
    <span>${category} (${note})</span>
    <span>${date}</span>
    <div class="actions">
      <button onclick="deleteExpense(this, ${amount})">delete</button>
      <button>Edit</button>
    </div>
  `;

  document.getElementById("expense-list").appendChild(div);

  total += amount;
  document.getElementById("total").innerText = `Total expense: ${total}`;
//    amount.value = "";
  categoryInput.value = "";
   amountInput.value = "";
   noteInput.value = "";

}

function deleteExpense(btn, amount) {
  btn.closest(".expense").remove();
  total -= amount;
  document.getElementById("total").innerText = `Total expense: ${total}`;
}
