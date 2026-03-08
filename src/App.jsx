import { useState } from 'react';
import { Copy, CheckCheck, RefreshCw, UtensilsCrossed } from 'lucide-react';
import { generateWeekPlan, regenerateDay, formatCopyText, getWeekStart } from './utils/planGenerator';
import { DayCard } from './components/DayCard';

function weekRangeLabel() {
  const monday = getWeekStart();
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  const fmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long' });
  return `${fmt(monday)} – ${fmt(sunday)}`;
}

export default function App() {
  const [plan, setPlan]     = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate   = () => setPlan(generateWeekPlan());
  const handleRegenerate = (i) => setPlan((prev) => regenerateDay(prev, i));

  const handleCopy = () => {
    navigator.clipboard.writeText(formatCopyText(plan)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const avgProtein = plan
    ? Math.round(plan.reduce((s, d) => s + d.proteinEst, 0) / plan.length)
    : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <UtensilsCrossed size={20} className="text-gray-700" />
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">Meal Planner</h1>
              <p className="text-[11px] text-gray-400">
                1 chicken main · 1 high-protein veg · side · salad &nbsp;|&nbsp; ~100g protein from meals
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {plan && (
              <>
                <span className="text-[11px] text-gray-400 mr-1 hidden sm:block">
                  Week avg:&nbsp;<span className="font-semibold text-gray-600">~{avgProtein}g protein</span>
                  <span className="text-gray-300 ml-1">+ ~50g shake/breakfast = ~{avgProtein + 50}g total</span>
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm border border-gray-300 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  {copied ? <CheckCheck size={14} className="text-green-600" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied!' : 'Copy for Cook'}</span>
                </button>
              </>
            )}
            <button
              onClick={handleGenerate}
              className="flex items-center gap-1.5 text-sm bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              <RefreshCw size={14} />
              <span>{plan ? 'New Week Plan' : 'Generate 7-Day Plan'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-6 py-6">
        {!plan ? (
          <div className="flex flex-col items-center justify-center py-40 text-center">
            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-5">
              <UtensilsCrossed size={26} className="text-gray-400" />
            </div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Ready to plan your week?</h2>
            <p className="text-sm text-gray-400 max-w-xs">
              One chicken dish, one high-protein veg dish, a quick side, and a salad — every day of the week.
            </p>
            <button
              onClick={handleGenerate}
              className="mt-6 flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-700 transition-colors"
            >
              <RefreshCw size={14} />
              Generate 7-Day Plan
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <p className="text-xs text-gray-400">
                Week of <span className="font-medium text-gray-600">{weekRangeLabel()}</span>
              </p>
              <p className="text-[11px] text-gray-400">
                Protein badge = mains + side · paneer/dal/eggs in veg dish add ~15–20g more on top
              </p>
            </div>

            <div className="flex gap-3.5 overflow-x-auto pb-4">
              {plan.map((dayPlan, i) => (
                <div key={dayPlan.day} className="flex-shrink-0 w-[268px]">
                  <DayCard dayPlan={dayPlan} onRegenerate={() => handleRegenerate(i)} />
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
