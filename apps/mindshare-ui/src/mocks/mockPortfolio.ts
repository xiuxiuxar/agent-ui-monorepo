import { PortfolioResponse } from '../types';

export const mockPortfolio: PortfolioResponse = {
  address: '0x000000000000000000000000000000000000dEaD',
  current_portfolio_value: 1250.51,
  available_capital_usdc: 800.25,
  positions_value_usdc: 450.25,
  num_open_positions: 3,
  total_unrealized_pnl: 25.57,
  open_positions: [],
} as const;
