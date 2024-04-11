import React, { useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Typography, Button, Link } from '@mui/material';
import { HomeProps } from '../utils/interfaces';

interface JoinWaitlistFormProps {
    open: boolean;
    handleClose: () => void;
    locale: 'en' | 'es';
  }

  const translations = {
    en: {
      title: "Casavi Privacy Policy",
      effectiveDate: "Effective Date: April 2, 2024",
      introductionTitle: `Introduction`,
      introduction: `Casavi, Inc. ("Casavi", "we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our mobile application, or engage with our other services (collectively, the "Services"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the Services.`,
      informationTitle: `Information We Collect`,
      informationWeCollect: `We may collect information about you in a variety of ways. The information we may collect via the Services includes:`,
      personalData: `a. Personal Data: Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, and interests, that you voluntarily give to us when you register with the Services or when you choose to participate in various activities related to the Services.`,
      derivativeData: `b. Derivative Data: Information our servers automatically collect when you access the Services, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the Services.`,
      financialData: `c. Financial Data: Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services.`,
      useOfYourInformationTitle: `Use of Your Information`,
      useOfYourInformation: `Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Services to:`,
      disclosureTitle: `Disclosure of Your Information`,
      disclosureOfYourInformation: `We may share information we have collected about you in certain situations. Your information may be disclosed as follows:`,
      byLawOrToProtectRights: `By Law or to Protect Rights: If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.`,
      thirdPartyServiceProviders: `Third-Party Service Providers: We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, customer service, and marketing assistance.`,
      thirdPartyWebsites: `The Services may contain links to third-party websites and applications of interest, including advertisements and external services, that are not affiliated with us. Once you have used these links to leave the Services, any information you provide to these third parties is not covered by this Privacy Policy.`,
      securityTitle: `Security of Your Information`,
      securityOfYourInformation: `We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.`,
      policyForChildren: `We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.`,
      contactUsTitle: `Contact Us`,
      changePolicy: `Changes to This Privacy Policy`,
      changesToThisPrivacyPolicy: `We may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.`,
      contactUs: "If you have questions or comments about this Privacy Policy, please contact us at ",
    },
    es: {
      title: "Política de Privacidad de Casavi",
      effectiveDate: "Fecha de Vigencia: 2 de abril de 2024",
      introductionTitle: `Introducción`,
      introduction: `Casavi, Inc. ("Casavi", "nosotros", "nos", o "nuestro") se compromete a proteger su privacidad. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y protegemos su información cuando visita nuestro sitio web, utiliza nuestra aplicación móvil o se involucra con nuestros otros servicios (colectivamente, los "Servicios"). Por favor, lea esta política de privacidad cuidadosamente. Si no está de acuerdo con los términos de esta política de privacidad, por favor no acceda a los Servicios.`,
      informationTitle: `Información recopilada`,
      informationWeCollect: `Podemos recopilar información sobre usted de varias maneras. La información que podemos recopilar a través de los Servicios incluye:`,
      personalData: `a. Datos Personales: Información personal identificable, como su nombre, dirección de envío, dirección de correo electrónico, y número de teléfono, e información demográfica, como su edad, género e intereses, que usted nos proporciona voluntariamente cuando se registra en los Servicios o cuando elige participar en varias actividades relacionadas con los Servicios.`,
      derivativeData: `b. Datos Derivados: Información que nuestros servidores recopilan automáticamente cuando accede a los Servicios, como su dirección IP, tipo de navegador, sistema operativo, horarios de acceso, y las páginas que ha visto directamente antes y después de acceder a los Servicios.`,
      financialData: `c. Datos Financieros: Información financiera, como datos relacionados con su método de pago (por ejemplo, número de tarjeta de crédito válido, marca de la tarjeta, fecha de vencimiento) que podemos recopilar cuando compra, ordena, devuelve, intercambia o solicita información sobre nuestros servicios.`,
      useOfYourInformationTitle: `Use of Your Information`,
      useOfYourInformation: `Tener información precisa sobre usted nos permite proporcionarle una experiencia suave, eficiente y personalizada. Específicamente, podemos usar la información recopilada sobre usted a través de los Servicios para:`,
      disclosureTitle: `Disclosure of Your Information`,
      disclosureOfYourInformation: `Podemos compartir información que hemos recopilado sobre usted en ciertas situaciones. Su información puede ser divulgada de la siguiente manera:`,
      byLawOrToProtectRights: `Por Ley o para Proteger Derechos: Si creemos que la liberación de información sobre usted es necesaria para responder a un proceso legal, investigar o remediar posibles violaciones de nuestras políticas, o proteger los derechos, propiedad y seguridad de otros, podemos compartir su información según lo permitido o requerido por cualquier ley, reglamento o normativa aplicable.`,
      thirdPartyServiceProviders: `Proveedores de Servicios de Terceros: Podemos compartir su información con terceros que realizan servicios para nosotros o en nuestro nombre, incluyendo procesamiento de pagos, análisis de datos, entrega de correos electrónicos, servicios de alojamiento, servicio al cliente y asistencia de marketing.`,
      thirdPartyWebsites: `Los Servicios pueden contener enlaces a sitios web y aplicaciones de terceros de interés, incluyendo anuncios y servicios externos, que no están afiliados con nosotros. Una vez que haya utilizado estos enlaces para salir de los Servicios, cualquier información que proporcione a estos terceros no está cubierta por esta Política de Privacidad.`,
      securityTitle: `Security of Your Information`,
      securityOfYourInformation: `Utilizamos medidas de seguridad administrativas, técnicas y físicas para ayudar a proteger su información personal. Si bien hemos tomado medidas razonables para asegurar la información personal que nos proporciona, tenga en cuenta que, a pesar de nuestros esfuerzos, ninguna medida de seguridad es perfecta o impenetrable, y ningún método de transmisión de datos puede garantizarse contra cualquier intercepción u otro tipo de mal uso.`,
      policyForChildren: `No solicitamos conscientemente información de o comercializamos a niños menores de 13 años. Si se entera de cualquier dato que hayamos recopilado de niños menores de 13 años, contáctenos utilizando la información de contacto proporcionada a continuación.`,
      changePolicy: `Cambios en esta Política de Privacidad`,
      changesToThisPrivacyPolicy: `Podemos actualizar esta Política de Privacidad de vez en cuando para reflejar, por ejemplo, cambios en nuestras prácticas o por otras razones operativas, legales o regulatorias.`,
      contactUsTitle: `Contáctanos`,
      contactUs: "Si tiene preguntas o comentarios sobre esta Política de Privacidad, contáctenos en ",
    },
    // Add more languages or specific localizations here if needed...
  };
  

const PrivacyPolicyModal: React.FC<JoinWaitlistFormProps> = ({
    open,
    handleClose,
    locale
  }) => {

  const t = translations[locale]; // Short for 'translate'

  return (
    <Box>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>{t.title}</DialogTitle>
        <DialogContent dividers>
          <Typography paragraph>
            {t.effectiveDate}
          </Typography>
          <Typography gutterBottom variant="h6">
            {t.introductionTitle}
          </Typography>
          <Typography paragraph>
            {t.introduction}
          </Typography>
          <Typography gutterBottom variant="h6">
            {t.informationTitle}
          </Typography>
          <Typography paragraph>
            {t.informationWeCollect}
          </Typography>
          <Typography paragraph>
            {t.personalData}
          </Typography>
          <Typography paragraph>
            {t.derivativeData}
          </Typography>
          <Typography paragraph>
            {t.financialData}
          </Typography>
          <Typography gutterBottom variant="h6">
            {t.useOfYourInformationTitle}
          </Typography>
          <Typography paragraph>
            {t.useOfYourInformation}
          </Typography>
          <Typography gutterBottom variant="h6">
            {t.disclosureTitle}
          </Typography>
          <Typography paragraph>
            {t.disclosureOfYourInformation}
          </Typography>
          <Typography paragraph>
            {t.byLawOrToProtectRights}
          </Typography>
          <Typography paragraph>
            {t.thirdPartyWebsites}
          </Typography>
          <Typography gutterBottom variant="h6">
            {t.securityTitle}
          </Typography>
          <Typography paragraph>
            {t.securityOfYourInformation}
          </Typography>
          <Typography gutterBottom variant="h6">
            Policy for Children
          </Typography>
            <Typography paragraph>
            {t.policyForChildren}
            </Typography>
          <Typography gutterBottom variant="h6">
            {t.changePolicy}
          </Typography>
            <Typography paragraph>
            {t.changesToThisPrivacyPolicy}
            </Typography>
          <Typography gutterBottom variant="h6">
            {t.contactUsTitle}
          </Typography>
          <Typography paragraph>
            {t.contactUs}
            <Link href="mailto:info@casavi.ca" sx={{ color: 'purple' }}>
              info@casavi.ca
            </Link>.
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default PrivacyPolicyModal;
