// Admin Reports page: fetches GET /api/reports and sends review, resolve and dismiss with adminId.
import { useEffect, useState } from 'react'
import { ADMIN_ID } from '../../currentUser.js'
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

  // Load again every time the tab or the filter changes.
  useEffect(() => {
    let ignore = false

    async function loadReports() {
      let path = '/reports?status=' + status
      if (targetType) path += '&targetType=' + targetType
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
    if (newStatus === status) return
    setStatus(newStatus)
    setLoading(true)
    setError('')
  }

  function handleTypeChange(newType) {
    if (newType === targetType) return
    setTargetType(newType)
    setLoading(true)
    setError('')
  }

  // action is 'review', 'resolve' or 'dismiss'. The report moves to another tab, so it leaves this list.
  async function handleAction(reportId, action) {
    await postJson('/reports/' + reportId + '/' + action, { adminId: ADMIN_ID })
    setReports(reports.filter((report) => report.id !== reportId))
  }

  return (
    <div>
      <h1 className="mb-4 font-display text-4xl">Reports</h1>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <ReportStatusTabs status={status} onChange={handleStatusChange} />
        <ReportTypeFilter targetType={targetType} onChange={handleTypeChange} />
      </div>
      {loading && <p className="text-base text-[#526044]">Loading reports...</p>}
      {error && <p className="text-base text-[#8f2d2d]">{error}</p>}
      {!loading && !error && <ReportList reports={reports} onAction={handleAction} />}
    </div>
  )
}

export default AdminReports