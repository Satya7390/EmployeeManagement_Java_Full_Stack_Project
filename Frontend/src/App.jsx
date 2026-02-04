import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EmployeeTable from "./components/EmployeeTable";
import AddEmployee from "./components/AddEmployee";
import NeonCursor from "./components/NeonCursor";
import GetEmployee from "./components/GetEmployee";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminNav from "./components/AdminNav";
import Home from "./components/Home";
import ContactUs from "./components/ContactUs";
import AboutUs from "./components/AboutUs";
import Service from "./components/Service";
import AdminDashboard from "./components/AdminDashboard";
import RegisterUser from "./components/RegisterUser";
import LoginUser from "./components/LoginUser";
import LeaveApplicationForm from "./components/LeaveApplicationForm";
import ViewLeaveStatus from "./components/ViewLeaveStatus";
import EmployeeDashboard from "./components/EmployeeDashboard";
import UpdateLeaveStatus from "./components/UpdateLeaveStatus";

function App() {
  // let [isvisible, setIsvisible] = useState(true);
  // false → Login
  // true  → Register

  return (
    <>
      {/* <AdminDashboard></AdminDashboard> */}
      {/* <AdminNav></AdminNav> */}
      <Routes>
        <Route path="/addemp" element={<AddEmployee></AddEmployee>}></Route>
        <Route path="/viewemp" element={<GetEmployee></GetEmployee>}></Route>
        <Route path="/home" element={<Home></Home>}></Route>
        <Route path="/contactus" element={<ContactUs></ContactUs>}></Route>
        <Route path="/aboutus" element={<AboutUs></AboutUs>}></Route>
        <Route path="/services" element={<Service></Service>}></Route>
        <Route
          path="/admindashboard"
          element={<AdminDashboard></AdminDashboard>}
        ></Route>
        <Route
          path="/employeedashboard"
          element={<EmployeeDashboard></EmployeeDashboard>}
        ></Route>
        <Route path="*" element={<h1>404 Page not found</h1>}></Route>
        <Route
          path="/"
          element={
            // passing props to the register and for login

            <RegisterUser path="/"></RegisterUser>
          }
        ></Route>
        <Route
          path="/leaveapplication"
          element={<LeaveApplicationForm></LeaveApplicationForm>}
        ></Route>
        <Route path="/login" element={<LoginUser></LoginUser>}></Route>
        <Route
          path="/viewleavestatus"
          element={<ViewLeaveStatus></ViewLeaveStatus>}
        ></Route>
        <Route
          path="/updateleavestatus"
          element={<UpdateLeaveStatus></UpdateLeaveStatus>}
        ></Route>
        {/* <Route path='/leave' element={<Leave />} /> */}
        {/* <Route path='/' element={<LoginUser></LoginUser>}></Route> */}
      </Routes>

      {/* <EmployeeTable></EmployeeTable> */}
      {/* <AddEmployee></AddEmployee>
     <GetEmployee></GetEmployee> */}
      <NeonCursor></NeonCursor>
      <ToastContainer position="top-center" autoClose={3000} />

      {/* <LeaveApplicationForm></LeaveApplicationForm>  */}
    </>
  );
}

export default App;
