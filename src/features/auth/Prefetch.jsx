import { store } from '../../app/store.jsx'
import { usersApiSlice } from '../securities/usersApiSlice.jsx';
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { assignedtasksApiSlice } from '../assignedtasks/assignedtasksApiSlice.jsx';
import { reportsApiSlice } from '../reports/reportsApiSlice.jsx'

const Prefetch = () => {
    useEffect(() => {
  
        store.dispatch(assignedtasksApiSlice.util.prefetch('getassignedtasks', 'tasksList', { force: true }))
        store.dispatch(usersApiSlice.util.prefetch('getUsers', 'usersList', { force: true }))
        store.dispatch(reportsApiSlice.util.prefetch('getReports', 'reportsList', { force: true }))

    }, [])

    return <Outlet />
}
export default Prefetch
