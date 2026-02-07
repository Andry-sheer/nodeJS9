import mongoose from "mongoose";


export const connectMDB = async (connectTicket) => {
  try {
    const connection = await mongoose.connect(connectTicket);
    console.log("💫 connection to MDB success");
  } catch (error) {
    console.log("💥 filed to connection to MDB");
    process.exit(1);
  }
};

mongoose.connection.on("connected", () => {
  console.log("🟢 Mongoose connected to MongoDB");
});

mongoose.connection.on("error", (err) => {
  console.log("🔴 Mongoose connected error: ", err.message);
});

mongoose.connection.on("disconnected", (err) => {
  console.log("🔵 Mongoose disconnected from Mongo");
});

export const shutdownMDB = async () => {
  console.log("💢 disconnect from MDB");
  await mongoose.connection.close();
  process.exit(0);
};

process.on("SIGINT", async ()=> {
  console.log("💢 disconnect from MDB with Ctrl + C");
  await mongoose.connection.close();
  process.exit(0);
});
