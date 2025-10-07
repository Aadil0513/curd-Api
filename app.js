import express from "express";
import fs from "fs";
import cors from "cors";
import { json } from "stream/consumers";

import { v4 as uuidv4 } from "uuid";

const app = express();
const port = 5000;
app.use(cors());

//  bodu parse

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("your reqest has been recevied");
});

// user create
app.post("/createuser", (req, res) => {
  const existFile = fs.existsSync("user.txt");
  console.log("existFile", existFile);

  const body = req.body;

  if (existFile) {
    // second user

    const usersData = JSON.parse(fs.readFileSync("user.txt", "utf-8"));
    console.log("userData", usersData);

    usersData.push({ ...body, id: uuidv4() });
    fs.writeFileSync("user.txt", JSON.stringify(usersData));
    console.log("second user", usersData);
    res.json("second user created");
  } else {
    //   first user
    const tempArr = [];
    tempArr.push({ ...body, id: uuidv4() });
    fs.writeFileSync("user.txt", JSON.stringify(tempArr));
    console.log("First user", tempArr);
    res.json("first user created");
  }

  // console.log("req" , req.body)
  // res.send("user created..!")

  // console.log("arry" , tempArr)
  // fs.writeFileSync("user.txt" , JSON.stringify(tempArr))
});

// get user data
app.get("/getuser" , (req , res)=>{
    const userData = JSON.parse(fs.readFileSync("user.txt" , "utf-8"))
    console.log("userData" , userData)
    res.json({userData})

})

// update user data
// app.put("/userUpdate/:id", (req, res) => {
//   const userId = req.params.id;
//   //   console.log("User ID:", userId);
//   const body = req.body;
//   console.log("body", body);

//   // get all users
//   const allUserData = JSON.parse(fs.readFileSync("user.txt", "utf-8"));

//   // console.log("all user data " , allUserData)

//   const updateData = allUserData.map((obj) => {
//     //   console.log(obj.id)

//     if (userId == obj.id) {
//       const updateObj = {
//         ...obj,
//         ...body,
//       };

//       //   console.log("updated obj " , updateObj)
//       return updateObj;
//     } else {
//       return obj;
//     }
//   });

//   console.log("updateData", updateData);
//   fs.writeFileSync("user.txt", JSON.stringify(updateData));
//   res.send({
//     message: "user updated",
//   });
// });

// delete user data or user obj

app.delete("/deleteUser/:id", (req, res) => {
  const userId = req.params.id;
  // console.log("user id" , userId)

  const allUserData = JSON.parse(fs.readFileSync("user.txt", "utf-8"));
//   console.log("all user data ", allUserData);

  const findIndx = allUserData.findIndex((obj) => {
    if (obj.id == userId) {
      return obj;
    }
  });

  console.log("index", findIndx);
  if (findIndx == -1) {
    console.log("user is not found");
  }

  allUserData.splice(findIndx, 1)
fs.writeFileSync("user.txt" , JSON.stringify(allUserData))

console.log("allUserData" , allUserData)
  res.json("user delete");
});

app.listen(port, () =>
  console.log(`server is running on http://localhost:${port}`)
);
