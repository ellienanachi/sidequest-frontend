// Admin Quest Approval page: fetches GET /api/admin/quests?status=... and sends approve or reject with adminId.
import { useEffect, useState } from "react";
import { ADMIN_ID } from "../../currentUser.js";
import { getJson, postJson } from "../../utils/api.js";
import QuestStatusTabs from "../../components/Sanchez/admin/quests/QuestStatusTabs.jsx";
import PendingQuestList from "../../components/Sanchez/admin/quests/PendingQuestList.jsx";

function AdminQuestApproval() {
  const [status, setStatus] = useState("PENDING");
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // Load again every time the tab changes.
  useEffect(() => {
    let ignore = false;

    async function loadQuests() {
      try {
        const data = await getJson("/admin/quests?status=" + status);
        if (!ignore) setQuests(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      }
      if (!ignore) setLoading(false);
    }

    loadQuests();
    return () => {
      ignore = true;
    };
  }, [status]);

  function handleStatusChange(newStatus) {
    if (newStatus === status) return;
    setStatus(newStatus);
    setLoading(true);
    setError("");
    setNotice("");
  }

  async function handleApprove(questId) {
    const quest = await postJson("/admin/quests/" + questId + "/approve", {
      adminId: ADMIN_ID,
    });
    setQuests(quests.filter((q) => q.id !== questId));
    setNotice('"' + quest.title + '" is now on the Quest Board.');
  }

  async function handleReject(questId, reason) {
    const quest = await postJson("/admin/quests/" + questId + "/reject", {
      adminId: ADMIN_ID,
      reason,
    });
    setQuests(quests.filter((q) => q.id !== questId));
    setNotice(
      '"' +
        quest.title +
        '" was rejected. The quest giver got the reason and their energy back.',
    );
  }

  return (
    <div>
      <h1 className="mb-4 font-display text-4xl">Quest approval</h1>
      <div className="mb-4">
        <QuestStatusTabs status={status} onChange={handleStatusChange} />
      </div>
      {notice && (
        <p className="mb-4 rounded-[17px] bg-[#ddd6c3] p-3 text-base">
          {notice}
        </p>
      )}
      {loading && <p className="text-base text-[#526044]">Loading quests...</p>}
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      {!loading && !error && (
        <PendingQuestList
          quests={quests}
          emptyText={
            status === "PENDING"
              ? "All caught up. No quests are waiting."
              : "No quests here."
          }
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
    </div>
  );
}

export default AdminQuestApproval;
