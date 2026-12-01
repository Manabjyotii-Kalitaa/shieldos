import { useNavigate } from 'react-router-dom'
import { useGetUsersQuery } from './usersApiSlice.jsx'
import { memo } from 'react'
import { SquarePen } from 'lucide-react'

const User = ({ userId }) => {
    const { user } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            user: data?.entities[userId]
        }),
    })

    const navigate = useNavigate()

    if (user) {
        const handleEdit = () => navigate(`/dash/securities/${userId}`)

        const userRolesString = user.roles.toString().replaceAll(',', ', ')

        const cellStatus = user.active ? '' : 'table__cell--inactive'

        return (
            <tr className="customtable__row user">
                <td className={`customtable__cell ${cellStatus}`}>{user.username}</td>
                <td className={`customtable__cell ${cellStatus}`}>{userRolesString}</td>
                <td className={`customtable__cell ${cellStatus}`}>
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
const memoizedUser = memo(User)

export default memoizedUser