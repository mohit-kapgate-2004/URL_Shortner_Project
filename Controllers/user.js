import {url} from '../Models/Url.js';
import shortid  from 'shortid';

export const shorturl = async(req,res)=>{

      const longurl = req.body.longurl;
      const shortCode = shortid.generate();

      const shorturl = `http://localhost:8080/${shortCode}`;

      const newurl = new url({shortCode,longurl});
      await newurl.save();
      res.render("index.ejs",{shorturl});
}

export const originalurl = async(req,res)=>{
     const shortCode = req.params.shortCode;
    
     const originalurl = await url.findOne({shortCode});
     console.log(originalurl);
   //  const original = originalurl.longurl;
     if(originalurl){
      res.redirect(originalurl.longurl);
    }else{
      res.json("invalid shortCode");
    }
    // res.redirecct(originalurl.longurl);
    // res.render("index.ejs",{original});
};