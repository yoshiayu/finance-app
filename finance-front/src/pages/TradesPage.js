// src/pages/TradesPage.js
import React, { useEffect, useState } from 'react';
import { fetchAccounts, fetchTrades, createTrade } from '../api/portfolio';

function TradesPage() {
  const [accounts, setAccounts] = useState([]);
  const [trades, setTrades] = useState([]);
  const [form, setForm] = useState({
    accountId: '',
    tradeDate: '',
    symbol: '',
    side: 'BUY',
    quantity: '',
    price: '',
  });
  const [error, setError] = useState('');

  const load = () => {
    fetchAccounts().then(setAccounts).catch((e) => setError(e.message));
    fetchTrades().then(setTrades).catch((e) => setError(e.message));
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
      await createTrade(form);
      setForm((prev) => ({
        ...prev,
        tradeDate: '',
        symbol: '',
        quantity: '',
        price: '',
      }));
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div>
      <h2>約定履歴</h2>

      {error && <div className="error">エラー: {error}</div>}

      <section className="section">
        <h3>約定登録</h3>
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <label>口座</label>
            <select
              name="accountId"
              value={form.accountId}
              onChange={handleChange}
              required
            >
              <option value="">選択してください</option>
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label>約定日</label>
            <input
              type="date"
              name="tradeDate"
              value={form.tradeDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>ティッカー</label>
            <input
              name="symbol"
              value={form.symbol}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>売買区分</label>
            <select
              name="side"
              value={form.side}
              onChange={handleChange}
            >
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </div>
          <div className="form-row">
            <label>数量</label>
            <input
              type="number"
              step="0.0001"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>単価</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn">
            追加
          </button>
        </form>
      </section>

      <section className="section">
        <h3>履歴一覧</h3>
        <table className="table">
          <thead>
            <tr>
              <th>日付</th>
              <th>口座</th>
              <th>ティッカー</th>
              <th>売買</th>
              <th>数量</th>
              <th>単価</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t) => (
              <tr key={t.id}>
                <td>{t.tradeDate}</td>
                <td>{t.account?.name}</td>
                <td>{t.symbol}</td>
                <td>{t.side}</td>
                <td>{Number(t.quantity).toLocaleString()}</td>
                <td>{Number(t.price).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default TradesPage;

