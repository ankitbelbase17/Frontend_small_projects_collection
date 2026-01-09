const express = require("express");
const router = express.Router();
const {
  handleGenerateNewShortURL,
  handleGetAnalytics,
  handleDeleteById,
  
} = require("../Controllers/url");

router.post("/", handleGenerateNewShortURL);

router.get("/analytics/:shortId", handleGetAnalytics);
router.post("/delete/:shortId", handleDeleteById);
// router.get("/delete/:shortId" , handleDeleteById);
module.exports = router;
