import React,
{
  useEffect,
  useState
}
from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
}
from "recharts";

function SpendingChart() {

  const [data,
    setData] =
    useState([]);

  const fetchChart =
    async () => {

      try {

        const user =
          JSON.parse(
            localStorage.getItem("user")
          );

        const res =
          await fetch(

            `http://localhost:5000/spending-trend/${user.user_id}`

          );

        const result =
          await res.json();

        setData(result);

      }

      catch (err) {

        console.error(
          "Chart fetch error:",
          err
        );

      }

    };

  useEffect(() => {

    fetchChart();

  }, []);

  if (data.length === 0) {

    return (

      <p className="text-muted">

        No spending data yet

      </p>

    );

  }

  return (

    <ResponsiveContainer
      width="100%"
      height={280}
    >

      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 10,
          left: 0,
          bottom: 5
        }}
      >

        {/* Grid */}
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        {/* X Axis */}
        <XAxis
          dataKey="date"
          tick={{
            fontSize: 12
          }}
        />

        {/* Y Axis */}
        <YAxis
          tick={{
            fontSize: 12
          }}
        />

        {/* Tooltip */}
        <Tooltip />

        {/* Smooth Line */}
        <Line
          type="monotone"
          dataKey="amount"
          stroke="#1f4d3a"
          strokeWidth={3}
          dot={false}
        />

      </LineChart>

    </ResponsiveContainer>

  );

}

export default SpendingChart;