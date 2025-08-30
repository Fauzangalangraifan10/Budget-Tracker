class TransactionItem extends HTMLElement {
    // Method ini akan kita panggil untuk mengirim data ke komponen
    setTransaction(transaction) {
      this._transaction = transaction;
      this.render();
    }
    
    connectedCallback() {
      this.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-button')) {
          this.dispatchEvent(new CustomEvent('delete-transaction', {
            detail: { id: this._transaction.id },
            bubbles: true
          }));
        }
      });
    }
  
    render() {
      const isIncome = this._transaction.type === 'income';
      this.innerHTML = `
        <div class="transaction-item ${isIncome ? 'income' : 'expense'}">
          <span>${this._transaction.description}</span>
          <span class="amount">
            ${isIncome ? '+' : '-'} Rp ${this._transaction.amount.toLocaleString('id-ID')}
          </span>
          <button class="delete-button">×</button>
        </div>
      `;
    }
  }
  
  customElements.define('transaction-item', TransactionItem);