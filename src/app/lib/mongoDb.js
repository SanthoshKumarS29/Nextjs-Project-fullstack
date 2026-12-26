import moongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbUrl = process.env.MONGODB_URI;

if (!dbUrl) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function connectToDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if(!cached.promise) {
        cached.promise = moongoose.connect(dbUrl).then((mongoose) => {
            return mongoose;
        })
    }

    cached.conn = await cached.promise;

    return cached.conn;
}