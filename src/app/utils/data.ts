// data.ts
export const navItems = [
  { en: "Home", es: "Inicio" },
  { en: "Features", es: "Características" },
  { en: "Pricing", es: "Precios o Planes" },
  { en: "Join Waitlist", es: "Registrate a la Lista De Espera" },
];

export const footerItems = [
  { en: "Terms of Service", es: "Términos de Servicio" },
  { en: "Privacy Policy", es: "Política de Privacidad" },
  { en: "Contact Us", es: "Contáctanos" },
  { en: "Join Waitlist", es: "Únete a la Lista de Espera" },
  { en: "Stay In Touch", es: "Mantente en Contacto" },
  { en: "Legal", es: "Legal" },
  { en: "Subscribe to our newsletter and keep updated with the news.", es: "Suscríbete a nuestro newsletter y mantente informado de las novedades." },
  { en: "Email", es: "Tu correo Electrónico" },
  { en: "Subscribe", es: "Suscribir" },
  { en: "© 2021 Casavi Technology Inc. All rights reserved", es: "© 2021 Casavi Technology Inc. Todos los derechos reservados"},
  { en: "Connect with us:", es: "Conéctate con nosotros:" },
];

export const waitlistForm = [
  {
    title: { en: "Get In Early! Join our waitlist.", es: "Llegas temprano! Unete a nuestra Lista de Espera" },
    cta: { en: "Join Waitlist", es: "Registrate a la Lista De Espera" },
    firstName: { en: "First Name", es: "Primer Nombre" },
    lastName: { en: "Last Name", es: "Apellido" },
    email: { en: "Email", es: "Correo Electrónico" },
    company: { en: "Company", es: "Empresa" },
  },
];

export const sendMailModal = [
  {
    title: { en: "Contact Us", es: "Contáctanos" },
    name: { en: "Name", es: "Nombre" },
    email: { en: "Email", es: "Correo Electrónico" },
    message: { en: "Message", es: "Mensaje" },
    placeholder: { en: "Type your message here...", es: "Escribe tu comentario aca..." },
    send: { en: "Send", es: "Enviar" },
  },
];

export const features = [
  {
    title: {
      en: "Manage Property Listings",
      es: "Gestionar Listados de Propiedades",
    },
    points: [
      {
        en: "Affordably list and manage properties",
        es: "Enlista y gestiona propiedades de manera màs sencilla.",
      },
      {
        en: "Gain an additional marketing channel to drive organic growth.",
        es: "Obtén un canal adicional de marketing para impulsar el crecimiento orgánico.",
      },
    ],
    image: "images/property.svg",
  },
  {
    title: {
      en: "Manage your Realty Team",
      es: "Administra tu equipo de bienes raices",
    },
    points: [
      {
        en: "Invite and manage your realty team",
        es: "Invita y gestiona tu equipo de bienes raíces.",
      },
      {
        en: "Manage your teams listings",
        es: "Administra los listados de tus equipos.",
      },
      {
        en: "Track valuable sales analytics for your team such as sales history, average monthly sales, and more",
        es: "Realiza un seguimiento de análisis de ventas para su equipo, como el historial de ventas, el promedio de ventas mensuales y más.",
      },
    ],
    image: "images/team.svg",
  },
  {
    title: {
      en: "Connect with Clients Globally & Easily",
      es: "Contáctate con clientes fácilmente a nivel global",
    },
    points: [
      {
        en: "Chat with clients in-app.",
        es: "Chatea con tus clientes en línea",
      },
      {
        en: "Clients can schedule appointments with you directly through Casavi.",
        es: "Los clientes pueden programar citas contigo directamente a través de Casavi.",
      },
      {
        en: "Connect your social media accounts so that clients can see your business content in one click!",
        es: "Conecta tus redes sociales para que los clientes puedan ver el contenido de tu negocio con un solo click",
      },
    ],
    image: "images/connect.svg",
  },
];

export const featuresTitles = [
  {
    title1: { en: "FEATURES", es: "CARACTERÍSTICAS" },
    title2: { en: "Casavi Features", es: "Características de Casavi" },
    description: [
      {
        en: "A streamlined and affordable way to manage your property",
        es: "Una forma simplificada y asequible de gestionar tus listados de",
      },
      {
        en: "listings, and realty business, all in one place.",
        es: "propiedades y tu negocio inmobiliario, todo en un solo lugar.",
      },
    ],
  },
  {
    title1: { en: "PRICING", es: "PRECIOS O PLANES" },
    title2: {
      en: "Simple, transparent pricing",
      es: "Precios simples y transparentes",
    },
    description: [
      {
        en: "Pricing you can trust, for a product you can rely on",
        es: "Precios en los que puedes confiar,",
      },
      {
        en: "",
        es: "para un producto en el que puedes depender.",
      }
    ],
  },
  {
    title1: { en: "FAQ's", es: "FAQ’s" },
    title2: { 
      en: "Let’s get down to business", 
      es: "Vamos al punto" 
    },
    description: [
      {
        en: "How can we help?",
        es: "¿En qué podemos ayudarte?",
      },
    ],
  },
];

export const pricing = [
  {
    title: { en: "Max Plan", es: "Plan Máximo" },
    price: "$195",
    priceFrequency: { en: "/mo", es: "/mes" },
    priceDetails: { en: "$3.90 USD per listing", es: "USD $3.90 por listado" },
    description: { en: "List up to 50 properties for 30 days", es: "Enumere hasta 50 propiedades durante 30 días" },
    features: [
      { en: "Up to 10 photos & 1 video", es: "Hasta 10 fotos y 1 video" },
      { en: "Unlimited edits to listings", es: "Ediciones ilimitadas a los listados" },
      { en: "Ability to manage your team", es: "Capacidad para gestionar tu equipo" },
      { en: "Ability to message with clients", es: "Capacidad para enviar mensajes a los clientes" },
    ],
    cta: { en: "Select Plan", es: "Seleccionar Plan" },
    type: "normal,max",
    stripe:'prod_QFbHMyshMRZawQ'
  },
  {
    title: { en: "Premium Plan", es: "Plan Premium" },
    price: "$75",
    priceFrequency: { en: "/mo", es: "/mes" },
    priceDetails: { en: "$7.50 USD per listing", es: "USD $7.50 por listado" },
    description: { en: "List up to 10 properties for 30 days", es: "Enumere hasta 10 propiedades durante 30 días" },
    features: [
      { en: "Up to 10 photos & 1 video", es: "Hasta 10 fotos y 1 video" },
      { en: "Unlimited edits to listings", es: "Ediciones ilimitadas a los listados" },
      { en: "Ability to manage your team", es: "Capacidad para gestionar tu equipo" },
      { en: "Ability to message with clients", es: "Capacidad para enviar mensajes a los clientes" },
    ],
    cta: { en: "Select Plan", es: "Seleccionar Plan" },
    type: "normal",
    stripe:'prod_QFbGxSLs7bSJU4'
  },
  {
    title: { en: "Plus Plan", es: "Plan Plus" },
    price: "$49",
    priceFrequency: { en: "/mo", es: "/mes" },
    priceDetails: { en: "$9.80 USD per listing", es: "USD $9.80 por listado" },
    description: { en: "List up to 5 properties for 30 days", es: "Listar hasta 5 propiedades por 30 días" },
    features: [
      { en: "Up to 10 photos & 1 video", es: "Hasta 10 fotos y 1 video" },
      { en: "Unlimited edits to listings", es: "Ediciones ilimitadas a los listados" },
      { en: "Ability to manage your team", es: "Capacidad para gestionar tu equipo" },
      { en: "Ability to message with clients", es: "Capacidad para enviar mensajes a los clientes" },
    ],
    cta: { en: "Select Plan", es: "Seleccionar Plan" },
    type: "blue,popular",
    stripe:'prod_QFbF6jylpOiKO2'
  },
  {
    title: { en: "Basic Plan", es: "Plan Básico" },
    price: "$25",
    priceFrequency: { en: "/mo", es: "/mes" },
    priceDetails: { en: "$12.50 USD per listing", es: "USD $12.50 por listado" },
    description: { en: "List up to 2 properties for 30 days", es: "Listar hasta 2 propiedades por 30 días" },
    features: [
      { en: "Up to 10 photos & 1 video", es: "Hasta 10 fotos y 1 video" },
      { en: "Unlimited edits to listings", es: "Ediciones ilimitadas a los listados" },
      { en: "Ability to manage your team", es: "Capacidad para gestionar tu equipo" },
      { en: "Ability to message with clients", es: "Capacidad para enviar mensajes a los clientes" },
    ],
    cta: { en: "Select Plan", es: "Seleccionar Plan" },
    type: "normal",
    stripe:'prod_QFbEbikjv9ltat'
  },
];

export const pricingContact = [
  {
    title: { en: "Custom pricing available for Enterprises.", es: "Precios personalizados disponibles para Empresas." },
    cta: { en: "Contact Us", es: "Contáctanos" },
  },
];

export const faqs = [
  {
    question: { en: "What can I manage within Casavi?", es: "¿Qué puedo gestionar dentro de Casavi?" },
    answer: {
      en: "Casavi is built to onboard your realty team and properties for easy and seamless management. You can invite and manage your team, list and manage properties, and communicate with clients all within the app.",
      es: "Casavi está diseñado para incorporar fácilmente a tu equipo inmobiliario junto a tus propiedades para una gestión sencilla y sin problemas. Puedes gestionar a tu equipo, listar y administrar propiedades, además de comunicarte con clientes. Todo dentro de la aplicación."
    },
  },
  {
    question: { en: "How does Casavi let me interact with clients?", es: "¿Cómo me permite Casavi interactuar con los clientes?" },
    answer: {
      en: "Casavi has in-app messaging. Clients will be able to message you, letting you chat with them.",
      es: "Casavi cuenta con mensajería dentro de la aplicación. Los clientes podrán enviarte mensajes, permitiéndote chatear con ellos."
    },
  },
  {
    question: { en: "Is there a cost to edit property listings?", es: "¿Hay algún costo por editar listados de propiedades?" },
    answer: {
      en: "No. Casavi lets you edit listings as much as you’d like to make sure you can get that sale!",
      es: "¡No! ¡Casavi te permite editar los listados tanto como desees para asegurarte de conseguir esa venta!"
    },
  },
  {
    question: { en: "Are there any hidden fees?", es: "¿Hay algún cargo extra?" },
    answer: {
      en: "No. Our pricing is fully transparent. We understand the importance of cost management to maximize value on each listing.",
      es: "No. Nuestro tarifario es completamente transparente. Entendemos la importancia de la gestión de costos para maximizar el valor en cada listado."
    },
  },
  {
    question: { en: "What happens if I hit my monthly limit on listings?", es: "¿Qué sucede si alcanzo mi límite mensual de listados?" },
    answer: {
      en: "You’ll be able to either upgrade your monthly plan to access more listings per month, or you can purchase additional listings at your convenience.",
      es: "Podrás actualizar tu plan mensual para acceder a más listados por mes, o puedes comprar listados adicionales según tu conveniencia."
    },
  },
  {
    question: { en: "Why should I join the waitlist?", es: "¿Por qué debería unirme a la lista de espera?" },
    answer: {
      en: "We’re offering waitlist members a special monthly price, and an additional 5 listings for the first month to help kickstart your experience! We understand the importance of having a reliable and capable product that enables businesses to scale effectively.",
      es: "¡Estamos ofreciendo a los miembros de la lista de espera un precio mensual especial y 5 listados adicionales para el primer mes para ayudar a iniciar tu experiencia! Entendemos la importancia de tener un producto confiable y capaz que permita a las empresas escalar eficazmente."
    },
  },
];

//names of all the supabse tables in a object format
export const tables = {
  users: "Users",
  companies: "Companies",
  properties: 'properties',//'Properties_duplicate','properties',
  invites: "Invites",
  notifications: "notifications",
  plan: "plan",
  messages: "Messages",
  avatars: "users_avatar",
};


