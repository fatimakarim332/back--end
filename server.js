import express from "express";
const app = express()
const port = 3000

// app.get('/', (req, res) => {
// console.log("hello")

// })

app.get (`/allStudents/:id`, (req,res)=>{
let stdid= req.params.id
console.log(` student id is ${stdid}`);
  } )

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})