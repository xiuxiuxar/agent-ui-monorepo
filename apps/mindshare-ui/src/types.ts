type Address = `0x${string}`;

/**
 * Position details from the portfolio response.
 */
type Position = {
  // Add position fields as needed when implementing position breakdown
  [key: string]: unknown;
};

/**
 * Portfolio response from the Mindshare agent.
 * Simplified structure focused on key metrics.
 */
export type PortfolioResponse = {
  address?: Address;
  current_portfolio_value: number; // USDC balance + open positions value
  available_capital_usdc: number; // Current USDC in SAFE
  positions_value_usdc: number; // Sum of open positions
  num_open_positions: number;
  total_unrealized_pnl: number; // Sum of unrealized PnL across positions
  open_positions: Position[]; // Individual position details (for future use)
};

export type WithdrawalFunds = {
  /** e.g., 1,500 USDC in smallest unit (e.g., 1,500,000,000) */
  amount: number;
  /** e.g., 1,500 USDC */
  total_value_usd: number;
  asset_breakdown: {
    token_symbol: string;
    /** e.g., 0.5 ETH or 500 USDC */
    value: number;
    /** e.g., $750 */
    value_usd: number;
  }[];
};

type FundsWithdrawalStatus = 'initiated' | 'withdrawing' | 'completed' | 'failed';

export type WithdrawalInitiateResponse = {
  id: string;
  status: FundsWithdrawalStatus;
  target_address: Address;
  estimated_value_usd: number;
  chain: 'base';
};

export type WithdrawalStatus = {
  status: FundsWithdrawalStatus;
  message: string;
  target_address: Address;
  chain: 'base';
  safe_address: Address;
  requested_at: string;
  estimated_value_usd: number;
  transaction_link: string | null;
};
