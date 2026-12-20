const express = require("express");
const router = express.Router();

const {
    addStudent,
    getAllData,
    getSingleData,
    updatedSingleStudentData,
    updateStudentDataByPatch,
    deleteSingleStudent,
    searchStudentByName
} = require("../controller/studentController");

router.post("/postData", addStudent);

router.get("/", getAllData)

router.get("/search", searchStudentByName);              // special route ko phle rakhte h or uske bad dynamic route ate h special route ex >> "/search", dynamic route ex >> "/:id"

router.get("/:id", getSingleData)

router.put("/:id", updatedSingleStudentData)

router.patch("/:id", updateStudentDataByPatch);

router.delete("/:id", deleteSingleStudent);


module.exports = router;