const express = require("express")
    // const bukaanSchema = require("./modulew")
const mongoose = require("mongoose")
const Employeemodel = require("./modole")

const cors = require("cors")


mongoose.connect("mongodb://localhost:27017/Employee").then(() => console.log("succesed....."))
const app = express()
app.use(express.json())

app.use(cors())
app.post("/create/Employee", async(req, res) => {
    const newData = new Employeemodel(req.body)
    const SaveData = await newData.save()
    if (SaveData) {
        res.send(SaveData)
    }

})
app.get("/Read/Employee", async(req, res) => {
    const getData = await Employeemodel.find()
    if (getData) {
        res.send(getData)
    }
})
app.listen(3000, () => console.log("server is running"))