const mongoose = require("mongoose")
const EmployeeSchema = mongoose.Schema({

        name: {
            type: String,
            required: true
        },
        address: {
            type: String,
            required: true
        },
        Gender: {
            type: String,
            required: true
        },
        Salary: {
            type: String,
            required: true
        }
    })
    // module.exports = mongoose.model("doctor", doctorSchema)
module.exports = mongoose.model("Employee", EmployeeSchema);