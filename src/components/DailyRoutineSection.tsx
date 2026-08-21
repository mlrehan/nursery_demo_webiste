import React, { useState } from 'react';
import { 
  Sun, 
  Apple, 
  Sparkles, 
  Utensils, 
  TreePine, 
  Soup, 
  Moon, 
  Compass, 
  Coffee, 
  HeartHandshake,
  Clock,
  Info
} from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface DailyRoutineSectionProps {
  onOpenTour: () => void;
}

export const DailyRoutineSection: React.FC<DailyRoutineSectionProps> = ({ onOpenTour }) => {
  const { routines } = useCMS();
  const [filterCategory, setFilterCategory] = useState<'all' | 'learning' | 'meal' | 'outdoor' | 'care'>('all');

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun': return <Sun className="w-5 h-5 text-[#F5CB59]" />;
      case 'Apple': return <Apple className="w-5 h-5 text-[#F27D88]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#159EAA]" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-[#8C6B00]" />;
      case 'TreePine': return <TreePine className="w-5 h-5 text-[#48BB78]" />;
      case 'Soup': return <Soup className="w-5 h-5 text-[#F27D88]" />;
      case 'Moon': return <Moon className="w-5 h-5 text-[#159EAA]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#F5CB59]" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-[#8C6B00]" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5 text-[#F27D88]" />;
      default: return <Clock className="w-5 h-5 text-[#159EAA]" />;
    }
  };

  const stepsList = (routines && routines.length > 0) ? routines : [];

  const filteredSteps = filterCategory === 'all' 
    ? stepsList 
    : stepsList.filter(step => step.category === filterCategory);

  return (
    <section id="routine" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold">
            <Clock className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Predictable, Nurturing Structure</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            A happy rhythm to every day
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Children flourish when they know what to expect. Our daily schedule provides a reassuring balance of active play, group discovery, wholesome meals, and restful quiet time.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {[
              { id: 'all', label: 'All Daily Flow' },
              { id: 'meal', label: '🥣 Meals & Snacks' },
              { id: 'learning', label: '🎨 Play & Learning' },
              { id: 'outdoor', label: '🌿 Garden & Active' },
              { id: 'care', label: '💛 Welcome & Rest' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  filterCategory === tab.id
                    ? 'bg-[#159EAA] text-white shadow-xs'
                    : 'bg-[#F4FBFA] text-[#657477] hover:bg-[#DDF4F2] hover:text-[#087681]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#087681] bg-[#DDF4F2] px-3 py-1 rounded-full">
                    {step.timeSlot}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] flex items-center justify-center shadow-xs">
                    {renderIcon(step.icon)}
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-[#263638] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#657477] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Notice Callout */}
        <div className="mt-10 p-5 rounded-2xl bg-[#FFF4CF]/60 border border-[#F5CB59]/30 flex items-start gap-3.5 max-w-2xl mx-auto text-xs text-[#8C6B00]">
          <Info className="w-5 h-5 shrink-0 text-[#F5CB59] mt-0.5" />
          <p className="leading-relaxed">
            <strong>Individual Adaptations:</strong> Daily routines are flexibly adapted around babies’ individual sleep/feeding rhythms, children’s spontaneous interests, and special dietary needs.
          </p>
        </div>

      </div>
    </section>
  );
};
