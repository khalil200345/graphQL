import "../styles/ErrorPage.css";

function ErrorPage() {
  return (
    <div className="error-container">
      <h1 className="error-title">404</h1>
      <p className="error-page-message">This route is offside.</p>
      <a href="/" className="error-link">
        Back to Kickoff
      </a>
    </div>
  );
}

export default ErrorPage;
