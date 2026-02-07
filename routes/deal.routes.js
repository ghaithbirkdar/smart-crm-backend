const router = require("express").Router();
const auth = require("../middlewares/auth");
const controller = require("../controllers/deal.controller");

const role = require("../middlewares/role");

router.use(auth, role("admin", "sales"));

router.post("/", controller.createDeal);
router.get("/", controller.getDeals);
router.get("/:id", controller.getDeal);
router.put("/:id", controller.updateDeal);
router.delete("/:id", controller.deleteDeal);

module.exports = router;