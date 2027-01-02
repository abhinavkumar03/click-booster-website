
import nodemailer from "nodemailer";

type LeadEmailData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  message: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function getTransporter() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASSWORD,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) {
    throw new Error("SMTP configuration is incomplete.");
  }

  const port = Number(SMTP_PORT || 465);

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASSWORD,
    },
  });
}

export async function sendLeadEmails(data: LeadEmailData) {
  const transporter = getTransporter();

  const sender = process.env.SMTP_USER;
  const adminEmail = process.env.CONTACT_NOTIFICATION_EMAIL;

  if (!sender || !adminEmail) {
    throw new Error("Email sender configuration is incomplete.");
  }

  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone);
  const service = escapeHtml(data.service);
  const budget = escapeHtml(data.budget || "Not provided");
  const message = escapeHtml(data.message).replace(/\n/g, "<br>");

  const adminEmailPromise = transporter.sendMail({
    from: {
      name: "Click Booster Website",
      address: sender,
    },
    to: adminEmail,
    replyTo: data.email,
    subject: `New Website Enquiry - ${data.name}`,
    text: `
New enquiry received.

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Service: ${data.service}
Budget: ${data.budget || "Not provided"}

Message:
${data.message}
    `,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0E1635;">
        <h2>New Website Enquiry</h2>
        <p>You have received a new enquiry through Click Booster.</p>

        <table cellpadding="10" cellspacing="0" style="width:100%;border-collapse:collapse;">
          <tr><td><strong>Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Email</strong></td><td>${email}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
          <tr><td><strong>Service</strong></td><td>${service}</td></tr>
          <tr><td><strong>Budget</strong></td><td>${budget}</td></tr>
        </table>

        <h3>Project Details</h3>
        <p>${message}</p>

        <p style="color:#64748B;font-size:12px;">
          Sent automatically by the Click Booster website.
        </p>
      </div>
    `,
  });

  const customerEmailPromise = transporter.sendMail({
    from: {
      name: "Click Booster",
      address: sender,
    },
    to: data.email,
    subject: "We received your enquiry | Click Booster",
    text: `
Hi ${data.name},

Thank you for contacting Click Booster.

We have received your enquiry regarding ${data.service}.

Our team will review your requirements and get back to you.

Regards,
Click Booster
contact@clickboosteragency.com
    `,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0E1635;">
        <h2>Thank you for contacting Click Booster!</h2>

        <p>Hi ${name},</p>

        <p>We have successfully received your enquiry regarding
        <strong>${service}</strong>.</p>

        <p>Our team will review your requirements and get back to you.</p>

        <p>Thank you for considering Click Booster.</p>

        <p>
          Regards,<br />
          <strong>Click Booster</strong><br />
          contact@clickboosteragency.com
        </p>
      </div>
    `,
  });

  const results = await Promise.allSettled([
    adminEmailPromise,
    customerEmailPromise,
  ]);

  return {
    adminSent: results[0].status === "fulfilled",
    customerSent: results[1].status === "fulfilled",
  };
}
