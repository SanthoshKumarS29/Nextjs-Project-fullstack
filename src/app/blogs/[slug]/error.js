"use client";

export default function BlogError({ error, reset }) {
    return (
        <div className="px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
            <div
                role="alert"
                className="mx-auto max-w-190 py-24 text-center"
            >
                <h1 className="text-lg font-medium tracking-tight text-[#09090b]">
                    This story is temporarily unavailable.
                </h1>

                <p className="mt-2 text-sm text-[#6c6c6c]">
                    Something went wrong while loading the article.
                    Please try again.
                </p>

                <button
                    type="button"
                    onClick={() => reset()}
                    className="mt-6 text-sm font-medium underline underline-offset-4"
                >
                    Try again
                </button>
            </div>
        </div>
    );
}