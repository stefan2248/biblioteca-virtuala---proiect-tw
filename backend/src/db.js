import mysql from "mysql2/promise";

// Pool-ul refoloseste conexiunile pentru cererile catre baza de date.
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "biblioteca",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "biblioteca_virtuala",
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
});
