import { Outlet } from 'react-router-dom'
import DashHeader from './DashHeader.jsx'
import DashFooter from './DashFooter.jsx'
import AiAssistantWidget from './aiAssistantWidget.jsx'

const DashLayout = () => {
    return (
        <>
            <DashHeader />
            <div className="dash-container">
                <Outlet />
            </div>
            <AiAssistantWidget />
            <DashFooter />
        </>
    )
}
export default DashLayout