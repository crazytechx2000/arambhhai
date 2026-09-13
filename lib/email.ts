import { Resend } from "resend";
import type { ContactFormValues } from "./validation";

const FROM_ADDRESS = "ArambhHai <team@arambhhai.me>";
const SITE_URL = "https://www.arambhhai.me";
const SUPPORT_EMAIL = "team@arambhhai.me";

/**
 * Footers are table-based with inline styles because most email clients
 * strip <style> blocks and ignore modern CSS. Kept as one helper so the
 * legal/company links stay identical across every outbound email.
 */
function emailFooter() {
  const quickLinks: Array<[string, string]> = [
    ["Website", SITE_URL],
    ["Our Work", `${SITE_URL}/work`],
    ["Services", `${SITE_URL}/#services`],
    ["FAQ", `${SITE_URL}/faq`],
    ["Contact", `${SITE_URL}/contact`],
  ];

  const linkStyle =
    "color:#047857;text-decoration:none;font-size:13px;line-height:1.9;";

  const quickLinksHtml = quickLinks
    .map(
      ([label, href]) =>
        `<a href="${href}" style="${linkStyle}">${label}</a> &nbsp;&middot;&nbsp; `
    )
    .join("")
    .replace(/&nbsp;&middot;&nbsp;\s*$/, "");

  return `
    <tr>
      <td style="padding:24px 8px 0;">
        <table role="presentation" style="width:100%;max-width:600px;margin:0 auto;border-collapse:collapse;border-top:1px solid #dfe7e5;">
          <tr>
            <td style="padding:22px 8px 0;text-align:center;">
              <p style="margin:0;color:#17232b;font-size:15px;font-weight:700;letter-spacing:0.3px;">ArambhHai</p>
              <p style="margin:6px 0 0;color:#71808a;font-size:12px;line-height:1.7;">
                Simple, modern websites for growing brands.<br />
                Custom-built, responsive, and made to last.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 8px 0;text-align:center;">
              ${quickLinksHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:14px 8px 0;text-align:center;">
              <a href="${SITE_URL}/terms" style="color:#71808a;text-decoration:underline;font-size:12px;">Terms &amp; Conditions</a>
              &nbsp;&nbsp;|&nbsp;&nbsp;
              <a href="${SITE_URL}/privacy" style="color:#71808a;text-decoration:underline;font-size:12px;">Privacy Policy</a>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 8px 0;text-align:center;color:#71808a;font-size:12px;line-height:1.7;">
              Questions? Reach us at
              <a href="mailto:${SUPPORT_EMAIL}" style="color:#047857;text-decoration:none;">${SUPPORT_EMAIL}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 8px 0;text-align:center;color:#9aa6ad;font-size:11px;line-height:1.7;">
              You are receiving this email because you submitted an enquiry through ${SITE_URL}.
              This is an automated confirmation &mdash; please do not reply to unsubscribe;
              instead contact us at ${SUPPORT_EMAIL}.
            </td>
          </tr>
          <tr>
            <td style="padding:14px 8px 0;text-align:center;color:#9aa6ad;font-size:11px;line-height:1.7;">
              &copy; ${new Date().getFullYear()} ArambhHai. All rights reserved.
              This email and any attachments are intended only for the addressed recipient
              and may contain confidential information.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;
}

// Instantiated lazily so a missing key doesn't crash the build —
// it only surfaces when the API route actually tries to send.
function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(apiKey);
}

async function sendEmail(
  resend: Resend,
  options: Parameters<Resend["emails"]["send"]>[0]
) {
  const { error } = await resend.emails.send(options);
  if (error) {
    throw new Error(`Resend rejected the email: ${error.message}`);
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Sends the internal enquiry notification to ArambhHai's inbox.
 */
export async function sendEnquiryNotification(data: ContactFormValues) {
  const resend = getResendClient();
  const to = process.env.CONTACT_TO_EMAIL;
  if (!to) {
    throw new Error("CONTACT_TO_EMAIL is not configured");
  }

  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const rows: Array<[string, string | undefined]> = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Budget", data.budget],
    ["Timeline", data.timeline],
    ["Submitted", submittedAt],
  ];

  const rowsHtml = rows
    .filter(([, value]) => Boolean(value))
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;color:#5b6270;font-weight:600;">${label}</td><td style="padding:6px 12px;">${escapeHtml(
          String(value)
        )}</td></tr>`
    )
    .join("");

  await sendEmail(resend, {
    from: FROM_ADDRESS,
    to,
    replyTo: data.email,
    subject: "New Enquiry – ArambhHai",
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
        <h2 style="color:#0072ff;">New Enquiry – ArambhHai</h2>
        <table style="border-collapse:collapse;width:100%;">${rowsHtml}</table>
        <p style="margin-top:16px;color:#5b6270;font-weight:600;">Message</p>
        <p style="white-space:pre-wrap;">${escapeHtml(data.message)}</p>
      </div>
    `,
  });
}

/**
 * Sends the automatic confirmation email to the customer.
 */
export async function sendCustomerConfirmation(data: ContactFormValues) {
  const resend = getResendClient();

  await sendEmail(resend, {
    from: FROM_ADDRESS,
    to: data.email,
    subject: "Thank you for contacting ArambhHai",
    html: `
      <div style="margin:0;padding:32px 16px;background:#f4f7f8;font-family:Arial,Helvetica,sans-serif;color:#17232b;">
        <table role="presentation" style="width:100%;max-width:600px;margin:0 auto;border-collapse:collapse;">
          <tr>
            <td style="padding:0 0 18px;text-align:center;">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 390" width="40" height="40" style="display:inline-block;vertical-align:middle;border:0;outline:none;">
                <polygon points="228,96 336,318 290,318" fill="#0f1117"/>
                <path d="M42,318 L168,44 C204,16 258,10 292,44 C312,64 300,90 270,96 C244,102 216,92 194,72 L148,318 Z" fill="#e53131"/>
              </svg>
              <span style="display:inline-block;vertical-align:middle;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:800;color:#0f1117;letter-spacing:0.3px;margin-left:4px;">rambhHai</span>
            </td>
          </tr>
          <tr>
            <td style="padding:0;">
              <table role="presentation" style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #dfe7e5;border-radius:12px;">
                <tr>
                  <td style="padding:34px 32px;">
                    <p style="margin:0 0 8px;color:#047857;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Enquiry received</p>
                    <h1 style="margin:0;color:#17232b;font-size:26px;line-height:1.25;">Thanks for reaching out, ${escapeHtml(data.name)}.</h1>
                    <p style="margin:18px 0 0;color:#52616b;font-size:16px;line-height:1.7;">
                      We have received your enquiry about <strong style="color:#17232b;">${escapeHtml(data.service)}</strong>. Our team is reviewing your message and will follow up with the next steps.
                    </p>
                    <table role="presentation" style="width:100%;margin:24px 0 0;border-collapse:collapse;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;">
                      <tr>
                        <td style="padding:14px 16px;color:#166534;font-size:14px;line-height:1.6;">
                          <strong>Your enquiry is on its way to the ArambhHai team.</strong><br />
                          You can reply directly to this email if you would like to add anything.
                        </td>
                      </tr>
                    </table>
                    <p style="margin:26px 0 0;">
                      <a href="https://www.arambhhai.me" style="display:inline-block;padding:12px 18px;border-radius:7px;background:#047857;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;">Visit ArambhHai</a>
                    </p>
                    <p style="margin:28px 0 0;color:#52616b;font-size:14px;line-height:1.7;">
                      Warm regards,<br /><strong style="color:#17232b;">The ArambhHai Team</strong>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${emailFooter()}
        </table>
      </div>
    `,
  });
}
