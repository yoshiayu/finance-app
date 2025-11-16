// src/pages/PositionsPage.js
import React, { useEffect, useState, useMemo } from 'react';
import { fetchAccounts, fetchPositions, createPosition } from '../api/portfolio';

function PositionsPage() {
  const [accounts, setAccounts] = useState([]);
  const [positions, setPositions] = useState([]);
  const [form, setForm] = useState({
    accountId: '',
    symbol: '',
    name: '',
    assetClass: '株式',
    quantity: '',
    avgPrice: '',
    marketPrice: '',
  });
  const [filterAssetClass, setFilterAssetClass] = useState('');
  const [sortKey, setSortKey] = useState('valueDesc');
  const [error, setError] = useState('');

  const load = () => {
    fetchAccounts().then(setAccounts).catch((e) => setError(e.message));
    fetchPositions().then(setPositions).catch((e) => setError(e.message));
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
      await createPosition(form);
      setForm((prev) => ({
        ...prev,
        symbol: '',
        name: '',
        quantity: '',
        avgPrice: '',
        marketPrice: '',
      }));
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const decoratedPositions = useMemo(() => {
    return positions.map((p) => {
      const quantity = Number(p.quantity);
      const avgPrice = Number(p.avgPrice);
      const marketPrice = Number(p.marketPrice);
      const value = quantity * marketPrice;
      const cost = quantity * avgPrice;
      const pl = value - cost;
      return { ...p, value, cost, pl };
    });
  }, [positions]);

  const filtered = useMemo(() => {
    let list = decoratedPositions;
    if (filterAssetClass) {
      list = list.filter((p) => p.assetClass === filterAssetClass);
    }
    if (sortKey === 'valueDesc') {
      list = [...list].sort((a, b) => b.value - a.value);
    } else if (sortKey === 'plDesc') {
      list = [...list].sort((a, b) => b.pl - a.pl);
    }
    return list;
  }, [decoratedPositions, filterAssetClass, sortKey]);

  return (
    <div>
      <h2>ポジション一覧</h2>

      {error && <div className="error">エラー: {error}</div>}

      <section className="section">
        <h3>フィルタ / 並び替え</h3>
        <div className="filters">
          <label>
            資産クラス:
            <select
              value={filterAssetClass}
              onChange={(e) => setFilterAssetClass(e.target.value)}
            >
              <option value="">（すべて）</option>
              <option value="株式">株式</option>
              <option value="ETF">ETF</option>
              <option value="投信">投信</option>
              <option value="債券">債券</option>
            </select>
          </label>
          <label>
            並び順:
            <select
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
            >
              <option value="valueDesc">評価額（降順）</option>
              <option value="plDesc">含み損益（降順）</option>
            </select>
          </label>
        </div>
      </section>

      <section className="section">
        <h3>ポジション登録</h3>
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
            <label>ティッカー</label>
            <input
              name="symbol"
              value={form.symbol}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>銘柄名</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>資産クラス</label>
            <select
              name="assetClass"
              value={form.assetClass}
              onChange={handleChange}
            >
              <option value="株式">株式</option>
              <option value="ETF">ETF</option>
              <option value="投信">投信</option>
              <option value="債券">債券</option>
            </select>
          </div>
          <div className="form-row">
            <label>数量</label>
            <input
              name="quantity"
              type="number"
              step="0.0001"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>取得単価</label>
            <input
              name="avgPrice"
              type="number"
              step="0.01"
              value={form.avgPrice}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <label>現在値</label>
            <input
              name="marketPrice"
              type="number"
              step="0.01"
              value={form.marketPrice}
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
        <h3>ポジション一覧</h3>
        <table className="table">
          <thead>
            <tr>
              <th>口座</th>
              <th>ティッカー</th>
              <th>銘柄名</th>
              <th>資産クラス</th>
              <th>数量</th>
              <th>取得単価</th>
              <th>現在値</th>
              <th>評価額</th>
              <th>含み損益</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>{p.account?.name}</td>
                <td>{p.symbol}</td>
                <td>{p.name}</td>
                <td>{p.assetClass}</td>
                <td>{Number(p.quantity).toLocaleString()}</td>
                <td>{Number(p.avgPrice).toLocaleString()}</td>
                <td>{Number(p.marketPrice).toLocaleString()}</td>
                <td>{p.value.toLocaleString()}</td>
                <td className={p.pl >= 0 ? 'pl-plus' : 'pl-minus'}>
                  {p.pl.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default PositionsPage;

