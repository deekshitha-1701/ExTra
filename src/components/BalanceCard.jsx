function BalanceCard({ title, amount }) {
  return (
    <div className="relative overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl hover:scale-[1.02] transition-all duration-300">
      
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full"></div>

      <p className="text-gray-400 text-sm relative z-10">
        {title}
      </p>

      <h2 className="text-4xl font-extrabold mt-4 relative z-10">
        {amount}
      </h2>

      <p className="text-green-400 mt-3 text-sm relative z-10">
        +12.5% from last month
      </p>
    </div>
  );
}

export default BalanceCard;