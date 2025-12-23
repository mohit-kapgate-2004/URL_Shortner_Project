import express from 'express';
import Mongodb from 'mongoose';
import { shorturl ,originalurl } from './Controllers/user.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
Mongodb.connect(process.env.MongoDbUrl,{dbName:"URL_Shortner_Project1"
}).then(()=>{
  console.log("MongoDb is connected successfully " );
}).catch((err)=>{
  console.log("MongoDb connection err",err);
});



app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
   res.render("index.ejs",{shorturl:null});
});

app.post('/short',shorturl);

app.get("/:shortCode",originalurl);


const port = 8080;
app.listen(port,()=>{
    console.log(`server is listening on port${port}`);
});