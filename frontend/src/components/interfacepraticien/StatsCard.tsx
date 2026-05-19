type Props = {
  title: string;
  value: string | number;
};

function StatsCard({
  title,
  value,
}: Props) {

  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100">

      <h3 className="text-gray-500 text-sm mb-3">
        {title}
      </h3>

      <p className="text-4xl font-bold text-slate-800">
        {value}
      </p>

    </div>
  );
}

export default StatsCard;