import React from 'react'
import CardLayout from './ui/CardLayout'
import Clock from "../assets/images/clock.svg"
import moment from 'moment'
import { Line } from 'react-chartjs-2'
import { Chart, registerables } from "chart.js"


Chart.register(...registerables);

const LineChart = ({ timeHours, temperatureData }) => {

  const data = {
    labels: timeHours.map((hour) => `${hour}`),
    datasets: [
      {
        label: "Temperature (℃)",
        data: temperatureData,
        fill: false,
        borderColor: "#FFC355",
        pointRadius: 5,
        pointBackgroundColor: "#FFC355",
        pointHoverRadius: 8,
      },
    ],
  };

  const chartOptions = {
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "white" },
        title: {
          display: true,
          text: "Hour",
          color: "white",
        },
        border: { color: "white" },
      },
      y: {
        grid: { display: false },
        ticks: { color: "white" },
        title: {
          display: true,
          text: "Temperature (℃)",
          color: "white",
        },
        border: { color: "white" },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return <Line data={data} options={chartOptions} />;
};

const TempGraph = ({ hourlyData }) => {
  console.log(hourlyData);

  const timeHours =
    hourlyData?.length > 0
      ? hourlyData.map((item) => moment(new Date(item.date)).format("HH:mm a"))
      : [];

  const temperatureData =
    hourlyData?.length > 0
      ? hourlyData.map((item) => Math.floor(item.value?.temperature_2m))
      : [];

  return (
    <CardLayout className="temp-graph-card-layout">
      <div className="flex items-center mb-2">
        <img src={Clock} alt="clock" />
        <p className="item-format-text ml-2">24-Hour Forecast</p>
      </div>
      <div className="h-64"> {/* height container for the chart */}
        <LineChart timeHours={timeHours} temperatureData={temperatureData} />
      </div>
    </CardLayout>
  );
};

export default TempGraph;
