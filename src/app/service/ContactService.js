import { connectToDB } from '../lib/mongoDb';
import Contact from '../models/Contact';

export async function createContact(data) {
    await connectToDB();

    console.log('Creating contact with data:', data); // Log the incoming data for debugging

    const contact = await Contact.create({
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        message: data.message.trim(),
        formSource: data.formSource, // Ensure this is either "footer" or "contact-page"
    });
    // console.log('Backend data', contact, 'Form Source:', contact.formSource); // Log the form source for debugging

    return contact;
}