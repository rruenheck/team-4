import express from "express";
import auth from "./routes/auth.js";
import accountRoutes from "./routes/account.js";
import session from "express-session";
import { connectToMongoDB } from "./db.js";
import healthRoutes from "./routes/health.js";
import gameRoutes from "./routes/game.js";

await connectToMongoDB();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60, // One hour
    },
  }),
);

app.get("/favicon.ico", (req, res) => res.status(204).end());

app.use(healthRoutes);
app.use(auth);
app.use(accountRoutes);
app.use(gameRoutes);

app.set("view engine", "ejs");
app.set("views", "views");

const PORT = 3000;

app.get("/", (req, res) => {
  res.redirect("/home");
});
app.get("/home", (req, res) => {
  res.render("home", { title: "Home" });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  const status = err.status || 500;
  const message = status >= 500 ? "Internal server error" : err.message;
  if (req.get("HX-Request")) {
    return res
      .status(status)
      .render("partials/register-message", { user: null, error: message });
  }
  return res.status(status).json({
    error: message,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
