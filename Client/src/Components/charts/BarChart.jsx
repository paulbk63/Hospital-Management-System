import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { useTheme } from "../../context/useTheme";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function BarChart({ appointments }) {
    const { theme } = useTheme();
    const textColor = theme === "dark" ? "#e5e7eb" : "#334155";
    const gridColor = theme === "dark" ? "#334155" : "#e2e8f0";

    const data = {

        labels: ["Appointments"],

        datasets: [

            {

                label: "Total",

                data: [appointments],

                backgroundColor: theme === "dark" ? "#60a5fa" : "#0d6efd"

            }

        ]

    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: { color: textColor }
            }
        },
        scales: {
            x: {
                ticks: { color: textColor },
                grid: { color: gridColor }
            },
            y: {
                beginAtZero: true,
                ticks: { color: textColor },
                grid: { color: gridColor }
            }
        }
    };

    return (
        <div role="img" tabIndex="0" aria-label={`Appointment analytics chart showing ${appointments} total appointments.`}>
            <Bar data={data} options={options} />
        </div>
    );

}

export default BarChart;
