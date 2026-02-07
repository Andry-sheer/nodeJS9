import mongoose from "mongoose";
import { normalize, firstLetterUtils } from "../utils/normalize.utils.js";
import { memorySchema } from "./Memory.model.js";
import { coreSchema } from "./Core.model.js";
import { techSchema } from "./Technology.model.js";
import { clientSchema } from "./ClientInfo.model.js";



const mainSchema = new mongoose.Schema({
  id : {
    type : String,
    lowercase : true,
    trim : true,
    minlength : [5, "id must be bigger than 5 chars or equals"],
    maxlength : [30, "id must be lower than 30 chars or equals"],
    required : true
  },
  type : {
    type : String,
    lowercase : true,
    trim : true,
    minlength : [3, "processor must be bigger than 3 chars or equals"],
    maxlength : [30, "processor must be lower than 30 chars or equals"],
    required : true
  },
  brand : {
    type : String,
    minlength : [3, "processor must be bigger than 3 chars or equals"],
    maxlength : [30, "processor must be lower than 30 chars or equals"],
    required : false,
    set : normalize,
    get : firstLetterUtils,
    default : "unknown brand",
  },
  model : {
    type : String,
    minlength : [3, "model must be bigger than 3 chars or equals"],
    maxlength : [30, "model must be lower than 30 chars or equals"],
    required : false,
    set : normalize,
    get : firstLetterUtils,
    default : "unknown model",
  },
  series : {
    type : String,
    minlength : [3, "series must be bigger than 3 chars or equals"],
    maxlength : [20, "series must be lower than 30 chars or equals"],
    required : false,
    get : firstLetterUtils,
    default : "unknown series",
  },
  generation : {
    type : String,
    minlength : [3, "generation must be bigger than 3 chars or equals"],
    maxlength : [20, "generation must be lower than 20 chars or equals"],
    required : false,
    trim : true,
    default : "unknown generation",
  },
  socket : {
    type : String,
    minlength : [3, "socket must be bigger than 3 chars or equals"],
    maxlength : [15, "socket must be lower than 15 chars or equals"],
    required : true,
    trim : true,
    set : item => item.toLowerCase(),
    get : item => item.toUpperCase(),
    default : "unknown socket",
  },
  architecture : {
    type : String,
    minlength : [3, "architecture must be bigger than 3 chars or equals"],
    maxlength : [60, "architecture must be lower than 60 chars or equals"],
    required : false,
    trim : true,
    set : normalize,
    get : firstLetterUtils,
    default : "unknown architecture",
  },

//? ====== inc. =================================>

  cores : {
    type : coreSchema,
    required : true,
  },

  memorySupport : {
    type : memorySchema,
    required : true
  },

  technology : {
    type : techSchema,
    required : true
  },

  clientInfo : {
    type : clientSchema,
    required : true
  }

}, {
  timestamps : true,
  optimisticConcurrency : true
})

export const MainModel = mongoose.model('Homework', mainSchema)