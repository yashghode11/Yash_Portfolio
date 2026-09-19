const Contact = require("../models/Contact");
const sendContactNotification = require("../services/emailService");

const createContact = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    // Save contact to MongoDB
    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    // Send notification email
    await sendContactNotification({
      name,
      email,
      phone,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message received successfully.",
      contactId: contact._id,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};

module.exports = {
  createContact,
};