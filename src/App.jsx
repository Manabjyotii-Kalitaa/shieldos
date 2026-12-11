import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Public from './components/Public.jsx'
import Login from './features/auth/Login.jsx';
import DashLayout from './components/DashLayout.jsx'
import Welcome from './features/auth/Welcome.jsx'
import UsersList from './features/securities/UsersList.jsx';
import TasksList from './features/assignedtasks/TasksList.jsx';
import ReportsList from './features/reports/ReportsList.jsx';
import EditUser from './features/securities/EditUser.jsx';
import NewUserForm from './features/securities/NewUserForm.jsx';
import EditTask from './features/assignedtasks/EditTask.jsx';
import NewTask from './features/assignedtasks/NewTask.jsx';
import NewReport from './features/reports/NewReport.jsx';
import ViewReport from './features/reports/ViewReport.jsx';
import Prefetch from './features/auth/Prefetch.jsx'
import PersistLogin from './features/auth/PesrsistLogin.jsx';
import RequireAuth from './features/auth/RequireAuth.jsx'
import { ROLES } from './config/roles.jsx'
import useTitle from './hooks/useTitle.jsx'


function App() {
useTitle('ShieldOS')
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Public />} />
        <Route path="login" element={<Login />} />
        <Route element={<PersistLogin />}>

          <Route element={<RequireAuth allowedRoles={[...Object.values(ROLES)]} />}>
            <Route element={<Prefetch />}>

              <Route path="dash" element={<DashLayout />}>

                <Route index element={<Welcome />} />

                <Route element={<RequireAuth allowedRoles={[ROLES.Securityofficer]} />}>
                  <Route path='securities'>
                    <Route index element={<UsersList />} />
                    <Route path=":id" element={<EditUser />} />
                    <Route path="new" element={<NewUserForm />} />
                  </Route>
                </Route>

                <Route path='tasks'>
                  <Route index element={<TasksList />} />
                  <Route path=":id" element={<EditTask />} />
                  <Route element={<RequireAuth allowedRoles={[ROLES.Securityofficer, ROLES.Securitysupervisor]} />}>
                  <Route path="new" element={<NewTask />} />
                  </Route>
                </Route>

                <Route path='reports'>
                  <Route index element={<ReportsList />} />
                  <Route path=":id" element={<ViewReport />} />
                  <Route path="new" element={<NewReport />} />
                </Route>

              </Route>
              {/* dash end */}
            </Route>
          </Route>
        </Route>

      </Route>
    </Routes>
  )
}

export default App
