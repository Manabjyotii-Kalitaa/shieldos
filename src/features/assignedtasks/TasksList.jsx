import { useGetassignedtasksQuery } from "./assignedtasksApiSlice.jsx"
import AssignedTask from './AssignedTask.jsx'
import useAuth from "../../hooks/useAuth.jsx"
import useTitle from '../../hooks/useTitle.jsx'

    

const TasksList = () => {

    useTitle('ShieldOS | Tasks')

    const { username, isOfficer } = useAuth()

    const {
        data: assignedtasks,
        isLoading,
        isSuccess,
        isError,
        error
    } = useGetassignedtasksQuery('tasksList', {
        pollingInterval: 15000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })

    let content

    if (isLoading) content = <p>Loading....</p>

    if (isError) {
        content = <p className="errmsg">{error?.data?.message}</p>
    }

    if (isSuccess) {

        const { ids, entities } = assignedtasks

        let filteredIds
        if (isOfficer) {
            filteredIds = [...ids]
        } else {
            filteredIds = ids.filter(assignedtaskId => entities[assignedtaskId].username === username)
        }

        const tableContent = ids?.length && filteredIds.map(assignedtaskId => <AssignedTask key={assignedtaskId} assignedtaskId={assignedtaskId} />)

        content = (
            <div className="customtable-wrapper">
                <table className="customtable customtable--tasks">
                    <thead className="customtable__thead">
                        <tr>
                            <th scope="col" className="customtable__th customtable__username">Assigned to</th>
                            <th scope="col" className="customtable__th customtable__title">Task</th>
                            <th scope="col" className="customtable__th customtable__created">Created</th>
                            <th scope="col" className="customtable__th customtable__updated">Completed</th>
                            <th scope="col" className="customtable__th customtable__status">Status</th>
                            <th scope="col" className="customtable__th customtable__edit">Edit</th>
                        </tr>
                    </thead>
                    <tbody className="customtable__tbody">
                        {tableContent}
                    </tbody>
                </table>
            </div>
        )
    }

    return content
}
export default TasksList

