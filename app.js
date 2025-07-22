
// const express = require('express');
// const mongoose = require("mongoose");
// const cors = require("cors");

// const routes = require('./Routes/index');

// const app = express();

// app.use(express.json());
// app.use(cors());

// const port = 5400;


// // CORS issue will be solved // manual cors issue fixing
// // app.use((req, res, next) => {
// //     res.setHeader('Access-Control-Allow-Origin', '*'); // http://localhost:3000
// //     res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
// //     res.setHeader('Access-Control-Allow-Header', 'Content-Type, Authorization');
// //     next();
// // });
// // 
// //npm i cors
// app.use('/', routes);

// mongoose
//   .connect("mongodb://localhost:27017/local")
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.log(err));

// app.listen(port, () => {
//     console.log(`Server is running on ${port}`);
// });






// // app.use("/auth", authRoutes);

// // app.listen(5400, () => console.log("Server running on port 5400"));

 
const express =require('express');
const mongoose = require('mongoose');

const routes = require('./Routes/index');

const app = express();
// require('dotenv').config();

const port=5400;


//CORS issue will be solved  // Manual CORS Issue fixing
app.use((req, res, next)=>{
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Header','Content-Type, Authorization');
    next();
}); 

mongoose.connect('mongodb://127.0.0.1:27017', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected Successfully'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

//npm i cors
app.use('/',routes);

app.listen(port,()=>{
    console.log(`Server is running on ${port}`);
});