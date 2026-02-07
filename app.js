
import { connectMDB, shutdownMDB } from "./database/config.database.js";
import { MainModel } from "./models/Main.model.js";
import dotenv from "dotenv";
dotenv.config();


const connectTicket = process.env.DB_URI || "mongodb://localhost:27017/test";

await connectMDB(connectTicket)


const createDocument = async () => {
  const modelPC = await MainModel.create({
      id: "cpu-intel-i7-14700k",
      type: "processor",
      brand: "Intel",
      model: "Core i7-14700K",
      series: "core i7",
      generation: "14th Gen",
      socket: "LGA1700",
      architecture: "Raptor Lake Refresh",
      cores : {
        total : 20,
        performance : 8,
        efficient : 12,
        threads : 28,
        frequency : {
          base : 3.4,
          turbo : 5.6
        },
        cache : {
          l2 : 28,
          l3 : 33
        },
        tdp : {
          base : 125,
          max : 253
        }
      },
      memorySupport : {
        type : [ "ddr4", "ddr5"],
        maxFrequency : {
          DDR4 : 3200,
          DDR5 : 5600
        },
        channels : 2,
        maxCapacity : 192
      },
      technology : {
        integratedGraphics : {
          model : "intel UHD Graphics 770",
          baseFrequency : 300,
          maxFrequency : 1600
        },
        technologies : [ 
          "Intel Turbo Boost Max 3.0", 
          "Intel Hyper-Threading", 
          "Intel VT-x", 
          "Intel VT-d", 
          "Intel AES-NI" 
        ],
        unlockedMultiplier : true,
        pciExpress : {
          version : 5,
          lanes : 20
        },
      },
      clientInfo : {
        coolerIncluded : false,
        recommendedUsage : [
          "gaming",
          "workstation",
          "streaming"
        ],
        dimensions : {
          package : "45 x 37.5 mm"
        },
        warranty : {
          period : 36,
          manufacturer : "intel"
        },
        price : {
          currency : "uah",
          value : 18999
        },
        availability : 'in_stock',
        rating : 4.8,
        reviewsCount : 126
      }
  });
  console.log(modelPC);
}

export const findDocument = async () => {
  const model = await MainModel.findOne({ id : "cpu-intel-i7-14700k"});
  console.log('==================== FIND-ONE DOCUMENT ====================');
  console.log(model);

  console.log('========================= FIND-ONE (GET) OBJECT =============================');
  console.log(JSON.stringify(model.toObject({ getters: true }), null, 2));
}


await createDocument();

// await findDocument();

await shutdownMDB();