const express = require("express");
const router = express.Router();

const { register, 
       login ,
       getAllUsers,
       getAllUsersbyId,
       deleteUser,
       updateUser,

       
} = require("../controller/user.Controller.js");

router.post("/register", register);
router.post("/login", login);
router.get("/",getAllUsers);
router.get("/:id", getAllUsersbyId);
router.delete("/:id" , deleteUser);
router.put("/:id" , updateUser);
module.exports = router;