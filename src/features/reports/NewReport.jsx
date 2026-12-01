import NewReportForm from "./NewReportForm.jsx"
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'

const NewReport = () => {
  const { users } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            users: data?.ids.map(id => data?.entities[id])
        }),
    })
    
    if (!users?.length) return <p>Not Currently Available</p>

    const content = users ? <NewReportForm users={users} /> : <p>Loading...</p>

    return content
}

export default NewReport
