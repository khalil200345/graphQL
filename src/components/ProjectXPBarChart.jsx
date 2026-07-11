import PropTypes from "prop-types";
import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatXP } from "../utils/functions";
import "../styles/ProjectXPBarChart.css";

const ProjectXPBarChart = ({ transactions }) => {
  const chartData = useMemo(() => {
    const grouped = {};

    transactions.forEach((tx) => {
      const projectName = tx.object?.name || "Unknown";

      if (!grouped[projectName]) {
        grouped[projectName] = 0;
      }

      grouped[projectName] += tx.amount;
    });

    return Object.keys(grouped).map((project) => ({
      project,
      xp: grouped[project],
    }));
  }, [transactions]);

  return (
    <div className="radar-chart-container">
      <h2 className="radar-chart-title">Season XP</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid stroke="rgba(213, 228, 255, 0.14)" strokeDasharray="3 3" />
          <XAxis
            dataKey="project"
            stroke="#d5e4ff"
            tick={{ fontSize: 12, fill: "#f7fbff" }}
            angle={-50}
            textAnchor="end"
            height={140}
          />
          <YAxis stroke="#d5e4ff" tick={{ fill: "#f7fbff" }} tickFormatter={formatXP} />
          <Tooltip
            formatter={(value) => [formatXP(value), "XP"]}
            contentStyle={{
              background: "rgba(3, 14, 42, 0.96)",
              border: "1px solid rgba(237, 187, 0, 0.48)",
              borderRadius: 8,
              color: "#f7fbff",
            }}
          />
          <Bar dataKey="xp" fill="#a50044" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

ProjectXPBarChart.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      amount: PropTypes.number.isRequired,
      object: PropTypes.shape({
        name: PropTypes.string,
      }),
    })
  ).isRequired,
};

export default ProjectXPBarChart;
