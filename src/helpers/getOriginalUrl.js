import prisma from "@/src/db/connect";

const getOriginalUrl = async (short_code) => {
    // 
    try{
        const data = await prisma.shortenedUrl.findUnique({
            where: {
                shortCode: short_code,
            },
        })
        return data ? data.originalUrl : null;

    }catch(error){
        console.error("Error fetching original URL:", error);
        return null;
    }
    // Mock database of short codes and their corresponding original URLs

}

export default getOriginalUrl;