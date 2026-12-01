import { useSelector } from 'react-redux'
import { selectCurrentToken } from "../features/auth/authSlice.jsx"
import { jwtDecode } from 'jwt-decode'

const useAuth = () => {
    const token = useSelector(selectCurrentToken)
    let isOfficer = false
    let isSupervisor = false
    let status = "Securityguard"

    if (token) {
        const decoded = jwtDecode(token)
        const { username, roles } = decoded.UserInfo

        isOfficer = roles.includes('Securityofficer')
        isSupervisor = roles.includes('Securitysupervisor')

        if (isOfficer) status = "Securityofficer"
        if (isSupervisor) status = "Securitysupervisor"

        return { username, roles, status, isOfficer, isSupervisor }
    }

    return { username: '', roles: [], isOfficer, isSupervisor, status }
}
export default useAuth