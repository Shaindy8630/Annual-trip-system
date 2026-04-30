import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { getStudentLocations, getClassDistanceStatus } from "../services/api";
import { FaArrowLeft } from "react-icons/fa6";
import L from "leaflet";
import { useNavigate } from "react-router-dom";

const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const redIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapPage({ user }) {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

 async function loadLocations() {
  try {
    const allStudents = await getStudentLocations();
    const distanceStatus = await getClassDistanceStatus(user.Id);

    const distanceMap = new Map(
      distanceStatus.map((student) => [student.userId, student])
    );

    const mergedStudents = allStudents.map((student) => {
      const distanceData = distanceMap.get(student.userId);

      return {
        ...student,
        distanceKm: distanceData?.distanceKm ?? null,
        isTooFar: distanceData?.isTooFar ?? false,
      };
    });

    setLocations(mergedStudents);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    loadLocations();

    const interval = setInterval(loadLocations, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "24px" }}>
      <div className="page-header">
  <h1 className="page-title">מפת מיקומי תלמידות</h1>

  <button className="back-button" onClick={() => navigate(-1)} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
    <FaArrowLeft size={14} />
    חזרה
  </button>
    </div>

      

      {loading && <p>טוען...</p>}

      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "16px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          marginBottom: "24px",
        }}
      >
        <MapContainer
          center={[31.7683, 35.2137]}
          zoom={12}
          style={{ height: "500px", width: "100%", borderRadius: "16px" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {locations.map((student) => (
            <Marker
                key={student.userId}
                position={[student.latitude, student.longitude]}
                icon={student.isTooFar ? redIcon : defaultIcon}
            >
              <Popup>
                <div>
                  <strong>{student.fullName}</strong>
                  <br />
                  כיתה: {student.className}
                  <br />
                  עודכן: {new Date(student.recordedAt).toLocaleString("he-IL")}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ marginBottom: "20px", textAlign: "right" }}>רשימת תלמידות</h2>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "right",
              direction: "rtl",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f3f6fb" }}>
                <th style={thStyle}>שם</th>
                <th style={thStyle}>כיתה</th>
                <th style={thStyle}>מרחק מהמורה</th>
                <th style={thStyle}>זמן עדכון</th>
              </tr>
            </thead>


            <tbody>
  {locations.length === 0 ? (
    <tr>
      <td colSpan="4" style={emptyCellStyle}>
        אין כרגע נתוני מיקום להצגה
      </td>
    </tr>
  ) : (
    locations.map((student) => (
      <tr
        key={student.userId}
        style={{
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: student.isTooFar ? "#fef2f2" : "white",
          fontWeight: student.isTooFar ? "800" : "400",
          color: student.isTooFar ? "#b91c1c" : "#374151",
        }}
      >
        <td style={tdStyle}>{student.fullName}</td>
        <td style={tdStyle}>{student.className}</td>
        <td style={tdStyle}>
          {student.distanceKm == null
            ? "אין נתון מרחק"
            : student.distanceKm <= 3
            ? "פחות מ־3 ק״מ"
            : `${student.distanceKm.toFixed(2)} ק״מ`}
        </td>
        <td style={tdStyle}>
          {new Date(student.recordedAt).toLocaleString("he-IL")}
        </td>
      </tr>
      ))
    )}
          </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "14px 16px",
  fontSize: "18px",
  fontWeight: "700",
  color: "#1f2937",
};

const tdStyle = {
  padding: "16px",
  fontSize: "16px",
  color: "#374151",
};

const emptyCellStyle = {
  padding: "24px",
  textAlign: "center",
  color: "#6b7280",
  fontSize: "16px",
};

export default MapPage;