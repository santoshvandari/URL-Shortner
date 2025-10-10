import React from 'react'
import { redirect } from 'next/navigation';
import URLNotFound from '@/src/components/URLNotFound/URLNotFound';
import getOriginalUrl from "@/src/helpers/getOriginalUrl";

async function page(params) {
    const { short_code } = params;
    console.log(short_code);
    

    // Here you would typically look up the original URL using the short_code
    // const originalUrl = getOriginalUrl(short_code);
    const originalUrl = await getOriginalUrl(short_code);

    if (originalUrl) {
        redirect(originalUrl);
    } else {
        return <URLNotFound />;
    }
}

export default page
