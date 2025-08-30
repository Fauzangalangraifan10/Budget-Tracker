class TransactionList extends HTMLElement {
    connectedCallback() {
      this.render();
    }
  
    render() {
      this.innerHTML = `
        <section class="transaction-list-container">
          <h3>Riwayat Transaksi</h3>
          <div id="list-item-container">
            <p>Belum ada transaksi.</p>
          </div>
        </section>
      `;
    }
  }
  
  customElements.define('transaction-list', TransactionList);