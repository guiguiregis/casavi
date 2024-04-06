// pages/api/localeDetect.js
import geoip from 'geoip-lite';

export default function handler(req: { headers: { [x: string]: string; }; connection: { remoteAddress: any; }; }, res: { json: (arg0: { locale: string; }) => void; }) {
  const ip = req.headers['x-forwarded-for']?.split(',').shift() || req.connection.remoteAddress;
  //const ip = '192.145.38.218';
  const geo = geoip.lookup(ip);
  console.log('Detected geo:', geo);
  console.log('Detected ip:', ip);
  
  
  const isSpanishSpeakingCountry = geo && ['ES', 'MX', 'AR', 'PE', 'VE', 'CL', 'EC', 'GT', 'CU', 'BO', 'DO', 'HN', 'PY', 'NI', 'CR', 'UY', 'PA', 'SV', 'GQ'].includes(geo.country);

  res.json({ locale: isSpanishSpeakingCountry ? 'es' : 'en' });
}