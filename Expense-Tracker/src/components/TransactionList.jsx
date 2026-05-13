const TransactionList = ({transactions}) => {
  return (
    <div className="bg-[#11111f] p-6 rounded-xl border border-white/5 max-w-4xl mx-auto w-full max-h-[430px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-600 scrollbar-track-transparent">
      <h2 className="text-lg font-semibold mb-4">Transações Recentes</h2>

      <div className="space-y-3">
        {/* Transaction 1 */}
      {transactions.map(transaction => <Transaction key={Date.now() - Math.random()} transactionItem={transaction}/>)}

        {/* <div className="bg-[#0d0d1a] rounded-lg px-4 py-3 flex justify-between items-center border-l-4 border-red-500">
          <div>
            <p className="font-semibold">Supermercado</p>
            <p className="text-sm text-gray-400">14 Jan 2024</p>
          </div>
          <p className="text-red-400 font-semibold">-R$ 320,00</p>
        </div>
         */}
      </div>

    </div>
  );
};

const Transaction = ({transactionItem}) => {
  return (
    <div  className={`bg-[#0d0d1a] rounded-lg px-4 py-3 flex justify-between items-center border-l-4 border-${transactionItem.type === 'income' ? "green" : "red"}-500`}>
      <div>
        <p className="font-semibold">{transactionItem.name}</p>
        <p className="text-sm text-gray-400">{transactionItem.date}</p>
      </div>
      <p className={`${transactionItem.type === 'income' ? "text-green-400" : "text-red-400" } font-semibold`}>R$ {Math.abs(transactionItem.value)} </p>
    </div>
  );
};

export default TransactionList;
