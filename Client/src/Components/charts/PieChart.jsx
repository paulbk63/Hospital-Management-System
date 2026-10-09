import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";
import { useTheme } from "../../context/useTheme";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function PieChart({ paid, pending }) {
    const { theme } = useTheme();
    const textColor = theme === "dark" ? "#e5e7eb" : "#334155";

    const data = {

        labels: [

            "Paid",

            "Pending"

        ],

        datasets: [

            {

                data: [

                    paid,

                    pending

                ],

                backgroundColor: [

                    theme === "dark" ? "#6ee7b7" : "#198754",

                    theme === "dark" ? "#fcd34d" : "#ffc107"

                ]

            }

        ]

    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                labels: { color: textColor }
            }
        }
    };

    return (
        <div role="img" tabIndex="0" aria-label={`Bill payment chart showing ${paid} paid bills and ${pending} pending bills.`}>
            <Pie data={data} options={options} />
        </div>
    );

}

export default PieChart;
