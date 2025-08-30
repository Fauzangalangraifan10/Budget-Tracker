// Import semua yang kita butuhkan
import '../css/styles.css';
import './components/app-bar.js';
import './components/balance-display.js';
import './components/transaction-form.js';
import './components/transaction-list.js';
import './components/transaction-item.js';
import { getTransactions, addTransaction, deleteTransaction } from './api.js';

const main = () => {
  // Ambil elemen-elemen utama dari DOM
  const balanceDisplay = document.querySelector('balance-display');
  const transactionForm = document.querySelector('transaction-form');
  const transactionListContainer = document.querySelector('#list-item-container');
  const loadingIndicator = document.querySelector('#loading-indicator');

  const showLoading = () => (loadingIndicator.style.display = 'flex');
  const hideLoading = () => (loadingIndicator.style.display = 'none');

  // Fungsi utama untuk memuat dan merender data
  const loadTransactions = async () => {
    showLoading();
    try {
      const transactions = await getTransactions();

      // 1. Hitung Saldo
      let income = 0;
      let expense = 0;
      transactions.forEach((trx) => {
        if (trx.type === 'income') {
          income += trx.amount;
        } else {
          expense += trx.amount;
        }
      });
      const balance = income - expense;
      balanceDisplay.updateBalance({ income, expense, balance });

      // 2. Tampilkan Daftar Transaksi
      transactionListContainer.innerHTML = ''; // Kosongkan daftar sebelum diisi
      if (transactions.length > 0) {
        transactions.forEach((trx) => {
          const item = document.createElement('transaction-item');
          item.setTransaction(trx);
          transactionListContainer.appendChild(item);
        });
      } else {
        transactionListContainer.innerHTML = '<p>Belum ada transaksi.</p>';
      }
    } catch (error) {
      alert(error.message);
    } finally {
      hideLoading();
    }
  };

  // Event listener untuk form penambahan transaksi
  transactionForm.addEventListener('new-transaction', async (event) => {
    const { description, amount, type } = event.detail;
    const newTransaction = {
      description,
      amount,
      type,
      createdAt: new Date().toISOString(),
    };

    showLoading();
    try {
      await addTransaction(newTransaction);
      loadTransactions(); // Muat ulang data setelah berhasil menambah
    } catch (error) {
      alert(error.message);
    } finally {
      hideLoading();
    }
  });

  // Event listener untuk menghapus transaksi (menggunakan event delegation)
  document.body.addEventListener('delete-transaction', async (event) => {
    const { id } = event.detail;
    showLoading();
    try {
      await deleteTransaction(id);
      loadTransactions(); // Muat ulang data setelah berhasil menghapus
    } catch (error) {
      alert(error.message);
    } finally {
      hideLoading();
    }
  });

  // Muat data untuk pertama kali saat halaman dibuka
  loadTransactions();
};

document.addEventListener('DOMContentLoaded', main);