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

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function BarChart({ appointments }) {

    const data = {

        labels: ["Appointments"],

        datasets: [

            {

                label: "Total",

                data: [appointments],

                backgroundColor: "#0d6efd"

            }

        ]

    };

    return (

        <Bar data={data} />

    );

}

export default BarChart;