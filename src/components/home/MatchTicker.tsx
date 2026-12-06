import { CLUB_DATA } from '../../data/clubData';

export default function MatchTicker() {
  return (
    <ul className="flex flex-wrap gap-3 bg-[#020d1c] px-4 py-3 border-b border-white/10">
      {CLUB_DATA.recentResults.slice(0, 3).map(result => (
        <li key={`${result.team}-${result.date}-${result.opponent}`} className="text-sm text-gray-200">
          {result.team} – {result.opponent} <strong className="text-accent">{result.score}</strong>
        </li>
      ))}
    </ul>
  );
}
