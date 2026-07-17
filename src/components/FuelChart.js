
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function FuelChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Fuel Consumption (Litres)",
        data: [120, 150, 110, 180, 160, 140],
        backgroundColor: "#2563eb",
      },
    ],
  };

  return (
    <div className="card mt-4 p-3">
      <h4>Monthly Fuel Consumption</h4>
      <Bar data={data} />
    </div>
  );
}

export default FuelChart;
