
import { useEffect, useState } from "react";
import { loadDataset } from "../services/data";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";

const CATEGORY_COLORS = [
  "#38246f",
  "#513394",
  "#6845b5",
  "#805bd0",
  "#9677dc",
  "#b09ae8",
];

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    customers: 0,
    products: 0,
    records: 0,
    rating: "0.00",
    charts: {
      monthlyData: [],
      categories: [],
      topProducts: [],
      topCustomers: [],
      ordersAnalytics: {
        returnedRecords: 0,
        validReturnStatusCount: 0,
        returnRate: 0,
        deliveryStatuses: [],
        averageShippingDays: 0,
        validShippingCount: 0,
      },
    },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDataset(
      (data) => {
        setStats(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
  }, []);

  const tooltipStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #d8d1e8",
    borderRadius: "10px",
    color: "#29213d",
    boxShadow: "0 4px 15px rgba(40, 25, 75, 0.12)",
  };

  const renderPieLabel = ({
    payload,
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
  }) => {
    if (!payload || payload.percentage < 4) return null;

    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.55;

    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="#ffffff"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={12}
        fontWeight={700}
      >
        {`${payload.percentage.toFixed(1)}%`}
      </text>
    );
  };

  const orders = stats.charts.ordersAnalytics;

  return (
    <main className="dashboard" id="overview">

      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h1>Overview</h1>
          <p>E-Commerce Recommendation System</p>
        </div>
      </header>

      {/* Main Statistics */}
      <section className="stats-grid">

        <div className="stat-card">
          <h3>Total Customers</h3>
          <p>
            {loading ? "Loading..." : error ? "--" : stats.customers.toLocaleString()}
          </p>
          <span>Unique customers</span>
        </div>

        <div className="stat-card">
          <h3>Total Products</h3>
          <p>
            {loading ? "Loading..." : error ? "--" : stats.products.toLocaleString()}
          </p>
          <span>Unique products</span>
        </div>

        <div className="stat-card">
          <h3>Purchase Records</h3>
          <p>
            {loading ? "Loading..." : error ? "--" : stats.records.toLocaleString()}
          </p>
          <span>Total purchase records</span>
        </div>

        <div className="stat-card">
          <h3>Average Rating</h3>
          <p>
            {loading ? "Loading..." : error ? "--" : stats.rating}
          </p>
          <span>Product ratings</span>
        </div>

      </section>

      {error && <p>Could not load dataset: {error}</p>}

      <section className="dashboard-sections">

        {/* Purchase Trends */}
        <div className="content-card" id="sales">
          <h2>Purchase Trends</h2>
          <p>Monthly purchase activity over time.</p>

          {loading ? (
            <p>Loading chart data...</p>
          ) : stats.charts.monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart
                data={stats.charts.monthlyData}
                margin={{ top: 25, right: 25, left: 15, bottom: 15 }}
              >
                <CartesianGrid
                  stroke="#d8d2e5"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#403653", fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  tick={{ fill: "#403653", fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="purchases"
                  name="Purchases"
                  stroke="#49318c"
                  strokeWidth={4}
                  dot={{
                    r: 4,
                    fill: "#49318c",
                    stroke: "#ffffff",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 7,
                    fill: "#805bd0",
                    stroke: "#38246f",
                    strokeWidth: 2,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p>No monthly purchase data available.</p>
          )}
        </div>

        {/* Purchases by Category */}
        <div className="content-card" id="products">
          <h2>Purchases by Category</h2>
          <p>Purchase distribution across product categories.</p>

          {loading ? (
            <p>Loading chart data...</p>
          ) : stats.charts.categories.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={stats.charts.categories}
                  dataKey="purchases"
                  nameKey="name"
                  cx="50%"
                  cy="42%"
                  outerRadius={90}
                  paddingAngle={0}
                  labelLine={false}
                  label={renderPieLabel}
                >
                  {stats.charts.categories.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{
                    color: "#403653",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No category data available.</p>
          )}
        </div>

        {/* Customer Analytics */}
        <div className="content-card" id="customers">
          <h2>Customer Analytics</h2>
          <p>Top 10 customers ranked by number of purchase records.</p>

          {loading ? (
            <p>Loading customer analytics...</p>
          ) : stats.charts.topCustomers?.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={stats.charts.topCustomers}
                margin={{ top: 20, right: 20, left: 5, bottom: 35 }}
              >
                <CartesianGrid
                  stroke="#d8d2e5"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="customerId"
                  interval={0}
                  angle={-25}
                  textAnchor="end"
                  height={65}
                  tick={{ fill: "#403653", fontSize: 10 }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#403653", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    value.toLocaleString(),
                    "Purchase Records",
                  ]}
                />
                <Bar
                  dataKey="purchases"
                  name="Purchase Records"
                  fill="#6845b5"
                  radius={[7, 7, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p>No customer analytics data available.</p>
          )}
        </div>

        {/* Orders & Returns */}
        <div className="content-card orders-card" id="orders">
          <div className="orders-header">
            <div>
              <h2>Orders & Returns</h2>
              <p>
                Overview of returned records, delivery status,
                and shipping performance.
              </p>
            </div>
            <span className="orders-icon">↗</span>
          </div>

          {loading ? (
            <p>Loading orders analytics...</p>
          ) : (
            <>
              <div className="orders-stats-grid">

                <div className="orders-stat">
                  <span className="orders-stat-label">
                    Returned Records
                  </span>
                  <strong>
                    {orders.returnedRecords.toLocaleString()}
                  </strong>
                  <small>Returned purchase records</small>
                </div>

                <div className="orders-stat">
                  <span className="orders-stat-label">
                    Return Rate
                  </span>
                  <strong>
                    {orders.validReturnStatusCount > 0
                      ? `${orders.returnRate.toFixed(1)}%`
                      : "N/A"}
                  </strong>
                  <small>Percentage of returned records</small>
                </div>

                <div className="orders-stat">
                  <span className="orders-stat-label">
                    Average Shipping Time
                  </span>
                  <strong>
                    {orders.validShippingCount > 0
                      ? `${orders.averageShippingDays.toFixed(1)} days`
                      : "N/A"}
                  </strong>
                  <small>Average delivery duration</small>
                </div>

              </div>

              <div className="orders-chart-section">
                <div className="orders-chart-heading">
                  <h3>Delivery Status Distribution</h3>
                  <p>Purchase records grouped by delivery status</p>
                </div>

                {orders.deliveryStatuses.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                      data={orders.deliveryStatuses}
                      margin={{
                        top: 20,
                        right: 20,
                        left: 10,
                        bottom: 10,
                      }}
                    >
                      <CartesianGrid
                        stroke="#e9e5f1"
                        strokeDasharray="4 4"
                        vertical={false}
                      />
                      <XAxis
                        dataKey="status"
                        tick={{
                          fill: "#403653",
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        allowDecimals={false}
                        tick={{
                          fill: "#858ba3",
                          fontSize: 11,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={tooltipStyle}
                        formatter={(value) => [
                          value.toLocaleString(),
                          "Purchase Records",
                        ]}
                      />
                      <Bar
                        dataKey="count"
                        name="Purchase Records"
                        fill="#805bd0"
                        radius={[8, 8, 0, 0]}
                        barSize={48}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p>No delivery status data available.</p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Recommendations */}
        <div className="content-card recommendations-card" id="recommendations">
          <div className="recommendations-header">
            <div>
              <h2>Product Recommendations</h2>
              <p>
                Discover personalized product suggestions for each customer.
              </p>
            </div>
            <span className="recommendations-status">
              ALS Model
            </span>
          </div>

          <div className="recommendations-empty">
            <div className="recommendations-icon">✦</div>
            <h3>Smart Product Recommendations</h3>
            <p>
              Explore personalized product suggestions generated by the
              recommendation system.
            </p>

            <button
              type="button"
              className="dashboard-action-btn"
              onClick={() => onNavigate("recommendations")}
            >
              Explore Recommendations →
            </button>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Dashboard;
