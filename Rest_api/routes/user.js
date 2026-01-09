const express = require("express");
const {handleGetAllUsers , handlegetUsersById, handleCreateUser} = require("../controller/user");



const router = express.Router();


router.route("/").get( handleGetAllUsers).post( handleCreateUser)

router.get("/:id" , handlegetUsersById)

  module.exports = router;