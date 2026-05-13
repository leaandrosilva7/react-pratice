const ResumeCards = ({ transactions }) => {
  const total = transactions.reduce((acc, item) => {
    return item.type === "income" ? acc + item.value : acc - item.value
  }, 0);

  const incomes = transactions.reduce((acc, item) => {
    return item.type === "income" ? acc + item.value : acc;
  }, 0);

  const expenses = transactions.reduce((acc, item) => {
    return item.type === "expense" ? acc + item.value : acc;
  }, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto w-full">
      <div className="bg-[#131324] rounded-xl p-4 shadow-lg border border-white/5 flex items-center gap-4 shadow-blue-500/20">
        <span className="text-2xl">💼</span>
        <div>
          <p className="text-sm text-gray-400">Total</p>
          <p className="text-xl font-bold text-white">R$ {total}</p>
        </div>
      </div>

      <div className="bg-[#131324] rounded-xl p-4 shadow-lg border border-white/5 flex items-center gap-4 shadow-green-500/20">
        <span className="text-2xl">📈</span>
        <div>
          <p className="text-sm text-gray-400">Receitas</p>
          <p className="text-xl font-bold text-green-400">R$ {incomes}</p>
        </div>
      </div>

      <div className="bg-[#131324] rounded-xl p-4 shadow-lg border border-white/5 flex items-center gap-4 shadow-red-500/20">
        <span className="text-2xl">📉</span>
        <div>
          <p className="text-sm text-gray-400">Despesas</p>
          <p className="text-xl font-bold text-red-400">R$ {expenses}</p>
        </div>
      </div>
    </div>
  );
};

export default ResumeCards;
