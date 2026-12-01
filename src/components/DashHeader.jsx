import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useSendLogoutMutation } from '../features/auth/authApiSlice'
import useAuth from '../hooks/useAuth.jsx'
import {
    FilePlus2,       // New Task
    UserPlus,        // New User
    ClipboardList,   // Tasks List
    Users,           // Security / Users List
    FileText,        // View Reports
    FilePenLine,     // Add New Report
    LogOut           // Logout
} from 'lucide-react'

const DASH_REGEX = /^\/dash(\/)?$/
const TASK_REGEX = /^\/dash\/tasks(\/)?$/
const USERS_REGEX = /^\/dash\/securities(\/)?$/
const REPORTS_REGEX = /^\/dash\/reports(\/)?$/

const DashHeader = () => {
    const { isOfficer, isSupervisor } = useAuth()

    const navigate = useNavigate()
    const { pathname } = useLocation()

    const [sendLogout, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useSendLogoutMutation()

    // useEffect(() => {
    //     if (isSuccess) 
    //         {
    //             navigate('/')
    //         console.log("ok navigating")
    //         }
    // }, [isSuccess, navigate])

    const handleLogout = async () => {
        try {
            await sendLogout().unwrap()
            navigate('/', { replace: true })
        } catch (err) {
            console.log(err)
        }
    }

    const onNewTaskClicked = () => navigate('/dash/tasks/new')
    const onNewUserClicked = () => navigate('/dash/securities/new')
    const onTaskClicked = () => navigate('/dash/tasks')
    const onUsersClicked = () => navigate('/dash/securities')
    const onReportClicked = () => navigate('/dash/reports')
    const onViewReportClicked = () => navigate('/dash/reports/new')

    let dashClass = null
    if (!DASH_REGEX.test(pathname) && !TASK_REGEX.test(pathname) && !USERS_REGEX.test(pathname) && !REPORTS_REGEX.test(pathname)) {
        dashClass = "dash-header__container--small"
    }

    let viewReportButton = null
    if (isOfficer) {
        if (REPORTS_REGEX.test(pathname)) {
            viewReportButton = (
                <button
                    className="icon-button"
                    title="View Report"
                    onClick={onViewReportClicked}
                >
                    <FileText size={20} />
                </button>
            )
        }
    }

    let newTaskButton = null
    if (isOfficer) {
        if (TASK_REGEX.test(pathname)) {
            newTaskButton = (
                <button
                    className="icon-button"
                    title="New Task"
                    onClick={onNewTaskClicked}
                >
                    <FilePlus2 size={20} />
                </button>
            )
        }
    }

    let newUserButton = null
    if (isOfficer) {
        if (USERS_REGEX.test(pathname)) {
            newUserButton = (
                <button
                    className="icon-button"
                    title="New User"
                    onClick={onNewUserClicked}
                >
                    <UserPlus size={20} />
                </button>
            )
        }
    }

    let userButton = null
    if (isOfficer || isSupervisor) {
        if (!USERS_REGEX.test(pathname) && pathname.includes('/dash')) {
            userButton = (
                <button
                    className="icon-button"
                    title="Users"
                    onClick={onUsersClicked}
                >
                    <Users size={20} />
                </button>
            )
        }
    }

    let tasksButton = null
    if (!TASK_REGEX.test(pathname) && pathname.includes('/dash')) {
        tasksButton = (
            <button
                className="icon-button"
                title="Tasks"
                onClick={onTaskClicked}
            >
                <ClipboardList size={20} />
            </button>
        )
    }

    let reportButton = null
    if (!REPORTS_REGEX.test(pathname) && pathname.includes('/dash')) {
        reportButton = (
            <button
                className="icon-button"
                title="Reports"
                onClick={onReportClicked}
            >
                <FilePenLine size={20} />
            </button>
        )
    }

    const logoutButton = (
        <button
            className="icon-button icon-button--logout"
            title="Logout"
            onClick={handleLogout}
        >
            <LogOut size={20} />
        </button>
    )

    const errClass = isError ? "errmsg" : "offscreen"

    let buttonContent
    if (isLoading) {
        buttonContent = <p>Logging Out...</p>
    } else {
        buttonContent = (
            <>
                {newTaskButton}
                {newUserButton}
                {tasksButton}
                {userButton}
                {viewReportButton}
                {reportButton}
                {logoutButton}
            </>
        )
    }

    const content = (
        // <>
        //     <p className={errClass}>{error?.data?.message}</p>
        //     <header className="dash-header">
        //         <div className={`dash-header__container ${dashClass}`}>
        //             <Link to="/dash">
        //                 <h1 className="dash-header__title">Security Report</h1>
        //             </Link>
        //             <nav className="dash-header__nav">
        //                 {buttonContent}
        //             </nav>
        //         </div>
        //     </header>
        // </>

        <>
            <p className={errClass}>{error?.data?.message}</p>
            <header className="dash-header">
                <div className={`dash-header__container ${dashClass}`}>
                    <Link to="/dash" className='dash-header__logo-container'>
                        <img
                            src="/img/logo1.png"
                            alt="Shield Logo"
                            style={{
                                width: '32px',
                                height: '32px',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.45))'
                            }}
                        />
                        <h1 className="dash-header__title">ShieldOS</h1>
                    </Link>
                    <nav className="dash-header__nav">
                        {buttonContent}
                    </nav>
                </div>
            </header>
        </>

    )

    return content
}
export default DashHeader