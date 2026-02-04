import { BrowserRouter, Route, Routes } from "react-router-dom";
import RoleAccess from "./RoleAccess";
import StudentLogin from "./Student/StudentLogin";
import AdminLogin from "./Admin/AdminLogin";
import UpdatePassword from "./Student/UpdatePasseord";
import NewForm from "./Student/NewForm";
import History from "./Student/History";
import Status from "./Student/Status";
import Settings from "./Admin/Settings";
import AddStudent from "./Admin/AddStudent";
import AddAdmin from "./Admin/AddAdmin";
import EditStudent from "./Admin/EditStudent";
import EditAdmin from "./Admin/EditAdmin";
import Outlets from "./Admin/Outlets";
import StudentDashboard from "./Student/StudentDashBoard";
import AdminDashBoard from "./Admin/AdminDashboard";
import Analytics from "./Admin/Analytics";
import AdminHistory from "./Admin/AdminHistory";
import ForgotPassword from "./Components/ForgotPassword";
import { useState } from "react";

function App() {
  const [adminName, setAdminName] = useState(() =>
  localStorage.getItem("adminName") || ""
);

const [adminRole, setAdminRole] = useState(() =>
  localStorage.getItem("role") || ""
);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleAccess />} />
          <Route path="/auth" element={<RoleAccess />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/admin/login" element={<AdminLogin setAdminName={setAdminName} setAdminRole={setAdminRole}/>} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          
          <Route path="/student/studentdashboard" element={<StudentDashboard/>}>
            <Route index element={<NewForm />}/>
            <Route path="newform" element={<NewForm />} />
            <Route path="history" element={<History />} />
            <Route path="status" element={<Status />} />
          </Route>

        <Route path="/admin/outlet" element={<Outlets adminName={adminName} />}>
          <Route index element={<AdminDashBoard adminName={adminName} adminRole={adminRole}/>}/>
          <Route path="dashboard" element={<AdminDashBoard adminName={adminName} adminRole={adminRole}/>}/>
          <Route path="history" element={<AdminHistory />} />
          <Route path="analytics" element={<Analytics />} />
          
          <Route path="settings" element={<Settings />}>
            <Route path="addstudent" element={<AddStudent />} />
            <Route path="addadmin" element={<AddAdmin />} />
            <Route path="editstudent" element={<EditStudent />} />
            <Route path="editadmin" element={<EditAdmin />} />
          </Route>
        </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
