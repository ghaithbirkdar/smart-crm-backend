const router = require("express").Router();
const auth = require("../middlewares/auth");
const controller = require("../controllers/customer.controller");

const role = require("../middlewares/role");

router.use(auth, role("admin", "sales")); // Protect all routes

router.post("/", controller.createCustomer);
router.get("/", controller.getCustomers);
router.get("/:id", controller.getCustomer);
router.put("/:id", controller.updateCustomer);
router.delete("/:id", controller.deleteCustomer);

module.exports = router;