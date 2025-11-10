import { Link } from "react-router-dom";
import "./ChatBox.scss";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

const ChartBox = ({ color, icon, title, number, percentage, chartData, linkTo, dataKey }) => {
  return (
    <div className="chartBox">
      <div className="boxInfo">
      <div className="title">
          <span style={{ color }}>{icon}</span>
          {title}
        </div>
        <h1 style={{ color }}>{number}</h1>
        {linkTo && (
          <Link to={linkTo} style={{ color }}>
            View all
          </Link>
        )}
      </div>
      <div className="chartInfo">
        <div className="chart">
          <ResponsiveContainer width="99%" height="100%">
            <LineChart data={chartData}>
              <Tooltip
                contentStyle={{ background: "transparent", border: "none" }}
                labelStyle={{ display: "none" }}
                position={{ x: 10, y: 70 }}
              />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={color}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartBox;
