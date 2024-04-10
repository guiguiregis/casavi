import axios from "axios";

export default async function handler(req: { headers: { [x: string]: string; }; connection: { remoteAddress: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { locale: string; }): void; new(): any; }; }; }) {
  const ip = req.headers["x-forwarded-for"]?.split(",").shift() || req.connection.remoteAddress;
  console.log("IP Address:", ip);
  console.log("API Key:", req.connection.remoteAddress);
  
  
  let locale = "en"; // Default locale to 'en'

  try {
    const response = await fetch(`https://ipinfo.io/${ip}/json?token=${process.env.GEO_API_KEY}`);
    const { country } = await response.json();
    locale = country === "CA" ? "en" : "es";
  } catch (error) {
    console.error("Error fetching geolocation:", error);
  }
  res.status(200).json({ locale });
}
