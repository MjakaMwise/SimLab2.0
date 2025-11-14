import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  icon: string;
  shortDescription: string;
  onClick: () => void;
}

export function getIconComponent(iconName: string): LucideIcon {
  return (Icons[iconName as keyof typeof Icons] as LucideIcon) || Icons.Sparkles;
}

export function ServiceCard({ title, icon, shortDescription, onClick }: ServiceCardProps) {
  const IconComponent = getIconComponent(icon);

  return (
    <div
      onClick={onClick}
      className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        <div className="mb-4 inline-flex p-4 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300">
          <IconComponent className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
          {title}
        </h3>

        <p className="text-cyan-100/80 text-sm mb-4">
          {shortDescription}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-3 transition-all duration-300">
            <span className="text-sm font-medium">Learn More</span>
            <Icons.ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
