const nodemailer = require("nodemailer");

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripBase64(data) {
  if (!data) return "";
  var comma = data.indexOf(",");
  return comma >= 0 ? data.slice(comma + 1) : data;
}

function safeFileName(name) {
  return (
    String(name || "dress")
      .replace(/[^\w.-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase() || "dress"
  );
}

function isConfigured() {
  var pass = process.env.GMAIL_APP_PASSWORD || "";
  return Boolean(
    process.env.GMAIL_USER &&
      pass &&
      pass !== "PASTE-YOUR-16-CHAR-APP-PASSWORD-HERE" &&
      pass.length >= 8
  );
}

function setCors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
}

module.exports = async function handler(req, res) {
  setCors(res);

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      ready: isConfigured(),
      service: "eden-bridal-email",
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!isConfigured()) {
    return res.status(503).json({
      error:
        "Booking email is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD in Vercel (see SETUP-EMAIL.md).",
    });
  }

  var gmailUser = process.env.GMAIL_USER;
  var gmailPass = process.env.GMAIL_APP_PASSWORD;
  var recipient = process.env.RECIPIENT_EMAIL || gmailUser;

  var body = req.body || {};
  var customerName = (body.customer_name || "").trim();
  var customerEmail = (body.customer_email || "").trim();
  var dressName = (body.dress_name || "Eden Bridal enquiry").trim();
  var dressPhotoBase64 = stripBase64(body.dress_photo || "");
  var isGeneral = Boolean(body.general);
  var customerMessage = (body.customer_message || "").trim();

  if (!customerName || !customerEmail) {
    return res.status(400).json({ error: "Name and email are required." });
  }

  var subject = isGeneral
    ? "Eden Bridal — General fitting appointment"
    : "Eden Bridal — Dress enquiry";

  var introBlock = isGeneral
    ? "<p style=\"margin:0 0 16px;\">General fitting appointment request.</p>"
    : '<p style="margin:0 0 16px;"><strong>Dress requested:</strong> ' +
      escapeHtml(dressName) +
      "</p>";

  var messageBlock = customerMessage
    ? '<p style="margin:0 0 16px;"><strong>Message:</strong><br>' +
      escapeHtml(customerMessage) +
      "</p>"
    : "";

  var photoBlock =
    !isGeneral && dressPhotoBase64
      ? '<p style="margin:16px 0 8px;"><strong>Dress photo:</strong></p>' +
        '<img src="cid:dressphoto" alt="' +
        escapeHtml(dressName) +
        '" width="360" style="max-width:100%;height:auto;display:block;border:1px solid #e8e0d4;" />'
      : "";

  var html =
    '<div style="font-family:Georgia,serif;color:#2c2c2c;max-width:560px;line-height:1.5;">' +
    '<h2 style="font-weight:400;margin:0 0 12px;">' +
    (isGeneral ? "Fitting request" : "Dress enquiry") +
    "</h2>" +
    introBlock +
    '<p style="margin:0 0 8px;"><strong>Customer:</strong> ' +
    escapeHtml(customerName) +
    " &lt;" +
    escapeHtml(customerEmail) +
    "&gt;</p>" +
    messageBlock +
    photoBlock +
    "</div>";

  var attachments = [];
  if (!isGeneral && dressPhotoBase64) {
    attachments.push({
      filename: "eden-bridal-" + safeFileName(dressName) + ".jpg",
      content: dressPhotoBase64,
      encoding: "base64",
      cid: "dressphoto",
    });
  }

  try {
    var transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: '"Eden Bridal" <' + gmailUser + ">",
      to: recipient,
      replyTo: customerEmail,
      subject: subject,
      html: html,
      attachments: attachments,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("send-enquiry failed:", err);
    return res.status(500).json({ error: "Could not send email." });
  }
};
