// src/api/portfolio.js
import { apiGet, apiPostForm, apiPostJson } from './client';

export function fetchDashboard() {
  return apiGet('/api/dashboard');
}

export function fetchAccounts() {
  return apiGet('/api/accounts');
}

export function createAccount(account) {
  return apiPostJson('/api/accounts', account);
}

export function fetchPositions() {
  return apiGet('/api/positions');
}

export function createPosition(form) {
  return apiPostForm('/api/positions', form);
}

export function fetchTrades() {
  return apiGet('/api/trades');
}

export function createTrade(form) {
  return apiPostForm('/api/trades', form);
}

