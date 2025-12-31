import { PlayerResponse } from "@/types/player";
import { StatCard } from "./StatCard";
import {
  User, Trophy, Star, Heart, Shield, Gem,
  Calendar, Clock, Award, Gamepad2, Cat,
  MessageSquare, Globe, Zap, Crown, Eye, EyeOff,
  Shirt, Package, Sparkles, Image, Flag, Hash
} from "lucide-react";

interface PlayerProfileProps {
  data: PlayerResponse;
}

const getRankName = (rank: number): string => {
  if (rank >= 301) return "Grandmaster";
  if (rank >= 221) return "Heroic";
  if (rank >= 201) return "Diamond";
  if (rank >= 151) return "Platinum";
  if (rank >= 101) return "Gold";
  if (rank >= 51) return "Silver";
  return "Bronze";
};

const formatTimestamp = (timestamp: string): string => {
  const date = new Date(parseInt(timestamp) * 1000);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const PROFILE_CARD_API = "https://card.sukhdaku.qzz.io/api/profile";
const OUTFIT_API = "https://outfit.sukhdaku.qzz.io/api/v1/profile";

export const PlayerProfile = ({ data }: PlayerProfileProps) => {
  const { playerData, profileInfo, petInfo, socialInfo, diamondCostRes, creditScoreInfo } = data;

  const profileCardUrl = `${PROFILE_CARD_API}?uid=${playerData.accountId}&region=${playerData.region}`;

  return (
    <section className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Player Header */}
        <div className="glass-card rounded-2xl p-6 md:p-8 mb-8 neon-border animate-pulse-glow">
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <User className="w-16 h-16 text-primary-foreground" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded-full">
                LV.{playerData.level}
              </div>
              {playerData.primeLevel?.primeLevel && (
                <div className="absolute -top-2 -left-2 bg-neon-gold text-background text-xs font-bold px-2 py-1 rounded-full">
                  👑 Prime
                </div>
              )}
            </div>

            {/* Player Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <h2 className="font-orbitron text-3xl md:text-4xl font-black gradient-text">
                  {playerData.nickname}
                </h2>
                {playerData.showType && (
                  <span className="bg-neon-purple/20 text-neon-purple text-xs px-2 py-1 rounded-full border border-neon-purple/30">
                    {playerData.showType}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  {playerData.region}
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  UID: {playerData.accountId}
                </span>
                <span className="flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  {playerData.releaseVersion}
                </span>
                {playerData.externalIconInfo?.status && (
                  <span className="flex items-center gap-1 text-neon-green">
                    <Flag className="w-4 h-4" />
                    {playerData.externalIconInfo.status}
                  </span>
                )}
              </div>
              {socialInfo.signature && (
                <p className="mt-3 text-foreground/80 italic">"{socialInfo.signature}"</p>
              )}
            </div>

            {/* Likes */}
            <div className="text-center">
              <div className="flex items-center gap-2 text-neon-red">
                <Heart className="w-8 h-8 fill-current" />
                <span className="font-orbitron text-3xl font-bold">{playerData.liked.toLocaleString()}</span>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Likes</p>
            </div>
          </div>
        </div>

        {/* Profile Card Image */}
        <div className="glass-card rounded-2xl p-6 mb-8 neon-border">
          <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-purple">
            <Image className="w-6 h-6" />
            Profile Card
          </h3>
          <div className="flex justify-center">
            <img
              src={profileCardUrl}
              alt={`${playerData.nickname}'s Profile Card`}
              className="max-w-full h-auto rounded-xl shadow-lg shadow-primary/20"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Outfit Preview */}
        <div className="glass-card rounded-2xl p-6 mb-8 neon-border">
          <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-pink">
            <Shirt className="w-6 h-6" />
            Outfit Preview
          </h3>
          <div className="flex justify-center">
            <img
              src={`${OUTFIT_API}?uid=${playerData.accountId}&bg=1`}
              alt={`${playerData.nickname}'s Outfit`}
              className="max-w-full h-auto rounded-xl shadow-lg shadow-primary/20"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Trophy className="w-5 h-5" />}
            label="BR Rank"
            value={getRankName(playerData.rank)}
            subValue={`${playerData.rankingPoints} RP`}
            color="gold"
          />
          <StatCard
            icon={<Crown className="w-5 h-5" />}
            label="CS Rank"
            value={getRankName(playerData.csRank)}
            subValue={`${playerData.csRankingPoints} RP`}
            color="purple"
          />
          <StatCard
            icon={<Star className="w-5 h-5" />}
            label="Max BR Rank"
            value={getRankName(playerData.maxRank)}
            color="cyan"
          />
          <StatCard
            icon={<Award className="w-5 h-5" />}
            label="Max CS Rank"
            value={getRankName(playerData.csMaxRank)}
            color="orange"
          />
          <StatCard
            icon={<Gamepad2 className="w-5 h-5" />}
            label="Level"
            value={playerData.level}
            subValue={`${playerData.exp.toLocaleString()} EXP`}
            color="green"
          />
          <StatCard
            icon={<Award className="w-5 h-5" />}
            label="Badges"
            value={playerData.badgeCnt}
            subValue={`ID: ${playerData.badgeId}`}
            color="purple"
          />
          <StatCard
            icon={<Gem className="w-5 h-5" />}
            label="Diamonds Spent"
            value={diamondCostRes.diamondCost.toLocaleString()}
            color="cyan"
          />
          <StatCard
            icon={<Shield className="w-5 h-5" />}
            label="Credit Score"
            value={creditScoreInfo.creditScore}
            color="green"
          />
        </div>

        {/* Visibility & IDs Section */}
        <div className="glass-card rounded-xl p-6 mb-8">
          <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-cyan">
            <Eye className="w-6 h-6" />
            Visibility & IDs
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Eye className="w-3 h-3" /> Show BR Rank
              </p>
              <p className="font-bold font-orbitron flex items-center gap-1">
                {playerData.showBrRank ? <Eye className="w-4 h-4 text-neon-green" /> : <EyeOff className="w-4 h-4 text-neon-red" />}
                {playerData.showBrRank ? "Yes" : "No"}
              </p>
            </div>
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Eye className="w-3 h-3" /> Show CS Rank
              </p>
              <p className="font-bold font-orbitron flex items-center gap-1">
                {playerData.showCsRank ? <Eye className="w-4 h-4 text-neon-green" /> : <EyeOff className="w-4 h-4 text-neon-red" />}
                {playerData.showCsRank ? "Yes" : "No"}
              </p>
            </div>
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Hash className="w-3 h-3" /> Banner ID
              </p>
              <p className="font-bold font-orbitron">{playerData.bannerId}</p>
            </div>
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Hash className="w-3 h-3" /> Head Pic
              </p>
              <p className="font-bold font-orbitron">{playerData.headPic}</p>
            </div>
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Package className="w-3 h-3" /> Game Bag Show
              </p>
              <p className="font-bold font-orbitron">{playerData.gameBagShow}</p>
            </div>
            <div className="bg-background/30 rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                <Hash className="w-3 h-3" /> Account Type
              </p>
              <p className="font-bold font-orbitron">{playerData.accountType}</p>
            </div>
            {playerData.primeLevel?.primeLevel !== undefined && (
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <Crown className="w-3 h-3" /> Prime Level
                </p>
                <p className="font-bold font-orbitron text-neon-gold">
                  {String(playerData.primeLevel.primeLevel).replace(/<:[^>]+>/g, '').trim()}
                </p>
              </div>
            )}
            {profileInfo?.avatarId && (
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <User className="w-3 h-3" /> Avatar ID
                </p>
                <p className="font-bold font-orbitron">{profileInfo.avatarId}</p>
              </div>
            )}
          </div>
        </div>

        {/* Equipped Items Section */}
        {profileInfo && (profileInfo.equippedItems?.length > 0 || profileInfo.clothes?.length > 0 || profileInfo.EquippedSkills?.length > 0) && (
          <div className="glass-card rounded-xl p-6 mb-8">
            <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-orange">
              <Sparkles className="w-6 h-6" />
              Equipment & Skills
            </h3>
            <div className="space-y-4">
              {profileInfo.equippedItems?.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Package className="w-4 h-4" /> Equipped Items ({profileInfo.equippedItems.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {profileInfo.equippedItems.map((itemId, index) => (
                      <span key={index} className="bg-neon-purple/20 text-neon-purple text-xs px-3 py-1 rounded-full border border-neon-purple/30 font-orbitron">
                        {itemId}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {profileInfo.clothes?.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Shirt className="w-4 h-4" /> Clothes ({profileInfo.clothes.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {profileInfo.clothes.map((clothId, index) => (
                      <span key={index} className="bg-neon-cyan/20 text-neon-cyan text-xs px-3 py-1 rounded-full border border-neon-cyan/30 font-orbitron">
                        {clothId}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {profileInfo.EquippedSkills?.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                    <Zap className="w-4 h-4" /> Equipped Skills ({profileInfo.EquippedSkills.length})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {profileInfo.EquippedSkills.map((skillId, index) => (
                      <span key={index} className="bg-neon-green/20 text-neon-green text-xs px-3 py-1 rounded-full border border-neon-green/30 font-orbitron">
                        {skillId}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Additional Info Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Pet Info */}
          {petInfo && petInfo.id && (
            <div className="glass-card rounded-xl p-6">
              <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-orange">
                <Cat className="w-6 h-6" />
                Pet Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground uppercase">Pet ID</p>
                  <p className="font-bold font-orbitron">{petInfo.id}</p>
                </div>
                <div className="bg-background/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground uppercase">Level</p>
                  <p className="font-bold font-orbitron">{petInfo.level}</p>
                </div>
                <div className="bg-background/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground uppercase">Experience</p>
                  <p className="font-bold font-orbitron">{petInfo.exp}</p>
                </div>
                <div className="bg-background/30 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground uppercase">Selected</p>
                  <p className="font-bold font-orbitron">{petInfo.isSelected ? "Yes" : "No"}</p>
                </div>
                {petInfo.skinId > 0 && (
                  <div className="bg-background/30 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground uppercase">Skin ID</p>
                    <p className="font-bold font-orbitron">{petInfo.skinId}</p>
                  </div>
                )}
                {petInfo.selectedSkillId > 0 && (
                  <div className="bg-background/30 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground uppercase">Skill ID</p>
                    <p className="font-bold font-orbitron">{petInfo.selectedSkillId}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Account Info */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="font-orbitron text-xl font-bold mb-4 flex items-center gap-2 text-neon-cyan">
              <User className="w-6 h-6" />
              Account Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> Created
                </p>
                <p className="font-bold font-orbitron text-sm">{formatTimestamp(playerData.createAt)}</p>
              </div>
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3" /> Last Login
                </p>
                <p className="font-bold font-orbitron text-sm">{formatTimestamp(playerData.lastLoginAt)}</p>
              </div>
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" /> Language
                </p>
                <p className="font-bold font-orbitron">{socialInfo.language}</p>
              </div>
              <div className="bg-background/30 rounded-lg p-3">
                <p className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                  <Gamepad2 className="w-3 h-3" /> Season
                </p>
                <p className="font-bold font-orbitron">S{playerData.seasonId}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
