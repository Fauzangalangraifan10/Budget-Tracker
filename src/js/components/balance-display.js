class BalanceDisplay extends HTMLElement {
    connectedCallback() {
      this.render();
    }
  
    // Method ini akan kita panggil nanti dari main.js untuk update data
    updateBalance({ income, expense, balance }) {
      this.querySelector('#income-amount').textContent = `Rp ${income.toLocaleString('id-ID')}`;
      this.querySelector('#expense-amount').textContent = `Rp ${expense.toLocaleString('id-ID')}`;
      this.querySelector('#balance-amount').textContent = `Rp ${balance.toLocaleString('id-ID')}`;
    }
  
    render() {
      this.innerHTML = `
        <section class="balance-container">
          <div class="balance-card income">
            <h4>Pemasukan</h4>
            <p id="income-amount">Rp 0</p>
          </div>
          <div class="balance-card expense">
            <h4>Pengeluaran</h4>
            <p id="expense-amount">Rp 0</p>
          </div>
          <div class="balance-card total">
            <h4>Saldo Akhir</h4>
            <p id="balance-amount">Rp 0</p>
          </div>
        </section>
      `;
    }
  }
  
  customElements.define('balance-display', BalanceDisplay);