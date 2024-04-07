import axios from "axios";

export default async function handler(
  req: { headers: { [x: string]: string }; connection: { remoteAddress: any } },
  res: {
    status: (arg0: number) => {
      (): any;
      new (): any;
      json: { (arg0: { message?: string; error?: string }): void; new (): any };
    };
  }
) {
  // const ip =
  //   req.headers["x-forwarded-for"]?.split(",").shift() ||
  //   req.connection.remoteAddress;
  //const ip = "95.214.113.30";
  let locale = "en"; // Default locale to 'en'

  try {
    // const request = await fetch(
    //   `https://ipinfo.io/${ip}/json?token=${process.env.GEO_API_KEY}`
    // );
    //const jsonResponse = await request.json();
    const jsonResponse = "CA";
    //console.log("Geolocation response:", jsonResponse);
    //res.status(200).json({ message: jsonResponse.country === "DO" ? "es" : "en" });
    res.status(200).json({ message: jsonResponse === "CA" ? "en" : "es" });
  } catch (error) {
    console.error("Error fetching geolocation:", error);
    res.status(200).json({ message: "en" });
  }
}
