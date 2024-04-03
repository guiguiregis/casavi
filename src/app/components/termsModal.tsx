import React, { useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Typography, Button, Link } from '@mui/material';

interface JoinWaitlistFormProps {
    open: boolean;
    handleClose: () => void;
  }

const TermsModal: React.FC<JoinWaitlistFormProps> = ({
    open,
    handleClose,
  }) => {

  return (
    <Box>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle id="terms-of-service-title">Casavi Terms of Service</DialogTitle>
        <DialogContent dividers>
          <Typography gutterBottom>Effective Date: April 2, 2024</Typography>
          <Typography gutterBottom>Welcome to Casavi!</Typography>
          <Typography paragraph>
            {`These Terms of Service ("Terms") govern your access to and use of the services provided by Casavi, Inc. ("Casavi", "we", "us", or "our"), including our website, applications, and any software, content, functionality, and services offered on or through them (collectively, the "Services").`}
          </Typography>
          <Typography paragraph>
            {`By accessing or using the Services, you ("User", "you", "Client", or "Realtor") agree to be bound by these Terms. If you are using the Services on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these Terms, in which case the terms "User", "you", or "your" shall refer to such entity.`}
          </Typography>
          <Typography variant="h6">1. Use of Services</Typography>
          <Typography paragraph>
            a. Eligibility: You must be at least 18 years old to use the Services. By agreeing to these Terms, you represent and warrant that you are of legal age to form a binding contract with Casavi.
          </Typography>
          <Typography paragraph>
            b. Account Registration: To access certain features of the Services, you must register for an account. When you register, you agree to provide accurate, current, and complete information about yourself and to promptly update such information to keep it accurate, current, and complete.
          </Typography>
          <Typography paragraph>
            c. User Responsibilities: You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer or device. You agree to accept responsibility for all activities that occur under your account or password.
          </Typography>
          <Typography variant="h6">2. Content</Typography>
          <Typography paragraph>
            {`a. User Content: The Services may allow you to upload, submit, store, send, or receive content and data ("User Content"). You retain ownership of any intellectual property rights that you hold in that User Content. When you upload, submit, store, send, or receive User Content to or through the Services, you give Casavi a worldwide license to use, host, store, reproduce, modify, create derivative works, communicate, publish, publicly perform, publicly display and distribute such content.`}
          </Typography>
          <Typography paragraph>
            {`b. Casavi Content: Except for User Content, all content made available through the Services, including texts, graphics, logos, images, as well as the compilation thereof, and any software used on the Services ("Casavi Content"), is the property of Casavi or its suppliers and protected by copyright and other laws.`}
          </Typography>
          <Typography variant="h6">3. Prohibited Conduct</Typography>
          <Typography paragraph>
            You agree not to use the Services: 
          </Typography>
          <Typography paragraph>
            a. In any way that violates any applicable national, federal, state, local, or international law or regulation.
          </Typography>
          <Typography paragraph>
            b. For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.
          </Typography>
          <Typography paragraph>
            c. To transmit, or procure the sending of, any advertising or promotional material without our prior written consent.
          </Typography>
          <Typography paragraph>
            d. To impersonate or attempt to impersonate Casavi, a Casavi employee, another user, or any other person or entity.
          </Typography>
          {/* Continuation of the Terms */}
          <Typography variant="h6">4. Termination</Typography>
          <Typography paragraph>
            Casavi may terminate or suspend your account and bar access to the Services immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
          </Typography>
          <Typography variant="h6">5. Disclaimers</Typography>
          <Typography paragraph>
            {`The Services are provided on an "as is" and "as available" basis. Casavi makes no representations or warranties of any kind, express or implied, as to the operation of their services, or the information, content, materials, or products included on their services.`}
          </Typography>
          <Typography variant="h6">6. Limitation of Liability</Typography>
          <Typography paragraph>
            In no event will Casavi, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the services.
          </Typography>
          <Typography variant="h6">7. Governing Law</Typography>
          <Typography paragraph>
            These Terms shall be governed and construed in accordance with the laws of Ontario, Canada, without regard to its conflict of law provisions.
          </Typography>
          <Typography variant="h6">8. Changes to Terms</Typography>
          <Typography paragraph>
            {`We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide at least 30 days' notice prior to any new terms taking effect.`}
          </Typography>
          <Typography variant="h6">9. Contact Us</Typography>
          <Typography paragraph>
            If you have any questions about these Terms, please contact us at{' '}
            <Link href="mailto:info@casavi.ca" sx={{ color: 'inherit', textDecoration: 'none' }}>
              info@casavi.ca
            </Link>.
          </Typography>
          <Typography paragraph>
            {`By using Casavi's Services, you acknowledge that you have read these Terms of Service and agree to be bound by them.`}
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default TermsModal;
