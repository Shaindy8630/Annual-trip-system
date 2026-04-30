const teacher = {
  identityNumber: "123456789",
  latitude: 31.78,
  longitude: 35.23,
};

function randomOffset() {
  return (Math.random() - 0.5) * 0.04;
}

async function getAllStudents() {
  const response = await fetch("http://localhost:3000/users/students");
  const data = await response.json();

  return data.data;
}

async function sendLocation(user) {
  const baseLatitude = user.latitude ?? 31.7785;
  const baseLongitude = user.longitude ?? 35.2356;
  const body = {
    identityNumber: user.IdentityNumber || user.identityNumber,
    latitude: baseLatitude + randomOffset(),
    longitude: baseLongitude + randomOffset(),
    recordedAt: new Date().toISOString(),
  };
  console.log("sending location:", body);

  try {
    const response = await fetch("http://localhost:3000/api/locations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    console.log("sent:", body.identityNumber, data);
  } catch (error) {
    console.error("send failed:", body.identityNumber, error.message);
  }
}

async function sendAllLocations() {
  const students = await getAllStudents();

  await sendLocation(teacher);

  for (const student of students) {
    await sendLocation(student);
  }
}

sendAllLocations();
setInterval(sendAllLocations, 60000);