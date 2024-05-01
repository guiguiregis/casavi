// //const supabase = require('../../lib/supabaseClient');
// //import { createClient } from '@supabase/supabase-js';
// const { createClient } = require('@supabase/supabase-js');
// const { v4: uuidv4 } = require('uuid');

// //const supabaseUrl = `${process.env.SUPABASE_URL}` as string;
// const supabaseUrl = 'https://qsyevgkpdfujmkiecfxe.supabase.co'
// //const supabaseAnonKey = `${process.env.SUPABASE_ANON_KEY}`
// const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzeWV2Z2twZGZ1am1raWVjZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTM0MDg5MDYsImV4cCI6MjAyODk4NDkwNn0.XT9RmSqHyXjpnIhFEbcmOPRf5DhqEQqeGC2vfYWLQks'

// const supabase = createClient(supabaseUrl, supabaseAnonKey);

// function randomCoordinate(base, variance) {
//     return parseFloat((base + Math.random() * variance * (Math.random() < 0.5 ? 1 : -1)).toFixed(6));
// }

// function getRandomAmenities(amenities, min, max) {
//     const count = Math.floor(Math.random() * (max - min + 1) + min); // Random count between min and max
//     const shuffled = amenities.sort(() => 0.5 - Math.random());
//     return shuffled.slice(0, count);
// }



// async function generateProperties() {
//     const properties = [];

//     const amenitiesList = [
//         "Pool",
//         "WiFi",
//         "Elevator",
//         "Gym",
//         "Handicap Accessible",
//         "Air Conditioning",
//         "Fitness Center",
//         "Pet Friendly",
//         "Beachfront",
//         "Restaurant",
//         "Room Service",
//         "Bar"
//     ];

//     const propertyTypes = [
//         "house",
//         "apartment",
//         "villa",
//         "building",
//         "business",
//         "penthouse",
//         "farm",
//     ];

//     const owners = [
//         'eb870e9d-07eb-4413-b60e-7a9815a079e1',
//         'a3578310-2c47-419f-b790-a88238fcf210',
//         '4ed948ad-0e57-4b98-92cd-77978b4285f5',
//         '7575658b-7756-4026-9e07-3d88d87a1712'

//     ];

//     const descriptions = [
//         "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
//         "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
//         "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
//         "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
//         "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut odio at arcu gravida aliquet. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque. Nulla facilisi. Donec in nunc nec nisl luctus scelerisque.",
//     ];

//     for (let i = 51; i < 70; i++) {
//         const propertyType =  getRandomAmenities(propertyTypes, 1, 1);
//         properties.push({
//             id: uuidv4(), // Add the missing properties
//             created_at: new Date().toISOString(),
//             updated_at: new Date().toISOString(),
//             owner_id: owners[Math.floor(Math.random() * owners.length)],
//             title: `${propertyType} Punta Cana - ${i}`,
//             description: descriptions[Math.floor(Math.random() * descriptions.length)],
//             price: [i+1 * 1000, 10000 + i * 1000],
//             bedrooms: i,
//             bathrooms: i,
//             size: String(i * 100),
//             images: [
//                 {
//                     link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202604.png",
//                     featured: true
//                 },
//                 {
//                     link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202605.png",
//                     featured: true,
//                 },
//                 {
//                     link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202604.png",
//                     featured: true
//                 },
//                 {
//                     link: "https://qsyevgkpdfujmkiecfxe.supabase.co/storage/v1/object/public/properties/image%202605.png",
//                     featured: true,
//                 },
//             ],
//             draft: false,
//             status: 'available',
//             address: {
//                 zip: "",
//                 city: "Punta Cana",
//                 state: "",
//                 street: "1245 E Ave Oakland",
//                 country: "Dominican Republic"
//               },
//             geolocation: {
//                 lat: randomCoordinate(18.5820, 0.05),
//                 lng: randomCoordinate(-68.4055, 0.05)
//             },
//             amenities: getRandomAmenities(amenitiesList, 1, 4),
//             parking: false,
//             type: propertyType,
//         });
//     }

//     const { data, error } = await supabase
//         .from('Properties_duplicate')
//         .insert(properties);

//     if (error) {
//         console.log('Error inserting properties:', error);
//     } else {
//         console.log('Inserted properties:', data);
//     }
//     //console.log(properties);
    
// }

// generateProperties();