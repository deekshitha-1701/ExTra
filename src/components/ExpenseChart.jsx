import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ transactions }) {
  const income = transactions
    .filter((item) => item.type === "Income")
    .reduce(
      (acc, item) => acc + Number(item.amount),
      0
    );

  const expenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce(
      (acc, item) => acc + Number(item.amount),
      0
    );

  const data = {
    labels: ["Income", "Expenses"],
    datasets: [
      {
        data: [income, expenses],
        backgroundColor: [
          "#6366F1",
          "#EF4444",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "75%",
    plugins: {
      legend: {
        labels: {
          color: "white",
        },
      },
    },
  };

  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 h-[420px]">
      <h2 className="text-2xl font-bold mb-6">
        Financial Overview
      </h2>

      <div className="h-[300px] flex justify-center">
        <Doughnut
          data={data}
          options={options}
        />
      </div>
    </div>
  );
}

export default ExpenseChart;