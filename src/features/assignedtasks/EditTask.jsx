import { useParams } from 'react-router-dom'
import EditTaskForm from './EditTaskForm.jsx'
import { useGetassignedtasksQuery } from './assignedtasksApiSlice.jsx'
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'
import useAuth from '../../hooks/useAuth.jsx'

const EditTask = () => {
    const { id } = useParams()

    const { username, isOfficer, isSupervisor } = useAuth()

    const { assignedtask } = useGetassignedtasksQuery("tasksList", {
        selectFromResult: ({ data }) => ({
            assignedtask: data?.entities[id]
        }),
    })

    const { users } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            users: data?.ids.map(id => data?.entities[id])
        }),
    })

    const content = assignedtask && users ? <EditTaskForm assignedtask={assignedtask} users={users} /> : <p>Loading...</p>

    if (!isOfficer && !isSupervisor) {
        if (assignedtask.username !== username) {
            return <p className="errmsg">No access</p>
        }
    }

    return content
}
export default EditTask
