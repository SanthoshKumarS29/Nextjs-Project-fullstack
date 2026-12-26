import { connectToDB } from "./mongoDb.js";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";


export async function createAdmin() {
    await connectToDB();

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
        console.log("Admin already exists");
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Admin.create({ email, password: hashedPassword });

    console.log("Admin created successfully");
}