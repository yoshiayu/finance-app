// src/pages/AccountsPage.js
import React, { useEffect, useState } from 'react';
import { fetchAccounts, createAccount } from '../api/portfolio';

function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({
    name: '',
    broker: '',
    accountType: '',
  });
  const [error, setError] = useState('');

  const load = () => {
    fetchAccounts()
      .then(setAccounts)
      .catch((e) => setError(e.message));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAccount(form);
      setForm({ name: '', broker: '', accountType: '' });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      <h2>口座管理</h2>

      {error && <div className="error">エラー: {error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <label>口座名</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <label>証券会社</label>
          <input
            name="broker"
            value={form.broker}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <label>口座種別</label>
          <input
            name="accountType"
            value={form.accountType}
            onChange={handleChange}
            placeholder="特定 / 一般 / NISA など"
            required
          />
        </div>
        <button type="submit" className="btn">
          追加
        </button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>口座名</th>
            <th>証券会社</th>
            <th>種別</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.name}</td>
              <td>{a.broker}</td>
              <td>{a.accountType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AccountsPage;

