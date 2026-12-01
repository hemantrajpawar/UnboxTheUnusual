import Enquiry from '../models/Enquiry.js';
import { validateEnquiry } from '../utils/validateEnquiry.js';
import { mailConfigured, notifyEnquiry } from '../services/mailer.js';
export async function createEnquiry(req,res) {
  const { data, error } = validateEnquiry(req.body);
  if (error) return res.status(400).json({ message: error });
  const enabled = mailConfigured();
  const enquiry = await Enquiry.create({ ...data, emailStatus: enabled ? 'pending' : 'not_configured' });
  // Database save is the source of truth. Email failure must not lose or duplicate the enquiry.
  if (enabled) {
    let emailStatus;
    try { await notifyEnquiry(enquiry); emailStatus = 'sent'; }
    catch { emailStatus = 'failed'; console.error('Email delivery failed for enquiry', String(enquiry._id)); }
    try { await Enquiry.updateOne({ _id: enquiry._id }, { emailStatus }); }
    catch { console.error('Could not update email status for enquiry', String(enquiry._id)); }
  }
  res.status(201).json({ ok: true, message: 'Your enquiry has been received.' });
}
