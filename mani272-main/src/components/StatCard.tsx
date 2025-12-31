import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  subValue?: string;
  color?: "cyan" | "orange" | "purple" | "green" | "gold";
}

const colorClasses = {
  cyan: "text-neon-cyan border-neon-cyan/30 shadow-[0_0_15px_hsla(185,100%,50%,0.2)]",
  orange: "text-neon-orange border-neon-orange/30 shadow-[0_0_15px_hsla(25,100%,55%,0.2)]",
  purple: "text-neon-purple border-neon-purple/30 shadow-[0_0_15px_hsla(280,80%,60%,0.2)]",
  green: "text-neon-green border-neon-green/30 shadow-[0_0_15px_hsla(150,100%,45%,0.2)]",
  gold: "text-neon-gold border-neon-gold/30 shadow-[0_0_15px_hsla(45,100%,55%,0.2)]",
};

export const StatCard = ({ icon, label, value, subValue, color = "cyan" }: StatCardProps) => {
  return (
    <div className={`glass-card rounded-xl p-4 border ${colorClasses[color]} transition-all duration-300 hover:scale-105`}>
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-background/50 ${colorClasses[color].split(' ')[0]}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
          <p className="text-xl font-bold font-orbitron truncate">{value}</p>
          {subValue && <p className="text-xs text-muted-foreground">{subValue}</p>}
        </div>
      </div>
    </div>
  );
};
