import "../styles/ProfilePage.css";
import { useNavigate } from "react-router-dom";
import { useApolloClient } from "@apollo/client";
import { removeStoredToken } from "../auth/token";
import { useProfileQueries } from "../hooks/useProfileQueries";
import { RadarSkills, getAuditRatioInfo } from "../utils/functions";
import Header from "../components/Header";
import Information from "../components/Information";
import Audits from "../components/Audits";
import AuditOverview from "../components/AuditOverview";
import TechnicalSkills from "../components/TechnicalSkills";
import ProjectXPBarChart from "../components/ProjectXPBarChart";

function ProfilePage() {
  const navigate = useNavigate();
  const client = useApolloClient();

  const handleLogout = () => {
    removeStoredToken();
    client.clearStore();
    navigate("/", { replace: true });
  };

  const {
    userQuery,
    auditsQuery,
    statsQuery,
    skillsQuery,
    levelQuery,
    projectsQuery,
    loadingStates,
    errorStates,
  } = useProfileQueries();

  if (loadingStates.some(Boolean)) {
    return (
      <div className="status-screen">
        <p className="loading">Warming up the squad...</p>
      </div>
    );
  }

  if (errorStates.some(Boolean)) {
    const errorMessage =
      errorStates.find((error) => error)?.message || "Unknown error";

    return (
      <div className="status-screen">
        <p className="page-error">Match delayed: {errorMessage}</p>
      </div>
    );
  }

  const user = userQuery.data?.user?.[0];
  const attrs = user?.attrs || {};
  const level = levelQuery.data?.transaction?.[0]?.amount;
  const projectTransactions = projectsQuery.data?.transaction || [];
  const validAudits = auditsQuery.data?.user?.[0]?.validAudits?.nodes || [];
  const failedAudits = auditsQuery.data?.user?.[0]?.failedAudits?.nodes || [];
  const auditRatio = statsQuery.data?.user?.[0]?.auditRatio || 0;
  const totalUp = Math.round(statsQuery.data?.user?.[0]?.totalUp / 1000) || 0;
  const totalDown = Math.round(statsQuery.data?.user?.[0]?.totalDown / 1000) || 0;
  const auditData = [
    { name: "Done", value: totalUp },
    { name: "Received", value: totalDown },
  ];

  const radarData = (skillsQuery.data?.transaction || []).map((skill) => ({
    subject: skill.type,
    value: skill.amount,
    fullMark: 100,
  }));

  const radarDataToUse = radarData.length
    ? RadarSkills(radarData)
    : RadarSkills([
        { subject: "JavaScript", value: 80, fullMark: 100 },
        { subject: "React", value: 90, fullMark: 100 },
      ]);

  const { color: auditRatioColor, message: auditRatioMessage } =
    getAuditRatioInfo(auditRatio);

  return (
    <main className="profile-container">
      <Header
        firstName={attrs.firstName}
        lastName={attrs.lastName}
        onLogout={handleLogout}
      />

      <Information user={user} attrs={attrs} levelQuery={level} />
      <Audits validAudits={validAudits} failedAudits={failedAudits} />
      <TechnicalSkills radarDataToUse={radarDataToUse} />

      <AuditOverview
        auditData={auditData}
        auditRatioValue={auditRatio}
        auditRatioColor={auditRatioColor}
        auditRatioMessage={auditRatioMessage}
      />

      <ProjectXPBarChart transactions={projectTransactions} />
    </main>
  );
}

export default ProfilePage;
