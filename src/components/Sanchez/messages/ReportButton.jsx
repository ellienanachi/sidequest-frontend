// ReportButton: "Report a problem" for the other person, this quest, or a dispute about this job.
import { useState } from "react";
import { Flag } from "lucide-react";

function ReportButton({ otherUserName, onReport }) {
  const [isOpen, setIsOpen] = useState(false);
  const [targetType, setTargetType] = useState("USER");
  const [reason, setReason] = useState("");
  const [notice, setNotice] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await onReport(targetType, reason.trim());
      setNotice("Report sent. An admin will look at it.");
      setReason("");
      setIsOpen(false);
    } catch (err) {
      setNotice(err.message);
    }
  }

  function handleToggle() {
    setNotice("");
    setIsOpen(!isOpen);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Report a problem"
        title="Report a problem"
        className="grid size-9 place-items-center rounded-full bg-[#fbf8f2]"
      >
        <Flag size={20} />
      </button>

      {notice && !isOpen && (
        <p className="absolute right-0 top-11 z-10 w-64 rounded-[17px] bg-[#fbf8f2] p-3 text-sm shadow">
          {notice}
        </p>
      )}

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="absolute right-0 top-11 z-10 w-80 rounded-[17px] border-2 border-[#1e3b2f] bg-[#fbf8f2] p-4 shadow"
        >
          <label className="block font-display font-bold">
            What do you want to report?
            <select
              value={targetType}
              onChange={(e) => setTargetType(e.target.value)}
              className="mt-1 block w-full rounded-[17px] border border-[#7f8c6a] bg-white p-2 font-sans font-normal"
            >
              <option value="USER">{otherUserName}</option>
              <option value="QUEST">This quest</option>
              <option value="ACCEPTANCE">
                A dispute about this job (payment, work)
              </option>
            </select>
          </label>
          <label className="mt-3 block font-display font-bold">
            Reason
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              maxLength={1000}
              rows={3}
              className="mt-1 block w-full rounded-[17px] border border-[#7f8c6a] bg-white p-2 font-sans font-normal"
            />
          </label>
          {notice && <p className="mt-2 text-sm text-[#8f2d2d]">{notice}</p>}
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!reason.trim()}
              className="rounded-[17px] bg-[#1e3b2f] px-4 py-2 text-[#f5f0e6] disabled:opacity-40"
            >
              Send report
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ReportButton;
