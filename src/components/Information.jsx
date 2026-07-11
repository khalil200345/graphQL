import PropTypes from "prop-types";
import "../styles/Information.css";

const Information = ({ user, attrs, levelQuery }) => (
  <div className="profile-information">
    <h2 className="information-title">Player Card</h2>
    <div className="info-grid">
      <div className="info-card">
        <p className="info-label">Player ID</p>
        <p className="info-value">{user?.login || "N/A"}</p>
      </div>
      <div className="info-card info-card-email">
        <p className="info-label">Club Mail</p>
        <p className="info-value info-email-value" title={user?.email || "N/A"}>
          {user?.email || "N/A"}
        </p>
      </div>
      <div className="info-card">
        <p className="info-label">Member No.</p>
        <p className="info-value">{attrs?.CPRnumber || "N/A"}</p>
      </div>
      <div className="info-card">
        <p className="info-label">Profile</p>
        <p className="info-value">{attrs?.genders || "N/A"}</p>
      </div>
      <div className="info-card">
        <p className="info-label">Level</p>
        <p className="info-value">{levelQuery || "N/A"}</p>
      </div>
      <div className="info-card">
        <p className="info-label">Nation</p>
        <p className="info-value">{attrs?.country || "N/A"}</p>
      </div>
    </div>
  </div>
);

Information.propTypes = {
  user: PropTypes.shape({
    login: PropTypes.string,
    email: PropTypes.string,
  }),
  attrs: PropTypes.shape({
    CPRnumber: PropTypes.string,
    country: PropTypes.string,
    Degree: PropTypes.string,
    genders: PropTypes.string,
  }),
  levelQuery: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

export default Information;
