const express = require("express");
const router = express.Router();

const {
    addStudent,
    getAllData,
    getSingleData,
    updatedSingleStudentData,
    updateStudentDataByPatch,
    deleteSingleStudent
} = require("../controller/studentController");

router.post("/postData", addStudent);

router.get("/", getAllData)

router.get("/:id", getSingleData)

router.put("/:id", updatedSingleStudentData)

router.patch("/:id", updateStudentDataByPatch);

router.delete("/:id", deleteSingleStudent);

module.exports = router;