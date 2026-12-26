
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";


const secretKey = process.env.AUTH_SECRET;

if (!secretKey) {
  throw new Error("Please define the AUTH_SECRET environment variable inside .env");
}

// new means in built object.

const secret = new TextEncoder().encode(secretKey);

const COOKIE_NAME = "admin_session";

// create a admin session token
export async function createAdminSession(adminId) {
    const token = await new SignJWT({ adminId: adminId.toString(), role: "admin" })
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setIssuedAt()
        .setExpirationTime("1d")
        .sign(secret);

    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 1 day in seconds
    })
}

// verify admin session token
export async function verifyAdminSession() {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) {
        return null;
    }

    try{
        const { payload } = await jwtVerify(token, secret,{
            algorithms: ["HS256"],
        });
        if(payload.role !== "admin" || !payload.adminId){
            return null;
        }
        return{
            adminId: payload.adminId,
            role: payload.role,
        }
    } catch  {
        return null;
    }
}

export async function clearAdminSession() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME)
}