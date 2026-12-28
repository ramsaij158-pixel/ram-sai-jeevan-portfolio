import {
  Activity,
  ArrowUpRight,
  Box,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";

export function ProjectArt({ variant }: { variant: string }) {
  return (
    <div className={`project-art art-${variant}`} aria-hidden="true">
      <div className="art-grid" />
      {variant === "commerce" && (
        <div className="mini-dashboard">
          <div className="mini-sidebar">
            <span className="mini-brand">
              <Box size={15} />
            </span>
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="mini-main">
            <div className="mini-heading">
              Commerce intelligence <span>•••</span>
            </div>
            <div className="mini-stat-row">
              <div>
                <ShoppingBag size={13} />
                <span>Orders</span>
                <b>Overview</b>
              </div>
              <div>
                <Activity size={13} />
                <span>Insights</span>
                <b>Connected</b>
              </div>
              <div>
                <Box size={13} />
                <span>Inventory</span>
                <b>Organized</b>
              </div>
            </div>
            <div className="mini-chart">
              <span>Activity overview</span>
              <svg viewBox="0 0 300 65">
                <defs>
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#9368ff" stopOpacity=".4" />
                    <stop offset="1" stopColor="#9368ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 55 Q20 50 35 54 T70 38 T110 43 T150 27 T190 32 T230 12 T270 20 L300 5 V65 H0Z"
                  fill="url(#chartFill)"
                />
                <path
                  d="M0 55 Q20 50 35 54 T70 38 T110 43 T150 27 T190 32 T230 12 T270 20 L300 5"
                  fill="none"
                  stroke="#ac89ff"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      )}
      {variant === "engine" && (
        <div className="engine-art">
          <div className="engine-ring ring-one" />
          <div className="engine-ring ring-two" />
          <div className="engine-core">
            <Activity size={45} strokeWidth={1} />
          </div>
          <div className="sensor sensor-one">
            <span /> SENSOR INPUT
          </div>
          <div className="sensor sensor-two">
            <span /> HEALTH MONITOR
          </div>
          <svg className="pulse-line" viewBox="0 0 350 50">
            <path
              d="M0 25h60l10-8 12 18 15-29 14 38 12-19h60l12-10 13 17 12-25 13 33 13-15h80"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      )}
      {variant === "churn" && (
        <div className="churn-art">
          <div className="person-node central">
            <Users size={29} strokeWidth={1.5} />
          </div>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <div key={n} className={`person-node node-${n}`}>
              <Users size={16} />
            </div>
          ))}
          <svg className="network-lines" viewBox="0 0 400 220">
            <path
              d="M200 110L95 45M200 110L305 45M200 110L75 110M200 110L325 110M200 110L110 180M200 110L290 180"
              stroke="#6589d9"
              strokeDasharray="4 5"
              fill="none"
            />
          </svg>
          <span className="network-tag">BEHAVIOR → INSIGHT</span>
        </div>
      )}
      {variant === "expense" && (
        <div className="expense-art">
          <div className="expense-heading">
            <span>
              <Wallet size={15} /> Expense outlook
            </span>
            <ArrowUpRight size={15} />
          </div>
          <div className="forecast-key">
            <span /> Historical <span /> Forecast
          </div>
          <div className="expense-bars">
            {[30, 45, 36, 58, 50, 66, 58, 76, 65, 81, 73, 92].map(
              (height, i) => (
                <div
                  key={i}
                  style={{ height: `${height}%` }}
                  className={i > 7 ? "forecast-bar" : ""}
                />
              ),
            )}
          </div>
          <div className="expense-axis">
            <span>PAST</span>
            <span>PRESENT</span>
            <span>FUTURE</span>
          </div>
        </div>
      )}
      <span className="concept-label">CONCEPT VISUALIZATION</span>
    </div>
  );
}
