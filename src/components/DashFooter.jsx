import { useNavigate, useLocation } from 'react-router-dom'
import useAuth from "../hooks/useAuth.jsx"
import { Home } from 'lucide-react'

const DashFooter = () => {
    const { username, status } = useAuth()

    const navigate = useNavigate()
    const { pathname } = useLocation()

    const onGoHomeClicked = () => navigate('/dash')

    let goHomeButton = null
    if (pathname !== '/dash') {
        goHomeButton = (
            <button
                type="button"
                className="dash-footer__button icon-button"
                title="Home"
                aria-label="Home"
                onClick={onGoHomeClicked}
            >
                <Home size={18} />
                <span>Go Home</span>
            </button>
        )
    }

    const content = (
        <footer className="dash-footer">
            {goHomeButton}
            <p>
                Member logged in: <strong style={{ color: '#f1f5f9' }}>{username}</strong>
            </p>
            <p>
                Rank: <strong style={{ color: '#38bdf8' }}>{status}</strong>
            </p>
        </footer>
    )

    return content


}

export default DashFooter
