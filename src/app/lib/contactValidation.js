export function validateContact(data) {
    const errors = {};

    const name = data.name?.trim();
    const email = data.email?.trim();
    const message = data.message?.trim();


    if (!name) {
        errors.name = "Name is required";
    }

    if (!email) {
        errors.email = "Email is required";
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.email = "Please enter a valid email address";
        }
    }

    if (!message) {
        errors.message = "Message is required";
    } else if (message.length < 10) {
        errors.message = "Message must be at least 10 characters";
    }

    return errors;
}