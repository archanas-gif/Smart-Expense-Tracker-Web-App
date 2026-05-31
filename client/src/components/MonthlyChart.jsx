import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function MonthlyChart({ transactions }) {

  const monthData = {};

  transactions.forEach((item) => {

    const month = new Date(
      item.createdAt
    ).toLocaleString(
      "default",
      {
        month: "short"
      }
    );

    monthData[month] =
      (monthData[month] || 0)
      + item.amount;
  });

  const data = {
    labels: Object.keys(monthData),

    datasets: [
      {
        label: "Transactions",

        data: Object.values(monthData),

        borderColor: "#36A2EB",

        backgroundColor:
          "rgba(54,162,235,0.3)",

        tension: 0.4,

        fill: true
      }
    ]
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        labels: {
          color: "#000"
        }
      }
    },

    scales: {
      x: {
        ticks: {
          color: "#000"
        }
      },

      y: {
        ticks: {
          color: "#000"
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
          Monthly Overview
        </h4>

        <Line
          data={data}
          options={options}
        />

      </div>
    </div>
  );
}

export default MonthlyChart;