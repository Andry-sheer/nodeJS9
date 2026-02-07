
import mongoose from "mongoose";

export const coreSchema = new mongoose.Schema({
  total : {
    type : Number,
    min : 2,
    max : 20,
    get : item => `${String(item)} cores`
  }, 
  performance : {
    type : Number,
    min : 1,
    max : 9,
  },
  efficient : {
    type : Number,
    min : 2,
    max : 12,
  }, 
  threads : {
    type : Number,
    min : 4,
    max : 28,
    get : item => `${String(item)} threads`
  },
  frequency : {
    base : {
      type : Number,
      min : 1,
      max : 4,
      get : item => String(item) + ' GGz'
    },
    turbo : {
      type : Number,
      min : 5,
      max : 6,
      get : item => String(item) + ' GGz'
    }
  },
  cache : {
    l2 : {
      type: Number,
      min: 1,
      max: 32,
      get: item => {
        if (!item) return item;
        const string = String(item) + ' mb';
        return string.toUpperCase();
      }
    },
    l3 : {
      type: Number,
      minlength: 64,
      maxlength: 256,
      get: item => {
        if (!item) return item;
        const string = String(item) + ' mb';
        return string.toUpperCase();
      }
    },
  },
  tdp : {
    base : {
      type : Number,
      min : 1,
      max : 150,
    },
    max : {
      type : Number,
      min : 150,
      max : 300,
    }
  }
}, {
  _id : false
})