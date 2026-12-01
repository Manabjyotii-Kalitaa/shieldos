// import { Link } from 'react-router-dom'
// import useAuth from '../../hooks/useAuth.jsx'

// const Welcome = () => {

//     const { username, isOfficer, isSupervisor } = useAuth()

//     const date = new Date()
//     const today = new Intl.DateTimeFormat('en-IN', {
//         dateStyle: 'full',
//         timeStyle: 'long',
//         timeZone: 'Asia/Kolkata', // recommended if you want IST regardless of user's device timezone
//     }).format(date);

//     const content = (
//         <section className="welcome">

//             <p>{today}</p>

//             <h1>Welcome {username}!</h1>
            
//             <p><Link to="/dash/tasks">View Tasks</Link></p>

//             {(isOfficer) && <p><Link to="/dash/tasks/new">Add new Task</Link></p>}

//             <p><Link to="/dash/reports">View reports</Link></p>

//             <p><Link to="/dash/reports/new">Add New report</Link></p>

//            {(isOfficer) && <p><Link to="/dash/securities">View Security list</Link></p>}
           
//            {(isOfficer) && <p><Link to="/dash/securities/new">Add New User</Link></p>}
            
//         </section>
//     )

//     return content
// }
// export default Welcome


import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.jsx'
import { useState, useEffect } from 'react'
import { useGetassignedtasksQuery } from '../assignedtasks/assignedtasksApiSlice.jsx'
import { useGetReportsQuery } from '../reports/reportsApiSlice'
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'
import useTitle from '../../hooks/useTitle.jsx'
import TaskRingChart from '../../components/TaskRingChart.jsx'
import {
    ClipboardList,
    FileText,
    Users
} from 'lucide-react'

const Welcome = () => {
    useTitle('ShieldOS | Dashboard')
    const { username, isOfficer } = useAuth()
    const [now, setNow] = useState(() => new Date())

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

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
                <div className="dashboard-v4__stat-card" style={{ display: 'flex', alignItems: 'center' }}>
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
            </div>
        </section>
    )
}

export default Welcome