import Header from "../reusableComponents/Header";
import Footer from "../reusableComponents/Footer";
import Container from "../homePageComponent/components/Container";
import Banner from "./blogComponents/Banner";
import BlogsArticles from "./blogComponents/blogArticles";

export const metadata = {
    title: "Our Blogs | Studio",
    description:
        "Explore insights, ideas, and practical guides on design, development, and building successful digital products.",
};

export default function BlogsPage() {
    return (
        <main className="min-h-screen bg-white text-[#000000]">
            <Header />
            <Banner />
            <BlogsArticles />
            <Footer />
        </main>
    );
}