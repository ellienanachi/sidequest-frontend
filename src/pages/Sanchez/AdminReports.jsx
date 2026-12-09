// Admin Reports page: fetches GET /api/reports and sends review, resolve and dismiss.
// The backend knows which admin is logged in, so we never send an admin id.
import { useEffect, useState } from 'react'
import { getJson, postJson } from '../../utils/api.js'
import ReportStatusTabs from '../../components/Sanchez/admin/reports/ReportStatusTabs.jsx'
import ReportTypeFilter from '../../components/Sanchez/admin/reports/ReportTypeFilter.jsx'
import ReportList from '../../components/Sanchez/admin/reports/ReportList.jsx'

function AdminReports() {
  const [status, setStatus] = useState('OPEN')
  const [targetType, setTargetType] = useState('')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  // Load again every time the tab or the filter changes.
  useEffect(() => {
    let ignore = false

    async function loadReports() {
      let path = '/reports?status=' + status
      if (targetType) {
        path = path + '&targetType=' + targetType
      }
      try {
        const data = await getJson(path)
        if (!ignore) setReports(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadReports()
    return () => {
      ignore = true
    }
  }, [status, targetType])

  function handleStatusChange(newStatus) {
    if (newStatus === status) {
      return
    }
    setStatus(newStatus)
    setLoading(true)
    setError('')
    setNotice('')
  }

  function handleTypeChange(newType) {
    if (newType === targetType) {
      return
    }
    setTargetType(newType)
    setLoading(true)
    setError('')
  }

  // action is 'review', 'resolve' or 'dismiss'.
  async function handleAction(reportId, action) {
    await postJson('/reports/' + reportId + '/' + action)

    if (action === 'review') {
      // Go to the Under review tab, so the admin sees the report there with Resolve and Dismiss.
      handleStatusChange('UNDER_REVIEW')
      setNotice('Report #' + reportId + ' is now under review. Resolve or dismiss it when you are done.')
    } else {
      // A resolved or dismissed report leaves this list.
      setReports(reports.filter((report) => report.id !== reportId))
      if (action === 'resolve') {
        setNotice('Report #' + reportId + ' was resolved. Find it in the Resolved tab.')
      } else {
        setNotice('Report #' + reportId + ' was dismissed. Find it in the Dismissed tab.')
      }
    }
  }

  return (
    <div>
      <h1 className="mb-4 font-display text-4xl">Reports</h1>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <ReportStatusTabs status={status} onChange={handleStatusChange} />
        <ReportTypeFilter targetType={targetType} onChange={handleTypeChange} />
      </div>
      {notice && <p className="mb-4 rounded-[17px] bg-[#1e3b2f] p-3 text-base text-[#f5f0e6]">{notice}</p>}
      {loading && <p className="text-base text-[#526044]">Loading reports...</p>}
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      {!loading && !error && <ReportList reports={reports} onAction={handleAction} />}
    </div>
  )
}

export default AdminReports