import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.render("index"); // index.ejs
});

// Define user-related routes here
router.post('/register', (req, res) => {
  res.render('register', { title: 'Register' });
});

router.get("/", (req, res) => res.render("index"));
router.get("/profile", (req, res) => res.render("profile"));
router.get("/dashboard", (req, res) => res.render("dashboard"));
router.get("/about", (req, res) => res.render("about"));
router.get("/contact", (req, res) => res.render("contact"));

export default router;