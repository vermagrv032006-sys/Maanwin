import {
  Dices,
  Fish,
  Plane,
  Spade,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import type { GameCategoryCard } from '../data/content';

export const MAANWIN_LOGO_SRC = '/assets/aistudio/maanwin-768x768_ba6b2425.jpeg';

export function BrandEmblem({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <img
      src={MAANWIN_LOGO_SRC}
      alt="Maanwin logo"
      width={64}
      height={64}
      decoding="async"
      referrerPolicy="no-referrer"
      className={`${className} rounded-lg object-cover border border-[#FF7A00]/60 shadow-xs shrink-0 transition-transform duration-200 hover:scale-105 hover:rotate-1`}
    />
  );
}

export function HeroAppBadge() {
  return (
    <div className="hero-logo-float group mx-auto w-44 transition-transform duration-300 hover:scale-105 sm:w-52">
      <div className="logo-orbit-ring">
        <div className="logo-orbit-inner img-shine-overlay">
          <img
            src={MAANWIN_LOGO_SRC}
            alt="Maanwin official-style logo emblem"
            width={208}
            height={208}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
      </div>
    </div>
  );
}

export function CategoryIconBadge({
  iconKey,
  color,
}: {
  iconKey: GameCategoryCard['iconKey'];
  color: string;
}) {
  const Icon =
    iconKey === 'wingo'
      ? Dices
      : iconKey === 'slots'
      ? Sparkles
      : iconKey === 'plinko'
      ? Target
      : iconKey === 'poker'
      ? Spade
      : iconKey === 'aviator'
      ? Plane
      : iconKey === 'k3'
      ? Zap
      : iconKey === 'fishing'
      ? Fish
      : Trophy;

  return (
    <div
      className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#FF7A00]/60 bg-[#0B1220]"
      style={{ color }}
    >
      <Icon className="h-7 w-7" aria-hidden="true" />
    </div>
  );
}
