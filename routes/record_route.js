const express=require("express");
const router= express.Router();

const auth= require("../middleware/authMiddleware.js");
const role= require("../middleware/roleMiddleware.js");

const{createRecord, getRecords, deleteRecord,summary}= require("../controllers/recordController.js")

router.post("/",auth,role("admin"),createRecord);
router.get("/",auth,getRecords);
router.delete("/:id",auth,role("admin"),deleteRecord);
router.get("/summary",auth,summary);

module.exports=router;