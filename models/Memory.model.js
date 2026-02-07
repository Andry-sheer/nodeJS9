import mongoose from "mongoose";

export const memorySchema = new mongoose.Schema(
  {
    type : [{
      type : String,
      lowercase : true,
      minlength : 3,
      maxlength : 20,
      get : item => item.toUpperCase(),
    }],
    maxFrequency : {
      DDR4 : {
        type : Number,
        min : 1000,
        max : 3200,
        get : ddr4 => `${ddr4} GGz`
      },
      DDR5 : {
        type : Number,
        min : 1000,
        max : 5600,
        get : ddr5 => `${ddr5} GGz`
      }
    },
    channels : {
      type : Number,
      min : 1,
      max : 8
    },
    maxCapacity : {
      type : String,
      minlength : 3,
      maxlength : 15,
      set : capacity => String(capacity).trim() + ' gb',
      get : capacity => capacity.toUpperCase()
    }
  },
  { _id: false },
);
