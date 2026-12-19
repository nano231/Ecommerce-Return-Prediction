
function Sidebar({ onNavigate }) {
  return (
    <aside className="sidebar">
      <h2>E-Commerce Recommendation System</h2>

      <nav>
        <a href="#overview" onClick={() => onNavigate("overview")}>
          Overview
        </a>

        <a href="#sales" onClick={() => onNavigate("overview")}>
          Sales Analytics
        </a>

        <a href="#products" onClick={() => onNavigate("overview")}>
          Products
        </a>

        <a href="#customers" onClick={() => onNavigate("overview")}>
          Customers
        </a>

        <a href="#orders" onClick={() => onNavigate("overview")}>
          Orders & Returns
        </a>

        <a
          href="#recommendations"
          onClick={() => onNavigate("recommendations")}
        >
          Recommendations
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;
