import PropTypes from "prop-types";
import "../styles/Header.css";

const Header = ({ firstName, lastName, onLogout }) => (
  <header className="profile-header">
    <div className="header-content">
      <div className="header-mark" aria-hidden="true">
        FCB
      </div>
      <div className="header-copy">
        <p className="header-kicker">Matchday form</p>
        <h1 className="profile-name">
          {firstName || "Academy"} {lastName || "Player"}
        </h1>
        <p className="profile-subtitle">
          Progress, audits, skills, and XP tracked with Blaugrana focus.
        </p>
      </div>
      <button className="logout-button" onClick={onLogout}>
        Sign Out
      </button>
    </div>
  </header>
);

Header.propTypes = {
  firstName: PropTypes.string,
  lastName: PropTypes.string,
  onLogout: PropTypes.func.isRequired,
};

export default Header;
