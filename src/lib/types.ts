export type Plan = "FREE" | "PREMIUM";
export type TrustTier = "NEW_TRADER" | "TRUSTED_TRADER" | "VERIFIED_TRADER";
export type PlatformType = "XBOX" | "PLAYSTATION";
export type ConditionType = "MINT" | "GOOD" | "FAIR";
export type GenerationType = "PS3" | "PS4" | "PS5" | "XBOX_360" | "XBOX_ONE" | "XBOX_SERIES";
export type GenreType =
  | "ACTION"
  | "ADVENTURE"
  | "RPG"
  | "SPORTS"
  | "RACING"
  | "SHOOTER"
  | "FIGHTING"
  | "PUZZLE"
  | "HORROR"
  | "OTHER";
export type SwapStatus = "PENDING" | "ACCEPTED" | "DECLINED" | "CANCELLED";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  cleanSwaps: number;
  trustTier: TrustTier;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string | null;
};

export type ApiListing = {
  id: string;
  code: string;
  title: string;
  platform: PlatformType;
  generation: GenerationType;
  genre: GenreType;
  condition: ConditionType;
  wants: string;
  trader: string;
  ownerId: string;
  ownerTrustTier: TrustTier;
  createdAt: string;
};

export type SwapRequestT = {
  id: string;
  status: SwapStatus;
  createdAt: string;
  targetListing: ApiListing;
  offerListing: ApiListing;
  requesterId: string;
  recipientId: string;
};

export type Conversation = {
  counterpartId: string;
  counterpartName: string;
  counterpartTrustTier: TrustTier;
  lastMessage: string;
  lastMessageAt: string;
  lastMessageWasMine: boolean;
  unread: number;
};

export type ThreadMessage = {
  id: string;
  body: string;
  fromMe: boolean;
  createdAt: string;
};

export const GENERATION_LABEL: Record<GenerationType, string> = {
  PS3: "PS3",
  PS4: "PS4",
  PS5: "PS5",
  XBOX_360: "Xbox 360",
  XBOX_ONE: "Xbox One",
  XBOX_SERIES: "Xbox Series X|S",
};

export const GENRE_LABEL: Record<GenreType, string> = {
  ACTION: "Action",
  ADVENTURE: "Adventure",
  RPG: "RPG",
  SPORTS: "Sports",
  RACING: "Racing",
  SHOOTER: "Shooter",
  FIGHTING: "Fighting",
  PUZZLE: "Puzzle",
  HORROR: "Horror",
  OTHER: "Other",
};

export const GENERATIONS_BY_PLATFORM: Record<PlatformType, GenerationType[]> = {
  XBOX: ["XBOX_360", "XBOX_ONE", "XBOX_SERIES"],
  PLAYSTATION: ["PS3", "PS4", "PS5"],
};
