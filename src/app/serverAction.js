import createShortenedCode from "@/src/helpers/createShortenedCode";


const createShortCode = async (originalurl) => {
    if (!originalurl) return null;

    const shortCode = await createShortenedCode(shortCode, originalurl);
    response = {
        shortCode: shortCode,
        originalurl: originalurl
    }
    return { response };
}

export { createShortCode };