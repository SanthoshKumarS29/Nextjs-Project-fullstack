import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please provide a name for the contact"],
        trim: true,
        maxlength: [40, "Name should not be more than 40 characters"],
    },
    email: {
        type: String,
        required: [true, "Please provide an email for the contact"],
        trim: true,
        maxlength: [40, "Email should not be more than 40 characters"],
        lowercase: true,
    },
    message: {
        type: String,
        required: [true, "Please provide a message for the contact"],
        trim: true,
        maxlength: [500, "Message should not be more than 500 characters"],
    },
    formSource: {
        type: String,
        required: true,
        enum: ["footer-page", "contact-page"],
    }
}, { timestamps: true });

const Contact = mongoose.models.Contact || mongoose.model("Contact", ContactSchema);

export default Contact;
