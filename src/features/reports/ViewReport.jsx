import { useParams } from 'react-router-dom'
import ViewReportForm from './ViewReportForm.jsx'
import { useGetReportsQuery } from './reportsApiSlice.jsx'
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'
import useAuth from '../../hooks/useAuth'

const ViewReport = () => {
  const { id } = useParams()

    const { username, isOfficer, isSupervisor } = useAuth()

    const { report } = useGetReportsQuery("reportsList", {
        selectFromResult: ({ data }) => ({
            report: data?.entities[id]
        }),
    })

    const { users } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            users: data?.ids.map(id => data?.entities[id])
        }),
    })

    const content = report && users ? <ViewReportForm report={report} users={users} /> : <p>Loading...</p>

    if ( !isOfficer && !isSupervisor ) {
        if (report.username !== username) {
            return <p className="errmsg">No access</p>
        }
    }

    return content
}

export default ViewReport
