//const supabase = require('../../lib/supabaseClient');

import { tables } from "@/app/utils/data";

//import { createClient } from '@supabase/supabase-js';
const { createClient } = require("@supabase/supabase-js");
const { v4: uuidv4 } = require("uuid");

//const supabaseUrl = `${process.env.SUPABASE_URL}` as string;
const supabaseUrl = "https://qsyevgkpdfujmkiecfxe.supabase.co";
//const supabaseAnonKey = `${process.env.SUPABASE_ANON_KEY}`
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzeWV2Z2twZGZ1am1raWVjZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTM0MDg5MDYsImV4cCI6MjAyODk4NDkwNn0.XT9RmSqHyXjpnIhFEbcmOPRf5DhqEQqeGC2vfYWLQks";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

function randomCoordinate(base:any, variance:any) {
  return parseFloat(
    (base + Math.random() * variance * (Math.random() < 0.5 ? 1 : -1)).toFixed(
      6
    )
  );
}

function randomStatus() {
  const statuses = ["For Rent", "For Sale"];
  return statuses[Math.floor(Math.random() * statuses.length)];
}

function randomRentalOption(status:any) {
  if (status === "For Sale") {
    return "";
  }
  const rentalOptions = [
    "Rental Furnished",
    "Rental Unfurnished",
    "Temporary Rental Vacation",
  ];
  return rentalOptions[Math.floor(Math.random() * rentalOptions.length)];
}

function randomAddress() {
  const streets = [
    "Calle 1",
    "Calle 2",
    "Calle 3",
    "Calle 4",
    "Calle 5",
    "Calle 6",
    "Calle 7",
    "Calle 8",
    "Calle 9",
    "Calle 10",
  ];
  const cities = ["Punta Cana", "Bavaro", "Uvero Alto", "Macao"];
  const states = ["La Altagracia", "Higuey", "San Juan"];
  const countries = ["Dominican Republic"];
  const zips = ["23000", "23001", "23002", "23003", "23004"];

  return {
    street: streets[Math.floor(Math.random() * streets.length)],
    city: cities[Math.floor(Math.random() * cities.length)],
    state: states[Math.floor(Math.random() * states.length)],
    country: countries[Math.floor(Math.random() * countries.length)],
    zip: zips[Math.floor(Math.random() * zips.length)],
  };
}

function randomTitle(propertyType:any, i:any) {
  //`${propertyType} Punta Cana - ${i}`
  const titles = [
    `Beautiful ${propertyType} in Punta Cana - ${i}`,
    `Luxury ${propertyType} in Punta Cana - ${i}`,
    `Cozy ${propertyType} in Punta Cana - ${i}`,
    `Modern ${propertyType} in Punta Cana - ${i}`,
    `Spacious ${propertyType} in Punta Cana - ${i}`,
  ];
  return titles[Math.floor(Math.random() * titles.length)];
}

function getRandomAmenities(amenities:any, min:any, max:any) {
  const count = Math.floor(Math.random() * (max - min + 1) + min); // Random count between min and max
  const shuffled = amenities.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randomState() {
  const states = ["New", "Pre-construction", "Living"];
  return states[Math.floor(Math.random() * states.length)];
}

async function generateProperties() {
  const properties = [];

  const amenitiesList = [
    "Free Parking",
    "Home security",
    "Gym",
    "Pool",
    "24 Hour Security",
    "Access Control",
  ];

  const propertyTypes = [
    "house",
    "Apartement",
    "villa",
    "building",
    "business",
    "penthouse",
    "farm",
  ];

  const owners = [
    "eb870e9d-07eb-4413-b60e-7a9815a079e1",
    "a3578310-2c47-419f-b790-a88238fcf210",
    "4ed948ad-0e57-4b98-92cd-77978b4285f5",
    "7575658b-7756-4026-9e07-3d88d87a1712",
  ];

  const descriptions = [
    "Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
    "Lconsectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
    "Lorem ipsum dolor sit ametavida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi",
  ];

  for (let i = 0; i < 70; i++) {
    const propertyType = getRandomAmenities(propertyTypes, 1, 1);
    const status = randomStatus();
    properties.push({
      id: uuidv4(), // Add the missing properties
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      owner_id: owners[Math.floor(Math.random() * owners.length)],
      title: randomTitle(propertyType, i),
      description:
        descriptions[Math.floor(Math.random() * descriptions.length)],
      price: [Math.floor(Math.random() * (150000 - 100000 + 1) + 100000),Math.floor(Math.random() * (400000 - 250000 + 1) + 100000)],
      bedrooms: Math.floor(Math.random() * 6) + 1,
      bathrooms: Math.floor(Math.random() * 6) + 1,
      size: Math.floor(Math.random() * (6900 - 100 + 1) + 100),
      images: [
        {
          link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202604.png",
          featured: true,
        },
        {
          link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202605.png",
          featured: true,
        },
        {
          link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202604.png",
          featured: true,
        },
        {
          link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202605.png",
          featured: true,
        },
      ],
      draft: false,
      status: status,
      rental_option: randomRentalOption(status),
      state: randomState(),
      address: randomAddress(),
      geolocation: {
        lat: randomCoordinate(18.582, 0.05),
        lng: randomCoordinate(-68.4055, 0.05),
      },
      amenities: getRandomAmenities(amenitiesList, 1, 4),
      parking: false,
      type: propertyType,
    });
  }

  const { data, error } = await supabase
    .from(`${tables.properties}`)
    .insert(properties);

  if (error) {
    console.log("Error inserting properties:", error);
  } else {
    console.log("Inserted properties:", data);
  }
  //console.log(properties);
}

generateProperties();
