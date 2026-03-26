import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import alert from "./data/alert.json";
import transactions from "./data/transactions.json";
import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedIds, setSelectedIds] = useState([]);
  const [minAmount, setMinAmount] = useState(0);
  const [search, setSearch] = useState(""); 
  const confidenceValue = Number(alert.confidence);

  const chartData = transactions.map((t) => ({
    name: t.date,
    amount: t.amount,
  }));

  // 📈 Spike Detection
  const avgAmount =
  transactions.length > 0
    ? transactions.reduce((sum, t) => sum + t.amount, 0) /
      transactions.length
    : 0;

  const spikes = transactions.filter((t) => t.amount > avgAmount * 2);

  // 🤖 SAR Generator
  const generateSAR = () => {
    return `
Suspicious Activity Report (SAR)

Customer ID: ${alert.customer_id}
Alert ID: ${alert.alert_id}

Summary:
${alert.investigation_summary}

Key Findings:
${alert.key_evidence.map((e) => "- " + e.finding).join("\n")}

Final Verdict: ${alert.verdict}
Confidence Score: ${
  alert.confidence
    ? Math.round(alert.confidence * 100) + "%"
    : "N/A"
}
    `;
  };

  return (
    <div className="container">
      <h1>AML Dashboard</h1>
      

{/* kpi section */}
<div className="kpi-row">
  <div className="kpi-card">
    <h3>Total Transactions</h3>
    <p>{transactions.length}</p>
  </div>

  <div className="kpi-card">
    <h3>Total Amount</h3>
    <p>
      £
      {transactions
        .reduce((sum, t) => sum + t.amount, 0)
        .toFixed(2)}
    </p>
  </div>

  <div className="kpi-card">
    <h3>Suspicious Txns</h3>
    <p>{spikes.length}</p>
  </div>

  <div className="kpi-card">
    <h3>Risk Score</h3>
    <p>
  {!isNaN(Number(alert.confidence))
    ? `${Math.round(Number(alert.confidence) * 100)}%`
    : "N/A"}
    </p>
    </div>
  </div>



      {/* 🔹 Tabs */}
      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>

        <button
          className={`tab-btn ${activeTab === "transactions" ? "active" : ""}`}
          onClick={() => setActiveTab("transactions")}
        >
          Transactions
        </button>

        <button
          className={`tab-btn ${activeTab === "chart" ? "active" : ""}`}
          onClick={() => setActiveTab("chart")}
        >
          Chart
        </button>
      </div>

      {/* 🔹 OVERVIEW TAB */}
      {activeTab === "overview" && (
        <>
          {/* Alert Summary */}
          <div className="section">
            <h2>Alert Summary</h2>
            <p><strong>Alert ID:</strong> {alert.alert_id}</p>
            <p><strong>Customer:</strong> {alert.customer_id}</p>

            <p>
              <strong>Severity:</strong>{" "}
              <span className={`badge ${alert.severity.toLowerCase()}`}>
                {alert.severity}
              </span>
            </p>

            <p>
              <strong>Flagged Amount:</strong> £
              {alert.flagged_amount_gbp?.toFixed(2)}
            </p>
          </div>

          {/* Final Verdict */}
          <div className="section">
            <h2>Final Verdict</h2>

            <p
              className={`verdict ${
                alert.verdict === "FALSE_POSITIVE" ? "false" : "true"
              }`}
            >
              Verdict: {alert.verdict}
            </p>

            <p>
              <strong>Confidence:</strong>{" "}
              {!isNaN(Number(alert.confidence))
              ? `${Math.round(Number(alert.confidence) * 100)}%`
              : "N/A"}
            </p>
            <p>{alert.investigation_summary}</p>
          </div>

          {/* 📊 Risk Gauge */}
          <div className="section">
            <h2>Risk Score</h2>
            <div style={{ width: "120px", margin: "auto" }}>
              <CircularProgressbar
                value={
                  !isNaN(Number(alert.confidence))
                  ? Number(alert.confidence) * 100
                  : 0
                }
              text={
                alert.confidence
                ? `${Math.round(alert.confidence * 100)}%`
                : "N/A"
            }
            />
            </div>
          </div>

          {/* 🧠 AI Explainability */}
          <div className="section">
            <h2>AI Explanation</h2>
            <div className="explain-box">
              <p><strong>Rule Triggered:</strong> Large Transaction Spike</p>
              <p><strong>Reason:</strong> Multiple high-value transactions</p>
              <p>
                <strong>Risk Score:</strong>{" "}
                {!isNaN(Number(alert.confidence))
                ? `${Math.round(Number(alert.confidence) * 100)}%`
                : "N/A"}
              </p>
            </div>
          </div>

          {/* 📈 Spike Detection */}
          <div className="section">
            <h2>Spike Detection</h2>

            {spikes.length === 0 ? (
              <p>No unusual spikes detected</p>
            ) : (
              spikes.map((s) => (
                <p key={s.transaction_id}>
                  ⚠ £{s.amount} - {s.counterparty}
                </p>
              ))
            )}
          </div>

          {/* 🕒 Audit Trail */}
          <div className="section">
            <h2>Audit Trail</h2>
            <div className="timeline">
              <div className="timeline-step">✔ Customer Profile Loaded</div>
              <div className="timeline-step">✔ Transactions Analyzed</div>
              <div className="timeline-step">✔ Risk Rules Applied</div>
              <div className="timeline-step">✔ Alert Generated</div>
              <div className="timeline-step">✔ AI Verdict Produced</div>
            </div>
          </div>

          {/* Key Evidence */}
          <div className="section">
            <h2>Key Evidence</h2>

            {alert.key_evidence.map((e, index) => (
              <div key={index} style={{ marginBottom: "15px" }}>
                <p><strong>Finding:</strong> {e.finding}</p>

                <button
                  onClick={() => {
                    setSelectedIds(e.transaction_ids || []);
                    setActiveTab("transactions");
                  }}
                >
                  View Transactions
                </button>
              </div>
            ))}

            <button onClick={() => setSelectedIds([])}>
              Show All Transactions
            </button>
          </div>

          <div className="section">
          <h2>SAR Report</h2>

  <textarea
    value={generateSAR()}
    readOnly
    style={{
      width: "100%",
      height: "180px",
      background: "#020617",
      color: "white",
      border: "none",
      padding: "10px",
      borderRadius: "10px",
    }}
  />

  <button
    style={{ marginTop: "10px" }}
    onClick={() => {
      const blob = new Blob([generateSAR()], { type: "text/plain" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "SAR_Report.txt";
      a.click();
    }}
  >
    Download Report
  </button>
</div>

          {/* Summary Cards */}
          <div className="summary-row">
            <div className="section summary-card">
              Total Txns: {transactions.length}
            </div>

            <div className="section summary-card">
              Total Amount: £
              {transactions
                .reduce((sum, t) => sum + t.amount, 0)
                .toFixed(2)}
            </div>
          </div>
        </>
      )}

      {/* 🔹 TRANSACTIONS TAB */}
      {activeTab === "transactions" && (
        <div className="section">
          <h2>Transactions</h2>

          {/* 🔍 Search */}
          <input
            type="text"
            placeholder="Search by counterparty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "8px",
              marginBottom: "10px",
              width: "100%",
              borderRadius: "8px",
            }}
          />

          {/* Filters */}
          <div className="filter-bar">
            <button onClick={() => setMinAmount(0)}>All</button>
            <button onClick={() => setMinAmount(5000)}>
              Amount &gt; 5000
            </button>
          </div>

          {/* List */}
          {transactions
            .filter(
              (txn) =>
                txn.amount >= minAmount &&
                txn.counterparty
                  .toLowerCase()
                  .includes(search.toLowerCase()) &&
                (selectedIds.length === 0 ||
                  selectedIds.includes(txn.transaction_id))
            )
            .map((txn) => (
              <div
                key={txn.transaction_id}
                className={`transaction ${
                  selectedIds.includes(txn.transaction_id)
                    ? "highlight"
                    : ""
                }`}
              >
                <span>{txn.transaction_id}</span>

                <span className={txn.amount > 5000 ? "amount-high" : ""}>
                  £{txn.amount}
                </span>

                <span>{txn.counterparty}</span>
              </div>
            ))}
        </div>
      )}

      {/* 🔹 CHART TAB */}
  {activeTab === "chart" && (
  <div className="section">
    <h2>Transaction Intelligence</h2>

    <BarChart width={750} height={320} data={chartData}>
      
      {/* 🎨 Gradient */}
      <defs>
        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity={0.6} />
        </linearGradient>
      </defs>

      {/* Grid */}
      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />

      {/* Axes */}
      <XAxis
        dataKey="name"
        stroke="#94a3b8"
        tick={{ fill: "#cbd5f5", fontSize: 12 }}
      />
      <YAxis
        stroke="#94a3b8"
        tick={{ fill: "#cbd5f5", fontSize: 12 }}
      />

      {/* Tooltip */}
      <Tooltip
        contentStyle={{
          backgroundColor: "#020617",
          border: "1px solid #374151",
          borderRadius: "10px",
          color: "#fff",
        }}
        cursor={{ fill: "rgba(59,130,246,0.1)" }}
      />

      {/* 🚀 Smart Bars (NO deprecated stuff) */}
      <Bar
        dataKey="amount"
        radius={[8, 8, 0, 0]}
        animationDuration={800}
        shape={(props) => {
          const { x, y, width, height, payload, index } = props;
          const isSpike = payload.amount > avgAmount * 2;

          return (
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              rx={8}
              fill={isSpike ? "#ef4444" : "#3b82f6"}
              style={{ cursor: "pointer" }}
              onClick={() => {
                const clickedTxn = transactions[index];
                setSelectedIds([clickedTxn.transaction_id]);
                setActiveTab("transactions");
              }}
            />
          );
        }}
      />

    </BarChart>
  </div>
)}
    </div>
  );
}

export default App;