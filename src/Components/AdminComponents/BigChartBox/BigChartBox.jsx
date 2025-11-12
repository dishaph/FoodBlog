import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import "./bigChartBox.scss";

const data = [
  { name: "Sun", Mexican: 4000, Indian: 2400, Chienese: 1400, Italian: 200 },
  { name: "Mon", Mexican: 400, Indian: 240, Chienese: 2400, Italian: 200 },
  { name: "Tue", Mexican: 4000, Indian: 2400, Chienese: 2400, Italian: 2400 },
  { name: "Wed", Mexican: 4000, Indian: 2400, Chienese: 2400, Italian: 2400 },
  { name: "Thu", Mexican: 4000, Indian: 2400, Chienese: 2400, Italian: 2400 },
  { name: "Fri", Mexican: 4000, Indian: 2400, Chienese: 2400, Italian: 2400 },
  { name: "Sat", Mexican: 4000, Indian: 240, Chienese: 200, Italian: 400 },
];

const colors = { Mexican: "#8884d8", Indian: "#8884d8", Chienese: "#82ca9d", Italian: "#ffc658" };

const BigChartBox = () => (
  <div className="bigChartBox">
    <h1>Activity Analytics</h1>
    <div className="chart">
      <ResponsiveContainer width="99%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" /><YAxis /><Tooltip />
          {Object.entries(colors).map(([key, color]) => (
            <Area key={key} type="monotone" dataKey={key} stackId="1" stroke={color} fill={color} />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default BigChartBox;