import { NavLink, useNavigate } from "react-router-dom";
import { FaCircleUser, FaRightFromBracket } from "react-icons/fa6";

function TopNav({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout();
    navigate("/");
  }

  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <div className="top-nav-user">
          <div className="top-nav-title">מערכת ניהול טיול</div>
          <div className="top-nav-subtitle" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FaCircleUser size={14} />
            שלום {user?.FullName} | כיתה: {user?.ClassName}
          </div>
        </div>

        <nav className="top-nav-links">
          <NavLink to="/app/home">דף הבית</NavLink>
          <NavLink to="/app/students">תלמידות</NavLink>
          <NavLink to="/app/teachers">מורות</NavLink>
          <NavLink to="/app/my-class">הכיתה שלי</NavLink>
          <NavLink to="/app/add-user">הוספת משתמש</NavLink>
          <NavLink to="/app/map">מפה</NavLink>

          <button type="button" onClick={handleLogout} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <FaRightFromBracket size={14} />
            התנתקות
          </button>
        </nav>
      </div>
    </header>
  );
}

export default TopNav;