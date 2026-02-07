
import mongoose from "mongoose";

export const clientSchema = new mongoose.Schema({
  recommendedUsage : [{
    type : String,
    minlength : 3,
    maxlength : 50,
    required : false,
    trim : true,
    lowercase : true,
    get : item => item.charAt(0).toUpperCase() + item.slice(1)
  }],
  coolerIncluded : {
    type : Boolean,
    default : false
  },
  dimensions : {
    package : {
      type : String,
      lowercase : true,
      trim : true,
      minlength : 0,
      maxlength : 50,
      required : false,
      default : 'unknown dimensions'
    }
  },
  warranty : {
    period : {
      type : Number,
      min : 1,
      max : 72,
      // set : item => item * 12,
      get : item => `${item.toString()} months`
    },
    manufacturer : {
      type : String,
      trim : true,
      minlength : 0,
      maxlength : 50,
      required : false,
      lowercase : true,
      get : item => item.charAt(0).toUpperCase() + item.slice(1),
      default : "unknown manufacturer"
    }
  },
  price : {
    currency : {
      type : String,
      minlength : 2,
      maxlength : 20,
      trim : true,
      lowercase : true,
      required : true,
      get : item => item.toUpperCase()
    },
    value : {
      type : Number,
      min: 0,
      max : 500000,
      required : true,
      default : 0
    }
  },
  availability : {
    type : String,
    required : true,
    enum : {
      values : ['in_stock', 'out_stock'],
      message : `{VALUE} is not valid of availability`
    }
  },
  rating : {
    type : Number,
    min: 0,
    max : 5,
    required : false,
    default : 0
  },
  reviewsCount : {
    type : Number,
    min: 0,
    max : 5000,
    required : false,
    default : 0
  }
}, {
  _id : false
})