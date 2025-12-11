const express = require("express");
const { createClient } = require("@supabase/supabase-js");
const cors = require("cors");
const dotenv = require( "dotenv");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- Supabase backend client using SECRET KEY ---
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// --- Auth middleware to verify user token ---
const verifyAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ error: "Missing Authorization header" });

    const token = authHeader.replace("Bearer ", "");

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user)
      return res.status(401).json({ error: "Invalid or expired token" });

    req.user = data.user;
    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).json({ error: "Server auth error" });
  }
};

// --- PUBLIC ROUTE ---
app.get("/", (req, res) => {
  res.json({ message: "Backend is running!" });
});

// --- PROTECTED ROUTE ---
app.get("/protected", verifyAuth, (req, res) => {
  res.json({
    message: `Hello ${req.user.email}, you accessed a protected route!`,
    user: req.user,
  });
});

// --- Start server ---
app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
