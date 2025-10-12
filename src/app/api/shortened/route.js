import { NextResponse } from "next/server";
import createShortenedCode from "@/src/helpers/createShortenedCode";


export async function POST(request) {
    const data = await request.json();
    console.log(data.originalUrl);
    if (!data.originalUrl) {
        return NextResponse.json({ error: "Original URL is required" }, { status: 400 });
    }
    // check the validity of the URL
    try {
        new URL(data.originalUrl);
    } catch (error) {
        return NextResponse.json({ error: "Invalid URL format" }, { status: 400 });
    }
    try {
        const shortCode = await createShortenedCode(data.originalUrl);
        if (!shortCode) {
            return NextResponse.json({ error: "Failed to create shortened URL" }, { status: 500 });
        }
        return NextResponse.json({ message: "URL shortened successfully", shortCode: shortCode }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
