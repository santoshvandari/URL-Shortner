import prisma from "@/src/db/connect";
import { v7 as uuidv7 } from "uuid";

// Helper function to generate a random short string
const randomString = (length = 1) => {
    return Math.random().toString(36).substring(2, 2 + length);
};

// Function to generate a unique short code
const generateShortCode = async (prefix = "", len = 1) => {
    const newShortCode = prefix ? `${prefix}${randomString(len)}` : uuidv7().split("-").at(-1).slice(0, 5);

    const existing = await prisma.shortenedUrl.findUnique({
        where: { shortCode: newShortCode },
    });

    if (!existing) {
        return newShortCode;
    }

    return generateShortCode(prefix, len + 1);
};

// Function to create a new shortened URL entry
const createShortenedCode = async (originalUrl) => {
    const shortCode = await generateShortCode();

    const createdEntry = await prisma.shortenedUrl.create({
        data: {
            originalUrl,
            shortCode,
        },
    });
    if (!createdEntry) {
        throw new Error("Failed to create shortened URL entry");
    }
    return shortCode;
};

export default createShortenedCode;
