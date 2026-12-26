import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    readTime: {
        type: String,
        required: true,
        trim: true
    },
    excerpt: {
        type: String,
        required: true,
        trim: true,
    },

    content: {
        type: String,
        required: true,
    },

    publishedAt: {
        type: Date,
        required: true,
    }
}, { timestamps: true })

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;