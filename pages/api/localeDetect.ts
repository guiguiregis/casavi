// pages/api/localeDetect.js
import axios from 'axios';
import geoip from 'geoip-lite';

export default async function handler(req: { headers: { [x: string]: string; }; connection: { remoteAddress: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message?: string; error?: string; }): void; new(): any; }; }; }) {
  const ip = req.headers['x-forwarded-for']?.split(',').shift() || req.connection.remoteAddress;
  //const ip = '192.145.38.218';
  try {
    const { data } = await axios.get(`http://ip-api.com/json/${ip}?fields=status,message,country,regionName,city,zip,lat,lon`);

    if (data.status === 'success') {
      // List of country codes for Spanish-speaking countries
      const spanishSpeakingCountries = ['AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'SV', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA', 'PY', 'PE', 'PR', 'Spain', 'UY', 'VE'];
      console.log('Detected country:', data.country);
      
      // Check if the country code is in the list of Spanish-speaking countries
      const locale = spanishSpeakingCountries.includes(data.country) ? 'es' : 'en';
      console.log('Detected language is:', locale);
      
      res.status(200).json({ ...data, locale });
    } else {
      res.status(500).json({ message: 'Geolocation failed' });
    }
  } catch (error) {
    console.error('Error fetching geolocation:', error);
    res.status(500).json({ error: "Failed to fetch geolocation" });
  }
}