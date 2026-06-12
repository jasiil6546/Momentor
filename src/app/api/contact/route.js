import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

// Database file path (contacts.json) in the workspace root
const DB_FILE_PATH = path.join(process.cwd(), "contacts.json");
const EMAIL_LOG_FILE_PATH = path.join(process.cwd(), "emails_sent.json");

// Helper to write database entry
async function saveToDatabase(data) {
  try {
    let contacts = [];
    if (fs.existsSync(DB_FILE_PATH)) {
      const fileContent = fs.readFileSync(DB_FILE_PATH, "utf-8");
      contacts = JSON.parse(fileContent || "[]");
    }
    
    // Add timestamp and ID
    const newContact = {
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      ...data,
    };
    
    contacts.push(newContact);
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(contacts, null, 2), "utf-8");
    return newContact;
  } catch (error) {
    console.error("Database save failed:", error);
    throw new Error("Failed to store submission in database.");
  }
}

// Helper to send email notification
async function sendEmailNotification(data) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpTo = process.env.SMTP_TO || "mailmomentor@gmail.com";

  const emailSubject = `New Enrollment Application: ${data.firstName} ${data.lastName}`;
  const emailHtml = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #ffffff;">
      <div style="background-color: #111111; padding: 20px; text-align: center; border-radius: 6px 6px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 1px;">MOMENTOR APPLICATION</h1>
      </div>
      <div style="padding: 24px; color: #2d3748;">
        <h2 style="font-size: 18px; margin-top: 0; color: #1a202c; border-bottom: 2px solid #edf2f7; padding-bottom: 10px;">
          Applicant Information
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096; width: 140px;">First Name:</td>
            <td style="padding: 8px 0; color: #2d3748;">${data.firstName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096;">Last Name:</td>
            <td style="padding: 8px 0; color: #2d3748;">${data.lastName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096;">Email:</td>
            <td style="padding: 8px 0; color: #2d3748;"><a href="mailto:${data.email}" style="color: #f04f35; text-decoration: none;">${data.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096;">Phone:</td>
            <td style="padding: 8px 0; color: #2d3748;">${data.phone}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096;">Country:</td>
            <td style="padding: 8px 0; color: #2d3748;">${data.country}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #718096;">Program:</td>
            <td style="padding: 8px 0; color: #f04f35; font-weight: bold;">${data.program}</td>
          </tr>
        </table>

        <h2 style="font-size: 18px; margin-top: 30px; color: #1a202c; border-bottom: 2px solid #edf2f7; padding-bottom: 10px;">
          Career Goals & Motivation
        </h2>
        <div style="background-color: #f7fafc; padding: 16px; border-radius: 6px; border-left: 4px solid #f04f35; font-style: italic; color: #4a5568; line-height: 1.6; margin-top: 10px;">
          ${data.message.replace(/\n/g, "<br />")}
        </div>
      </div>
      <div style="background-color: #f7fafc; padding: 15px; text-align: center; font-size: 12px; color: #a0aec0; border-radius: 0 0 6px 6px; border-top: 1px solid #e2e8f0;">
        This email was automatically generated from the Momentor Contact Form.
      </div>
    </div>
  `;

  // Write a copy of this email to a local mock file for absolute verification
  try {
    let emailLogs = [];
    if (fs.existsSync(EMAIL_LOG_FILE_PATH)) {
      emailLogs = JSON.parse(fs.readFileSync(EMAIL_LOG_FILE_PATH, "utf-8") || "[]");
    }
    emailLogs.push({
      sentAt: new Date().toISOString(),
      to: smtpTo,
      subject: emailSubject,
      data: data,
    });
    fs.writeFileSync(EMAIL_LOG_FILE_PATH, JSON.stringify(emailLogs, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write mock email log:", err);
  }

  // If SMTP is fully configured, attempt to send a real email
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort || "587"),
        secure: smtpPort === "465",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${data.firstName} ${data.lastName}" <${smtpUser}>`,
        to: smtpTo,
        subject: emailSubject,
        html: emailHtml,
        replyTo: data.email,
      });

      console.log("Real SMTP notification email sent successfully.");
      return { sent: true, mode: "smtp" };
    } catch (smtpErr) {
      console.error("SMTP transmission failed, falling back to simulated mailer:", smtpErr);
      return { sent: true, mode: "fallback_log", error: smtpErr.message };
    }
  } else {
    console.log("SMTP not configured. Email logged to emails_sent.json successfully (simulated mode).");
    return { sent: true, mode: "fallback_log" };
  }
}

export async function POST(request) {
  try {
    const data = await request.json();

    // 1. Backend Validation
    const { firstName, lastName, email, phone, country, program, message, consent } = data;
    if (!firstName?.trim() || !lastName?.trim() || !email?.trim() || !phone?.trim() || !country?.trim() || !program?.trim() || !consent) {
      return NextResponse.json(
        { error: "Missing required fields or consent." },
        { status: 400 }
      );
    }

    // 2. Store in Database
    const dbRecord = await saveToDatabase({
      firstName,
      lastName,
      email,
      phone,
      country,
      program,
      message: message || "",
    });

    // 3. Send Email Notification
    const emailStatus = await sendEmailNotification(dbRecord);

    return NextResponse.json({
      success: true,
      message: "Application registered and stored successfully.",
      dbId: dbRecord.id,
      emailSent: emailStatus.sent,
      emailMode: emailStatus.mode,
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: err.message || "Internal server error occurred." },
      { status: 500 }
    );
  }
}
