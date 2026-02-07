const router = require("express").Router();
const auth = require("../middlewares/auth");
const role = require("../middlewares/role");
const controller = require("../controllers/user.controller");

router.use(auth);
router.use(role("admin"));

router.get("/", controller.getUsers);
router.put("/:id/role", controller.updateUserRole);
router.delete("/:id", controller.deleteUser);

module.exports = router;