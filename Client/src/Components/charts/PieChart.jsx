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

function PieChart({ paid, pending }) {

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

                    "#198754",

                    "#ffc107"

                ]

            }

        ]

    };

    return (

        <Pie data={data} />

    );

}

export default PieChart;