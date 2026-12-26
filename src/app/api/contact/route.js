import { NextResponse } from "next/server";

import { validateContact } from "../../lib/contactValidation";
import { createContact } from "../../service/ContactService";

export async function POST(request) {
    try {
        const body = await request.json();
        // console.log("Received contact form data:", body); // Log the received data for debugging

        // Validate the incoming data
        const errors = validateContact(body);

        if (Object.keys(errors).length > 0) {
            return NextResponse.json({
                success: false, 
                message: "Validation failed",
                errors: errors
            }, { status: 400 });
        }
        // console.log("Validation passed. Proceeding to create contact.", body); // Log validation success

        // Save the contact data
        const contact = await createContact(body);

        return NextResponse.json({
            success: true,
            message: "Contact form submitted successfully",
            data: {
                id: contact._id,
                formSource: contact.formSource,
            }
        }, { status: 201 });

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "An error occurred while processing the request"
        },
            { status: 500 }
        );
    }
}