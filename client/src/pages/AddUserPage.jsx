import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import { createTeacher, createStudent } from "../services/api";


function AddUserPage() {
  const [fullName, setFullName] = useState("");
  const [identityNumber, setIdentityNumber] = useState("");
  const [className, setClassName] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setError("");

      const userData = {
        fullName,
        identityNumber,
        className,
      };

      if (selectedType === "teacher") {
        await createTeacher(userData);
        navigate("/app/teachers")
      } else if (selectedType === "student") {
        await createStudent(userData);
        navigate("/app/students");
      } else {
        setError("יש לבחור סוג משתמש");
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-container">
    <div className="card form-card">
      <div className="form-header">
        <div>
          <h1 className="page-title compact-title">הוספת משתמש</h1>
          <p className="subtitle compact-subtitle">בחרי סוג משתמש ומלאי פרטים</p>
        </div>

          <button className="back-button" onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaArrowLeft size={14} />
             חזרה
          </button>
        </div>

      <div className="type-selector">
        <button
          className={selectedType === "teacher" ? "type-btn active" : "type-btn"}
          type="button"
          onClick={() => setSelectedType("teacher")}
        >
          מורה
        </button>

        <button
          className={selectedType === "student" ? "type-btn active" : "type-btn"}
          type="button"
          onClick={() => setSelectedType("student")}
        >
          תלמידה
        </button>
      </div>

      {selectedType && (
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label className="form-label">שם מלא</label>
            <input
              className="form-input"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">תעודת זהות</label>
            <input
              className="form-input"
              type="text"
              maxLength="9"
              value={identityNumber}
              onChange={(event) =>
                setIdentityNumber(event.target.value.replace(/\D/g, ""))
              }
            />
          </div>

          <div className="form-group">
            <label className="form-label">כיתה</label>
            <input
              className="form-input"
              type="text"
              value={className}
              onChange={(event) => setClassName(event.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">
              שמור משתמש
            </button>
          </div>
        </form>
      )}

      {error && <p className="message-error">{error}</p>}
    </div>
  </div>
  );
}

export default AddUserPage;