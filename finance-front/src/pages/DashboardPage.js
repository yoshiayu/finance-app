// src/pages/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { fetchDashboard } from '../api/portfolio';

function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard()
      .then(setSummary)
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return <div className="error">エラー: {error}</div>;
  }

  if (!summary) {
    return <div>読み込み中…</div>;
  }

  const { totalValue, totalCost, pl, byAssetClass } = summary;

  return (
    <div>
      <h2>ダッシュボード</h2>

      <div className="card-grid">
        <div className="card">
          <h3>評価額合計</h3>
          <p>{Number(totalValue).toLocaleString()} 円</p>
        </div>
        <div className="card">
          <h3>取得金額合計</h3>
          <p>{Number(totalCost).toLocaleString()} 円</p>
        </div>
        <div className="card">
          <h3>含み損益</h3>
          <p className={Number(pl) >= 0 ? 'pl-plus' : 'pl-minus'}>
            {Number(pl).toLocaleString()} 円
          </p>
        </div>
      </div>

      <h3>資産クラス別構成</h3>
      <table className="table">
        <thead>
          <tr>
            <th>資産クラス</th>
            <th>評価額</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(byAssetClass).map(([assetClass, value]) => (
            <tr key={assetClass}>
              <td>{assetClass}</td>
              <td>{Number(value).toLocaleString()} 円</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardPage;

