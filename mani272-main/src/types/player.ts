export interface PlayerData {
  accountId: string;
  accountType: number;
  nickname: string;
  region: string;
  level: number;
  exp: number;
  bannerId: number;
  headPic: number;
  rank: number;
  rankingPoints: number;
  badgeCnt: number;
  badgeId: number;
  seasonId: number;
  liked: number;
  showRank: boolean;
  lastLoginAt: string;
  csRank: number;
  csRankingPoints: number;
  maxRank: number;
  csMaxRank: number;
  gameBagShow: number;
  createAt: string;
  releaseVersion: string;
  showBrRank: boolean;
  showCsRank: boolean;
  externalIconInfo?: {
    status: string;
  };
  showType?: string;
  accountPrefers?: Record<string, unknown>;
  socialHighLightsWithBasicInfo?: Record<string, unknown>;
  primeLevel?: {
    primeLevel: string;
  };
}

export interface ProfileInfo {
  avatarId: number;
  clothes: number[];
  equippedItems: number[];
  EquippedSkills: number[];
  pvePrimaryWeapon: number;
  endTime: number;
  isMarkedStar: boolean;
}

export interface PetInfo {
  id: number;
  level: number;
  exp: number;
  isSelected: boolean;
  skinId: number;
  selectedSkillId: number;
}

export interface SocialInfo {
  accountId: string;
  language: string;
  signature: string;
  rankShow: string;
}

export interface DiamondCostRes {
  diamondCost: number;
}

export interface CreditScoreInfo {
  creditScore: number;
  rewardState: string;
  periodicSummaryEndTime: string;
}

export interface DeveloperInfo {
  developerName: string;
  signature: string;
  doNotRemoveCredits: boolean;
}

export interface PlayerResponse {
  playerData: PlayerData;
  profileInfo: ProfileInfo;
  guildInfo: Record<string, unknown>;
  petInfo: PetInfo;
  socialInfo: SocialInfo;
  diamondCostRes: DiamondCostRes;
  creditScoreInfo: CreditScoreInfo;
  developerInfo: DeveloperInfo;
}
