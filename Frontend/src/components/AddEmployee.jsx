import { useState } from "react";
import axios from "axios";
import AdminNav from "./AdminNav";
import { toast } from "react-toastify";

export default function AddEmployee() {
  let app = import.meta.env.VITE_SERVER_IP;


  let [firstname, setFirstname] = useState("");
  let [lastname, setLastnme] = useState("");
  let [department, setDepartment] = useState("");
  let [salary, setSalary] = useState(0.0);
  let [email, setEmail] = useState("");
  let [contactno, setContactno] = useState(0);
  let [joiningdate, setJoiningdate] = useState("");
  let [dob, setDob] = useState("");
  let [designation, setDesignation] = useState("");
  let [exp, setExp] = useState(0);
  let [address, setAddress] = useState("");
  let [gender, setGender] = useState("");
  let [status, setStatus] = useState("");
  let [profile, setProfile] = useState("");
  let [reportingmanager, setReportingmanager] = useState("");
  let [adharcardno, setAdharcardno] = useState(0);
  let [panno, setPanno] = useState("");

  let handleprofile = (e) => {
    console.log(e.target.files[0]);
    let file = e.target.files[0];
    let filepath = `./Images/${file.name}`;
    console.log(filepath);
    setProfile(filepath);
  };

  let validationForm = () => {};

  let addemp = (e) => {
    e.preventDefault();
    if (validationForm()) {
      toast.success(
        `Employee ${firstname} ${lastname}, added successfully in the database...!!`,
      );
      console.log(`Registration successfully...!`);
    }
    let emp = {
      firstname,
      lastname,
      department,
      salary,
      email,
      contactno,
      joiningdate,
      dob,
      designation,
      exp,
      address,
      gender,
      status,
      profile,
      reportingmanager,
      adharcardno,
      panno,
    };
    axios
      .post(`${app}/addempdata`, emp)
      .then((res) => {
        if (res.data === "Employee data added successfully..!!") {
          toast.success("Employee Record added successfully..!!");
          console.log(res.data);
          setFirstname("");
          setLastnme("");
          setDepartment("");
          // setSalary(0);
          setEmail("");
          // setContactno(0);
          setJoiningdate("");
          setDob("");
          setDesignation("");
          // setExp(0);
          setAddress("");
          setGender("");
          setStatus("");
          // setProfile("");
          setReportingmanager("");
          // setAdharcardno(0);
          setPanno("");
        }
      })
      .catch((err) => {
        toast.error("Problem is post operationns..!!");
      });
  };

  return (
    <div className="container mt-5">
      <AdminNav></AdminNav>
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Add Employee</h4>
        </div>

        <div className="card-body">
          <form onSubmit={addemp}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="First Name"
                  required
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Last Name"
                  required
                  value={lastname}
                  onChange={(e) => setLastnme(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Department"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Designation"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="number"
                  placeholder="Salary"
                  onChange={(e) => setSalary(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="number"
                  placeholder="Experience (Years)"
                  onChange={(e) => setExp(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Joining Date</label>
                <input
                  className="form-control"
                  type="date"
                  value={joiningdate}
                  onChange={(e) => setJoiningdate(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Date of Birth</label>
                <input
                  className="form-control"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="email"
                  placeholder="Email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="number"
                  placeholder="Contact Number"
                  onChange={(e) => setContactno(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <select
                  className="form-select"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option>Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="col-md-6">
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option>Status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label">Upload Profile Picture</label>
                <input
                  className="form-control"
                  type="file"
                  accept="image/*"
                  placeholder="Profile"
                  onChange={(e) => {
                    handleprofile(e);
                  }}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="Reporting Manager"
                  value={reportingmanager}
                  onChange={(e) => setReportingmanager(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="number"
                  placeholder="Aadhar Card No"
                  onChange={(e) => setAdharcardno(e.target.value)}
                />
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  type="text"
                  placeholder="PAN Number"
                  value={panno}
                  onChange={(e) => setPanno(e.target.value)}
                />
              </div>

              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                ></textarea>
              </div>

              <div className="col-12 text-center mt-3">
                <button className="btn btn-success px-5" type="submit">
                  Add Employee
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
