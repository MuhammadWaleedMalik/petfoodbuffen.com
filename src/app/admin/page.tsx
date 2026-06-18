"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUsers, FaCog, FaTrash, FaBan, FaCheckCircle,
  FaSignOutAlt, FaPaw, FaEnvelope, FaPhone,
  FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaTachometerAlt,
  FaBox, FaUserShield
} from "react-icons/fa";

type Package = { planName: string; status: string; purchasedAt: string; _id: string };
type User = {
  _id: string;
  username: string;
  email: string;
  fullName: string;
  description?: string;
  experience?: string;
  age?: number;
  role: string;
  packages: Package[];
  createdAt: string;
};
type Settings = { contactEmail: string; contactPhone: string; address: string };

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"users" | "settings">("users");
  const [users, setUsers] = useState<User[]>([]);
  const [settings, setSettings] = useState<Settings>({ contactEmail: "", contactPhone: "", address: "" });
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingPkg, setTogglingPkg] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      toast.error("Admin access required");
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === "admin") {
      fetchUsers();
      fetchSettings();
    }
  }, [user]);

  const fetchUsers = async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      setUsers(data.users || []);
    } catch { toast.error("Failed to load users"); }
    finally { setLoadingData(false); }
  };

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
    } catch { toast.error("Failed to load settings"); }
  };

  const deleteUser = async (id: string, name: string) => {
    if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast.success(`User "${name}" deleted.`);
    } catch { toast.error("Failed to delete user."); }
    finally { setDeletingId(null); }
  };

  const togglePackage = async (userId: string, pkgIndex: number, currentStatus: string) => {
    const key = `${userId}-${pkgIndex}`;
    setTogglingPkg(key);
    const newStatus = currentStatus === "active" ? "suspended" : "active";
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageIndex: pkgIndex, status: newStatus }),
      });
      if (!res.ok) throw new Error("Failed to update");
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId
            ? { ...u, packages: u.packages.map((p, i) => i === pkgIndex ? { ...p, status: newStatus } : p) }
            : u
        )
      );
      toast.success(`Package ${newStatus === "active" ? "reactivated" : "suspended"} successfully.`);
    } catch { toast.error("Failed to update package status."); }
    finally { setTogglingPkg(null); }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Failed to save");
      toast.success("Settings saved successfully!");
    } catch { toast.error("Failed to save settings."); }
    finally { setSavingSettings(false); }
  };

  const planColor: Record<string, string> = {
    Basic: "bg-blue-100 text-blue-700",
    Standard: "bg-indigo-100 text-indigo-700",
    Premium: "bg-yellow-100 text-yellow-700",
  };

  if (loading || (!user && !loading)) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <div className="flex">
        <aside className="hidden lg:flex flex-col w-64 bg-gray-900 min-h-screen border-r border-gray-800 fixed left-0 top-0 z-10">
          {/* Logo */}
          <div className="px-6 py-6 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center">
                <FaPaw className="text-white text-sm" />
              </div>
              <div>
                <p className="font-black text-white text-sm">Petfoodbuffen</p>
                <p className="text-xs text-yellow-400 font-semibold">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-4 py-6 space-y-1">
            <button
              onClick={() => setActiveTab("users")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "users" ? "bg-red-600 text-white shadow-lg" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}
            >
              <FaUsers className="text-base" /> User Management
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === "settings" ? "bg-red-600 text-white shadow-lg" : "text-gray-400 hover:bg-gray-800 hover:text-white"}`}
            >
              <FaCog className="text-base" /> Site Settings
            </button>
          </nav>

          {/* Admin Info */}
          <div className="px-4 py-4 border-t border-gray-800">
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center">
                <FaUserShield className="text-white text-xs" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{user?.username}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-900/30 transition-all"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:ml-64 flex-1 min-h-screen">
          {/* Top Bar */}
          <div className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FaTachometerAlt className="text-red-500 text-lg" />
              <h1 className="text-lg font-black text-white">
                {activeTab === "users" ? "User Management" : "Site Settings"}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 font-medium">Signed in as</span>
              <span className="text-xs text-yellow-400 font-black">{user?.username}</span>
            </div>
          </div>

          <div className="p-6">
            {/* Stats Bar */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: "Total Users", value: users.length, icon: FaUsers, color: "from-blue-600 to-blue-700" },
                { label: "Total Packages", value: users.reduce((acc, u) => acc + u.packages.length, 0), icon: FaBox, color: "from-purple-600 to-purple-700" },
                { label: "Active Subs", value: users.reduce((acc, u) => acc + u.packages.filter(p => p.status === "active").length, 0), icon: FaCheckCircle, color: "from-green-600 to-green-700" },
                { label: "Suspended", value: users.reduce((acc, u) => acc + u.packages.filter(p => p.status === "suspended").length, 0), icon: FaBan, color: "from-red-600 to-red-700" },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-gradient-to-br ${stat.color} rounded-2xl p-5`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/70 text-xs font-medium mb-1">{stat.label}</p>
                      <p className="text-3xl font-black text-white">{stat.value}</p>
                    </div>
                    <stat.icon className="text-white/40 text-3xl" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* USERS TAB */}
            {activeTab === "users" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
                    <h2 className="font-black text-white flex items-center gap-2"><FaUsers className="text-red-500" /> All Users</h2>
                    <button onClick={fetchUsers} className="text-xs text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition-colors">Refresh</button>
                  </div>

                  {loadingData ? (
                    <div className="p-12 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-4 border-red-500 border-t-transparent"></div>
                    </div>
                  ) : users.length === 0 ? (
                    <div className="p-12 text-center text-gray-500">
                      <FaUsers className="text-5xl mx-auto mb-4 opacity-30" />
                      <p className="font-semibold">No users registered yet</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-800">
                      {users.map((u) => (
                        <div key={u._id}>
                          {/* User Row */}
                          <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-800/50 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center font-black text-white text-sm flex-shrink-0">
                                {u.username.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <p className="font-bold text-white text-sm">{u.fullName || u.username}</p>
                                <p className="text-xs text-gray-400">{u.email}</p>
                                {u.age && <p className="text-xs text-gray-500">Age: {u.age} {u.experience && `• Exp: ${u.experience}`}</p>}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              {/* Package badges */}
                              <div className="hidden sm:flex items-center gap-1.5">
                                {u.packages.length === 0 ? (
                                  <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded-full">No Plan</span>
                                ) : (
                                  u.packages.slice(-2).map((pkg, i) => (
                                    <span key={i} className={`text-xs px-2 py-0.5 rounded-full font-semibold ${planColor[pkg.planName] || "bg-gray-700 text-gray-300"} ${pkg.status === "suspended" ? "opacity-50 line-through" : ""}`}>
                                      {pkg.planName}
                                    </span>
                                  ))
                                )}
                              </div>
                              <button
                                onClick={() => setExpandedUser(expandedUser === u._id ? null : u._id)}
                                className="text-xs text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                              >
                                {expandedUser === u._id ? <FaChevronUp /> : <FaChevronDown />}
                                Details
                              </button>
                              <button
                                onClick={() => deleteUser(u._id, u.username)}
                                disabled={deletingId === u._id}
                                className="text-xs text-red-400 hover:text-white bg-red-900/30 hover:bg-red-600 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors disabled:opacity-50"
                              >
                                <FaTrash /> {deletingId === u._id ? "..." : "Delete"}
                              </button>
                            </div>
                          </div>

                          {/* Expanded Details */}
                          <AnimatePresence>
                            {expandedUser === u._id && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="bg-gray-800/50 px-6 py-5 border-t border-gray-700">
                                  <div className="grid lg:grid-cols-2 gap-6">
                                    {/* Info */}
                                    <div>
                                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">User Info</h4>
                                      <div className="space-y-2 text-sm">
                                        {u.description && <p className="text-gray-300"><span className="text-gray-500">Bio:</span> {u.description}</p>}
                                        <p className="text-gray-300"><span className="text-gray-500">Member since:</span> {new Date(u.createdAt).toLocaleDateString()}</p>
                                      </div>
                                    </div>
                                    {/* Packages */}
                                    <div>
                                      <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Subscriptions</h4>
                                      {u.packages.length === 0 ? (
                                        <p className="text-sm text-gray-500 italic">No packages purchased.</p>
                                      ) : (
                                        <div className="space-y-2">
                                          {u.packages.map((pkg, i) => (
                                            <div key={i} className="flex items-center justify-between bg-gray-700/50 rounded-xl px-4 py-3">
                                              <div>
                                                <span className={`text-xs font-black px-2 py-0.5 rounded-full ${planColor[pkg.planName] || "bg-gray-600 text-white"}`}>{pkg.planName}</span>
                                                <p className="text-xs text-gray-400 mt-1">Since: {new Date(pkg.purchasedAt).toLocaleDateString()}</p>
                                              </div>
                                              <div className="flex items-center gap-2">
                                                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${pkg.status === "active" ? "bg-green-900/50 text-green-400" : "bg-red-900/50 text-red-400"}`}>
                                                  {pkg.status}
                                                </span>
                                                <button
                                                  onClick={() => togglePackage(u._id, i, pkg.status)}
                                                  disabled={togglingPkg === `${u._id}-${i}`}
                                                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors disabled:opacity-50 ${pkg.status === "active" ? "bg-orange-900/40 text-orange-400 hover:bg-orange-600 hover:text-white" : "bg-green-900/40 text-green-400 hover:bg-green-600 hover:text-white"}`}
                                                >
                                                  {togglingPkg === `${u._id}-${i}` ? "..." : pkg.status === "active" ? "Suspend" : "Activate"}
                                                </button>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* SETTINGS TAB */}
            {activeTab === "settings" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="max-w-2xl">
                  <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-800 flex items-center gap-2">
                      <FaCog className="text-red-500" />
                      <h2 className="font-black text-white">Website Contact Settings</h2>
                    </div>
                    <form onSubmit={saveSettings} className="px-6 py-6 space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          <FaEnvelope className="inline mr-2 text-gray-500" />Contact Email
                        </label>
                        <input
                          type="email"
                          id="settings-email"
                          value={settings.contactEmail}
                          onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="info@petfoodbuffen.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          <FaPhone className="inline mr-2 text-gray-500" />Contact Phone
                        </label>
                        <input
                          type="text"
                          id="settings-phone"
                          value={settings.contactPhone}
                          onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="+1234567890"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-300 mb-2">
                          <FaMapMarkerAlt className="inline mr-2 text-gray-500" />Address
                        </label>
                        <input
                          type="text"
                          id="settings-address"
                          value={settings.address}
                          onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="123 Pet Food Street, Global City"
                        />
                      </div>
                      <motion.button
                        type="submit"
                        disabled={savingSettings}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-black rounded-xl text-sm shadow-lg hover:from-red-700 hover:to-red-800 transition-all disabled:opacity-60"
                      >
                        {savingSettings ? "Saving..." : "Save Settings"}
                      </motion.button>
                    </form>
                  </div>

                  {/* Admin Credentials Info */}
                  <div className="mt-6 bg-yellow-900/20 border border-yellow-800/40 rounded-2xl px-6 py-5">
                    <h3 className="font-black text-yellow-400 mb-3 flex items-center gap-2">
                      <FaUserShield /> Admin Credentials
                    </h3>
                    <p className="text-sm text-gray-400 mb-2">Admin email and password are stored in your <code className="bg-gray-800 px-2 py-0.5 rounded text-yellow-300">.env</code> file. To change them, update:</p>
                    <pre className="bg-gray-800 rounded-xl px-4 py-3 text-xs text-green-400 font-mono">
{`ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=admin@123456`}
                    </pre>
                    <p className="text-xs text-gray-500 mt-2">Changes take effect immediately after restarting the server.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
