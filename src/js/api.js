// src/js/api.js

const BASE_URL = 'https://68b1efc7a860fe41fd60001b.mockapi.io/transactions';

// ... sisa kodenya tidak perlu diubah ...

const getTransactions = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Gagal mengambil data transaksi.');
  }
  return response.json();
};

const addTransaction = async (transaction) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });
  if (!response.ok) {
    throw new Error('Gagal menambahkan transaksi.');
  }
  return response.json();
};

const deleteTransaction = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Gagal menghapus transaksi.');
  }
  return response.json();
};

export { getTransactions, addTransaction, deleteTransaction };