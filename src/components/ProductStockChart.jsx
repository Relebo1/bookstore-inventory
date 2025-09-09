import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProductStockChart = ({ products }) => {
  const data = {
    labels: products.map(p => p.title),
    datasets: [
      {
        label: "Quantity",
        data: products.map(p => p.quantity),
        backgroundColor: "rgba(255, 99, 132, 0.6)"
      }
    ]
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      title: { display: true, text: "Book Stock Overview" }
    }
  };

  return <Bar data={data} options={options} />;
};

export default ProductStockChart;
