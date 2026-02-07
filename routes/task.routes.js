const router = require("express").Router();
const auth = require("../middlewares/auth");
const controller = require("../controllers/task.controller");

const role = require("../middlewares/role");

router.use(auth, role("admin", "support"));

router.post("/", controller.createTask);
router.get("/", controller.getTasks);
router.get("/:id", controller.getTask);
router.put("/:id", controller.updateTask);
router.delete("/:id", controller.deleteTask);

module.exports = router;