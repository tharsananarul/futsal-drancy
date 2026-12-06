import { CLUB_DATA } from '../../data/clubData';
import { Trophy, Award } from 'lucide-react';
import { ClubLogo } from '../ui/ClubLogo';

export default function ResultsSection() {
  // Always display the 3 latest match results
  const recentResults = CLUB_DATA.recentResults.slice(0, 3);

  return (
    <section className="bg-navy-dark py-16 md:py-24 border-b border-white/5 overflow-hidden">
      <div className="section-container">
        <div
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Trophy className="text-accent" size={20} />
              <span className="text-accent font-black tracking-[0.3em] uppercase text-[10px]">3 Derniers Résultats Officiels</span>
            </div>
            <h2 className="text-3xl md:text-6xl text-white font-display font-black uppercase tracking-tighter">
              Derniers <span className="text-accent">Résultats</span>
            </h2>
          </div>
          <p className="text-gray-300 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] max-w-xs">
            Scores des trois derniers matchs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentResults.map((result, index) => (
            <div
              key={index}
              className="glass-card p-6 border border-white/5 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden"
            >

              <div className="flex justify-between items-start mb-6">
                <span className="text-[10px] md:text-xs font-black text-gray-300 uppercase tracking-widest">{result.date}</span>
                <span
                  className={`text-[10px] md:text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                    result.status === 'Victoire' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                    result.status === 'Nul' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}

                >
                  {result.status}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <ClubLogo name="DRANCY FUTSAL" className="w-8 h-8 md:w-9 md:h-9" />
                    <div className="space-y-1">
                      <p className="text-[10px] md:text-xs text-accent font-black uppercase tracking-tighter">{result.team}</p>
                      <p className="text-xl lg:text-2xl text-white font-black uppercase leading-none">DRANCY</p>
                    </div>
                  </div>
                  <div
                    className="text-3xl lg:text-4xl font-display font-black text-white"


                  >
                    {result.score.split(' - ')[0]}
                  </div>
                </div>

                <div className="h-px bg-white/15 w-full relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-linear-to-r from-transparent via-accent/30 to-transparent"

                    style={{ width: "60%" }}
                  />
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3 overflow-hidden">
                    <ClubLogo name={result.opponent} className="w-8 h-8 md:w-9 md:h-9 flex-shrink-0" />
                    <div className="space-y-1 overflow-hidden">
                      <p className="text-[10px] md:text-xs text-gray-300 font-bold uppercase tracking-tighter">Adversaire</p>
                      <p className="text-base lg:text-lg text-white/60 font-black uppercase leading-none truncate max-w-[100px] md:max-w-[120px]">{result.opponent}</p>
                    </div>
                  </div>
                  <div className="text-3xl lg:text-4xl font-display font-black text-gray-300">{result.score.split(' - ')[1]}</div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center space-x-2">
                  <Award size={14} className="text-accent" />
                  <span className="text-[10px] lg:text-xs text-gray-300 font-bold uppercase tracking-widest">{result.context}</span>
                </div>
                <span className="text-[10px] lg:text-xs text-gray-300 font-bold uppercase tracking-widest">{result.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
