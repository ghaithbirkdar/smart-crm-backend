const router = require("express").Router();
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");
const controller = require("../controllers/dashboard.controller");

router.use(auth, role("admin"));

router.get("/stats", controller.getStats);

module.exports = router;