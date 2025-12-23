import Mongodb from "mongoose";

const urlSceema = new Mongodb.Schema({
  shortCode : {type:String},
  longurl : {type:String}
});

export const url = Mongodb.model("shorturl",urlSceema);