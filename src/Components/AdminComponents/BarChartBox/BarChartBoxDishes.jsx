import React from "react";
import { useSelector } from "react-redux";
import { Bar, BarChart, ResponsiveContainer, Tooltip } from "recharts";
import "./BarChartBox.scss";

const BarChartBoxDishes = () => {
  const dishes = useSelector((state) => state.dishes.list);

  const dailyCounts = {};

  dishes.forEach((dish) => {
    if (!dish.dateAdded) return;

    const dateObj = new Date(dish.dateAdded);
    if (isNaN(dateObj.getTime())) return;
  
    const formattedDate = dateObj.toISOString().split("T")[0];
    dailyCounts[formattedDate] = (dailyCounts[formattedDate] || 0) + 1;
  });

  const chartData = Object.keys(dailyCounts).map((date) => ({
    date,
    count: dailyCounts[date],
  }));

  return (
    <div className="barChartBox">
      <h1>Dishes Added Per Day</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={150}>
          <BarChart data={chartData}>
            <Tooltip
              contentStyle={{ background: "#2a3447", borderRadius: "5px" }}
              labelStyle={{ display: "none" }}
              cursor={{ fill: "none" }}
            />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChartBoxDishes;
