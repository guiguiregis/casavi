import React, { useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Typography, Button, Link } from '@mui/material';

interface JoinWaitlistFormProps {
    open: boolean;
    handleClose: () => void;
    locale: 'en' | 'es';
  }

  const termsTranslations = {
    en: {
      title: "Casavi Terms of Service",
      effectiveDate: "Effective Date: April 2, 2024",
      welcome: "Welcome to Casavi!",
      introduction: `These Terms of Service ("Terms") govern your access to and use of the services provided by Casavi, Inc. ("Casavi", "we", "us", or "our"), including our website, applications, and any software, content, functionality, and services offered on or through them (collectively, the "Services"). By accessing or using the Services, you ("User", "you", "Client", or "Realtor") agree to be bound by these Terms. If you are using the Services on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these Terms, in which case the terms "User", "you", or "your" shall refer to such entity.`,
      useOfServices: [
        `Eligibility: You must be at least 18 years old to use the Services. By agreeing to these Terms, you represent and warrant that you are of legal age to form a binding contract with Casavi.`,
        `Account Registration: To access certain features of the Services, you must register for an account. When you register, you agree to provide accurate, current, and complete information about yourself and to promptly update such information to keep it accurate, current, and complete.`,
        `User Responsibilities: You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or device. You agree to accept responsibility for all activities that occur under your account or password.`,
      ],
      content: [
        `User Content: The Services may allow you to upload, submit, store, send, or receive content and data ("User Content"). You retain ownership of any intellectual property rights that you hold in that User Content. When you upload, submit, store, send, or receive User Content to or through the Services, you give Casavi a worldwide license to use, host, store, reproduce, modify, create derivative works, communicate, publish, publicly perform, publicly display and distribute such content.`,
        `Casavi Content: Except for User Content, all content made available through the Services, including texts, graphics, logos, images, as well as the compilation thereof, and any software used on the Services ("Casavi Content"), is the property of Casavi or its suppliers and protected by copyright and other laws.`,
      ],
      prohibitedConduct: [
        `In any way that violates any applicable national, federal, state, local, or international law or regulation.`,
        `For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.`,
        `To transmit, or procure the sending of, any advertising or promotional material without our prior written consent.`,
        `To impersonate or attempt to impersonate Casavi, a Casavi employee, another user, or any other person or entity.`,
      ],
      termination: `Casavi may terminate or suspend your account and bar access to the Services immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.`,
      disclaimers: `The Services are provided on an "as is" and "as available" basis. Casavi makes no representations or warranties of any kind, express or implied, as to the operation of their services, or the information, content, materials, or products included on their services.`,
      limitationOfLiability: `In no event will Casavi, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the services.`,
      governingLaw: `These Terms shall be governed and construed in accordance with the laws of Ontario, Canada, without regard to its conflict of law provisions.`,
      changesToTerms: `We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect.`,
      contactUs: `If you have any questions about these Terms, please contact us at info@casavi.ca.`,
      acknowledgment: `By using Casavi's Services, you acknowledge that you have read these Terms of Service and agree to be bound by them.`,
    },
    es: {
      title: "Términos de Servicio de Casavi",
      effectiveDate: "Fecha Efectiva: 2 de abril de 2024",
      welcome: "¡Bienvenido a Casavi!",
      introduction: `Estos Términos de Servicio ("Términos") gobiernan su acceso y uso de los servicios proporcionados por Casavi, Inc. ("Casavi", "nosotros", "nos", o "nuestro"), incluyendo nuestro sitio web, aplicaciones, y cualquier software, contenido, funcionalidad y servicios ofrecidos a través de ellos (colectivamente, los "Servicios"). Al acceder o usar los Servicios, usted ("Usuario", "usted", "Cliente", o "Realtor") acepta estar vinculado por estos Términos. Si está utilizando los Servicios en nombre de una empresa u otra entidad legal, representa que tiene la autoridad para vincular a dicha entidad a estos Términos, en cuyo caso los términos "Usuario", "usted", o "su" se referirán a dicha entidad.`,
      useOfServices: [
        `Elegibilidad: Debe tener al menos 18 años para usar los Servicios. Al aceptar estos Términos, usted declara y garantiza que tiene la edad legal para formar un contrato vinculante con Casavi.`,
        `Registro de Cuenta: Para acceder a ciertas características de los Servicios, debe registrar una cuenta. Cuando se registra, acepta proporcionar información precisa, actual y completa sobre usted y actualizar dicha información prontamente para mantenerla precisa, actual y completa.`,
        `Responsabilidades del Usuario: Usted es responsable de mantener la confidencialidad de su cuenta y contraseña y de restringir el acceso a su computadora o dispositivo. Acepta asumir la responsabilidad de todas las actividades que ocurran bajo su cuenta o contraseña.`,
      ],
      content: [
        `Contenido del Usuario: Los Servicios pueden permitirle cargar, enviar, almacenar, enviar o recibir contenido y datos ("Contenido del Usuario"). Usted conserva la propiedad de cualquier derecho de propiedad intelectual que posea en ese Contenido del Usuario. Cuando carga, envía, almacena, envía o recibe Contenido del Usuario hacia o a través de los Servicios, otorga a Casavi una licencia mundial para usar, alojar, almacenar, reproducir, modificar, crear obras derivadas, comunicar, publicar, realizar públicamente, mostrar públicamente y distribuir dicho contenido.`,
        `Contenido de Casavi: Excepto por el Contenido del Usuario, todo el contenido disponible a través de los Servicios, incluidos textos, gráficos, logotipos, imágenes, así como la compilación de los mismos, y cualquier software utilizado en los Servicios ("Contenido de Casavi"), es propiedad de Casavi o sus proveedores y está protegido por leyes de derechos de autor y otras leyes.`,
      ],
      prohibitedConduct: [
        `De cualquier manera que viole cualquier ley o regulación nacional, federal, estatal, local o internacional aplicable.`,
        `Con el propósito de explotar, dañar o intentar explotar o dañar a menores de edad de cualquier manera.`,
        `Para transmitir o procurar el envío de cualquier material publicitario o promocional sin nuestro consentimiento previo por escrito.`,
        `Para hacerse pasar o intentar hacerse pasar por Casavi, un empleado de Casavi, otro usuario o cualquier otra persona o entidad.`,
      ],
      termination: `Casavi puede terminar o suspender su cuenta y prohibir el acceso a los Servicios inmediatamente, sin previo aviso o responsabilidad, a nuestro exclusivo criterio, por cualquier motivo y sin limitación, incluyendo pero no limitado a una violación de los Términos.`,
      disclaimers: `Los Servicios se proporcionan "tal cual" y "según estén disponibles". Casavi no hace declaraciones ni garantías de ningún tipo, expresas o implícitas, en cuanto a la operación de sus servicios, o la información, contenido, materiales o productos incluidos en sus servicios.`,
      limitationOfLiability: `En ningún caso Casavi, ni sus directores, empleados, socios, agentes, proveedores o afiliados, serán responsables por daños indirectos, incidentales, especiales, consecuentes o punitivos, incluyendo sin limitación, pérdida de beneficios, datos, uso, buena voluntad u otras pérdidas intangibles, resultantes de su acceso a o uso de o incapacidad para acceder o usar los servicios.`,
      governingLaw: `Estos Términos se regirán e interpretarán de acuerdo con las leyes de Ontario, Canadá, sin tener en cuenta sus disposiciones sobre conflictos de leyes.`,
      changesToTerms: `Nos reservamos el derecho, a nuestro exclusivo criterio, de modificar o reemplazar estos Términos en cualquier momento. Proporcionaremos al menos 30 días de aviso antes de que los nuevos términos entren en vigor.`,
      contactUs: `Si tiene alguna pregunta sobre estos Términos, contáctenos en info@casavi.ca.`,
      acknowledgment: `Al usar los Servicios de Casavi, usted reconoce que ha leído estos Términos de Servicio y acepta estar vinculado por ellos.`,
    },
  };
  

const TermsModal: React.FC<JoinWaitlistFormProps> = ({
    open,
    handleClose,
    locale
  }) => {

    const t = termsTranslations[locale];

  return (
    <Box>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle id="terms-of-service-title">{t.title}</DialogTitle>
        <DialogContent dividers>
          <Typography gutterBottom>{t.effectiveDate}</Typography>
          <Typography gutterBottom>{t.welcome}</Typography>
          <Typography paragraph>{t.introduction}</Typography>
          <Typography variant="h6">1. Use of Services</Typography>
          {t.useOfServices.map((text, index) => (
            <Typography key={index} paragraph>
              {index+1}. {text}
            </Typography>
          ))}
          <Typography variant="h6">2. Content</Typography>
          {t.content.map((text, index) => (
            <Typography key={index} paragraph>
              {`a.${index+1}`} {text}
            </Typography>
          ))}
          <Typography variant="h6">3. Prohibited Conduct</Typography>
          {t.prohibitedConduct.map((text, index) => (
            <Typography key={index} paragraph>
              {`a.${index+1}`} {text}
            </Typography>
          ))}
          <Typography variant="h6">4. Termination</Typography>
          <Typography paragraph>{t.termination}</Typography>
          <Typography variant="h6">5. Disclaimers</Typography>
          <Typography paragraph>{t.disclaimers}</Typography>
          <Typography variant="h6">6. Limitation of Liability</Typography>
          <Typography paragraph>{t.limitationOfLiability}</Typography>
          <Typography variant="h6">7. Governing Law</Typography>
          <Typography paragraph>{t.governingLaw}</Typography>
          <Typography variant="h6">8. Changes to Terms</Typography>
          <Typography paragraph>{t.changesToTerms}</Typography>
          <Typography variant="h6">9. Contact Us</Typography>
          <Typography paragraph>
            {t.contactUs}{' '}
            <Link href="mailto:info@casavi.ca" sx={{ color: 'inherit', textDecoration: 'none' }}>
              info@casavi.ca
            </Link>.
          </Typography>
          <Typography paragraph>{t.acknowledgment}</Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TermsModal;
