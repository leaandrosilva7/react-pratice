const Modal = ({
  onClick,
  handleName,
  handleValue,
  handleType,
  handleDate,
  handleTransaction
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-[#1e1e30] p-6 rounded-xl w-full max-w-md border border-white/10 shadow-xl">
        <h3 className="text-xl font-semibold mb-4 text-center">
          Adicionar Transação
        </h3>

        <form onSubmit={(e) => handleTransaction(e)} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Nome</label>
            <input
              type="text"
              onChange={(e) => handleName(e)}
              placeholder="Ex: Supermercado"
              className="w-full px-4 py-2 bg-[#0f0f1e] text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Valor</label>
            <input
              type="number"
              onChange={(e) => handleValue(e)}
              placeholder="Ex: 320.00"
              className="w-full px-4 py-2 bg-[#0f0f1e] text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Data</label>
            <input
              onChange={(e) => handleDate(e)}
              type="date"
              className="w-full px-4 py-2 bg-[#0f0f1e] text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Tipo</label>

            <select
              onChange={(e) => handleType(e)}
              className="w-full px-4 py-2 bg-[#0f0f1e] text-white border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={onClick}
              type="button"
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition"
            >
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Modal;
