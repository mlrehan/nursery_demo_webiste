import React, { useState } from 'react';
import { Utensils, Heart, CheckCircle2, ShieldCheck, Apple, Calendar, ArrowRight } from 'lucide-react';
import { nurseryImages, mealsFeatureData } from '../data/nurseryConfig';

interface MealsNutritionSectionProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const MealsNutritionSection: React.FC<MealsNutritionSectionProps> = ({ onOpenTour, onOpenEnquiry }) => {
  const [selectedMealIndex, setSelectedMealIndex] = useState(1); // Default lunch

  return (
    <section id="meals" className="py-20 lg:py-28 bg-[#FFF9EE] relative overflow-hidden">
      
      {/* Background soft shapes */}
      <div className="absolute -top-10 -left-10 w-80 h-80 rounded-full bg-[#FFF4CF] blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#FBE4E7]/50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Real Food Photography with Badges */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-[#F5CB59]/30 rounded-[44px] rotate-2 transform"></div>
            
            <div className="relative rounded-[36px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={nurseryImages.meals}
                alt="Nutritious, colourful nursery meal bowl prepared fresh for children"
                className="w-full h-[400px] sm:h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Floating Chef Promise Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-nursery border border-[#E2ECEB] flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#F5CB59] text-[#8C6B00] flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#263638]">Cooked Fresh Daily On-Site</div>
                  <div className="text-xs text-[#657477]">14 Major Allergens Managed • Halal & Vegetarian Friendly</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Menu & Nutritional Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/40 text-[#8C6B00] text-xs sm:text-sm font-bold">
              <Apple className="w-3.5 h-3.5 text-[#F27D88]" />
              <span>Nourishing Growing Minds & Bodies</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Happy tummies, happy little learners
            </h2>

            <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
              Mealtimes at Falgoon Little Star are joyful, social occasions. We serve balanced, nutrient-dense menus crafted to inspire adventurous palates, maintain steady energy, and instill lifelong positive eating habits.
            </p>

            {/* Meal Time Selector Tabs */}
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#263638]">
                Sample Daily Menu Breakdown:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {mealsFeatureData.map((meal, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedMealIndex(idx)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                      selectedMealIndex === idx
                        ? 'bg-[#159EAA] text-white shadow-xs'
                        : 'bg-white text-[#657477] hover:bg-[#DDF4F2] border border-[#E2ECEB]'
                    }`}
                  >
                    {meal.mealTime}
                  </button>
                ))}
              </div>

              {/* Active Meal Details Card */}
              <div className="bg-white p-5 rounded-2xl border border-[#E2ECEB] shadow-xs space-y-2">
                <div className="font-display font-bold text-base text-[#263638]">
                  {mealsFeatureData[selectedMealIndex].sampleDish}
                </div>
                <p className="text-xs text-[#657477] leading-relaxed">
                  <strong className="text-[#087681]">Nutritional benefit:</strong> {mealsFeatureData[selectedMealIndex].nutritionNotes}
                </p>
              </div>
            </div>

            {/* Dietary Care Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#263638] bg-white p-3 rounded-xl border border-[#E2ECEB]">
                <CheckCircle2 className="w-4 h-4 text-[#159EAA] shrink-0" />
                <span>Zero Refined Sugars</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#263638] bg-white p-3 rounded-xl border border-[#E2ECEB]">
                <ShieldCheck className="w-4 h-4 text-[#159EAA] shrink-0" />
                <span>Strict Allergen Protocols</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#263638] bg-white p-3 rounded-xl border border-[#E2ECEB]">
                <Heart className="w-4 h-4 text-[#F27D88] shrink-0" />
                <span>Baby Weaning Support</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenTour}
                className="px-7 py-3.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-teal-glow transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Book a Tour & Discuss Dietary Needs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
