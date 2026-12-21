const studentSchema = require("../models/studentSchema");
const mongoose = require("mongoose");



const addStudent = async (req, res) => {

    try {
        const { name, email, age, course, city } = req.body;

        if (!name || !email || age == null || !course || !city) {
            return res.status(400).json({
                success: false,
                message: "All fields are requires"
            })
        }

        // const existingStudent = await Student.findOne({ email: email });

        // if (existingStudent) {
        //     return res.status(409).json({
        //         success: false,
        //         message: "Email already exists"
        //     });
        // }

        const newStudent = await studentSchema.create({
            name,
            email,
            age,
            course,
            city
        });

        res.status(201).json({
            success: true,
            message: "Successfully Student Data created",
            data: newStudent
        })
    }
    catch (err) {
        console.log(err.message);
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}


const getAllData = async (req, res) => {

    try {
        const getData = await studentSchema.find();   // find() method hamesha array return karta hai.

        res.status(200).json({
            success: true,
            Student_Data: getData
        })
    } catch (err) {
        console.log(err.message);
        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }

}


const getSingleData = async (req, res) => {

    try {

        const { id } = req.params;

        console.log(id);

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Student Id"
            })
        }

        // const getSingleData = await studentSchema.findById(id);             // ID se document find karta hai, return me ye Single object ya null
        const getSingleData = await studentSchema.findOne({ _id: id })           // Condition ke basis par document find karta hai, return me ye Single object ya null.


        if (!getSingleData) {
            return res.status(404).json({
                success: false,
                message: "Data Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student Data Found",
            StudentData: getSingleData
        });
    }
    catch (err) {
        console.log(err.message)

        return res.status(500).json({
            success: false,
            message: "Internal Error",

        })
    }
}


const updatedSingleStudentData = async (req, res) => {

    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Student Id"
            })
        }

        const { name, email, course, age, city } = req.body;

        if (!name || !email || !course || age == null || !city) {
            return res.status(400).json({
                success: false,
                message: "All Data are required"
            })
        };

        const updateData = await studentSchema.findByIdAndUpdate(
            id,
            { name, email, course, age, city },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );
        if (!updateData) {
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Student Data Update Successfully",
            data: updateData
        })
    }
    catch (err) {
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }
}

const updateStudentDataByPatch = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Student Id"
            })
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide one field to update"
            })
        }

        const updataData = await studentSchema.findByIdAndUpdate(
            id,
            { $set: req.body },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );
        if (!updataData) {
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Update Data successfully",
            StudentData: updataData
        })
    }
    catch (err) {
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }

}

const deleteSingleStudent = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Student Id"
            })
        }

        const deleteStudent = await studentSchema.findByIdAndDelete(id);

        if (!deleteStudent) {
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Student Deleted",
            data: deleteStudent
        })
    }
    catch (err) {
        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: "Internal Error"
        })
    }

}

const searchStudentByName = async (req, res) => {
    try {
        const { name } = req.query;

        if(!name || !name.trim()){
            return res.status(400).json({
                success: false,
                message: "Please provide student name"
            });
        }

        const students = await studentSchema.find({
            name: {
                $regex: name.trim(),
                $options: "i"
            }
        });

        if (students.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No Student Found"
            })
        }
        res.status(200).json({
            success: true,
            message: "Students Found Successfully",
            data: students
        })
    } catch (err) {
        console.log(err.message);
        res.status(500).json({
            success: false,
            message: "Internal Error"
        });
    }
}


const filterStudentByCity = async (req, res) => {
    try{
        const {city} = req.query;
        if(!city || !city.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide city"
            });
        }

        const students = await studentSchema.find({
            city: {
                $regex:`^${city.trim()}$`,
                $options: "i"
            }
        });

        if(students.length === 0){
            return res.status(404).json({
                success: false,
                message: "Student Not Found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Students Found Successfully",
            totalStudent: students.length,
            data: students
        })

    } catch(err){
        console.log(err.message);
        
        res.status(500).json({
            success: false,
            message: "Internal Error"
        });
    }
}

module.exports = {
    addStudent,
    getAllData,
    getSingleData,
    updatedSingleStudentData,
    updateStudentDataByPatch,
    deleteSingleStudent,
    searchStudentByName,
    filterStudentByCity
};
