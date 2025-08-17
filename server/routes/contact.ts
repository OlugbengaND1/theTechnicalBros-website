import { RequestHandler } from "express";
import { z } from "zod";
import nodemailer from "nodemailer";

// Email transporter configuration
const createTransporter = () => {
  // Configure SMTP settings for custom email service
  return nodemailer.createTransporter({
    host: 'smtp.office365.com', // Common for custom domains hosted on Microsoft
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER || 'olugbenga.a@thetechnicalbros.com',
      pass: process.env.SMTP_PASS || 'Paparaze@24'
    },
    tls: {
      ciphers: 'SSLv3'
    }
  });
};

// Validation schema for contact form
const ContactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  service: z.string().optional(),
});

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  service?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  id?: string;
}

export const handleContactForm: RequestHandler = async (req, res) => {
  try {
    // Validate the request body
    const validationResult = ContactFormSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Invalid form data",
        errors: validationResult.error.errors,
      });
      return;
    }

    const formData: ContactFormData = validationResult.data;

    // Simple honeypot check (if present in the form)
    if (req.body.honeypot && req.body.honeypot.length > 0) {
      res.status(400).json({
        success: false,
        message: "Spam detected",
      });
      return;
    }

    // In a real application, you would:
    // 1. Send email using SendGrid, Mailgun, etc.
    // 2. Save to database
    // 3. Send to CRM (HubSpot, etc.)
    // 4. Log for analytics

    // For now, we'll simulate a successful submission
    console.log("Contact form submission:", {
      name: formData.name,
      email: formData.email,
      company: formData.company,
      service: formData.service,
      message: formData.message.substring(0, 100) + "...",
      timestamp: new Date().toISOString(),
    });

    // Generate a simple submission ID
    const submissionId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const response: ContactResponse = {
      success: true,
      message:
        "Thank you for your message! We'll get back to you within 24 hours.",
      id: submissionId,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Contact form error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};

// Email capture for newsletter/hero form
export const handleEmailCapture: RequestHandler = async (req, res) => {
  try {
    const emailSchema = z.object({
      email: z.string().email("Invalid email address"),
    });

    const validationResult = emailSchema.safeParse(req.body);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Invalid email address",
      });
      return;
    }

    const { email } = validationResult.data;

    // Honeypot check
    if (req.body.honeypot && req.body.honeypot.length > 0) {
      res.status(400).json({
        success: false,
        message: "Spam detected",
      });
      return;
    }

    // Log the email capture
    console.log("Email capture:", {
      email,
      source: req.body.source || "hero",
      timestamp: new Date().toISOString(),
    });

    // Send email notification to thetechnicalbros@outlook.com
    try {
      const transporter = createTransporter();

      const mailOptions = {
        from: process.env.SMTP_USER || 'olugbenga.a@thetechnicalbros.com',
        to: 'olugbenga.a@thetechnicalbros.com',
        subject: 'New Email Capture from Website',
        html: `
          <h2>New Email Capture</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Source:</strong> ${req.body.source || "hero"}</p>
          <p><strong>Date:</strong> ${new Date().toISOString()}</p>
          <p><strong>IP Address:</strong> ${req.ip || 'Unknown'}</p>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log('Email notification sent successfully to olugbenga.a@thetechnicalbros.com');
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError);
      // Continue with the response even if email fails
    }

    res.status(200).json({
      success: true,
      message: "Thanks! We'll be in touch soon.",
    });
  } catch (error) {
    console.error("Email capture error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};
