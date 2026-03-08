import { useState } from 'react';
import { RefreshCw, Youtube, ChevronDown, ChevronUp, ExternalLink, Wind, Flame } from 'lucide-react';
import { hasApiKey, searchYouTube, youtubeSearchUrl } from '../utils/youtubeApi';

function MethodBadge({ method }) {
  if (method === 'airfryer') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-sky-600 bg-sky-50 px-1.5 py-0.5 rounded ml-1.5">
        <Wind size={9} /> AF
      </span>
    );
  }
  if (method === 'stovetop') {
    return (
      <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded ml-1.5">
        <Flame size={9} /> ST
      </span>
    );
  }
  return null;
}

function RecipeButton({ dishName }) {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen]       = useState(false);
  const apiAvailable = hasApiKey();

  const handleClick = async () => {
    if (!apiAvailable) {
      window.open(youtubeSearchUrl(dishName), '_blank');
      return;
    }
    if (open) { setOpen(false); return; }
    if (results) { setOpen(true); return; }

    setLoading(true);
    try {
      const items = await searchYouTube(dishName);
      setResults(items);
      setOpen(true);
    } catch {
      window.open(youtubeSearchUrl(dishName), '_blank');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-1">
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex items-center gap-1 text-[11px] text-red-500 hover:text-red-700 transition-colors disabled:opacity-50"
      >
        <Youtube size={11} />
        <span>
          {loading
            ? 'Searching...'
            : apiAvailable
            ? open ? 'Hide' : 'Recipes'
            : 'Search on YouTube'}
        </span>
        {apiAvailable && !loading && (open ? <ChevronUp size={10} /> : <ChevronDown size={10} />)}
        {!apiAvailable && <ExternalLink size={10} />}
      </button>

      {open && results && (
        <div className="mt-1.5 flex flex-col gap-1">
          {results.length === 0 ? (
            <span className="text-[11px] text-gray-400">No results found</span>
          ) : (
            results.map((r) => (
              <a
                key={r.videoId}
                href={`https://www.youtube.com/watch?v=${r.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-blue-600 hover:text-blue-800 hover:underline line-clamp-1 block"
                title={r.title}
              >
                {r.title}
              </a>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function MealRow({ label, labelStyle, meal }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className={`flex-shrink-0 mt-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded leading-tight ${labelStyle}`}>
        {label}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center flex-wrap gap-0">
          <span className="text-[13px] font-medium text-gray-800 leading-snug">{meal.name}</span>
          <MethodBadge method={meal.method} />
        </div>
        <RecipeButton dishName={meal.name} />
      </div>
    </div>
  );
}

export function DayCard({ dayPlan, onRegenerate }) {
  const proteinColor =
    dayPlan.proteinEst >= 90
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : dayPlan.proteinEst >= 75
      ? 'text-amber-700 bg-amber-50 border-amber-200'
      : 'text-red-600 bg-red-50 border-red-200';

  // Count how many stovetop items this day has (mains + side)
  const stovetopCount = [dayPlan.mainNonVeg, dayPlan.mainVeg, dayPlan.side]
    .filter(m => m.method === 'stovetop').length;
  const airfryerCount = [dayPlan.mainNonVeg, dayPlan.mainVeg, dayPlan.side]
    .filter(m => m.method === 'airfryer').length;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight">{dayPlan.day}</h3>
          <p className="text-[11px] text-gray-400">{dayPlan.date}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${proteinColor}`}>
            ~{dayPlan.proteinEst}g
          </span>
          <button
            onClick={onRegenerate}
            title="Regenerate this day"
            className="text-gray-400 hover:text-gray-700 border border-gray-200 rounded-lg p-1.5 hover:border-gray-400 transition-colors"
          >
            <RefreshCw size={12} />
          </button>
        </div>
      </div>

      {/* Cooking load bar */}
      <div className="px-4 py-2 bg-white border-b border-gray-100 flex items-center gap-3 text-[10px] text-gray-500">
        <span className="font-medium text-gray-400 uppercase tracking-wider">Cook load</span>
        <span className="flex items-center gap-1 text-rose-500">
          <Flame size={10} /> {stovetopCount} stovetop
        </span>
        <span className="flex items-center gap-1 text-sky-500">
          <Wind size={10} /> {airfryerCount} airfryer
        </span>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3.5">
        {/* Mains */}
        <div className="flex flex-col gap-3">
          <MealRow label="NV" labelStyle="bg-orange-100 text-orange-700" meal={dayPlan.mainNonVeg} />
          <MealRow label="V"  labelStyle="bg-green-100 text-green-700"  meal={dayPlan.mainVeg}    />
        </div>

        <div className="border-t border-dashed border-gray-100" />

        {/* Side */}
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Side</p>
          <MealRow label="V" labelStyle="bg-purple-100 text-purple-700" meal={dayPlan.side} />
        </div>

        <div className="border-t border-dashed border-gray-100" />

        {/* Salad */}
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Salad</p>
          <span className="text-[13px] text-gray-700">{dayPlan.salad.name}</span>
        </div>
      </div>
    </div>
  );
}
