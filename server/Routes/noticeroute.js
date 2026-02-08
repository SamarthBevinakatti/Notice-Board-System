const express = require("express");
const router = express.Router();
const {
  addNotice,
  getAllNotices,
  getImportantNotices,
  updateNotice,
  deleteNotice, getDepartmentNotices
} = require("../Controllers/noticecontroller");

router.post("/add", addNotice);
router.get("/get", getAllNotices);
router.get("/important", getImportantNotices);
router.put("/edit/:id", updateNotice);
router.delete("/delete/:id", deleteNotice);
router.get("/department/:department", getDepartmentNotices);


module.exports = router;
