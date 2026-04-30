import { useNavigate } from "react-router-dom";
import { FaUsers, FaChalkboardUser, FaUserPlus, FaMapLocationDot } from "react-icons/fa6";

function HomePage({ user }) {
  const navigate = useNavigate();

  return (
    <section>
      <div className="home-header">
        <h1 className="page-title">דף הבית</h1>
        <p className="home-subtitle">
          ניהול תלמידות, מורות ומעקב מיקומים בזמן אמת
        </p>
      </div>

      <div className="home-grid">
        <button
          className="home-card"
          onClick={() => navigate("/app/students")}
          type="button"
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            <FaUsers />
          </div>
          <div className="home-card-title">כל התלמידות</div>
          <div className="home-card-text">צפייה ברשימת כלל התלמידות</div>
        </button>

        <button
          className="home-card"
          onClick={() => navigate("/app/teachers")}
          type="button"
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            <FaChalkboardUser />
          </div>
          <div className="home-card-title">כל המורות</div>
          <div className="home-card-text">צפייה ברשימת כלל המורות</div>
        </button>

        <button
          className="home-card"
          onClick={() => navigate("/app/my-class")}
          type="button"
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            <FaUsers />
          </div>
          <div className="home-card-title">הכיתה שלי</div>
          <div className="home-card-text">
            צפייה בתלמידות של כיתה {user?.ClassName}
          </div>
        </button>

        <button
          className="home-card"
          onClick={() => navigate("/app/add-user")}
          type="button"
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            <FaUserPlus />
          </div>
          <div className="home-card-title">הוספת משתמש</div>
          <div className="home-card-text">הוספת מורה או תלמידה למערכת</div>
        </button>
         <button
          className="home-card"
          onClick={() => navigate("/app/map")}
          type="button"
        >
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>
            <FaMapLocationDot />
          </div>
          <div className="home-card-title">מפה</div>
          <div className="home-card-text">
            צפייה במיקומי התלמידות בזמן אמת
          </div>
        </button>
      </div>
    </section>
  );
}

export default HomePage;