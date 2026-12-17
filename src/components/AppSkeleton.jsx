import "./AppSkeleton.css";

export default function AppSkeleton() {
  return (
    <div
      className="main-container"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Cargando aplicacion</span>
      <div className="phone-screen">
        <header className="app-header">
          <div className="header-left">
            <div className="skeleton-block skeleton-title" />
            <div className="skeleton-block skeleton-date" />
          </div>
          <div className="header-btns">
            <div className="skeleton-block skeleton-circle" />
            <div className="skeleton-block skeleton-button" />
            <div className="skeleton-block skeleton-button" />
          </div>
        </header>

        <div className="main-card">
          <div className="skeleton-block skeleton-chart" />
          <div className="dashboard-stats">
            {[0, 1, 2].map((i) => (
              <div className="stat" key={i}>
                <div className="skeleton-block skeleton-label" />
                <div className="skeleton-block skeleton-value" />
              </div>
            ))}
          </div>
        </div>

        <div className="input-section">
          <div className="quick-tags">
            {[0, 1, 2, 3].map((i) => (
              <div className="skeleton-block skeleton-pill" key={i} />
            ))}
          </div>
          <div className="skeleton-block skeleton-input" />
          <div className="skeleton-block skeleton-input" />
          <div className="btn-group-main">
            <div className="skeleton-block skeleton-action" />
            <div className="skeleton-block skeleton-action" />
          </div>
        </div>

        <div className="history-list">
          <div className="skeleton-block skeleton-input" />
          {[0, 1, 2].map((i) => (
            <div className="skeleton-block skeleton-row" key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
