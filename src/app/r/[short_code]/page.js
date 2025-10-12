import React from 'react'
import { redirect } from 'next/navigation';
import { notFound } from 'next/navigation';
import getOriginalUrl from "@/src/helpers/getOriginalUrl";

async function page({params}) {
    const { short_code }  = await params;
    if (!short_code) {
        throw notFound();
    }
    const originalUrl = await getOriginalUrl(short_code);
    if (originalUrl) {
        redirect(originalUrl);
    } else {
        throw notFound();
    }
}

export default page;
