import { notFound } from "next/navigation";
import { landingPages } from "../../../data"
import LandingPageRenderer from "../landingPageComponets/LandingPageRenderer";

export function generateStaticParams() {
    return Object.keys(landingPages).map((slug) => ({
        slug,
    }))
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const page = landingPages[slug];

    if(!page){
        return{
            title: "Page Not Found",
            description: "The requested page could not be found."
        }
    }

    return{
        title: page.seo.title,
        description: page.seo.description
    }
}

export default async function LandingPage({ params }){
    const { slug } = await params;
    const page = landingPages[slug];

    if(!page){
        notFound();
    }

    return <LandingPageRenderer page={page}/>
}   