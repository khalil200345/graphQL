import PropTypes from "prop-types";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";
import { formatAuditRatio } from "../utils/functions";
import "../styles/AuditOverview.css";

const AuditOverview = ({
  auditData,
  auditRatioValue,
  auditRatioColor,
  auditRatioMessage,
}) => {
  const colors = ["#004d98", "#a50044"];

  return (
    <div className="audit-overview-container">
      <h2 className="audit-overview-title">Audit Scoreboard</h2>

      <div className="audit-ratio-container">
        <div className="audit-ratio-header">
          Audit Ratio
          <span className="audit-ratio-value" style={{ color: auditRatioColor }}>
            {formatAuditRatio(auditRatioValue)}
          </span>
        </div>
        <p className="audit-message">{auditRatioMessage}</p>
      </div>

      <ResponsiveContainer width="100%" height={300} className="audit-pie-chart">
        <PieChart>
          <Pie
            data={auditData}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={108}
            paddingAngle={4}
            label={({ name }) => `${name}`}
          >
            {auditData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "rgba(3, 14, 42, 0.96)",
              border: "1px solid rgba(237, 187, 0, 0.48)",
              borderRadius: 8,
              color: "#f7fbff",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

AuditOverview.propTypes = {
  auditData: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      value: PropTypes.number.isRequired,
    })
  ).isRequired,
  auditRatioValue: PropTypes.number.isRequired,
  auditRatioColor: PropTypes.string.isRequired,
  auditRatioMessage: PropTypes.string.isRequired,
};

export default AuditOverview;
