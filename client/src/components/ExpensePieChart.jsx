import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpensePieChart({ transactions }) {

  const expenses = transactions.filter(
    (t) => t.type === "expense"
  );

  const categoryTotals = {};

  expenses.forEach((item) => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0)
      + item.amount;
  });

  const data = {
    labels: Object.keys(categoryTotals),

    datasets: [
      {
        data: Object.values(categoryTotals),

        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40"
        ],

        borderColor: "#ffffff",
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          color: "#000",
          font: {
            size: 14
          }
        }
      }
    }
  };

  return (
    <div
      className="card shadow"
      style={{ minHeight: "450px" }}
    >
      <div className="card-body">

        <h4 className="mb-4">
          Expense Breakdown
        </h4>

        <Pie
          data={data}
          options={options}
        />

      </div>
    </div>
  );
}

export default ExpensePieChart;