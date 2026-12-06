import type { ReactNode } from 'react';
import { getAssetPath } from '../../utils/assets';

export default function ClubHeading({ label, title, children }: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="club-heading">
      <div>
        <p className="sports-kicker">{label}</p>
        <h1>{title}</h1>
        {children}
      </div>
      <div className="heading-mascot" aria-hidden="true">
        <img src={getAssetPath('images/mascotte-hyene.webp')} alt="" width={480} height={719} />
      </div>
    </header>
  );
}
