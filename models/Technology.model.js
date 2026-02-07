
import mongoose from "mongoose";

export const techSchema = new mongoose.Schema({
  technologies : [{
    type : String,
    minlength : 3,
    maxlength : 50,
    required : false,
    trim : true,
    get : item => item.charAt(0).toUpperCase() + item.slice(1)
  }],
  integratedGraphics : {
    model : {
      type : String,
      minlength : 3,
      maxlength : 50,
      required : true,
      trim : true,
      get : item => item.charAt(0).toUpperCase() + item.slice(1)
    },
    baseFrequency : {
      type : Number,
      min : 0,
      max : 1000,
      required : false
    },
    maxFrequency : {
      type : Number,
      min : 1500,
      max : 3000,
      required : false
    }
  },
  unlockedMultiplier : {
    type : Boolean,
    default : false
  },
  pciExpress : {
    version : {
      type : String,
      minlength : 1,
      maxlength : 20,
      required : false,
      set : item => String(item).trim()
    },
    lanes : {
      type : Number,
      min : 3,
      max : 20,
      required : true
    }
  }
}, { _id : false })