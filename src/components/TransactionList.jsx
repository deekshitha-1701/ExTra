function TransactionList({
  transactions,
  deleteTransaction,
}) {
  return (
    <div className="bg-[#1E293B] p-6 rounded-2xl border border-gray-800">
      <h2 className="text-2xl font-bold mb-6">
        Recent Transactions
      </h2>

      <div className="space-y-4">
        {transactions.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center bg-[#0F172A] p-4 rounded-xl"
          >
            <div>
              <p className="font-semibold">
                {item.title}
              </p>

              <p className="text-sm text-gray-400">
                {item.type}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <p
                className={
                  item.type === "Income"
                    ? "text-green-400 font-bold"
                    : "text-red-400 font-bold"
                }
              >
                {item.type === "Income"
                  ? "+"
                  : "-"}
                ₹{item.amount}
              </p>

              <button
                onClick={() =>
                  deleteTransaction(index)
                }
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionList;