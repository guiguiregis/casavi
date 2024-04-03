import nodemailer from 'nodemailer';
import { NextApiRequest } from 'next';

export default async function handler(req: NextApiRequest, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { success: boolean; data?: any; error?: any; }): void; new(): any; }; end: { (arg0: string): void; new(): any; }; }; setHeader: (arg0: string, arg1: string[]) => void; }) {
    if (req.method === 'POST') {
    const { name, email, message } = req.body;
    
    // Create a transporter
    let transporter = nodemailer.createTransport({
      service: process.env.MAIL_SERVICE, // e.g., 'gmail'
      auth: {
        user: process.env.EMAIL,
        pass: process.env.MAIL_PASS,
      },
    });

    // Setup email data
    let mailOptions = {
      from: '"Casavi" <your-email-address>', // sender address
      to: email, // list of receivers
      subject: 'Custom pricing available request', // Subject line
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`, // plain text body
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`, // html body
    };

    // Send the email
    try {
      let info = await transporter.sendMail(mailOptions);
      console.log('Message sent: %s', info.messageId);
      return res.status(200).json({ success: true, data: { messageId: info.messageId } });
    } catch (error: any) {
      console.error('Error sending email:', error);
      return res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
};
