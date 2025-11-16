INSERT INTO accounts (name, broker, account_type) VALUES
('SBI 証券 NISA口座', 'SBI', 'NISA'),
('楽天証券 特定口座', 'Rakuten', '特定');

INSERT INTO positions (account_id, symbol, name, asset_class, quantity, avg_price, market_price) VALUES
(1, '1306.T', 'TOPIX 連動型上場投資信託', 'ETF', 100, 2200.00, 2300.00),
(1, '8035.T', '東京エレクトロン', '株式', 10, 25000.00, 28000.00),
(2, '9999.T', 'ダミー高配当株', '株式', 50, 1500.00, 1450.00);

INSERT INTO trades (account_id, trade_date, symbol, side, quantity, price) VALUES
(1, '2025-01-05', '1306.T', 'BUY', 100, 2200.00),
(1, '2025-02-10', '8035.T', 'BUY', 10, 25000.00),
(2, '2025-03-01', '9999.T', 'BUY', 50, 1500.00);

