import { Navigate, Outlet } from "react-router-dom";
import TopNav from "./TopNav";

function TeacherLayout({ user, onLogout }) {
  if (!user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="layout-shell">
      <TopNav user={user} onLogout={onLogout} />

      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
}

export default TeacherLayout;