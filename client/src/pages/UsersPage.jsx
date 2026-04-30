import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaSearch, FaRedo, FaArrowRight } from "react-icons/fa";
import {
  getStudents,
  getTeachers,
  getStudentsByClass,
  getUserByIdentityNumber,
} from "../services/api";
import { useNavigate } from "react-router-dom";


function UsersPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [identityNumber, setIdentityNumber] = useState("");

  useEffect(() => {
    loadUsers();
  }, [location.pathname]);

  async function loadUsers() {
    try {
      setError("");

      let result;

      if (location.pathname === "/app/students") {
        result = await getStudents();
      } else if (location.pathname === "/app/teachers") {
        result = await getTeachers();
      } else if (location.pathname === "/app/my-class") {
        const savedUser = JSON.parse(sessionStorage.getItem("loggedInUser"));

        if (!savedUser?.ClassName) {
          setError("אין כיתה שמורה. אנא התחבר מחדש.");
          return;
        }

        result = await getStudentsByClass(savedUser.ClassName);
      } else {
        setError("עמוד לא חוקי");
        return;
      }

      setUsers(result.data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSearchByIdentityNumber() {
    try {
      setError("");

      const result = await getUserByIdentityNumber(identityNumber);
      setUsers([result.data]);
    } catch (err) {
      setError(err.message);
      setUsers([]);
    }
  }

  function getTitle() {
    if (location.pathname === "/app/students") {
      return "רשימת תלמידות";
    }

    if (location.pathname === "/app/teachers") {
      return "רשימת מורות";
    }

    return "תלמידות הכיתה שלי";
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">{getTitle()}</h1>

          <button className="back-button" onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaArrowRight size={14} />
               חזרה
          </button>
      </div>

      <div className="toolbar">
        <div className="toolbar-field">
          <label className="form-label">חיפוש לפי תעודת זהות</label>
          <input
            className="form-input"
            type="text"
            value={identityNumber}
            onChange={(event) => setIdentityNumber(event.target.value)}
          />
        </div>

        <div className="toolbar-buttons">
          <button className="primary-button" type="button" onClick={handleSearchByIdentityNumber} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaSearch size={14} />
            חיפוש
          </button>
          <button className="secondary-button" type="button" onClick={loadUsers} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaRedo size={14} />
            איפוס
          </button>
        </div>
      </div>

      {error && <p className="message-error">{error}</p>}

      {!error && (
        <div className="table-wrapper">
          <table className="styled-table">
            <thead>
              <tr>
                <th>שם מלא</th>
                <th>תעודת זהות</th>
                <th>כיתה</th>
                <th>תפקיד</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.Id}>
                  <td>{user.FullName}</td>
                  <td>{user.IdentityNumber}</td>
                  <td>{user.ClassName}</td>
                  <td>{user.Role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default UsersPage;