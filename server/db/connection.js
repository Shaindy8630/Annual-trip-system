const sql=require("mssql");

const config = {
    user: 'tripuser', 
    password: '12345', 
    server: "localhost",
    database: 'TripProjectDb',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log("Connected to MSSQL");
  } catch (error) {
    console.log("Database Connection Failed!", error.message);
  }
};

module.exports = {
  sql,
  connectDB
};