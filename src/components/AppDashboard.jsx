import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import FaqKakuTrainer from './FaqKakuTrainer';
import UserManual from './UserManual';

// Standard SOP (RP-SOP-001) Copy Templates
const DEFAULT_PUBLIC_HANDOFF =
  "Great question! Since this is outside our usual topics, we've sent you a quick DM so our team can give you an accurate answer.";

const DEFAULT_PRIVATE_ESCALATION_PROMPT =
  "Thanks for asking! It looks like this falls outside our usual product/service topics, so we'd love to pass it to our team for a proper answer. Would you like us to send your message straight to them? (Yes / No)";

const STATUS_TABS = [
  { id: 'pending', label: 'Pending' },
  { id: 'replied', label: 'Replied' },
  { id: 'escalated', label: 'Escalated' },
  { id: 'all', label: 'All' },
];

export default function AppDashboard({ user }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('incoming');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [drafts, setDrafts] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      const rows = data || [];
      setReviews(rows);

      // Initialize editable drafts map (pre-fill Option 3 SOP fallback if empty)
      const initialDrafts = {};
      rows.forEach((r) => {
        initialDrafts[r.id] = r.ai_private_draft?.trim()
          ? r.ai_private_draft
          : DEFAULT_PUBLIC_HANDOFF;
      });
      setDrafts(initialDrafts);
    } catch (err) {
      console.error('Error fetching reviews:', err.message);
      setReviews([]);
      showToast('Failed to load incoming stream.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDraftChange = (reviewId, value) => {
    setDrafts((prev) => ({ ...prev, [reviewId]: value }));
  };

  const updateReviewStatus = async (reviewId, newStatus, replyText, toastMsg) => {
    try {
      setBusyId(reviewId);
      const payload = { status: newStatus };
      if (typeof replyText === 'string') {
        payload.ai_private_draft = replyText;
      }

      const { error } = await supabase
        .from('reviews')
        .update(payload)
        .eq('id', reviewId);

      if (error) throw error;

      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? { ...r, ...payload } : r))
      );
      showToast(toastMsg, 'success');
    } catch (err) {
      console.error('Status update error:', err.message);
      showToast(`Could not update item: ${err.message}`, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleSendReply = (rev) => {
    const text = (drafts[rev.id] || '').trim();
    if (!text) return;
    updateReviewStatus(
      rev.id,
      'replied',
      text,
      `Reply saved & queued for ${rev.reviewer_name || 'customer'}.`
    );
  };

  const handleEscalateToEmail = (rev) => {
    const text = (drafts[rev.id] || DEFAULT_PRIVATE_ESCALATION_PROMPT).trim();
    updateReviewStatus(
      rev.id,
      'escalated',
      text,
      `Moved to Escalated tab for team email follow-up.`
    );
  };

  const handleDismiss = (rev) => {
    updateReviewStatus(rev.id, 'archived', null, 'Item archived.');
  };

  // Normalize legacy 'resolved' rows as 'replied' for display & counting
  const normalizeStatus = (status) => {
    if (!status || status === 'pending') return 'pending';
    if (status === 'resolved' || status === 'replied') return 'replied';
    if (status === 'escalated') return 'escalated';
    if (status === 'archived') return 'archived';
    return 'pending';
  };

  const countByStatus = (tabId) => {
    if (tabId === 'all') return reviews.length;
    return reviews.filter((r) => normalizeStatus(r.status) === tabId).length;
  };

  const filteredReviews = reviews.filter((r) => {
    if (statusFilter === 'all') return true;
    return normalizeStatus(r.status) === statusFilter;
  });

  const resolvedCount = reviews.filter(
    (r) => normalizeStatus(r.status) === 'replied'
  ).length;
  const escalatedCount = reviews.filter(
    (r) => normalizeStatus(r.status) === 'escalated'
  ).length;
  const pendingCount = reviews.filter(
    (r) => normalizeStatus(r.status) === 'pending'
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8 relative">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl text-xs font-semibold shadow-2xl border transition ${
            toast.type === 'error'
              ? 'bg-red-950 border-red-800 text-red-200'
              : 'bg-emerald-950 border-emerald-800 text-emerald-200'
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-xl">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-950/60 border border-blue-800/50 text-blue-300 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Tenant Operations Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Live Customer Stream
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Review incoming messages, edit suggested responses, and escalate off-script queries across all connected channels.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={fetchReviews}
            className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold rounded-xl transition border border-gray-700"
          >
            Refresh Stream
          </button>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-wrap gap-6 border-b border-gray-800 pb-4">
        <button
          onClick={() => setActiveTab('incoming')}
          className={`text-sm font-semibold pb-2 border-b-2 transition ${
            activeTab === 'incoming'
              ? 'border-blue-500 text-white'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          Incoming Feed ({reviews.length})
        </button>
        <button
          onClick={() => setActiveTab('faqs')}
          className={`text-sm font-semibold pb-2 border-b-2 transition ${
            activeTab === 'faqs'
              ? 'border-purple-500 text-white'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          Custom FAQs & Kaku Training
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`text-sm font-semibold pb-2 border-b-2 transition ${
            activeTab === 'analytics'
              ? 'border-blue-500 text-white'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          Analytics
        </button>
        <button
          onClick={() => setActiveTab('manual')}
          className={`text-sm font-semibold pb-2 border-b-2 transition ${
            activeTab === 'manual'
              ? 'border-blue-500 text-white'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          Onboarding Manual (PDF)
        </button>
      </div>

      {/* Main Incoming Stream */}
      {activeTab === 'incoming' && (
        <div className="space-y-5">
          {/* Status Filter Pills (SOP: no silent disappearance) */}
          <div className="flex flex-wrap items-center gap-2">
            {STATUS_TABS.map((tab) => {
              const isActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
                    isActive
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {tab.label} ({countByStatus(tab.id)})
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="text-center py-16 text-gray-400 text-sm">
              Loading incoming stream...
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-16 px-6 bg-gray-900/50 border border-gray-800 rounded-3xl space-y-2">
              <p className="text-base font-semibold text-white">
                No items in "{statusFilter}"
              </p>
              <p className="text-sm text-gray-400 max-w-xl mx-auto">
                Incoming messages, comments, and reviews matching this status will appear here.
              </p>
            </div>
          ) : (
            filteredReviews.map((rev) => {
              const normStatus = normalizeStatus(rev.status);
              const isOutOfScope = !rev.ai_private_draft?.trim();
              const currentDraft = drafts[rev.id] ?? '';
              const isBusy = busyId === rev.id;

              return (
                <div
                  key={rev.id}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-lg space-y-4"
                >
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-1 text-[10px] font-bold uppercase rounded-full bg-gray-800 text-gray-200 border border-gray-700">
                        {rev.platform || 'Channel'}
                      </span>
                      <span className="text-xs text-gray-400">
                        From:{' '}
                        <strong className="text-gray-200">
                          {rev.reviewer_name || 'Customer'}
                        </strong>
                      </span>
                      <span
                        className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full border ${
                          isOutOfScope
                            ? 'bg-amber-950/60 text-amber-300 border-amber-800'
                            : 'bg-blue-950/60 text-blue-300 border-blue-800'
                        }`}
                      >
                        {isOutOfScope ? 'Out of Scope • Route to Team' : 'FAQ Match'}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        normStatus === 'replied'
                          ? 'bg-emerald-950 text-emerald-300'
                          : normStatus === 'escalated'
                          ? 'bg-purple-950 text-purple-300'
                          : normStatus === 'archived'
                          ? 'bg-gray-800 text-gray-400'
                          : 'bg-amber-950 text-amber-300'
                      }`}
                    >
                      {normStatus === 'replied'
                        ? 'Replied'
                        : normStatus === 'escalated'
                        ? 'Escalated'
                        : normStatus === 'archived'
                        ? 'Archived'
                        : 'Pending'}
                    </span>
                  </div>

                  {/* Incoming Message */}
                  <p className="text-sm text-gray-100 leading-relaxed bg-gray-950 p-4 rounded-xl border border-gray-800">
                    "{rev.review_text}"
                  </p>

                  {/* Editable Suggested Response */}
                  <div className="bg-blue-950/20 border border-blue-900/40 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-blue-300 uppercase tracking-wider">
                        Suggested Response (Editable)
                      </label>
                      {isOutOfScope && (
                        <span className="text-[10px] text-amber-300">
                          Standard handoff template pre-filled
                        </span>
                      )}
                    </div>
                    <textarea
                      rows={3}
                      value={currentDraft}
                      onChange={(e) => handleDraftChange(rev.id, e.target.value)}
                      disabled={isBusy}
                      placeholder="Write or edit the response before sending..."
                      className="w-full bg-gray-950 border border-gray-800 focus:border-blue-500 rounded-xl p-3 text-xs text-gray-100 outline-none resize-y"
                    />
                  </div>

                  {/* Standardized Actions */}
                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                    {normStatus !== 'archived' && (
                      <button
                        onClick={() => handleDismiss(rev)}
                        disabled={isBusy}
                        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold rounded-xl transition border border-gray-700 disabled:opacity-50"
                      >
                        Dismiss
                      </button>
                    )}

                    {normStatus !== 'escalated' && (
                      <button
                        onClick={() => handleEscalateToEmail(rev)}
                        disabled={isBusy}
                        className="px-4 py-2 bg-purple-700 hover:bg-purple-600 text-white text-xs font-semibold rounded-xl transition disabled:opacity-50"
                      >
                        Escalate to Email
                      </button>
                    )}

                    <button
                      onClick={() => handleSendReply(rev)}
                      disabled={isBusy || !currentDraft.trim()}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition shadow-lg shadow-emerald-600/20 disabled:opacity-50"
                    >
                      {isBusy ? 'Saving...' : 'Send Reply'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Custom FAQs & Kaku Training Tab */}
      {activeTab === 'faqs' && <FaqKakuTrainer userId={user?.id} />}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Total Incoming
            </h4>
            <div className="text-3xl font-extrabold text-white">
              {reviews.length}
            </div>
            <p className="text-xs text-emerald-400 mt-1">Live Supabase feed</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Pending Review
            </h4>
            <div className="text-3xl font-extrabold text-amber-300">
              {pendingCount}
            </div>
            <p className="text-xs text-gray-400 mt-1">Awaiting response</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Escalated
            </h4>
            <div className="text-3xl font-extrabold text-purple-300">
              {escalatedCount}
            </div>
            <p className="text-xs text-gray-400 mt-1">Routed to team email</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Reply Rate
            </h4>
            <div className="text-3xl font-extrabold text-white">
              {reviews.length > 0
                ? `${Math.round((resolvedCount / reviews.length) * 100)}%`
                : '—'}
            </div>
            <p className="text-xs text-blue-400 mt-1">
              {resolvedCount} of {reviews.length} replied
            </p>
          </div>
        </div>
      )}

      {/* Onboarding Manual (PDF) Tab */}
      {activeTab === 'manual' && <UserManual />}
    </div>
  );
}