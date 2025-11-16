DROP TABLE IF EXISTS trades;
DROP TABLE IF EXISTS positions;
DROP TABLE IF EXISTS accounts;

CREATE TABLE accounts (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    broker VARCHAR(50) NOT NULL,
    account_type VARCHAR(50) NOT NULL
);

CREATE TABLE positions (
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL REFERENCES accounts (id),
    symbol VARCHAR(50) NOT NULL,
    name VARCHAR(200) NOT NULL,
    asset_class VARCHAR(50) NOT NULL,
    quantity NUMERIC(19,4) NOT NULL,
    avg_price NUMERIC(19,4) NOT NULL,
    market_price NUMERIC(19,4) NOT NULL
);

CREATE TABLE trades (
    id BIGSERIAL PRIMARY KEY,
    account_id BIGINT NOT NULL REFERENCES accounts (id),
    trade_date DATE NOT NULL,
    symbol VARCHAR(50) NOT NULL,
    side VARCHAR(10) NOT NULL,
    quantity NUMERIC(19,4) NOT NULL,
    price NUMERIC(19,4) NOT NULL
);

