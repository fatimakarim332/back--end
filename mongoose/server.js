import express from "express"
import mongoose, { model, Schema } from "mongoose"
import "dotenv/config";


const app = express()
const port = 3000
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error);
  });



// Schema


const staffSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    foler: String,
    salary: Number
  }
)

// model 

const staffModel = mongoose.model("staff", staffSchema)

app.post('/createStaff', async (req, res) => {
  const staff = await staffModel.create(req.body)
  res.json(staff)
})



// get

app.get('/students', async (req, res) => {
  const staff = await staffModel.find()
  res.json(staff)
})

app.get('/findStudents/:id', async (req, res) => {
  let id = req.params.id
  const staff = await staffModel.findById(id);
  res.json(staff)
})
// put
app.put('/updateStudent/:id', async (req, res) => {
  const staff = await staffModel.findByIdAndUpdate(

    req.params.id,
    req.body
  );
  res.json(staff);
})

// delete

app.delete('/deleteStudent/:id', async (req, res) => {
  const staff = await staffModel.findByIdAndDelete(
    req.params.id
  )
  res.json(staff)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})