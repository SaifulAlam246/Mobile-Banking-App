const transactions = [];

//machine id -> input value
function getValueFromInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  return value;
}
//machine -> balance
function getBalance() {
  const balanceElement = document.getElementById("balance");
  const balance = balanceElement.innerText;
  return Number(balance);
}

// machine value -> set Balance

function setBalance(value) {
  const balanceElement = document.getElementById("balance");
  balanceElement.innerText = value;
}

//machine id > hide all > show id
function showOnly(id) {
  const all_forms = document.getElementsByClassName("form-hide");
  for(const form of all_forms){
     form.classList.add("hidden")
  }
  //id wala element ta ke tumi show kora
  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}

document.getElementById("showTransactions").addEventListener('click', function (){
    const main_div = document.createElement('div');
    main_div.className = "space-y-2 p-4";
    
    // Clear previous transactions
    const existingContainer = document.getElementById('transaction-container');
    if (existingContainer) {
        existingContainer.remove();
    }
    
    main_div.id = 'transaction-container';
    
    for(const transaction of transactions){
        const div = document.createElement('div');
        div.className = `p-3 rounded-lg shadow-sm ${
            transaction.type === 'Add Money' 
                ? 'bg-green-100 border-l-4 border-green-500 text-green-800' 
                : 'bg-red-100 border-l-4 border-red-500 text-red-800'
        }`;
        div.innerText = `Type: ${transaction.type} | Amount : ${transaction.amount}`;
        main_div.appendChild(div);
    }
    
    document.getElementById('transaction').appendChild(main_div);
})
