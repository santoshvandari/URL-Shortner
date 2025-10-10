import prisma from "@/src/db/connect";

const getOriginalUrl = async (short_code) => {
    // 
    const data = await prisma.shortenedUrl.findUnique({
        where: {
            shortCode: short_code,
        },
    })
    // Mock database of short codes and their corresponding original URLs

    return data ? data.originalUrl : null;
}

export default getOriginalUrl;