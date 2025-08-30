class TransactionForm extends HTMLElement {
    connectedCallback() {
      this.render();
  
      this.querySelector('form').addEventListener('submit', (event) => {
        event.preventDefault();
        
        const description = this.querySelector('#description').value;
        const amount = parseFloat(this.querySelector('#amount').value);
        const type = this.querySelector('#type').value;
  
        if (description && amount > 0) {
          this.dispatchEvent(new CustomEvent('new-transaction', {
            detail: { description, amount, type },
            bubbles: true
          }));
          this.querySelector('form').reset();
        } else {
          alert('Deskripsi dan Jumlah harus diisi dengan benar.');
        }
      });
    }
  
    render() {
      this.innerHTML = `
        <section class="form-container">
          <h3>Tambah Transaksi Baru</h3>
          <form>
            <div class="form-group">
              <label for="description">Deskripsi</label>
              <input type="text" id="description" placeholder="Contoh: Beli Kopi" required />
            </div>
            <div class="form-group">
              <label for="amount">Jumlah (Rp)</label>
              <input type="number" id="amount" placeholder="Contoh: 25000" required />
            </div>
            <div class="form-group">
              <label for="type">Jenis</label>
              <select id="type" required>
                <option value="income">Pemasukan</option>
                <option value="expense">Pengeluaran</option>
              </select>
            </div>
            <button type="submit">Tambah</button>
          </form>
        </section>
      `;
    }
  }
  
  customElements.define('transaction-form', TransactionForm);