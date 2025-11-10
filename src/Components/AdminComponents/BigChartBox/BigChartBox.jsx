import {
    Area,
    AreaChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
  } from "recharts";
  import "./bigChartBox.scss";
  
  const data = [
    {
      name: "Sun",
      Mexican: 4000,
      Indian: 2400,
      Chienese: 1400,
      Italian: 200,
    },
    {
      name: "Mon",
      Mexican: 400,
      Indian: 240,
      Chienese: 2400,
      Italian: 200,
    },
    {
      name: "Tue",
      Mexican: 4000,
      Indian: 2400,
      Chienese: 2400,
      Italian: 2400,
    },
    {
      name: "Wed",
      Mexican: 4000,
      Indian: 2400,
      Chienese: 2400,
      Italian: 2400,
    },
    {
      name: "Thu",
      Mexican: 4000,
      Indian: 2400,
      Chienese: 2400,
      Italian: 2400,
    },
    {
      name: "Fri",
      Mexican: 4000,
      Indian: 2400,
      Chienese: 2400,
      Italian: 2400,
    },
    {
      name: "Sat",
      Mexican: 4000,
      Indian: 240,
      Chienese: 200,
      Italian: 400,
    },
  ];
  
  const BigChartBox = () => {
    return (
      <div className="bigChartBox">
        <h1>Activity Analytics</h1>
        <div className="chart">
          <ResponsiveContainer width="99%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="Mexican"
                stackId="1"
                stroke="#8884d8"
                fill="#8884d8"
              />
               <Area
                type="monotone"
                dataKey="Indian"
                stackId="1"
                stroke="#8884d8"
                fill="#8884d8"
              />
              <Area
                type="monotone"
                dataKey="Chienese"
                stackId="1"
                stroke="#82ca9d"
                fill="#82ca9d"
              />
              <Area
                type="monotone"
                dataKey="Italian"
                stackId="1"
                stroke="#ffc658"
                fill="#ffc658"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };
  
  export default BigChartBox;
  