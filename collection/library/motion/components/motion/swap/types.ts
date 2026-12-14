export type TokenSide = "from" | "to";

export interface Chain {
  id: string;
  name: string;
  /** Background and text classes for the chain badge. */
  tone: string;
  /** Short glyph shown inside the chain badge. */
  symbol: string;
}

export interface Token {
  id: string;
  symbol: string;
  name: string;
  /** Id of the chain this token lives on. */
  chainId: string;
  balance?: number;
  /** Price in US dollars. Without it, quotes fall back to a 1:1 rate. */
  usd?: number;
  /** Shortened contract address shown in the picker. */
  address?: string;
  popular?: boolean;
  trending?: boolean;
}
