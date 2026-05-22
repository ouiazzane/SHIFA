type Props = {
  title: string;
  value: string | number;
};

function StatsCard({
  title,
  value,
}: Props) {

  // Icône dynamique selon le titre
  const getIcon = () => {
    if (title.includes("Aujourd'hui")) return "📅";
    if (title.includes("Semaine")) return "📊";
    if (title.includes("Patients")) return "👶";
    if (title.includes("Occupation")) return "📈";
    return "✨";
  };

  // Couleur de fond dégradée selon le titre
  const getGradient = () => {
    if (title.includes("Aujourd'hui")) return "from-sky-400 to-sky-300";
    if (title.includes("Semaine")) return "from-blue-400 to-blue-300";
    if (title.includes("Patients")) return "from-rose-400 to-rose-300";
    if (title.includes("Occupation")) return "from-emerald-400 to-emerald-300";
    return "from-sky-400 to-rose-300";
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl border border-sky-100 overflow-hidden transition-all duration-300 hover:-translate-y-1">
      
      <div className={`bg-gradient-to-r ${getGradient()} p-3`}>
        <div className="text-2xl">
          {getIcon()}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-sky-600 text-sm font-semibold uppercase tracking-wide mb-2">
          {title}
        </h3>

        <p className="text-3xl font-bold bg-gradient-to-r from-slate-700 to-slate-800 bg-clip-text text-transparent">
          {value}
        </p>
      </div>

    </div>
  );
}

export default StatsCard;