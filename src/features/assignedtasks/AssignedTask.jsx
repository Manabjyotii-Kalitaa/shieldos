import { useNavigate } from 'react-router-dom'
import { useGetassignedtasksQuery } from './assignedtasksApiSlice.jsx'
import { memo } from 'react'
import { SquarePen } from 'lucide-react'

const formatISTDateTime = (dateValue) => {
    if (!dateValue) return ''
    return new Date(dateValue).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata',
    })
}

const AssignedTask = ({ assignedtaskId }) => {

    const { assignedtask } = useGetassignedtasksQuery("tasksList", {
        selectFromResult: ({ data }) => ({
            assignedtask: data?.entities[assignedtaskId]
        }),
    })

    const navigate = useNavigate()

    if (assignedtask) {

        const created = formatISTDateTime(assignedtask.createdAt)

        const completedDate = assignedtask.completed
            ? formatISTDateTime(assignedtask.updatedAt)
            : '—' // Leave as '' if you want it completely empty while Open

        const handleEdit = () => navigate(`/dash/tasks/${assignedtaskId}`)

        return (
            <tr className="customtable__row">
                <td className="customtable__cell customtable__username">{assignedtask.username}</td>
                <td className="customtable__cell customtable__title">{assignedtask.title}</td>
                <td className="customtable__cell customtable__created">{created}</td>
                <td className="customtable__cell customtable__updated">{completedDate}</td>
                <td className="customtable__cell customtable__status">
                    {assignedtask.completed
                        ? <span className="note__status--completed">Completed</span>
                        : <span className="note__status--open">Open</span>
                    }
                </td>
                <td className="customtable__cell">
                    <button
                        className="icon-button customtable__button"
                        onClick={handleEdit}
                    >
                        <SquarePen size={17} />
                    </button>
                </td>
            </tr>
        )

    } else return null
}

const memoizedAssignedTask = memo(AssignedTask)

export default memoizedAssignedTask