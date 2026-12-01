import NewTaskForm from './NewTaskForm.jsx'
import { useGetUsersQuery } from '../securities/usersApiSlice.jsx'

const NewTask = () => {
    const { users } = useGetUsersQuery("usersList", {
        selectFromResult: ({ data }) => ({
            users: data?.ids.map(id => data?.entities[id])
        }),
    })
    
    if (!users?.length) return <p>Not Currently Available</p>

    const content = users ? <NewTaskForm users={users} /> : <p>Loading...</p>

    return content
  
}

export default NewTask
