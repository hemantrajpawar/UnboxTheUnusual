import nodemailer from "nodemailer";

export function mailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_FROM &&
    process.env.ENQUIRY_TO
  );
}

// Prevent user-entered HTML from affecting the email template
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function notifyEnquiry(enquiry) {
  const port = Number(process.env.SMTP_PORT || 587);

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,

    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },

    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 10000,
  });

  const name = escapeHtml(enquiry.name);
  const email = escapeHtml(enquiry.email);
  const phone = escapeHtml(enquiry.phone || "Not provided");
  const product = escapeHtml(
    enquiry.product || "General enquiry"
  );

  const message = escapeHtml(enquiry.message)
    .replace(/\r\n|\r|\n/g, "<br>");

  const replyLink = escapeHtml(
    `mailto:${encodeURIComponent(enquiry.email)}`
  );

  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  await transport.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.ENQUIRY_TO,
    replyTo: enquiry.email,

    subject: "New Customer Enquiry | Unbox the Unusual",

    // Plain-text fallback
    text: `
Hello Team,

A new customer enquiry has been submitted through
the Unbox the Unusual website.

CUSTOMER DETAILS
----------------------------------------
Full Name: ${enquiry.name}
Email Address: ${enquiry.email}
Phone Number: ${enquiry.phone || "Not provided"}
Product of Interest: ${enquiry.product || "General enquiry"}
Submitted At: ${submittedAt} IST

CUSTOMER MESSAGE
----------------------------------------
${enquiry.message}

Please respond to the customer's enquiry at your
earliest convenience.

Regards,
Unbox the Unusual
Website Enquiry System

This is an automated notification.
    `.trim(),

    // Professional HTML email template
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#f3efe7;
  font-family:Arial, Helvetica, sans-serif;
  color:#25221e;
">

  <table width="100%" cellpadding="0" cellspacing="0"
    role="presentation"
    style="background-color:#f3efe7;">
    <tr>
      <td align="center" style="padding:24px 12px;">

        <table width="600" cellpadding="0" cellspacing="0"
          role="presentation"
          style="
            width:100%;
            max-width:600px;
            background-color:#ffffff;
            border:1px solid #e4dacb;
          ">

          <!-- Brand Header -->
          <tr>
            <td align="center" style="
              background-color:#191919;
              padding:30px 20px;
            ">

              <p style="
                margin:0;
                color:#c9a34e;
                font-size:14px;
                letter-spacing:6px;
              ">
                UNBOX
              </p>

              <h1 style="
                margin:5px 0 12px;
                font-family:Georgia, serif;
                font-size:36px;
                font-style:italic;
                font-weight:normal;
                color:#f7f2e8;
              ">
                the Unusual
              </h1>

              <p style="
                margin:0;
                color:#c9a34e;
                font-size:10px;
                letter-spacing:2px;
              ">
                WEBSITE ENQUIRY NOTIFICATION
              </p>

            </td>
          </tr>

          <!-- Email Content -->
          <tr>
            <td style="padding:28px 24px;">

              <h2 style="
                margin:0 0 20px;
                font-family:Georgia, serif;
                font-size:28px;
                font-weight:normal;
                color:#25221e;
              ">
                New Customer Enquiry
              </h2>

              <p style="font-size:15px;line-height:1.7;">
                Hello Team,
              </p>

              <p style="
                font-size:15px;
                line-height:1.7;
                color:#655e55;
              ">
                A new customer enquiry has been submitted
                through the <strong>Unbox the Unusual</strong>
                website. Please find the details below.
              </p>

              <!-- Customer Details -->
              <h3 style="
                margin:28px 0 12px;
                font-size:12px;
                letter-spacing:2px;
                color:#a65330;
              ">
                CUSTOMER DETAILS
              </h3>

              <table width="100%" cellpadding="12" cellspacing="0"
                style="
                  font-size:14px;
                  background-color:#f8f5ef;
                  border:1px solid #e4dacb;
                ">

                <tr>
                  <td width="40%" style="border-bottom:1px solid #e4dacb;color:#756c60;">
                    Full Name
                  </td>
                  <td style="border-bottom:1px solid #e4dacb;overflow-wrap:anywhere;">
                    <strong>${name}</strong>
                  </td>
                </tr>

                <tr>
                  <td style="border-bottom:1px solid #e4dacb;color:#756c60;">
                    Email Address
                  </td>
                  <td style="border-bottom:1px solid #e4dacb;overflow-wrap:anywhere;">
                    ${email}
                  </td>
                </tr>

                <tr>
                  <td style="border-bottom:1px solid #e4dacb;color:#756c60;">
                    Phone Number
                  </td>
                  <td style="border-bottom:1px solid #e4dacb;">
                    ${phone}
                  </td>
                </tr>

                <tr>
                  <td style="border-bottom:1px solid #e4dacb;color:#756c60;">
                    Product of Interest
                  </td>
                  <td style="border-bottom:1px solid #e4dacb;">
                    <strong style="color:#a65330;">
                      ${product}
                    </strong>
                  </td>
                </tr>

                <tr>
                  <td style="color:#756c60;">
                    Submitted At
                  </td>
                  <td>
                    ${submittedAt} IST
                  </td>
                </tr>

              </table>

              <!-- Customer Message -->
              <h3 style="
                margin:28px 0 12px;
                font-size:12px;
                letter-spacing:2px;
                color:#a65330;
              ">
                CUSTOMER MESSAGE
              </h3>

              <div style="
                padding:18px;
                background-color:#f8f5ef;
                border-left:3px solid #c9a34e;
                font-size:15px;
                line-height:1.8;
                color:#514a40;
                overflow-wrap:anywhere;
                word-break:break-word;
              ">
                ${message}
              </div>

              <!-- Reply Button -->
              <table width="100%" cellpadding="0" cellspacing="0"
                role="presentation">
                <tr>
                  <td align="center" style="padding:30px 0 20px;">

                    <a href="${replyLink}"
                      style="
                        display:inline-block;
                        background-color:#191919;
                        color:#ffffff;
                        padding:15px 28px;
                        text-decoration:none;
                        font-size:12px;
                        font-weight:bold;
                        letter-spacing:2px;
                      ">
                      REPLY TO CUSTOMER
                    </a>

                  </td>
                </tr>
              </table>

              <p style="
                text-align:center;
                font-size:13px;
                line-height:1.6;
                color:#756c60;
              ">
                Please respond to the customer's enquiry
                at your earliest convenience.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="
              background-color:#191919;
              padding:24px 20px;
            ">

              <p style="
                margin:0;
                font-family:Georgia, serif;
                font-size:22px;
                color:#c9a34e;
              ">
                Unbox the Unusual
              </p>

              <p style="
                margin:8px 0 18px;
                font-size:12px;
                font-style:italic;
                color:#e0d8ca;
              ">
                Discover something extraordinary.
              </p>

              <p style="
                margin:0;
                font-size:11px;
                line-height:1.6;
                color:#aaa398;
              ">
                This is an automated notification generated
                by the Unbox the Unusual website enquiry system.
              </p>

              <p style="
                margin:12px 0 0;
                font-size:11px;
                color:#aaa398;
              ">
                &copy; ${new Date().getFullYear()}
                Unbox the Unusual. All rights reserved.
              </p>

            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>
    `,
  });
}