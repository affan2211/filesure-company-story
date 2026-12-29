
import {
  Building2,
  TrendingUp,
  TrendingDown,
  Wallet,
  FileText,
  AlertTriangle,
  CheckCircle2,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  Landmark,
  Users,
  Activity,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import {
  getDashboardData,
  convertToLakhs,
} from "./utils/financialData";
import "./App.css";

const dashboard = getDashboardData();

const financials = dashboard.financials;
const issues = dashboard.issues;

const latest = financials[financials.length - 1];
const previous = financials[financials.length - 2];

const revenueGrowth =
  previous.revenue > 0
    ? ((latest.revenue - previous.revenue) / previous.revenue) * 100
    : 0;
    const latestProfitMargin =
  latest.revenue > 0
    ? (latest.profit / latest.revenue) * 100
    : 0;

const totalRevenue = financials.reduce(
  (sum, item) => sum + item.revenue,
  0
);

const totalProfit = financials.reduce(
  (sum, item) => sum + item.profit,
  0
);

const chartData = [];

for (let year = 2016; year <= 2024; year++) {
  const label = `${year}-${String(year + 1).slice(2)}`;

  const record = financials.find(
    (item) => item.year === label
  );

  chartData.push({
    year: label,
    revenue: record ? record.revenue : null,
    profit: record ? record.profit : null,
  });
}

const events = dashboard.uniqueFilings
  .sort((a, b) =>  {
    return new Date(
      a.filed.includes("/")
        ? a.filed.split("/").reverse().join("-")
        : a.filed
    ) -
    new Date(
      b.filed.includes("/")
        ? b.filed.split("/").reverse().join("-")
        : b.filed
    );
  });

function money(value) {
  return `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}L`;
}

function formatDate(date) {
  if (date.includes("/")) {
    const [day, month, year] = date.split("/");
    return `${day} ${new Date(`${year}-${month}-01`)
      .toLocaleString("en-IN", { month: "short" })} ${year}`;
  }

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "short", year: "numeric" }
  );
}

function StatCard({ title, value, subtitle, icon: Icon, positive }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <h2>{value}</h2>

      <div className="stat-bottom">
        <span className={positive ? "positive" : "muted"}>
          {subtitle}
        </span>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={23} />
          </div>
          <span>filesure<span className="brand-dot">.</span></span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <a className="nav-item active" href="#overview">
          <Activity size={18} />
          Overview
        </a>

        <a className="nav-item" href="#financials">
          <TrendingUp size={18} />
          Financials
        </a>

        <a className="nav-item" href="#timeline">
          <CalendarDays size={18} />
          Company timeline
        </a>

        <a className="nav-item" href="#quality">
          <AlertTriangle size={18} />
          Data quality
          <span className="nav-count">{issues.length}</span>
        </a>

        <div className="sidebar-bottom">
          <div className="secure-label">
            <ShieldCheck size={17} />
            Official-record analysis
          </div>
          <p>Company intelligence, made clear.</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="breadcrumb">
            Company intelligence <span>/</span> Overview
          </div>
          <div className="top-status">
            <span className="status-dot"></span>
            Analysis dashboard
          </div>
        </header>

        <section className="page-content" id="overview">

          <div className="page-heading">
            <div>
              <div className="eyebrow">COMPANY PROFILE</div>
              <h1>{dashboard.company}</h1>
              <p className="page-description">
                A clear view of the company's financial journey,
                corporate events and filing history.
              </p>
            </div>

            <div className="company-tag">
              <Building2 size={16} />
              Private Limited
            </div>
          </div>

          <div className="company-meta">
            <div>
              <Building2 size={17} />
              Incorporated 11 July 2016
            </div>
            <div>
              <Users size={17} />
              Initial Directors: Meera Joshi, Arvind Rao
            </div>
            <div>
              <FileText size={17} />
              {dashboard.filings.length} source filings
            </div>
          </div>

          <div className="section-heading">
            <div>
              <h2>Financial snapshot</h2>
              <p>Latest reported financial year: {latest.year}</p>
            </div>
            <span className="unit-label">All values in ₹ lakh</span>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Latest revenue"
              value={money(latest.revenue)}
              subtitle={latest.year}
              icon={Wallet}
              positive={true}
            />

            <StatCard
              title="Latest profit"
              value={money(latest.profit)}
              subtitle="Reported net profit"
              icon={TrendingUp}
              positive={latest.profit >= 0}
            />

            <StatCard
              title="Revenue growth"
              value={`${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth.toFixed(1)}%`}
              subtitle="Compared with previous reported year"
              icon={Activity}
              positive={revenueGrowth >= 0}
            />

            <StatCard
             title="Latest profit margin"
            value={`${latestProfitMargin.toFixed(1)}%`}
            subtitle="Net profit as a percentage of revenue"
            icon={Landmark}
             positive={latestProfitMargin >= 0}
            />
          </div>

          <div className="insight-banner">
            <div className="insight-icon">
              <TrendingUp size={21} />
            </div>
            <div>
              <strong>A significant recovery in FY 2024-25</strong>
              <p>
                Reported revenue reached ₹1,124.6 lakh,
                following a sharp decline in the previous year.
                This movement deserves further verification.
              </p>
            </div>
          </div>

          <section className="charts-section" id="financials">

            <div className="section-heading">
              <div>
                <h2>Financial performance</h2>
                <p>How the company's revenue and profit evolved</p>
              </div>
            </div>

            <div className="charts-grid">

              <div className="chart-card">
                <div className="chart-heading">
                  <div>
                    <h3>Revenue trajectory</h3>
                    <p>Annual revenue in ₹ lakh</p>
                  </div>
                  <span className="chart-badge">Revenue</span>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient
                          id="revenueGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#2878D0"
                            stopOpacity={0.25}
                          />
                          <stop
                            offset="95%"
                            stopColor="#2878D0"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E9EDF3"
                      />

                      <XAxis
                        dataKey="year"
                        tick={{ fontSize: 11 }}
                        interval={0}
                        angle={-25}
                        textAnchor="end"
                        height={55}
                      />

                      <YAxis tick={{ fontSize: 11 }} />

                      <Tooltip
                        formatter={(value) => [
                          value == null ? "Missing" : `${value} lakh`,
                          "Revenue",
                        ]}
                      />

                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#2878D0"
                        strokeWidth={2.5}
                        fill="url(#revenueGradient)"
                        connectNulls={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-note">
                  <span className="note-dot"></span>
                  FY 2020-21 has no accounts filing.
                </div>
              </div>

              <div className="chart-card">
                <div className="chart-heading">
                  <div>
                    <h3>Profit and loss</h3>
                    <p>Annual reported profit in ₹ lakh</p>
                  </div>
                  <span className="chart-badge green">Profit</span>
                </div>

                <div className="chart-container">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E9EDF3"
                      />

                      <XAxis
                        dataKey="year"
                        tick={{ fontSize: 11 }}
                        interval={0}
                        angle={-25}
                        textAnchor="end"
                        height={55}
                      />

                      <YAxis tick={{ fontSize: 11 }} />

                      <Tooltip
                        formatter={(value) => [
                          value == null ? "Missing" : `${value} lakh`,
                          "Profit",
                        ]}
                      />

                      <Bar
                        dataKey="profit"
                        fill="#269B78"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-note">
                  <span className="note-dot green-dot"></span>
                  Negative values represent reported losses.
                </div>
              </div>

            </div>
          </section>

          <section className="timeline-section" id="timeline">

            <div className="section-heading">
              <div>
                <h2>Company story</h2>
                <p>Key corporate events from the filing history</p>
              </div>
            </div>
              <div className="timeline-gap-note">
  <AlertTriangle size={18} />
  <div>
    <strong>Missing financial year: FY 2020–21</strong>
    <p>
      No accounts filing was supplied for this financial year.
      Revenue and profit have therefore been left unreported
      rather than assumed to be zero.
    </p>
  </div>
</div>
            <div className="timeline-card">

              {events.map((event, index) => (
                <div className="timeline-event" key={`${event.id}-${index}`}>
                  <div className="timeline-marker">
                    <span></span>
                  </div>

                  <div className="timeline-content">
                    <div className="timeline-date">
                      {formatDate(event.filed)}
                    </div>

                    <h3>{event.form}</h3>

                    <p>
                      {event.form === "Accounts" &&
                       `Financial statements for FY ${event.financial_year} reported revenue of ₹${convertToLakhs(event.revenue, event.unit).toFixed(2)} lakh and profit of ₹${convertToLakhs(event.profit, event.unit).toFixed(2)} lakh.${event.note === "Revised" ? " This is a revised financial statement." : ""}`}
                      {event.form === "Incorporation" &&
                        `The company was incorporated with initial capital of ₹${event.capital_inr.toLocaleString("en-IN")}.`}

                      {event.form === "Annual return" &&
                        `Annual return recorded ${event.shareholders} shareholders.`}

                      {event.form === "Share allotment" &&
                        `${event.shares.toLocaleString("en-IN")} shares were allotted, raising ₹${event.raised_inr.toLocaleString("en-IN")}.`}

                      {event.form === "Loan registered" &&
                        `A loan of ₹${(event.amount_inr / 10000000).toFixed(2)} crore was registered with ${event.lender}.`}

                      {event.form === "Loan repaid" &&
                        `Loan repayment of ₹${(event.amount_inr / 10000000).toFixed(2)} crore was recorded with ${event.lender}.`}

                      {event.form === "Director left" &&
                        `${event.name} left the board of directors.`}

                      {event.form === "Director joined" &&
                        `${event.name} joined the board of directors.`}
                    </p>

                    <span className="filing-reference">
                      Filing reference: {event.id}
                    </span>
                  </div>
                </div>
              ))}

            </div>
          </section>

          <section className="quality-section" id="quality">

            <div className="section-heading">
              <div>
                <h2>Data quality and observations</h2>
                <p>
                  Issues identified during automated filing analysis
                </p>
              </div>

              <span className="issue-count">
                {issues.length} observations
              </span>
            </div>

            <div className="quality-grid">

              {issues.map((issue, index) => (
                <div
                  className={`issue-card ${issue.severity}`}
                  key={`${issue.title}-${index}`}
                >
                  <div className="issue-icon">
                    {issue.severity === "critical"
                      ? <AlertTriangle size={19} />
                      : <CheckCircle2 size={19} />}
                  </div>

                  <div className="issue-details">
                    <div className="issue-top">
                      <h3>{issue.title}</h3>
                      <span>{issue.severity}</span>
                    </div>

                    <p>{issue.detail}</p>
                  </div>
                </div>
              ))}

            </div>

            <div className="methodology-card">
              <div className="methodology-icon">
                <ShieldCheck size={21} />
              </div>

              <div>
                <h3>How we handled the data</h3>
                <p>
                Financial amounts from rupees, lakhs and crores were
              converted into a common unit of ₹ lakh. The exact duplicate
              filing S1081 was excluded from financial calculations.
              For FY 2021-22, the revised filing S1171 was selected
              instead of the original filing. The original remains visible
              in the company timeline. Missing financial years were not
              filled with assumed values. Unusual revenue movements and
              the loan chronology mismatch were flagged for verification
              rather than automatically corrected..
                </p>
              </div>
            </div>

          </section>

          <footer className="footer">
            <span>FileSure Company Intelligence</span>
            <span>Built from supplied company filing records</span>
          </footer>

        </section>
      </main>
    </div>
  );
}

export default App;
