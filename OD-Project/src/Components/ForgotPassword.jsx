import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import FormInput from "./FormInput";

function ForgotPassword() {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "student"; // 'student' or 'admin'
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState(""); // RegNo or Email
  const [verifiedUser, setVerifiedUser] = useState(null);
  
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    const endpoint = type === "student" 
        ? `http://localhost:9090/admin/search/student/${identifier}` 
        : `http://localhost:9090/admin/search/admin/${identifier}`;

    try {
        const res = await fetch(endpoint);
        if (res.ok) {
            const data = await res.json();
             // For admin, data might trigger "Admin found"
             // For student, "Student found"
            setVerifiedUser(data);
            setStep(2);
        } else {
            alert("User not found");
        }
    } catch (err) {
        console.error(err);
        alert("Error connecting to server");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const endpoint = type === "student" 
        ? `http://localhost:9090/student/update/password`
        : `http://localhost:9090/admin/update/password`;

    const payload = type === "student" 
        ? { regNo: identifier, password: newPassword }
        : { email: identifier, password: newPassword };

    try {
        const res = await fetch(endpoint, {
            method: "PUT", // or POST depending on backend
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            alert("Password updated successfully");
            navigate(type === "student" ? "/student/login" : "/admin/login");
        } else {
            alert("Failed to update password");
        }
    } catch (err) {
        console.error(err);
        alert("Server error");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4 border-0 rounded-4" style={{ width: "400px" }}>
        <h4 className="text-center mb-4 text-primary fw-bold">Reset Password</h4>
        
        {step === 1 && (
            <form onSubmit={handleVerify}>
                <div className="mb-3">
                    <label className="form-label">{type === "student" ? "Register Number" : "Email Address"}</label>
                    <FormInput 
                        type={type === "student" ? "number" : "email"} 
                        value={identifier} 
                        onChange={(e) => setIdentifier(e.target.value)} 
                        placeholder={type === "student" ? "Enter Register No" : "Enter Email"}
                    />
                </div>
                <button className="btn btn-primary w-100 py-2 fw-semibold shadow-sm">Verify User</button>
            </form>
        )}

        {step === 2 && (
            <form onSubmit={handleUpdate}>
                <div className="mb-3 p-2 bg-primary-subtle rounded text-center">
                    <small>Resetting for: <strong>{verifiedUser.name}</strong></small>
                </div>
                
                <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <FormInput type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Confirm Password</label>
                    <FormInput type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                </div>
                
                <button className="btn btn-success w-100 py-2 fw-semibold shadow-sm">Update Password</button>
            </form>
        )}

        <div className="text-center mt-3">
            <Link to={type === "student" ? "/student/login" : "/admin/login"} className="text-decoration-none text-secondary small">
                Back to Login
            </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
