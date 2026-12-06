import { Mail } from 'lucide-react';
import type { ReactNode } from 'react';

interface HoverCardProps {
  title: string;
  subtitle: string;
  email?: string;
  image: string;
  imageAlt?: string;
  imagePosition?: string;
  badge?: string;
  description?: string;
  aspectRatio?: 'aspect-video' | 'aspect-[3/2]';
  extraContent?: ReactNode;
}

export default function HoverCard({
  title, subtitle, email, image, badge, description, imageAlt, imagePosition, aspectRatio = 'aspect-video', extraContent,
}: HoverCardProps) {
  return (
    <article className="photo-card photo-frame relative overflow-hidden rounded-2xl border border-white/15 bg-[#071c38]">
      <div className={`relative ${aspectRatio} overflow-hidden`}>
        <img src={image} alt={imageAlt ?? title} loading="lazy" decoding="async" className="photo-motion h-full w-full object-cover" style={{ objectPosition: imagePosition }} />
        {badge && (
          <span className="absolute top-3 left-3 bg-accent text-navy-dark text-xs font-bold uppercase px-3 py-1 rounded-full">{badge}</span>
        )}
      </div>
      <div className="px-5 py-4">
        <p className="text-xs text-accent font-bold uppercase tracking-wider">{subtitle}</p>
        <h3 className="text-xl md:text-2xl font-display font-bold text-white mt-1">{title}</h3>
        {description && <p className="text-sm text-gray-300 mt-2">{description}</p>}
        {email && (
          <a href={`mailto:${email}`} className="mt-3 inline-flex items-center gap-2 text-accent hover:text-white text-sm underline break-all">
            <Mail size={14} className="shrink-0" aria-hidden="true" />
            <span>{email}</span>
          </a>
        )}
        {extraContent && <div className="mt-3">{extraContent}</div>}
      </div>
    </article>
  );
}
