
const router = require("express").Router();
const adminController = require("../controllers/adminController");
const authMiddleware = require("../middlewares/authMiddleware");


router.get("/companies", authMiddleware.admin, adminController.showCompanies);
router.get("/technologies", authMiddleware.admin, adminController.showTechnologies);
router.get("/jobs", authMiddleware.admin, adminController.showJobs);

router.post("/companies/add", authMiddleware.admin, adminController.createCompany);
router.post("/technologies/add", authMiddleware.admin, adminController.createTechnology);
router.post("/jobs/add", authMiddleware.admin, adminController.createJob);

router.get("/technologies/delete/:id", authMiddleware.admin, adminController.deleteTechnology);
router.get("/companies/delete/:id", authMiddleware.admin, adminController.deleteCompany);
router.get("/jobs/delete/:id", authMiddleware.admin, adminController.deleteJob);

module.exports = router;