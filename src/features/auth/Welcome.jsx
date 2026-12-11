import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.jsx'
import { useState, useEffect, useRef } from 'react'
import { useGetassignedtasksQuery } from '../assignedtasks/assignedtasksApiSlice.jsx'
import { useGetReportsQuery, useUploadSopMutation } from '../reports/reportsApiSlice.jsx'
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'
import useTitle from '../../hooks/useTitle.jsx'
import TaskRingChart from '../../components/TaskRingChart.jsx'
import {
    ClipboardList,
    FileText,
    Users,
    FileUp,
    CheckCircle2,
    Shield,
    UserCheck,
    ShieldCheck,
    BookOpenCheck,
    FolderLock,
    UserCog,
    ChevronDown
} from 'lucide-react'

const Welcome = () => {
    useTitle('ShieldOS | Dashboard')
    const { username, isOfficer } = useAuth()
    const [now, setNow] = useState(() => new Date())
    const sopInputRef = useRef(null)
    const [sopStatus, setSopStatus] = useState({ type: '', text: '' })

    const [uploadSop, { isLoading: isUploadingSop }] = useUploadSopMutation()

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    const handleSopFileChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return

        setSopStatus({ type: '', text: '' })
        const formData = new FormData()
        formData.append('sopPdf', file)

        try {
            const res = await uploadSop(formData).unwrap()
            setSopStatus({ type: 'success', text: res.message })
        } catch (err) {
            setSopStatus({
                type: 'error',
                text: err?.data?.message || 'Failed to upload SOP PDF'
            })
        } finally {
            e.target.value = ''
        }
    }

    const dayAndDate = new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(now)

    const liveTime = new Intl.DateTimeFormat('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    }).format(now)

    // Fetch counts for KPI cards using existing API queries
    const { data: tasks } = useGetassignedtasksQuery('tasksList', {
        pollingInterval: 15000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })
    const { data: reports } = useGetReportsQuery('reportsList', {
        pollingInterval: 15000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })
    const { data: users } = useGetUsersQuery('usersList', {
        pollingInterval: 15000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })

    const allTasks = tasks ? Object.values(tasks.entities) : []
    const taskCount = allTasks.length
    const openTaskCount = allTasks.filter((task) => !task.completed).length
    const completedTaskCount = allTasks.filter((task) => task.completed).length

    const reportCount = reports?.ids?.length || 0
    const userCount = users?.ids?.length || 0

    return (
        <section className="dashboard-v4">
            <header className="dashboard-v4__header">
                <h1>Welcome {username}</h1>
                <p className="dashboard-v4__date">{dayAndDate} &bull; {liveTime}</p>
            </header>

            {/* KPI Cards Grid */}
            <div className="dashboard-v4__stats-grid">
                <div className="dashboard-v4__stat-card dashboard-v4__stat-card--flex">
                    <span className="dashboard-v4__stat-icon">
                        <ClipboardList size={22} className="dash__card-icon" color="#38bdf8" />
                    </span>
                    <div className="dashboard-v4__stat-info">
                        <h3>{taskCount}</h3>
                        <p>Total Tasks</p>
                    </div>

                    <TaskRingChart
                        openCount={openTaskCount}
                        completedCount={completedTaskCount}
                        totalCount={taskCount}
                    />
                </div>

                <div className="dashboard-v4__stat-card">
                    <span className="dashboard-v4__stat-icon">
                        <FileText size={22} className="dash__card-icon" color="#38bdf8" />
                    </span>
                    <div className="dashboard-v4__stat-info">
                        <h3>{reportCount}</h3>
                        <p>Total Reports</p>
                    </div>
                </div>

                {isOfficer && (
                    <div className="dashboard-v4__stat-card">
                        <span className="dashboard-v4__stat-icon">
                            <Users size={22} className="dash__card-icon" color="#06b6d4" />
                        </span>
                        <div className="dashboard-v4__stat-info">
                            <h3>{userCount}</h3>
                            <p>Active Members</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Content Action Split */}
            <div className="dashboard-v4__content-split">
                {/* Section 1: Tasks */}
                <div className="dashboard-v4__card">
                    <h2>Task Management</h2>
                    <p>Track, manage, and toggle the status of assigned work.</p>
                    <div className="dashboard-v4__actions">
                        <Link to="/dash/tasks" className="dashboard-v4__btn dashboard-v4__btn--primary">
                            View Tasks List
                        </Link>
                        {isOfficer && (
                            <Link to="/dash/tasks/new" className="dashboard-v4__btn dashboard-v4__btn--secondary">
                                Add New Task
                            </Link>
                        )}
                    </div>
                </div>

                {/* Section 2: Reports */}
                <div className="dashboard-v4__card">
                    <h2>Reports Area</h2>
                    <p>Read through submitted field logs or add a new record to the list.</p>
                    <div className="dashboard-v4__actions">
                        <Link to="/dash/reports" className="dashboard-v4__btn dashboard-v4__btn--primary">
                            View Reports
                        </Link>
                        <Link to="/dash/reports/new" className="dashboard-v4__btn dashboard-v4__btn--secondary">
                            Add New Report
                        </Link>
                    </div>
                </div>

                {/* Section 3: User List (Only visible to Officer) */}
                {isOfficer && (
                    <div className="dashboard-v4__card">
                        <h2>Members Directory</h2>
                        <p>Update assigned credentials, permissions, and status across your list.</p>
                        <div className="dashboard-v4__actions">
                            <Link to="/dash/securities" className="dashboard-v4__btn dashboard-v4__btn--primary">
                                View Members
                            </Link>
                            <Link to="/dash/securities/new" className="dashboard-v4__btn dashboard-v4__btn--secondary">
                                Add New Member
                            </Link>
                        </div>
                    </div>
                )}

                {/* Section 4: SOP RAG Upload (Only visible to Officer) */}
                {isOfficer && (
                    <div className="dashboard-v4__card">
                        <h2>SOP Compliance Rules</h2>
                        <p>Upload and index the active Standard Operating Procedure PDF for AI report audits.</p>
                        <div className="dashboard-v4__actions">
                            <input
                                ref={sopInputRef}
                                type="file"
                                accept="application/pdf"
                                onChange={handleSopFileChange}
                                className="dashboard-v4__hidden-input"
                            />
                            <button
                                type="button"
                                className="dashboard-v4__btn dashboard-v4__btn--primary dashboard-v4__upload-btn"
                                disabled={isUploadingSop}
                                onClick={() => sopInputRef.current?.click()}
                            >
                                <FileUp size={16} />
                                {isUploadingSop ? 'Indexing SOP PDF...' : 'Upload SOP PDF'}
                            </button>
                        </div>

                        {sopStatus.text && (
                            <p
                                className={`dashboard-v4__sop-status ${
                                    sopStatus.type === 'error'
                                        ? 'dashboard-v4__sop-status--error'
                                        : 'dashboard-v4__sop-status--success'
                                }`}
                            >
                                {sopStatus.type === 'success' && <CheckCircle2 size={15} />}
                                {sopStatus.text}
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Officer-Only Visual Guide: Site Command & Role Structure */}
            {isOfficer && (
                <div className="command-map">
                    <div className="command-map__header">
                        <span className="command-map__badge">
                            <ShieldCheck size={14} />
                            Officer Operations Guide
                        </span>
                        <h2 className="command-map__title">ShieldOS Site Command &amp; Role Structure</h2>
                        <p className="command-map__subtitle">
                            How field reporting, shift duties, and rule checks flow across your security team
                        </p>
                    </div>

                    {/* Tier 1: Boxed Guard & Supervisor Roles */}
                    <div className="command-map__top-tier">
                        <div className="command-map__role-box command-map__role-box--guard">
                            <div className="command-map__role-head">
                                <div className="command-map__role-icon command-map__role-icon--guard">
                                    <Shield size={18} />
                                </div>
                                <div>
                                    <h3 className="command-map__role-title">1. Security Guards</h3>
                                    <span className="command-map__role-tag">Gate &amp; Field Reporting</span>
                                </div>
                            </div>
                            <ul className="command-map__list">
                                <li>Submit daily gate and site incident reports</li>
                                <li>Attach photo and PDF proof to reports</li>
                                <li>Preview attached files safely (download locked)</li>
                                <li>View and mark assigned shift duties complete</li>
                            </ul>
                        </div>

                        <div className="command-map__role-box command-map__role-box--supervisor">
                            <div className="command-map__role-head">
                                <div className="command-map__role-icon command-map__role-icon--supervisor">
                                    <UserCheck size={18} />
                                </div>
                                <div>
                                    <h3 className="command-map__role-title">2. Security Supervisors</h3>
                                    <span className="command-map__role-tag">Shift Oversight &amp; Duty Assignment</span>
                                </div>
                            </div>
                            <ul className="command-map__list">
                                <li>Review all incident reports submitted by guards</li>
                                <li>Assign and update site duties across shift staff</li>
                                <li>Monitor live duty completion across the shift</li>
                                <li>Preview attached photo and PDF evidence</li>
                                <li>Use Smart Assistant to log reports and update duties</li>
                            </ul>
                        </div>
                    </div>

                    {/* Connector Merging Into Security Officer */}
                    <div className="command-map__merge-connector">
                        <div className="command-map__merge-bracket" />
                        <div className="command-map__arrow-stem">
                            <span className="command-map__stem-line" />
                            <ChevronDown size={18} />
                        </div>
                    </div>

                    {/* Tier 2: Central Security Officer Command Hub */}
                    <div className="command-map__officer-hub">
                        <div className="command-map__role-icon command-map__role-icon--officer">
                            <ShieldCheck size={22} />
                        </div>
                        <div>
                            <h3>3. Security Officer — Full Site Command &amp; Auditing</h3>
                            <p>
                                Complete oversight over field reports, official rulebook checks, protected evidence, and staff access
                            </p>
                        </div>
                    </div>

                    {/* Connector Branching Into Officer Exclusive Powers */}
                    <div className="command-map__branch-connector">
                        <div className="command-map__arrow-stem">
                            <span className="command-map__stem-line" />
                        </div>
                        <div className="command-map__branch-bar" />
                    </div>

                    {/* Tier 3: 3 Exclusive Officer Control Pillars */}
                    <div className="command-map__officer-grid">
                        <div className="command-map__pillar-card">
                            <div className="command-map__pillar-head">
                                <BookOpenCheck size={17} />
                                <span>SOP Rulebook &amp; Auto-Check</span>
                            </div>
                            <ul className="command-map__list">
                                <li>Upload your official site SOP rulebook PDF</li>
                                <li>Run a 1-click rule check on any incident report</li>
                                <li>View exact rule breaches in a clear violation table</li>
                            </ul>
                        </div>

                        <div className="command-map__pillar-card">
                            <div className="command-map__pillar-head">
                                <FolderLock size={17} />
                                <span>Full Evidence &amp; Record Control</span>
                            </div>
                            <ul className="command-map__list">
                                <li>Open and download full-size photos and PDF files</li>
                                <li>Remove duplicate or invalid incident reports</li>
                                <li>Export daily, weekly, or monthly Excel &amp; PDF logs</li>
                            </ul>
                        </div>

                        <div className="command-map__pillar-card">
                            <div className="command-map__pillar-head">
                                <UserCog size={17} />
                                <span>Team &amp; Smart Command</span>
                            </div>
                            <ul className="command-map__list">
                                <li>Add new security personnel and assign roles</li>
                                <li>Control who has Guard, Supervisor, or Officer access</li>
                                <li>Full Smart Assistant access across all site records</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Welcome