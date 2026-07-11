import PropTypes from "prop-types";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import "../styles/TechnicalSkills.css";

const TechnicalSkills = ({ radarDataToUse }) => (
  <div className="radar-chart-container">
    <h2 className="radar-chart-title">Technical Form</h2>
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart data={radarDataToUse}>
        <PolarGrid stroke="rgba(213, 228, 255, 0.24)" />
        <PolarAngleAxis
          dataKey="subject"
          stroke="#d5e4ff"
          tick={{ fontSize: 12, fill: "#f7fbff" }}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "rgba(3, 14, 42, 0.96)",
            border: "1px solid rgba(237, 187, 0, 0.48)",
            borderRadius: 8,
            color: "#f7fbff",
          }}
        />
        <Radar
          name="Skills"
          dataKey="value"
          stroke="#edbb00"
          fill="#a50044"
          fillOpacity={0.58}
        />
      </RadarChart>
    </ResponsiveContainer>
  </div>
);

TechnicalSkills.propTypes = {
  radarDataToUse: PropTypes.arrayOf(
    PropTypes.shape({
      subject: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
      fullMark: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default TechnicalSkills;
