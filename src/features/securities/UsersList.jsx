import { useGetUsersQuery } from "./usersApiSlice.jsx"
import User from './User.jsx'
import useTitle from '../../hooks/useTitle.jsx'

   

const UsersList = () => {

     useTitle('ShieldOS | Member')

    const {
        data: users,
        isLoading,
        isSuccess,
        isError,
        error
    } = useGetUsersQuery('usersList', {
        pollingInterval: 60000,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true
    })

    let content

    if (isLoading) content = <p>Loading....</p>

    if (isError) {
        content = <p className="errmsg">{error?.data?.message}</p>
    }

    if (isSuccess) {

        const { ids } = users

        const tableContent = ids?.length && ids.map(userId => <User key={userId} userId={userId} />)

        content = (
            <div className="customtable-wrapper">
                <table className="customtable customtable--users">
                    <thead className="customtable__thead">
                        <tr>
                            <th scope="col" className="customtable__th customtable__username">Username</th>
                            <th scope="col" className="customtable__th customtable__roles">Roles</th>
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
export default UsersList
