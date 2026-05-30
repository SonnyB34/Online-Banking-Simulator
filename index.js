let hideDetails = true;
let balance = 5000;
let currentBalance = balance;

update();

function hideShowDetails() {
  hideDetails = !hideDetails

    if(hideDetails) {
        document.getElementById('account-number').innerText = '*******2345';
        document.getElementById('availableBalance').innerText = '$****';
        document.getElementById('eye-icon').src = 'assets/view.png';
    } else {
        document.getElementById('account-number').innerText = '1000222345';
        document.getElementById('availableBalance').innerText = `$${balance.toFixed(2)}`;
        document.getElementById('eye-icon').src = 'assets/hidden.png';
    }
};

function deposit() {
    const depositType = document.getElementById('deposit-type').value;
    const depositAmount = Number(document.getElementById('deposit-amount').value);
   

    balance = balance + depositAmount;
    update();

    document.getElementById('deposit-form').reset();
    document.getElementById('deposit-alert').style.display = 'block';

    addDepositToHistory(depositType, depositAmount);
}

function transferMoney() {
  const transferAccountNumber = document.getElementById('transfer-account-number').value;
  const transferName = document.getElementById('transfer-name').value;
  const transferType = document.getElementById('transfer-type').value;
  const transferAmount = Number(document.getElementById('transfer-amount').value);
  const purpose = document.getElementById('note').value;

  balance = balance - transferAmount;
  update();
  
  document.getElementById('transfer-form').reset()
  document.getElementById('transfer-alert').style.display = 'block'
  

  addTransferToHistory(transferType, transferName, transferAmount, transferAccountNumber, purpose)
}


function update() {
    document.getElementById('availableBalance').innerText = `$${balance.toFixed(2)}`;
    document.getElementById('current-balance').innerText = `$${balance.toFixed(2)}`;

};


function addDepositToHistory(depositType, depositAmount) {
  const parent = document.getElementById('transaction-history')

  const recordLi = document.createElement('li')
  recordLi.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-start')

  const leftSectionDiv = document.createElement('div')
  leftSectionDiv.classList.add('ms-2', 'me-auto')

  const div1 = document.createElement('div')
  div1.classList.add('fs-5', 'fw-bold')
  div1.innerText = `${depositType} Deposit`

  const div2 = document.createElement('div')
  div2.classList.add('text-muted')
  div2.innerText = `Method: ${depositType}`

  const div3 = document.createElement('div')
  div3.classList.add('text-muted')
  div3.innerText = `Time: ${new Date().toLocaleString()}`

  leftSectionDiv.append(div1, div2, div3)

  const rightSectionDiv = document.createElement('div')
  rightSectionDiv.classList.add('text-end')

  const txnAmountDiv = document.createElement('div')
  txnAmountDiv.classList.add('fs-5', 'fw-bold', 'text-success')
  txnAmountDiv.innerText = `+$${depositAmount.toFixed(2)}`

  const blnAmountDiv = document.createElement('div')
  blnAmountDiv.classList.add('text-muted')
  blnAmountDiv.innerText = `Balance: $${balance.toFixed(2)}`

  rightSectionDiv.append(txnAmountDiv, blnAmountDiv)

  recordLi.append(leftSectionDiv, rightSectionDiv)

  // Logic to keep the new node on the top of the history
  const existingHistory = parent.innerHTML
  parent.innerHTML = ''
  parent.append(recordLi)
  parent.innerHTML += existingHistory
}


function addTransferToHistory(transferType, transferName, transferAmount, transferAccountNumber, purpose) {
  const parent = document.getElementById('transaction-history')

  const recordLi = document.createElement('li')
  recordLi.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-start')

  const leftSectionDiv = document.createElement('div')
  leftSectionDiv.classList.add('ms-2', 'me-auto')

  const div1 = document.createElement('div')
  div1.classList.add('fs-5', 'fw-bold')
  div1.innerText = `${transferType} Transfer`

  const div2 = document.createElement('div')
  div2.classList.add('text-muted')
  const last2Digits = Number(transferAccountNumber) % 100
  div2.innerText = `To: ${transferName} (Account: XXX${last2Digits}) | Purpose: ${purpose}`

  const div3 = document.createElement('div')
  div3.classList.add('text-muted')
  div3.innerText = `Time: ${new Date().toLocaleString()}`

  leftSectionDiv.append(div1, div2, div3)

  const rightSectionDiv = document.createElement('div')
  rightSectionDiv.classList.add('text-end')

  const txnAmountDiv = document.createElement('div')
  txnAmountDiv.classList.add('fs-5', 'fw-bold', 'text-danger')
  txnAmountDiv.innerText = `-$${transferAmount.toFixed(2)}`

  const blnAmountDiv = document.createElement('div')
  blnAmountDiv.classList.add('text-muted')
  blnAmountDiv.innerText = `Balance: $${balance.toFixed(2)}`

  rightSectionDiv.append(txnAmountDiv, blnAmountDiv)

  recordLi.append(leftSectionDiv, rightSectionDiv)

  // Logic to keep the new node on the top of the history
  const existingHistory = parent.innerHTML
  parent.innerHTML = ''
  parent.append(recordLi)
  parent.innerHTML += existingHistory
}
