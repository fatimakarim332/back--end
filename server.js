// import express from "express";
// const app = express()
// const port = 3000

// // app.get('/', (req, res) => {
// // console.log("hello")

// // })

// app.get (`/allStudents/:id`, (req,res)=>{
// let stdid= req.params.id
// console.log(` student id is ${stdid}`);
//   } )

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

















// import express from"express"
// const app = express()
// const port = 3000

// // app.get('/', (req, res) => {
// // res.send("hello")
// // })

// // app.get('/allStudents/:id', (req, res) => {
// // let stdid =req.params.id
// // console.log(`students id is ${stdid}`);
// // })




// // array in object

// let student =[{  
//   name :"ali",
//   id :0,
//   class:2,
//   course :"web devolpnment"
// },
// {
//  name :"fatima",
//   id :1,
//   class:3,
//   course :"web devolpnment"
// }
  
// ]
// app.get ('/allstudent/:id',(req,res)=>{
// let id = req.params.id
// for (let i= 0; i<student.length ;i++){
//    let myid=student[i].id;
//    if ( id ==myid){
// //  res.send("sucessfull")
// res.json(student[i])
    
//    }else{
//     // res.send("not sucess")
//     res.json(id)

//    }
  
// }
// })






// // let obj ={
// //   name :"fatima",
// //   age:"22",
// //   course:"web devolpnment",
// // }

// // app.get('/allabout',(req,res)=>{
// // let stdid =req.params
// // res.send(obj)
// // })



// // app.get('/allabout/:name',(req,res)=>{
// // let stdid =req.params.name
// // res.send(`my name is${stdid}`)
// // })


// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })





















import express from"express"
const app = express()
const port = 3000
app.use(express.json())


let student =[{  
  name :"ali",
  id :0,
  class:2,
  course :"css"
},
{
 name :"fatima",
  id :1,
  class:1,
  course :"html"
},


{
 name :"ayesha",
  id :2,
  class:1,
  course :"node .js"
},
{
 name :"ali",
  id :3,
  class:6,
  course :"express.js"
}
]











// put

app.put (`/updateStudent/:id`,(req,res)=>{
let paramsId= Number(req.params.id)

let std =student .find (function (s) {
return s.id === paramsId
})
std.id= req.body.id
std.name= req.body.name
std.class= req.body.class
std.course= req.body.course
 res.json(student)
})


// patch
app.patch (`/newStudent/:id`,(req,res)=>{
let paramsId= Number(req.params.id)

let std =student .find (function (s) {
return s.id === paramsId
})
Object.assign(std  ,req.body)
 res.json(student)
})





// get

app.get (`/students/:id`,function (req,res) {
  res.json(student)
} )


app.get (`/students/:id`,(req,res)=>{
let paramsId =Number(req.params.id)
let std =student.find (function (s) {
  return s.id === paramsId
})
return res.json(std)
})

// post

app.post (`/createStudents`,()=>{
  student.push (req.body)
  res.json(student)
})




// delete

app.delete(`/deleteStudents/:id`,(req,res)=>{
let paramsId= Number(req.params.id)
student=student.filter(function (s) {
  return s.id !==paramsId
})
res.json(student)
})








app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
