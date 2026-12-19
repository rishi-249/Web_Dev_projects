const mongoose = require("mongoose");

async function connectToDb(){
    try{
        await mongoose.connect(`mongodb://localhost:27017/MyStudents`);
        console.log("DataBase connect ho gya....");
    }catch(err){
        console.log(err.message);
    }
}

module.exports = connectToDb;