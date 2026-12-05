// backend/twilioClient.js
/**
 * Simple Twilio wrapper for sending WhatsApp messages.
 * Reads credentials from process.env – never logs them.
 */
import { Twilio } from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromWhatsApp = process.env.TWILIO_WHATSAPP_FROM; // e.g. "whatsapp:+14155238886"

// Initialise client only if all required env vars are present.
const client = accountSid && authToken ? new Twilio(accountSid, authToken) : null;

/**
 * Sends a WhatsApp message.
 * @param {string} to - Recipient WhatsApp number (including "whatsapp:" prefix).
 * @param {string} body - Text message.
 * @returns {Promise<object>} Result from Twilio.
 */
export async function sendWhatsApp(to, body) {
  if (!client) {
    throw new Error('Twilio client not configured – missing env vars');
  }
  if (!to || !body) {
    throw new Error('Both "to" and "body" are required for WhatsApp messages');
  }
  // Twilio expects the "from" number to be prefixed with "whatsapp:" as well.
  const message = await client.messages.create({
    from: fromWhatsApp,
    to,
    body,
  });
  return message;
}

export default { sendWhatsApp };
