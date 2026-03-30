import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, Search, X, User, LogOut, Settings, Shield, HelpCircle, ChevronRight } from "lucide-react";

const NOTIFICATIONS = [
  { id: 1, type: "alert", title: "⚠️ Low Rainfall Alert", desc: "Ludhiana rainfall dropped to 0mm. Your wheat policy may auto-trigger.", time: "2 min ago", unread: true },
  { id: 2, type: "payout", title: "💸 Payout Received!", desc: "₹22,000 sent to your UPI (gurpreet@upi) for rice policy.", time: "2 hours ago", unread: true },
  { id: 3, type: "policy", title: "🛡️ Policy Activated", desc: "Wheat insurance for Rabi season is now active. Coverage: ₹15,000.", time: "1 day ago", unread: false },
  { id: 4, type: "weather", title: "🌧️ Weather Update", desc: "Moderate rainfall expected in Punjab over next 48 hours.", time: "2 days ago", unread: false },
  { id: 5, type: "system", title: "✅ KYC Verified", desc: "Your identity verification is complete. You can now purchase policies.", time: "5 days ago", unread: false },
];

const SEARCH_ITEMS = [
  { label: "Farmer Dashboard", path: "/farmer", icon: "👨‍🌾" },
  { label: "My Policies", path: "/farmer/policies", icon: "📄" },
  { label: "Buy Insurance", path: "/farmer/buy", icon: "🛡️" },
  { label: "Weather Alerts", path: "/farmer/weather", icon: "🌦️" },
  { label: "Wallet", path: "/farmer/wallet", icon: "💰" },
  { label: "Admin Dashboard", path: "/admin", icon: "📊" },
  { label: "Admin Policies", path: "/admin/policies", icon: "📋" },
  { label: "Admin Farmers", path: "/admin/farmers", icon: "👥" },
  { label: "Premium Engine (Pricing)", path: "/admin/pricing", icon: "💳" },
  { label: "Risk Heatmap", path: "/admin/risk", icon: "📍" },
  { label: "Oracle Feed", path: "/admin/oracle", icon: "📡" },
  { label: "Payouts", path: "/admin/payouts", icon: "💸" },
  { label: "Agent Dashboard", path: "/agent", icon: "🤝" },
  { label: "Onboard Farmer", path: "/agent/onboard", icon: "📝" },
  { label: "KYC Queue", path: "/agent/kyc", icon: "✅" },
  { label: "Commission", path: "/agent/commission", icon: "🪙" },
];

export default function TopBar({ title, subtitle }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  // Notification state
  const [notiOpen, setNotiOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const notiRef = useRef(null);

  // Profile state
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Filter search results
  const filteredSearch = searchQuery.trim()
    ? SEARCH_ITEMS.filter(item =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCH_ITEMS;

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (notiRef.current && !notiRef.current.contains(e.target)) setNotiOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Keyboard shortcut: Ctrl+K to open search
  useEffect(() => {
    function handleKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotiOpen(false);
        setProfileOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleSearchSelect = (path) => {
    navigate(path);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const notiTypeColor = {
    alert: "var(--danger-400)",
    payout: "var(--primary-400)",
    policy: "var(--info-400)",
    weather: "var(--accent-400)",
    system: "var(--slate-400)",
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-bar-left">
          <div className="top-bar-title">
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
        </div>
        <div className="top-bar-right">
          {/* Search Button */}
          <button
            className="top-bar-btn"
            id="search-btn"
            title="Search (Ctrl+K)"
            onClick={() => setSearchOpen(true)}
          >
            <Search size={18} />
          </button>

          {/* Notification Button */}
          <div ref={notiRef} style={{ position: "relative" }}>
            <button
              className="top-bar-btn"
              id="notification-btn"
              title="Notifications"
              onClick={() => { setNotiOpen(!notiOpen); setProfileOpen(false); }}
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className="notification-dot"></span>}
            </button>

            {/* Notification Dropdown */}
            {notiOpen && (
              <div className="topbar-dropdown noti-dropdown animate-fade-in-up" id="notification-dropdown">
                <div className="topbar-dropdown-header">
                  <span className="topbar-dropdown-title">Notifications</span>
                  {unreadCount > 0 && (
                    <button className="topbar-dropdown-action" onClick={markAllRead} id="mark-all-read-btn">
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="topbar-dropdown-list">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`topbar-dropdown-item ${n.unread ? "unread" : ""}`}
                      id={`noti-item-${n.id}`}
                    >
                      <div className="noti-indicator" style={{ background: notiTypeColor[n.type] || "var(--slate-400)" }}></div>
                      <div className="topbar-dropdown-item-content">
                        <div className="topbar-dropdown-item-title">{n.title}</div>
                        <div className="topbar-dropdown-item-desc">{n.desc}</div>
                        <div className="topbar-dropdown-item-time">{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="topbar-dropdown-footer">
                  <button className="topbar-dropdown-action" onClick={() => setNotiOpen(false)}>
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar */}
          <div ref={profileRef} style={{ position: "relative" }}>
            <div
              className="sidebar-avatar topbar-avatar-btn"
              style={{ width: 36, height: 36, fontSize: "0.8rem", cursor: "pointer" }}
              onClick={() => { setProfileOpen(!profileOpen); setNotiOpen(false); }}
              id="profile-btn"
            >
              HS
            </div>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="topbar-dropdown profile-dropdown animate-fade-in-up" id="profile-dropdown">
                <div className="profile-dropdown-header">
                  <div className="sidebar-avatar" style={{ width: 48, height: 48, fontSize: "1rem" }}>HS</div>
                  <div>
                    <div className="profile-dropdown-name">Harpreet Singh</div>
                    <div className="profile-dropdown-email">harpreet@upi</div>
                    <span className="badge badge-active" style={{ marginTop: 4 }}>✓ KYC Verified</span>
                  </div>
                </div>
                <div className="topbar-dropdown-divider"></div>
                <div className="topbar-dropdown-list">
                  {[
                    { icon: User, label: "My Profile", action: () => { navigate("/farmer"); setProfileOpen(false); } },
                    { icon: Shield, label: "My Policies", action: () => { navigate("/farmer/policies"); setProfileOpen(false); } },
                    { icon: Settings, label: "Settings", action: () => setProfileOpen(false) },
                    { icon: HelpCircle, label: "Help & Support", action: () => setProfileOpen(false) },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="topbar-dropdown-item clickable"
                      onClick={item.action}
                      id={`profile-item-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <item.icon size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                      <div className="topbar-dropdown-item-content">
                        <div className="topbar-dropdown-item-title">{item.label}</div>
                      </div>
                      <ChevronRight size={14} style={{ color: "var(--text-muted)" }} />
                    </div>
                  ))}
                </div>
                <div className="topbar-dropdown-divider"></div>
                <div className="topbar-dropdown-list">
                  <div
                    className="topbar-dropdown-item clickable"
                    onClick={() => { navigate("/"); setProfileOpen(false); }}
                    id="profile-logout-btn"
                  >
                    <LogOut size={16} style={{ color: "var(--danger-400)", flexShrink: 0 }} />
                    <div className="topbar-dropdown-item-content">
                      <div className="topbar-dropdown-item-title" style={{ color: "var(--danger-400)" }}>Logout</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Search Modal Overlay */}
      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)} id="search-overlay">
          <div className="search-modal animate-fade-in-up" onClick={(e) => e.stopPropagation()} id="search-modal">
            <div className="search-modal-header">
              <Search size={20} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
              <input
                ref={searchInputRef}
                className="search-modal-input"
                type="text"
                placeholder="Search pages, features..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="search-input"
              />
              <div className="search-kbd">ESC</div>
              <button className="search-close-btn" onClick={() => setSearchOpen(false)} id="search-close-btn">
                <X size={18} />
              </button>
            </div>
            <div className="search-modal-results">
              {filteredSearch.length === 0 ? (
                <div className="search-empty">
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
                  <div style={{ color: "var(--text-muted)" }}>No results for "{searchQuery}"</div>
                </div>
              ) : (
                filteredSearch.map((item, i) => (
                  <div
                    key={i}
                    className={`search-result-item ${location.pathname === item.path ? "active" : ""}`}
                    onClick={() => handleSearchSelect(item.path)}
                    id={`search-result-${i}`}
                  >
                    <span className="search-result-icon">{item.icon}</span>
                    <span className="search-result-label">{item.label}</span>
                    {location.pathname === item.path && (
                      <span className="badge badge-active" style={{ marginLeft: "auto", fontSize: "0.6rem" }}>Current</span>
                    )}
                    <ChevronRight size={14} style={{ color: "var(--text-muted)", marginLeft: location.pathname === item.path ? "0.5rem" : "auto" }} />
                  </div>
                ))
              )}
            </div>
            <div className="search-modal-footer">
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                💡 <strong>Ctrl+K</strong> to search from anywhere
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
