import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { useAuthStore } from './stores/authStore';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import { Navbar } from './components/Navbar';
//import { Sidebar } from './components/Sidebar';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { Globe, BookOpen, Award } from "lucide-react";
const navigationItems = [
  { id: "civic", label: "Civic Issues", icon: Globe },
  { id: "schools", label: "School Support", icon: BookOpen },
  { id: "rewards", label: "Rewards Engine", icon: Award },
];

const volunteerData = [
  { month: "Jan", deployed: 420, completed: 390 },
  { month: "Feb", deployed: 580, completed: 540 },
  { month: "Mar", deployed: 750, completed: 720 },
  { month: "Apr", deployed: 890, completed: 860 },
  { month: "May", deployed: 1100, completed: 1040 },
  { month: "Jun", deployed: 1340, completed: 1290 },
];

const impactData = [
  { name: "Hunger Relief", value: 38, color: "#EA580C" },
  { name: "Disaster Response", value: 24, color: "#1E3A8A" },
  { name: "Medical Aid", value: 18, color: "#0F766E" },
  { name: "Education", value: 12, color: "#7C3AED" },
  { name: "Civic Issues", value: 8, color: "#0891B2" },
];

const heatmapZones = [
  { area: "North Mumbai", type: "Hunger", severity: "Critical", reports: 142, lat: 19.21, lng: 72.84 },
  { area: "East Delhi", type: "Flood Risk", severity: "High", reports: 98, lat: 28.70, lng: 77.23 },
  { area: "Dharavi, Mumbai", type: "Sanitation", severity: "Critical", reports: 187, lat: 19.04, lng: 72.85 },
  { area: "Warangal", type: "Water Shortage", severity: "High", reports: 76, lat: 17.98, lng: 79.59 },
  { area: "Patna Central", type: "Blood Shortage", severity: "Medium", reports: 54, lat: 25.60, lng: 85.11 },
  { area: "Bhiwandi", type: "Women Safety", severity: "High", reports: 89, lat: 19.29, lng: 73.05 },
  { area: "South Chennai", type: "School Dropout", severity: "Medium", reports: 63, lat: 13.05, lng: 80.24 },
  { area: "Agra Rural", type: "Elderly Care", severity: "High", reports: 71, lat: 27.18, lng: 78.01 },
];

const volunteers = [
  { name: "Dr. Priya Sharma", skills: ["Medical", "First Aid"], score: 97, available: true, distance: "2.1 km", tasks: 48 },
  { name: "Rajan Kumar", skills: ["Logistics", "Driving"], score: 92, available: true, distance: "3.5 km", tasks: 61 },
  { name: "Ananya Iyer", skills: ["Counseling", "Teaching"], score: 88, available: false, distance: "1.8 km", tasks: 34 },
  { name: "Suresh Patel", skills: ["Electrician", "Plumbing"], score: 85, available: true, distance: "4.2 km", tasks: 29 },
  { name: "Meera Nair", skills: ["Social Work", "Legal Aid"], score: 94, available: true, distance: "0.9 km", tasks: 55 },
  { name: "Arjun Mehta", skills: ["Tech", "Data Entry"], score: 79, available: true, distance: "5.1 km", tasks: 22 },
];

const disasterAlerts = [
  { id: 1, type: "Flood", area: "Patna North", severity: "Critical", needed: 45, assigned: 18, time: "12 min ago", status: "Active" },
  { id: 2, type: "Medical Emergency", area: "Hyderabad East", severity: "High", needed: 12, assigned: 12, time: "34 min ago", status: "Resolved" },
  { id: 3, type: "Fire", area: "Surat Industrial", severity: "High", needed: 30, assigned: 22, time: "1 hr ago", status: "Active" },
  { id: 4, type: "Earthquake", area: "Kutch District", severity: "Critical", needed: 80, assigned: 45, time: "2 hr ago", status: "Active" },
];

const foodDonations = [
  { donor: "Taj Hotel Mumbai", type: "Cooked Meals", quantity: "250 servings", expiry: "4 hrs", status: "Pickup Needed", area: "Colaba" },
  { donor: "Sharma Caterers", type: "Rice & Dal", quantity: "80 kg", expiry: "2 days", status: "Assigned", area: "Andheri" },
  { donor: "Fresh Mart Superstore", type: "Vegetables", quantity: "120 kg", expiry: "3 days", status: "Delivered", area: "Bandra" },
  { donor: "Gupta Wedding Hall", type: "Mixed Cuisine", quantity: "400 servings", expiry: "6 hrs", status: "Pickup Needed", area: "Vikhroli" },
];

const civicIssues = [
  { id: "CI-1042", issue: "Pothole on MG Road", area: "Bengaluru", reported: "3 days ago", status: "Assigned", priority: "Medium" },
  { id: "CI-1041", issue: "Garbage overflow near school", area: "Pune", reported: "1 day ago", status: "Pending", priority: "High" },
  { id: "CI-1040", issue: "Broken streetlight colony", area: "Nagpur", reported: "5 days ago", status: "Resolved", priority: "Low" },
  { id: "CI-1039", issue: "Blocked drainage causing flooding", area: "Chennai", reported: "12 hrs ago", status: "Critical", priority: "Critical" },
  { id: "CI-1038", issue: "Water supply disruption", area: "Jaipur", reported: "2 days ago", status: "Assigned", priority: "High" },
];

const events = [
  { name: "Mega Blood Donation Drive", org: "Red Cross India", date: "Jun 28", volunteers: 80, filled: 62, sponsor: "Tata Group", type: "Medical" },
  { name: "Digital Literacy for Women", org: "Teach India", date: "Jul 5", volunteers: 30, filled: 28, sponsor: "Google.org", type: "Education" },
  { name: "Flood Relief Distribution", org: "CRY India", date: "Jul 2", volunteers: 120, filled: 95, sponsor: null, type: "Disaster" },
  { name: "Senior Wellness Camp", org: "HelpAge India", date: "Jul 10", volunteers: 25, filled: 25, sponsor: "Infosys CSR", type: "Health" },
];

const statCards = [
  { label: "Active Volunteers", value: "48,291", change: "+12%", icon: Users, color: COLORS.blue },
  { label: "Impact Operations", value: "1,847", change: "+8%", icon: Activity, color: COLORS.teal },
  { label: "Citizens Helped", value: "2.1M", change: "+23%", icon: Heart, color: COLORS.orange },
  { label: "NGO Partners", value: "3,420", change: "+5%", icon: Building, color: "#7C3AED" },
];

// ─── Styles ────────────────────────────────────────────────────────────────────
const S = {
  app: { fontFamily: "'DM Sans', system-ui, sans-serif", background: COLORS.bg, minHeight: "100vh", display: "flex" },
  sidebar: {
    width: 230, background: COLORS.blue, display: "flex", flexDirection: "column",
    color: "#fff", flexShrink: 0, position: "relative"
  },
  logo: { padding: "20px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)" },
  logoTitle: { fontSize: 20, fontWeight: 700, letterSpacing: 2, color: "#fff", margin: 0 },
  logoSub: { fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 1, marginTop: 2 },
  nav: { flex: 1, overflowY: "auto", padding: "12px 0" },
  navItem: (active) => ({
    display: "flex", alignItems: "center", gap: 10, padding: "9px 20px",
    cursor: "pointer", color: active ? "#fff" : "rgba(255,255,255,0.6)",
    background: active ? "rgba(255,255,255,0.15)" : "transparent",
    borderLeft: active ? "3px solid #14B8A6" : "3px solid transparent",
    fontSize: 13, fontWeight: active ? 600 : 400, transition: "all 0.15s",
    userSelect: "none",
  }),
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  topbar: {
    background: COLORS.surface, borderBottom: `1px solid ${COLORS.grayBorder}`,
    padding: "0 24px", height: 60, display: "flex", alignItems: "center",
    justifyContent: "space-between", flexShrink: 0,
  },
  content: { flex: 1, overflowY: "auto", padding: 24 },
  card: {
    background: COLORS.surface, borderRadius: 12, border: `1px solid ${COLORS.grayBorder}`,
    padding: "20px 24px", marginBottom: 16,
  },
  statCard: (color) => ({
    background: COLORS.surface, borderRadius: 12, border: `1px solid ${COLORS.grayBorder}`,
    padding: "18px 20px", display: "flex", alignItems: "center", gap: 14,
  }),
  badge: (color) => ({
    fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 20,
    background: color + "20", color: color, letterSpacing: 0.3,
  }),
  btn: (color = COLORS.blue) => ({
    background: color, color: "#fff", border: "none", borderRadius: 8,
    padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 6,
  }),
  btnOutline: (color = COLORS.blue) => ({
    background: "transparent", color: color, border: `1.5px solid ${color}`,
    borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer",
  }),
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 },
  grid3: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 },
  grid4: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 },
  sectionTitle: { fontSize: 17, fontWeight: 700, color: COLORS.text, margin: "0 0 14px" },
  label: { fontSize: 12, color: COLORS.textMuted, fontWeight: 500, marginBottom: 4 },
  tag: { fontSize: 11, background: COLORS.grayLight, color: COLORS.gray, borderRadius: 4, padding: "2px 7px", fontWeight: 500 },
  tableHead: { fontSize: 11, color: COLORS.textMuted, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" },
  severityBadge: (s) => {
    const map = { Critical: ["#FEE2E2", "#DC2626"], High: ["#FFF7ED", "#EA580C"], Medium: ["#FEFCE8", "#CA8A04"], Low: ["#F0FDF4", "#16A34A"] };
    const [bg, cl] = map[s] || map.Medium;
    return { fontSize: 11, fontWeight: 700, background: bg, color: cl, borderRadius: 20, padding: "3px 10px" };
  },
  statusBadge: (s) => {
    const map = {
      "Active": ["#FEE2E2", "#DC2626"], "Resolved": ["#F0FDF4", "#16A34A"],
      "Assigned": ["#EFF6FF", "#2563EB"], "Pending": ["#FFF7ED", "#EA580C"],
      "Critical": ["#FEE2E2", "#DC2626"], "Pickup Needed": ["#FFF7ED", "#EA580C"],
      "Delivered": ["#F0FDF4", "#16A34A"],
    };
    const [bg, cl] = map[s] || ["#F1F5F9", "#64748B"];
    return { fontSize: 11, fontWeight: 600, background: bg, color: cl, borderRadius: 20, padding: "3px 10px" };
  },
};

// ─── Login Screen ───────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{
      minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.blue} 0%, #1e40af 50%, #1e3a8a 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'DM Sans', system-ui, sans-serif"
    }}>
      <div style={{ width: "100%", maxWidth: 680 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 12 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, background: COLORS.teal,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Shield size={28} color="#fff" />
            </div>
            <span style={{ fontSize: 36, fontWeight: 800, color: "#fff", letterSpacing: 3 }}>NEXUS</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 15, margin: 0 }}>
            India's Social Impact Operating System
          </p>
        </div>

        <div style={{
          background: "rgba(255,255,255,0.07)", backdropFilter: "blur(12px)",
          borderRadius: 20, border: "1px solid rgba(255,255,255,0.15)", padding: 32
        }}>
          <h2 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: "0 0 20px", textAlign: "center" }}>
            Select your role to continue
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {ROLES.map(r => {
              const Icon = r.icon;
              const isSelected = selected === r.id;
              return (
                <div key={r.id} onClick={() => setSelected(r.id)} style={{
                  padding: "16px 14px", borderRadius: 12, cursor: "pointer",
                  border: isSelected ? `2px solid ${r.color}` : "1.5px solid rgba(255,255,255,0.12)",
                  background: isSelected ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)",
                  transition: "all 0.18s", textAlign: "center",
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, background: r.color + "30",
                    display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px"
                  }}>
                    <Icon size={20} color={r.color} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{r.label}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}>{r.desc}</div>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => selected && onLogin(selected)}
            style={{
              ...S.btn(selected ? COLORS.teal : "#475569"),
              width: "100%", justifyContent: "center", marginTop: 20,
              padding: "13px", fontSize: 15, borderRadius: 10, opacity: selected ? 1 : 0.5,
            }}>
            Enter NEXUS Platform <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ display: "flex", gap: 24, marginTop: 28, justifyContent: "center" }}>
          {[["48,291", "Active Volunteers"], ["3,420", "NGO Partners"], ["2.1M", "Citizens Served"]].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{n}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ────────────────────────────────────────────────────────────────────
function Sidebar({ active, onNav, role, onLogout }) {
  return (
    <div style={S.sidebar}>
      <div style={S.logo}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: COLORS.teal, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={17} color="#fff" />
          </div>
          <div>
            <div style={S.logoTitle}>NEXUS</div>
            <div style={S.logoSub}>SOCIAL IMPACT OS</div>
          </div>
        </div>
        <div style={{ marginTop: 12, fontSize: 11, color: "rgba(255,255,255,0.45)", background: "rgba(255,255,255,0.08)", borderRadius: 6, padding: "4px 8px", display: "inline-block" }}>
          {ROLES.find(r => r.id === role)?.label || "User"}
        </div>
      </div>
      <nav style={S.nav}>
        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <div key={item.id} style={S.navItem(isActive)} onClick={() => onNav(item.id)}>
              <Icon size={15} />
              <span>{item.label}</span>
              {isActive && <ChevronRight size={12} style={{ marginLeft: "auto" }} />}
            </div>
          );
        })}
      </nav>
      <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 10, textAlign: "center" }}>
          v2.4.1 · India SOS Platform
        </div>
        <button onClick={onLogout} style={{ ...S.btnOutline("#ffffff50"), width: "100%", justifyContent: "center", display: "flex", gap: 6, alignItems: "center", color: "rgba(255,255,255,0.6)", borderRadius: 8 }}>
          <LogOut size={13} /> Sign Out
        </button>
      </div>
    </div>
  );
}

// ─── Dashboard ──────────────────────────────────────────────────────────────────
function DashboardView({ onNav }) {
  return (
    <div>
      <div style={S.grid4}>
        {statCards.map(sc => {
          const Icon = sc.icon;
          return (
            <div key={sc.label} style={S.statCard(sc.color)}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: sc.color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={22} color={sc.color} />
              </div>
              <div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, fontWeight: 500 }}>{sc.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text }}>{sc.value}</div>
                <div style={{ fontSize: 11, color: COLORS.teal, fontWeight: 600 }}>{sc.change} this month</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={S.grid2}>
        <div style={S.card}>
          <h3 style={{ ...S.sectionTitle, marginBottom: 8 }}>Volunteer Deployment</h3>
          <p style={{ ...S.label, marginBottom: 14 }}>Monthly deployed vs completed tasks</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={volunteerData}>
              <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grayBorder} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: COLORS.textMuted }} />
              <YAxis tick={{ fontSize: 11, fill: COLORS.textMuted }} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="deployed" stroke={COLORS.blue} fill={COLORS.blue + "20"} strokeWidth={2} name="Deployed" />
              <Area type="monotone" dataKey="completed" stroke={COLORS.teal} fill={COLORS.teal + "20"} strokeWidth={2} name="Completed" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={S.card}>
          <h3 style={{ ...S.sectionTitle, marginBottom: 8 }}>Impact Distribution</h3>
          <p style={{ ...S.label, marginBottom: 14 }}>Operations by sector this month</p>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <PieChart width={160} height={160}>
              <Pie data={impactData} cx={75} cy={75} innerRadius={45} outerRadius={75} dataKey="value" strokeWidth={0}>
                {impactData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
            <div style={{ flex: 1 }}>
              {impactData.map(d => (
                <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: COLORS.text, flex: 1 }}>{d.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={S.grid2}>
        <div style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ ...S.sectionTitle, margin: 0 }}>🚨 Active Alerts</h3>
            <span style={S.badge(COLORS.orange)}>4 Active</span>
          </div>
          {disasterAlerts.slice(0, 3).map(a => (
            <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${COLORS.grayBorder}` }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.status === "Active" ? "#DC2626" : COLORS.teal, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{a.type} — {a.area}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>{a.assigned}/{a.needed} volunteers · {a.time}</div>
              </div>
              <span style={S.statusBadge(a.status)}>{a.status}</span>
            </div>
          ))}
          <button style={{ ...S.btn(COLORS.blue), width: "100%", justifyContent: "center", marginTop: 14 }} onClick={() => onNav("disaster")}>
            View All Alerts
          </button>
        </div>

        <div style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ ...S.sectionTitle, margin: 0 }}>🍱 Food Donations</h3>
            <span style={S.badge(COLORS.teal)}>2 Need Pickup</span>
          </div>
          {foodDonations.slice(0, 3).map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${COLORS.grayBorder}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{f.donor}</div>
                <div style={{ fontSize: 11, color: COLORS.textMuted }}>{f.quantity} · Expires in {f.expiry}</div>
              </div>
              <span style={S.statusBadge(f.status)}>{f.status}</span>
            </div>
          ))}
          <button style={{ ...S.btn(COLORS.teal), width: "100%", justifyContent: "center", marginTop: 14 }} onClick={() => onNav("food")}>
            Manage Donations
          </button>
        </div>
      </div>

      <div style={S.card}>
        <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>Platform Pulse</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
          {[
            ["12,480", "Meals Delivered", COLORS.orange],
            ["892", "Blood Units", "#DC2626"],
            ["3,241", "Civic Issues Fixed", COLORS.teal],
            ["1,108", "Students Mentored", "#7C3AED"],
            ["5,620", "Elderly Visits", COLORS.blue],
            ["284", "Women Protected", "#DB2777"],
          ].map(([v, l, c]) => (
            <div key={l} style={{ textAlign: "center", background: c + "08", borderRadius: 10, padding: "14px 8px" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: c }}>{v}</div>
              <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Volunteer Matching ─────────────────────────────────────────────────────────
function MatchingView() {
  const [search, setSearch] = useState("");
  const [filterAvail, setFilterAvail] = useState(false);
  const filtered = volunteers.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) &&
    (!filterAvail || v.available)
  );
  return (
    <div>
      <div style={{ ...S.card, background: `linear-gradient(135deg, ${COLORS.blue}08 0%, ${COLORS.teal}08 100%)`, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: COLORS.textMuted }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or skill..."
              style={{ width: "100%", padding: "10px 12px 10px 36px", borderRadius: 8, border: `1.5px solid ${COLORS.grayBorder}`, fontSize: 13, boxSizing: "border-box" }} />
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
            <input type="checkbox" checked={filterAvail} onChange={e => setFilterAvail(e.target.checked)} />
            Available now
          </label>
          <button style={S.btn(COLORS.teal)}><Plus size={14} /> Add Request</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {filtered.map(v => (
          <div key={v.name} style={{ ...S.card, margin: 0, display: "flex", gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12, background: COLORS.blue + "15",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              fontSize: 18, fontWeight: 700, color: COLORS.blue
            }}>
              {v.name.split(" ").map(w => w[0]).join("")}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{v.name}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{v.distance} away · {v.tasks} tasks completed</div>
                </div>
                <span style={{ ...S.badge(v.available ? COLORS.teal : COLORS.gray), fontSize: 10 }}>
                  {v.available ? "● Available" : "○ Busy"}
                </span>
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                {v.skills.map(s => <span key={s} style={S.tag}>{s}</span>)}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Star size={12} fill={COLORS.orange} color={COLORS.orange} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.orange }}>{v.score}</span>
                  <span style={{ fontSize: 11, color: COLORS.textMuted }}>trust score</span>
                </div>
                <button style={{ ...S.btn(COLORS.blue), padding: "5px 12px", fontSize: 11 }}>Deploy</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Heatmap View ───────────────────────────────────────────────────────────────
function HeatmapView() {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <div style={S.grid4}>
        {[["142", "Critical Zones", "#DC2626"], ["287", "Active Reports", COLORS.orange], ["8", "Districts", COLORS.blue], ["94%", "Coverage", COLORS.teal]].map(([v, l, c]) => (
          <div key={l} style={{ ...S.statCard(), background: c + "08", border: `1px solid ${c}20` }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ ...S.card, padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.grayBorder}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ ...S.sectionTitle, margin: 0 }}>Community Need Heatmap — India</h3>
          <div style={{ display: "flex", gap: 8 }}>
            {[["Critical", "#DC2626"], ["High", "#EA580C"], ["Medium", "#CA8A04"]].map(([l, c]) => (
              <span key={l} style={{ ...S.badge(c), fontSize: 10 }}>● {l}</span>
            ))}
          </div>
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ flex: 1, padding: 20 }}>
            <div style={{
              background: `linear-gradient(135deg, ${COLORS.bluePale} 0%, ${COLORS.tealPale} 100%)`,
              borderRadius: 10, height: 320, position: "relative", border: `1px solid ${COLORS.grayBorder}`,
              overflow: "hidden"
            }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center", color: COLORS.textMuted }}>
                  <Globe size={40} style={{ margin: "0 auto 8px", opacity: 0.3 }} />
                  <div style={{ fontSize: 12 }}>Interactive GIS Map</div>
                  <div style={{ fontSize: 11, marginTop: 4 }}>Click a zone in the list →</div>
                </div>
              </div>
              {heatmapZones.map((z, i) => {
                const positions = [
                  { top: "22%", left: "38%" }, { top: "18%", left: "58%" }, { top: "52%", left: "35%" },
                  { top: "48%", left: "62%" }, { top: "30%", left: "55%" }, { top: "44%", left: "39%" },
                  { top: "60%", left: "52%" }, { top: "25%", left: "45%" }
                ];
                const colors = { Critical: "#DC2626", High: "#EA580C", Medium: "#CA8A04" };
                return (
                  <div key={z.area} onClick={() => setSelected(z)} style={{
                    position: "absolute", ...positions[i], width: z.severity === "Critical" ? 22 : 16,
                    height: z.severity === "Critical" ? 22 : 16,
                    borderRadius: "50%", background: colors[z.severity] + "80",
                    border: `2px solid ${colors[z.severity]}`,
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 8, fontWeight: 700, color: colors[z.severity],
                    animation: z.severity === "Critical" ? "pulse 2s infinite" : "none",
                    transform: selected?.area === z.area ? "scale(1.4)" : "scale(1)",
                    transition: "transform 0.2s", zIndex: selected?.area === z.area ? 10 : 1,
                  }}>
                    {z.reports > 100 ? "!" : ""}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ width: 280, borderLeft: `1px solid ${COLORS.grayBorder}`, overflowY: "auto", maxHeight: 360 }}>
            {heatmapZones.map(z => (
              <div key={z.area} onClick={() => setSelected(z)} style={{
                padding: "12px 16px", borderBottom: `1px solid ${COLORS.grayBorder}`, cursor: "pointer",
                background: selected?.area === z.area ? COLORS.bluePale : "transparent",
                transition: "background 0.15s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{z.area}</div>
                  <span style={S.severityBadge(z.severity)}>{z.severity}</span>
                </div>
                <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 3 }}>{z.type} · {z.reports} reports</div>
              </div>
            ))}
          </div>
        </div>

        {selected && (
          <div style={{ padding: "14px 20px", background: COLORS.bluePale, borderTop: `1px solid ${COLORS.blue}30` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{selected.area}</span>
                <span style={{ fontSize: 12, color: COLORS.textMuted, marginLeft: 10 }}>Issue type: {selected.type}</span>
                <span style={{ fontSize: 12, color: COLORS.textMuted, marginLeft: 10 }}>{selected.reports} reports</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={S.btn(COLORS.orange)}>Deploy Volunteers</button>
                <button style={S.btnOutline(COLORS.blue)} onClick={() => setSelected(null)}>Dismiss</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Disaster View ──────────────────────────────────────────────────────────────
function DisasterView() {
  const [activeAlert, setActiveAlert] = useState(disasterAlerts[0]);
  return (
    <div>
      <div style={{ ...S.card, background: "#FEF2F2", border: "1.5px solid #FECACA", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#DC2626", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={22} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#991B1B" }}>Emergency Command Center</div>
            <div style={{ fontSize: 12, color: "#B91C1C" }}>3 Active Emergencies · 2,847 responders on standby</div>
          </div>
          <button style={S.btn("#DC2626")}><Radio size={14} /> Broadcast SOS</button>
          <button style={S.btnOutline("#DC2626")}><Plus size={14} /> New Alert</button>
        </div>
      </div>

      <div style={S.grid2}>
        <div style={{ ...S.card, margin: 0 }}>
          <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>Active Alerts</h3>
          {disasterAlerts.map(a => (
            <div key={a.id} onClick={() => setActiveAlert(a)} style={{
              padding: "12px 14px", borderRadius: 10, marginBottom: 8, cursor: "pointer",
              border: activeAlert?.id === a.id ? `2px solid ${COLORS.orange}` : `1px solid ${COLORS.grayBorder}`,
              background: activeAlert?.id === a.id ? COLORS.orangePale : COLORS.surface, transition: "all 0.15s"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{a.type}</span>
                    <span style={S.severityBadge(a.severity)}>{a.severity}</span>
                  </div>
                  <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 3 }}>
                    <MapPin size={11} style={{ display: "inline", marginRight: 3 }} />{a.area} · {a.time}
                  </div>
                </div>
                <span style={S.statusBadge(a.status)}>{a.status}</span>
              </div>
              <div style={{ marginTop: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: COLORS.textMuted, marginBottom: 4 }}>
                  <span>Volunteer Coverage</span>
                  <span style={{ fontWeight: 700 }}>{a.assigned}/{a.needed}</span>
                </div>
                <div style={{ background: COLORS.grayLight, borderRadius: 4, height: 6 }}>
                  <div style={{ height: "100%", borderRadius: 4, background: a.assigned >= a.needed ? COLORS.teal : COLORS.orange, width: `${Math.min(100, (a.assigned / a.needed) * 100)}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {activeAlert && (
          <div style={{ ...S.card, margin: 0 }}>
            <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>Alert Details — {activeAlert.type}</h3>
            <div style={{ background: COLORS.grayLight, borderRadius: 10, padding: 16, marginBottom: 14 }}>
              <div style={S.label}>Location</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>{activeAlert.area}</div>
              <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
                {[["Severity", activeAlert.severity], ["Status", activeAlert.status], ["Reported", activeAlert.time]].map(([l, v]) => (
                  <div key={l}><div style={S.label}>{l}</div><div style={{ fontSize: 13, fontWeight: 600 }}>{v}</div></div>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={S.label}>Volunteer Status</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.blue }}>{activeAlert.assigned}<span style={{ fontSize: 16, color: COLORS.textMuted, fontWeight: 400 }}>/{activeAlert.needed} deployed</span></div>
              <div style={{ background: COLORS.grayLight, borderRadius: 6, height: 10, marginTop: 8 }}>
                <div style={{ height: "100%", borderRadius: 6, background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.blue})`, width: `${Math.min(100, (activeAlert.assigned / activeAlert.needed) * 100)}%` }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexDirection: "column" }}>
              <button style={{ ...S.btn("#DC2626"), justifyContent: "center" }}>
                <Zap size={14} /> Deploy Emergency Volunteers
              </button>
              <button style={{ ...S.btn(COLORS.blue), justifyContent: "center" }}>
                <Bell size={14} /> Send SMS + Push Alert
              </button>
              <button style={{ ...S.btnOutline(COLORS.teal), justifyContent: "center", display: "flex", alignItems: "center", gap: 6 }}>
                <Phone size={13} /> IVR Broadcast
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Food Network ───────────────────────────────────────────────────────────────
function FoodView() {
  return (
    <div>
      <div style={S.grid3}>
        {[["18,420", "Meals This Month", COLORS.orange], ["94%", "Delivery Rate", COLORS.teal], ["12 tons", "Waste Prevented", COLORS.blue]].map(([v, l, c]) => (
          <div key={l} style={{ ...S.card, margin: 0, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={S.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ ...S.sectionTitle, margin: 0 }}>Active Donations</h3>
          <button style={S.btn(COLORS.orange)}><Plus size={14} /> List Donation</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1.5px solid ${COLORS.grayBorder}` }}>
              {["Donor", "Food Type", "Quantity", "Expires", "Location", "Status", "Action"].map(h => (
                <th key={h} style={{ ...S.tableHead, padding: "8px 12px", textAlign: "left" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {foodDonations.map((f, i) => (
              <tr key={i} style={{ borderBottom: `1px solid ${COLORS.grayBorder}` }}>
                <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 600 }}>{f.donor}</td>
                <td style={{ padding: "12px", fontSize: 13, color: COLORS.textMuted }}>{f.type}</td>
                <td style={{ padding: "12px", fontSize: 13 }}>{f.quantity}</td>
                <td style={{ padding: "12px", fontSize: 12, color: f.expiry.includes("hr") ? "#DC2626" : COLORS.textMuted, fontWeight: f.expiry.includes("hr") ? 700 : 400 }}>{f.expiry}</td>
                <td style={{ padding: "12px", fontSize: 12, color: COLORS.textMuted }}>{f.area}</td>
                <td style={{ padding: "12px" }}><span style={S.statusBadge(f.status)}>{f.status}</span></td>
                <td style={{ padding: "12px" }}>
                  {f.status === "Pickup Needed" && <button style={{ ...S.btn(COLORS.orange), padding: "5px 10px", fontSize: 11 }}>Assign</button>}
                  {f.status === "Assigned" && <button style={{ ...S.btnOutline(COLORS.teal), padding: "4px 10px", fontSize: 11 }}>Track</button>}
                  {f.status === "Delivered" && <span style={{ fontSize: 11, color: COLORS.teal, fontWeight: 600 }}>✓ Done</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Events View ────────────────────────────────────────────────────────────────
function EventsView() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div />
        <button style={S.btn(COLORS.blue)}><Plus size={14} /> Create Event</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {events.map((ev, i) => {
          const pct = Math.round((ev.filled / ev.volunteers) * 100);
          const typeColor = { Medical: "#DC2626", Education: "#7C3AED", Disaster: COLORS.orange, Health: COLORS.teal }[ev.type] || COLORS.blue;
          return (
            <div key={i} style={{ ...S.card, margin: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ ...S.badge(typeColor), fontSize: 10 }}>{ev.type}</span>
                <span style={{ fontSize: 12, color: COLORS.textMuted }}>{ev.date}</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{ev.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 14 }}>{ev.org}</div>
              {ev.sponsor && (
                <div style={{ fontSize: 11, color: COLORS.teal, fontWeight: 600, background: COLORS.tealPale, borderRadius: 6, padding: "4px 10px", display: "inline-block", marginBottom: 12 }}>
                  ✦ Sponsored by {ev.sponsor}
                </div>
              )}
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: COLORS.textMuted }}>Volunteer slots</span>
                  <span style={{ fontWeight: 700 }}>{ev.filled}/{ev.volunteers} ({pct}%)</span>
                </div>
                <div style={{ background: COLORS.grayLight, borderRadius: 4, height: 7 }}>
                  <div style={{ height: "100%", borderRadius: 4, background: pct === 100 ? COLORS.teal : COLORS.blue, width: `${pct}%` }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ ...S.btn(COLORS.blue), flex: 1, justifyContent: "center", fontSize: 12, padding: "8px" }}>Apply as Volunteer</button>
                <button style={{ ...S.btnOutline(COLORS.blue), fontSize: 12, padding: "7px 12px" }}>Sponsor</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Civic Issues ───────────────────────────────────────────────────────────────
function CivicView() {
  const [form, setForm] = useState({ issue: "", area: "", desc: "" });
  return (
    <div>
      <div style={S.grid2}>
        <div style={S.card}>
          <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>Report Civic Issue</h3>
          <div style={{ marginBottom: 12 }}>
            <div style={S.label}>Issue Type</div>
            <select style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.grayBorder}`, fontSize: 13 }}>
              {["Pothole", "Garbage Overflow", "Broken Streetlight", "Water Shortage", "Drainage Blockage", "Sanitation"].map(o => <option key={o}>{o}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={S.label}>Location / Area</div>
            <input placeholder="e.g. MG Road, Bengaluru" style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.grayBorder}`, fontSize: 13, boxSizing: "border-box" }} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={S.label}>Description</div>
            <textarea rows={3} placeholder="Describe the issue..." style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.grayBorder}`, fontSize: 13, boxSizing: "border-box", resize: "none" }} />
          </div>
          <button style={{ ...S.btn(COLORS.orange), width: "100%", justifyContent: "center" }}>
            <MapPin size={14} /> Submit Report
          </button>
        </div>

        <div style={{ ...S.card, margin: 0 }}>
          <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>Recent Reports</h3>
          {civicIssues.map(c => (
            <div key={c.id} style={{ padding: "10px 0", borderBottom: `1px solid ${COLORS.grayBorder}` }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{c.issue}</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>{c.area} · {c.reported} · {c.id}</div>
                </div>
                <span style={S.statusBadge(c.status)}>{c.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Rewards View ───────────────────────────────────────────────────────────────
function RewardsView() {
  const topVolunteers = [
    { name: "Meera Nair", points: 12480, badge: "Gold", tasks: 55 },
    { name: "Rajan Kumar", points: 10920, badge: "Gold", tasks: 61 },
    { name: "Dr. Priya Sharma", points: 9870, badge: "Silver", tasks: 48 },
    { name: "Suresh Patel", points: 7640, badge: "Silver", tasks: 29 },
    { name: "Arjun Mehta", points: 5210, badge: "Bronze", tasks: 22 },
  ];
  const badgeColors = { Gold: "#CA8A04", Silver: "#64748B", Bronze: "#B45309" };
  return (
    <div>
      <div style={S.grid3}>
        {[["4,291", "Certificates Issued", COLORS.blue], ["₹18L", "Livelihood Impact", COLORS.teal], ["99.2%", "Fraud-Free Rate", COLORS.orange]].map(([v, l, c]) => (
          <div key={l} style={{ ...S.card, margin: 0, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: c }}>{v}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={S.card}>
        <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>🏆 Impact Leaderboard</h3>
        {topVolunteers.map((v, i) => (
          <div key={v.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: `1px solid ${COLORS.grayBorder}` }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: i < 2 ? COLORS.orange : COLORS.textMuted, width: 28, textAlign: "center" }}>{i + 1}</div>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: COLORS.blue + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700, color: COLORS.blue, flexShrink: 0 }}>
              {v.name.split(" ").map(w => w[0]).join("")}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{v.name}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>{v.tasks} tasks completed</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: badgeColors[v.badge] }}>{v.points.toLocaleString()}</div>
              <div style={{ fontSize: 10, color: badgeColors[v.badge], fontWeight: 700 }}>★ {v.badge}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Generic Placeholder ────────────────────────────────────────────────────────
function PlaceholderView({ module }) {
  const configs = {
    senior: { icon: Heart, color: COLORS.blue, title: "Senior Citizen Support Network", desc: "Medicine pickups, wellness checks, emergency interventions, and companionship visits for registered elderly citizens.", bullets: ["Family & NGO registration for elderly", "Emergency SOS button", "Wellness check scheduling", "Home assistance requests", "Volunteer matching for companionship"] },
    women: { icon: Shield, color: "#DB2777", title: "Women & Child Safety Network", desc: "Privacy-first, identity-protected emergency response for women and children in danger.", bullets: ["Anonymous abuse reporting", "Safe shelter requests", "Legal aid volunteer matching", "Counseling network access", "Child protection escalation"] },
    schools: { icon: BookOpen, color: "#7C3AED", title: "School Support Platform", desc: "Connecting mentors, tutors, and career counselors with students across India.", bullets: ["Subject tutoring matching", "Career counseling sessions", "Digital literacy workshops", "STEM program coordination", "Scholarship guidance"] },
  };
  const c = configs[module];
  if (!c) return null;
  const Icon = c.icon;
  return (
    <div style={{ ...S.card, textAlign: "center", padding: 48 }}>
      <div style={{ width: 72, height: 72, borderRadius: 20, background: c.color + "15", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <Icon size={36} color={c.color} />
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 10 }}>{c.title}</h2>
      <p style={{ fontSize: 14, color: COLORS.textMuted, maxWidth: 480, margin: "0 auto 24px", lineHeight: 1.7 }}>{c.desc}</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 28 }}>
        {c.bullets.map(b => (
          <span key={b} style={{ fontSize: 12, background: c.color + "12", color: c.color, borderRadius: 20, padding: "5px 14px", fontWeight: 600 }}>✓ {b}</span>
        ))}
      </div>
      <button style={S.btn(c.color)}>Launch Module <ArrowRight size={14} /></button>
    </div>
  );
}

// ─── Main App ───────────────────────────────────────────────────────────────────
export default function NEXUSApp() {
  const [role, setRole] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const titles = {
    dashboard: "Overview Dashboard", matching: "Volunteer Skill Matching Engine",
    heatmap: "Community Need Priority Heatmap", disaster: "Disaster Volunteer Mobilizer",
    food: "Food Donation Network", events: "NGO Events & Sponsorship",
    senior: "Senior Citizen Care Network", women: "Women & Child Safety",
    civic: "Hyperlocal Civic Issue Resolver", schools: "School Support Platform",
    rewards: "Volunteer Reliability & Rewards",
  };

  const renderContent = () => {
    const views = {
      dashboard: <DashboardView onNav={setActive} />,
      matching: <MatchingView />,
      heatmap: <HeatmapView />,
      disaster: <DisasterView />,
      food: <FoodView />,
      events: <EventsView />,
      civic: <CivicView />,
      rewards: <RewardsView />,
      senior: <PlaceholderView module="senior" />,
      women: <PlaceholderView module="women" />,
      schools: <PlaceholderView module="schools" />,
    };
    return views[active] || null;
  };

  if (!role) return <LoginScreen onLogin={setRole} />;

  return (
    <div style={S.app}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap'); * { box-sizing: border-box; } body { margin: 0; } @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.15); } } ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }`}</style>
      {sidebarOpen && <Sidebar active={active} onNav={setActive} role={role} onLogout={() => setRole(null)} />}
      <div style={S.main}>
        <div style={S.topbar}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.gray, display: "flex" }}>
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text }}>{titles[active]}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>NEXUS Platform · {ROLES.find(r => r.id === role)?.label}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <Bell size={18} color={COLORS.gray} />
              <div style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, borderRadius: "50%", background: "#DC2626", fontSize: 8, color: "#fff", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>3</div>
            </div>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: COLORS.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", cursor: "pointer" }}>
              {ROLES.find(r => r.id === role)?.label[0]}
            </div>
          </div>
        </div>
        <div style={S.content}>{renderContent()}</div>
      </div>
    </div>
  );
}
