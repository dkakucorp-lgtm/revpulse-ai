import React, { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "./supabaseClient";

const ENDPOINT =
  "https://teqmjllghmtgxxuadhbt.supabase.co/functions/v1/admin-dashboard-data";
const ADMIN_EMAIL = "dkakucorp@gmail.com";

function deriveTrialState(sub, nowMs) {
  const status = (sub?.plan_status || "").toLowerCase();
  const tier = (sub?.plan_tier || "").toLowerCase();
  const endsAtMs = sub?.trial_ends_at ? Date.parse(sub.trial_ends_at) : NaN;
  const isExpiredByDate = Number.isFinite(endsAtMs) && endsAtMs < nowMs;

  if (tier.includes("79") || tier.includes("pro") || tier.includes("upper")) {
    return { bucket: "pro_79", label: "$79 Pro", mrr: 79 };
  }
  if (tier.includes("29") || tier.includes("starter") || status === "active") {
    return { bucket: "starter_29", label: "$29 Starter", mrr: 29 };
  }
  if (
    status === "expired" ||
    status === "churned" ||
    status === "cancelled" ||
    (status === "trialing" && isExpiredByDate)
  ) {
    return { bucket: "expired_unconverted", label: "Trial Ended (No Plan)", mrr: 0 };
  }
  return { bucket: "trialing", label: "7-Day Trial", mrr: 0 };
}

export default function RevPulseAdminDashboard() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [loginEmail, setLoginEmail] = useState(ADMIN_EMAIL);
  const [loginPassword, setLoginPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [filterBucket, setFilterBucket] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data: res }) => {
      if (!active) return;
      setSession(res?.session ?? null);
      setAuthReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const loadLiveData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data: sessData } = await supabase.auth.getSession();
      const token = sessData?.session?.access_token;
      const callerEmail = (sessData?.session?.user?.email || "").toLowerCase();

      if (!token) {
        setData(null);
        throw new Error(`Sign in as ${ADMIN_EMAIL} to view live admin telemetry.`);
      }
      if (callerEmail !== ADMIN_EMAIL) {
        setData(null);
        throw new Error(`Signed in as ${callerEmail}. Admin access requires ${ADMIN_EMAIL}.`);
      }

      const res = await fetch(ENDPOINT, {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load telemetry");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    loadLiveData();
  }, [authReady, session?.access_token, loadLiveData]);

  const handleAdminSignIn = async (e) => {
    e.preventDefault();
    setAuthBusy(true);
    setError("");
    try {
      const { data: signData, error: signErr } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      if (signErr) throw signErr;
      setSession(signData.session);
      setLoginPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setData(null);
    setSession(null);
  };

  const nowMs = Date.now();

  const accounts = useMemo(() => {
    const users = data?.users ?? [];
    const subs = data?.trial_subscriptions ?? [];
    const channels = data?.channel_connections ?? [];

    const subByUser = new Map();
    const subByEmail = new Map();
    for (const s of subs) {
      if (s.user_id) subByUser.set(s.user_id, s);
      if (s.email) subByEmail.set(s.email.toLowerCase(), s);
    }

    const channelsByUser = new Map();
    for (const c of channels) {
      const list = channelsByUser.get(c.user_id) ?? [];
      list.push(c);
      channelsByUser.set(c.user_id, list);
    }

    const seenIds = new Set();
    const merged = users.map((u) => {
      seenIds.add(u.id);
      const sub = subByUser.get(u.id) || subByEmail.get((u.email || "").toLowerCase()) || null;
      const userChannels = channelsByUser.get(u.id) ?? [];
      const state = deriveTrialState(sub, nowMs);
      const hasHealthyChannel = userChannels.some(
        (c) => c.status === "connected" && (!c.health_status || c.health_status === "healthy")
      );
      return {
        id: u.id,
        email: u.email || sub?.email || "unknown",
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at,
        email_confirmed_at: u.email_confirmed_at,
        sub,
        channels: userChannels,
        hasHealthyChannel,
        ...state,
      };
    });

    for (const s of subs) {
      if (s.user_id && seenIds.has(s.user_id)) continue;
      const userChannels = s.user_id ? channelsByUser.get(s.user_id) ?? [] : [];
      const state = deriveTrialState(s, nowMs);
      merged.push({
        id: s.user_id || s.email,
        email: s.email || "unknown",
        created_at: s.trial_started_at,
        last_sign_in_at: s.updated_at,
        email_confirmed_at: null,
        sub: s,
        channels: userChannels,
        hasHealthyChannel: userChannels.some((c) => c.status === "connected"),
        ...state,
      });
    }

    return merged;
  }, [data, nowMs]);

  const metrics = useMemo(() => {
    const starter29 = accounts.filter((a) => a.bucket === "starter_29").length;
    const pro79 = accounts.filter((a) => a.bucket === "pro_79").length;
    const trialing = accounts.filter((a) => a.bucket === "trialing").length;
    const expiredUnconverted = accounts.filter((a) => a.bucket === "expired_unconverted").length;
    const missingPages = accounts.filter((a) => a.channels.length === 0 || !a.hasHealthyChannel).length;
    const mrr = accounts.reduce((sum, a) => sum + a.mrr, 0);
    return { starter29, pro79, trialing, expiredUnconverted, missingPages, mrr };
  }, [accounts]);

  const filteredAccounts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return accounts.filter((a) => {
      if (filterBucket === "missing_pages" && a.hasHealthyChannel) return false;
      if (filterBucket !== "all" && filterBucket !== "missing_pages" && a.bucket !== filterBucket) {
        return false;
      }
      if (!q) return true;
      return (
        a.email.toLowerCase().includes(q) ||
        a.label.toLowerCase().includes(q) ||
        a.channels.some((c) => (c.page_name || c.page_id || "").toLowerCase().includes(q))
      );
    });
  }, [accounts, filterBucket, search]);

  const exportCsv = () => {
    const headers = ["email", "plan_bucket", "plan_status", "trial_ends_at", "channels_count", "healthy_channel"];
    const rows = accounts.map((a) => [
      a.email,
      a.bucket,
      a.sub?.plan_status || "none",
      a.sub?.trial_ends_at || "",
      a.channels.length,
      a.hasHealthyChannel ? "yes" : "no",
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `revpulse-live-accounts-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const summary = data?.summary ?? {};
  const channels = data?.channel_connections ?? [];
  const isAuthorizedAdmin = (session?.user?.email || "").toLowerCase() === ADMIN_EMAIL;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">RevPulse Admin Command Center</h1>
          <p className="text-sm text-slate-400">
            Live project: <span className="font-mono text-emerald-400">teqmjllghmtgxxuadhbt</span>
            {data?.fetched_at ? ` · Updated ${new Date(data.fetched_at).toLocaleString()}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {session && (
            <button
              onClick={handleSignOut}
              className="px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800"
            >
              Sign Out
            </button>
          )}
          <button
            onClick={exportCsv}
            disabled={!isAuthorizedAdmin}
            className="px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 disabled:opacity-40"
          >
            Export CSV
          </button>
          <button
            onClick={loadLiveData}
            disabled={loading || !isAuthorizedAdmin}
            className="px-3.5 py-2 text-sm rounded-lg bg-emerald-500 text-slate-950 font-medium hover:bg-emerald-400 disabled:opacity-50"
          >
            {loading ? "Syncing..." : "Refresh Live Data"}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-950/50 p-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      {authReady && !isAuthorizedAdmin ? (
        <form
          onSubmit={handleAdminSignIn}
          className="max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold">Admin Sign-In Required</h2>
          <p className="text-xs text-slate-400">
            Only <span className="font-mono text-emerald-400">{ADMIN_EMAIL}</span> can fetch live user and
            subscription telemetry.
          </p>
          <input
            type="email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            placeholder={ADMIN_EMAIL}
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-950"
            required
          />
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-700 bg-slate-950"
            required
          />
          <button
            type="submit"
            disabled={authBusy}
            className="w-full py-2.5 rounded-lg bg-emerald-500 text-slate-950 text-sm font-semibold hover:bg-emerald-400 disabled:opacity-50"
          >
            {authBusy ? "Signing in..." : "Sign In to Admin"}
          </button>
        </form>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            <KpiCard label="Live MRR" value={`$${metrics.mrr}`} sub={`${accounts.length} total users`} />
            <KpiCard label="$29 Starter" value={metrics.starter29} sub="Active $29 tier" />
            <KpiCard label="$79 Upper Tier" value={metrics.pro79} sub="Active Pro/Upper" />
            <KpiCard label="7-Day Trial" value={metrics.trialing} sub="Currently trialing" />
            <KpiCard label="Trial Ended" value={metrics.expiredUnconverted} sub="No paid plan yet" accent="amber" />
            <KpiCard label="Page Issues" value={metrics.missingPages} sub="Unlinked / unhealthy" accent="rose" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
              <div className="text-slate-400">Reviews Ingested</div>
              <div className="text-xl font-semibold mt-1">{summary.total_reviews ?? 0}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
              <div className="text-slate-400">Site Visits</div>
              <div className="text-xl font-semibold mt-1">{summary.total_site_visits ?? 0}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
              <div className="text-slate-400">Funnel Days</div>
              <div className="text-xl font-semibold mt-1">{summary.total_daily_conversion_funnel ?? 0}</div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
              <div className="text-slate-400">FAQ Templates</div>
              <div className="text-xl font-semibold mt-1">{summary.total_faq_templates ?? 0}</div>
            </div>
          </div>

          <div className="flex gap-2 border-b border-slate-800 pb-2">
            {[
              ["overview", "Accounts & Trials"],
              ["channels", `Page Connections (${channels.length})`],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`px-3 py-1.5 rounded-lg text-sm ${
                  activeTab === id ? "bg-slate-800 text-white font-medium" : "text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  ["all", "All"],
                  ["trialing", "7-Day Trial"],
                  ["expired_unconverted", "Trial Ended"],
                  ["starter_29", "$29 Plan"],
                  ["pro_79", "$79+ Plan"],
                  ["missing_pages", "Missing / Unhealthy Page"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilterBucket(key)}
                    className={`px-3 py-1 rounded-full text-xs border ${
                      filterBucket === key
                        ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
                        : "border-slate-800 bg-slate-900 text-slate-300"
                    }`}
                  >
                    {label}
                  </button>
                ))}
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search email or page..."
                  className="ml-auto px-3 py-1.5 text-sm rounded-lg border border-slate-800 bg-slate-900 text-slate-100"
                />
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-900 text-slate-400 text-xs uppercase">
                    <tr>
                      <th className="p-3">Account</th>
                      <th className="p-3">Lifecycle</th>
                      <th className="p-3">Trial Ends</th>
                      <th className="p-3">Pages</th>
                      <th className="p-3">Last Sign-In</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 bg-slate-950">
                    {filteredAccounts.map((acc) => (
                      <tr
                        key={acc.id}
                        onClick={() => setSelectedUser(acc)}
                        className="hover:bg-slate-900/70 cursor-pointer"
                      >
                        <td className="p-3 font-medium">{acc.email}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-xs">{acc.label}</span>
                        </td>
                        <td className="p-3 text-slate-400">
                          {acc.sub?.trial_ends_at ? new Date(acc.sub.trial_ends_at).toLocaleDateString() : "—"}
                        </td>
                        <td className="p-3">
                          {acc.hasHealthyChannel ? (
                            <span className="text-emerald-400">
                              {acc.channels.map((c) => c.page_name || c.page_id).join(", ")}
                            </span>
                          ) : (
                            <span className="text-rose-400">Not connected</span>
                          )}
                        </td>
                        <td className="p-3 text-slate-400">
                          {acc.last_sign_in_at ? new Date(acc.last_sign_in_at).toLocaleDateString() : "—"}
                        </td>
                      </tr>
                    ))}
                    {!loading && filteredAccounts.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-6 text-center text-slate-400">
                          No matching accounts found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "channels" && (
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-900 text-slate-400 text-xs uppercase">
                  <tr>
                    <th className="p-3">Platform</th>
                    <th className="p-3">Page / Handle</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Health</th>
                    <th className="p-3">Sync Method</th>
                    <th className="p-3">Last Error</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {channels.map((ch) => (
                    <tr key={ch.id}>
                      <td className="p-3 capitalize">{ch.platform}</td>
                      <td className="p-3 font-mono text-xs">{ch.page_name || ch.page_id}</td>
                      <td className="p-3 text-emerald-400">{ch.status}</td>
                      <td className="p-3">{ch.health_status || "unknown"}</td>
                      <td className="p-3 text-slate-400">{ch.sync_method || "—"}</td>
                      <td className="p-3 text-rose-300 text-xs">{ch.last_error || "None"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedUser && (
            <div className="fixed inset-0 bg-black/60 flex justify-end z-50" onClick={() => setSelectedUser(null)}>
              <div
                className="w-full max-w-md bg-slate-900 border-l border-slate-800 p-5 space-y-4 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-lg">{selectedUser.email}</h2>
                  <button onClick={() => setSelectedUser(null)} className="text-slate-400 hover:text-white">
                    Close
                  </button>
                </div>
                <pre className="text-xs bg-slate-950 border border-slate-800 rounded-lg p-3 overflow-x-auto">
                  {JSON.stringify(
                    {
                      id: selectedUser.id,
                      lifecycle: selectedUser.label,
                      subscription: selectedUser.sub,
                      channels: selectedUser.channels,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function KpiCard({ label, value, sub, accent = "emerald" }) {
  const accentClass =
    accent === "rose"
      ? "text-rose-400"
      : accent === "amber"
      ? "text-amber-400"
      : "text-emerald-400";
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
      <div className="text-xs text-slate-400">{label}</div>
      <div className={`text-2xl font-semibold mt-1 ${accentClass}`}>{value}</div>
      <div className="text-[11px] text-slate-500 mt-1">{sub}</div>
    </div>
  );
}