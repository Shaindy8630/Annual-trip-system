import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import UsersPage from "./pages/UsersPage";
import AddUserPage from "./pages/AddUserPage";
import TeacherLayout from "./components/TeacherLayout";
import MapPage from "./pages/MapPage";

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("loggedInUser");
    if (saved) {
      setLoggedInUser(JSON.parse(saved));
    }
  }, []);

  function handleLoginSuccess(user) {
    setLoggedInUser(user);
  }

  function handleLogout() {
    setLoggedInUser(null);
    sessionStorage.removeItem("loggedInUser");
  }

  return (
    <Routes>
      <Route
        path="/"
        element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
      />

      <Route
        path="/app"
        element={<TeacherLayout user={loggedInUser} onLogout={handleLogout} />}
      >
        <Route index element={<Navigate to="home" />} />
        <Route path="home" element={<HomePage user={loggedInUser} />} />
        <Route path="students" element={<UsersPage />} />
        <Route path="teachers" element={<UsersPage />} />
        <Route path="my-class" element={<UsersPage />} />
        <Route path="add-user" element={<AddUserPage />} />
        <Route path="map" element={<MapPage user={loggedInUser} />} />
      </Route>
    </Routes>
  );
}

export default App;