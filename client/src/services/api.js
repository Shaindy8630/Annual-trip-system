const BASE_URL = "http://localhost:3000";

export async function loginByIdentityNumber(identityNumber) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      identityNumber: identityNumber,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
}
export async function getStudents() {
  const response = await fetch("http://localhost:3000/users/students");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}

export async function getTeachers() {
  const response = await fetch("http://localhost:3000/users/teachers");
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
}
export async function createTeacher(user) {
  const response = await fetch("http://localhost:3000/users/teachers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "שגיאה ביצירת מורה");
  }

  return data;
}

export async function createStudent(user) {
  const response = await fetch("http://localhost:3000/users/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "שגיאה ביצירת תלמידה");
  }

  return data;
}

export async function getUserByIdentityNumber(identityNumber) {
  const response = await fetch(
    `http://localhost:3000/users/identity/${encodeURIComponent(identityNumber)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "שגיאה בחיפוש משתמש");
  }

  return data;
}

export async function getStudentsByClass(className) {
  const response = await fetch(
    `http://localhost:3000/users/students/class/${encodeURIComponent(className)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "שגיאה בשליפת תלמידות");
  }

  return data;
}
export async function getStudentLocations() {
  const response = await fetch("http://localhost:3000/api/locations/students");

  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }

  return response.json();
}
export async function getClassDistanceStatus(teacherId) {
  const response = await fetch(
    `http://localhost:3000/api/locations/class-distance/${teacherId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch class distance status");
  }

  return response.json();
}