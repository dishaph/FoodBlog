import React from "react";
import { useSelector } from "react-redux";
import { Bar, BarChart, ResponsiveContainer, Tooltip } from "recharts";
import "./BarChartBox.scss";

const BarChartBoxUsers = () => {
  const users = useSelector((state) => state.users.list);

  const dailyCounts = {};

  users.forEach((user) => {
    if (!user.createdAt) return;

    const dateObj = new Date(user.createdAt);

    // Check for Invalid Date
    if (isNaN(dateObj.getTime())) return;

    //Format to YYYY-MM-DD
    const formattedDate = dateObj.toISOString().split("T")[0];

    dailyCounts[formattedDate] = (dailyCounts[formattedDate] || 0) + 1;
  });

  const chartData = Object.keys(dailyCounts).map((date) => ({
    date,
    count: dailyCounts[date],
  }));

  return (
    <div className="barChartBox">
      <h1>Users Registered Per Day</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={150}>
          <BarChart data={chartData}>
            <Tooltip
              contentStyle={{ background: "#2a3447", borderRadius: "5px" }}
              labelStyle={{ display: "none" }}
              cursor={{ fill: "none" }}
            />
            <Bar dataKey="count" fill="#00C49F" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChartBoxUsers;
