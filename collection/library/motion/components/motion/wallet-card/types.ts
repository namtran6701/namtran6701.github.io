import type { ReactNode } from "react";

export interface WalletAccount {
  id: string;
  name: string;
  address: string;
  /** Custom avatar. Default: a generated image seeded by the account id. */
  avatar?: ReactNode;
}

export interface WalletCardProps {
  accounts: WalletAccount[];
  /** Controlled active account id. */
  accountId?: string;
  /** Initially active account id. Default: the first account. */
  defaultAccountId?: string;
  onAccountChange?: (id: string) => void;
  balance: number;
  /** Text before the balance. Default: "$" */
  balancePrefix?: string;
  /** Change shown under the balance before it first moves. */
  defaultChange?: number;
  defaultBalanceHidden?: boolean;
  onSend?: () => void;
  onDeposit?: () => void;
  onSwap?: () => void;
  onBuy?: () => void;
  searchPlaceholder?: string;
  searchRecent?: string[];
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  hasNotifications?: boolean;
  onNotifications?: () => void;
  className?: string;
}
