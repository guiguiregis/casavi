// pages/api/klaviyoListSubscriber.js

import axios from 'axios';

export default async function handler(req: { method: string; body: { email: any; name: any; lastName: any; companyName: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { success: boolean; data?: any; error?: any; }): void; new(): any; }; end: { (arg0: string): void; new(): any; }; }; setHeader: (arg0: string, arg1: string[]) => void; }) {
  if (req.method === 'POST') {
    const {email, name,lastName,companyName } = req.body;

    
    try {
      // Replace `YOUR_KLAVIYO_API_KEY` with your actual Klaviyo Private API Key
      const KLAVIYO_API_KEY = process.env.NEXT_PUBLIC_KLAVIYO_API_KEY;
      const listId = process.env.NEXT_PUBLIC_WISHLIST;
      
      const response = await axios.post(`https://a.klaviyo.com/api/v2/list/${listId}/subscribe`, {
        api_key: KLAVIYO_API_KEY,
        profiles: [{
          email,
          // Additional properties can be added as needed
          $first_name: name, // Assuming 'name' is the first name, adjust as needed
          $last_name: lastName, // Assuming 'lastName' is the last name, adjust as needed
          // Custom property
          CompanyName: companyName,
        }],
      });

      // Respond with a success status code and the Klaviyo response
      res.status(200).json({ success: true, data: response.data });
    } catch (error: any) {
      console.error('Error subscribing to Klaviyo list:', error);
      res.status(500).json({ success: false, error: error.response?.data || error.message });
    }
  } else {
    // Handle any requests that aren't POST
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
