import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import "./PieChartBox.scss";

const Categories = ["Indian", "Chinese", "Italian", "Mexican", "Dessert"];

const categoryColors = {
  Indian: "#0088FE",
  Chinese: "#00C49F",
  Italian: "#FFBB28",
  Mexican: "#FF8042",
  Dessert: "#A28FFF",
};

const PieChartBox = () => {
  const dishes = useSelector((state) => state.dishes.list);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Initialize counts for each category to zero
    const categoryCounts = Categories.reduce((acc, cat) => {
      acc[cat] = 0;
      return acc;
    }, {});

    dishes.forEach((dish) => {
      if (Array.isArray(dish.categories)) {
        dish.categories.forEach((cat) => {
          if (Categories.includes(cat)) {
            categoryCounts[cat]++;
          }
        });
      } else {
        // If categories field exists but is not array, just ignore or log
        console.warn("Dish categories field is not an array:", dish);
      }
    });

    const data = Categories.map((cat) => ({
      name: cat,
      value: categoryCounts[cat],
      color: categoryColors[cat] || "#000000",
    }));

    setChartData(data);
  }, [dishes]);

  return (
    <div className="pieChartBox">
      <h1>Dishes by Category</h1>
      <div className="chart">
        <ResponsiveContainer width="99%" height={300}>
          <PieChart>
            <Tooltip contentStyle={{ background: "white", borderRadius: "5px" }} />
            <Pie
              data={chartData}
              innerRadius={"70%"}
              outerRadius={"90%"}
              paddingAngle={5}
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {chartData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="options">
        {chartData.map((item) => (
          <div className="option" key={item.name}>
            <div className="title">
              <div className="dot" style={{ backgroundColor: item.color }} />
              <span>{item.name}</span>
            </div>
            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PieChartBox;
