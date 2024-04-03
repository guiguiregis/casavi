import React, { useState } from 'react';
import { Box, Dialog, DialogContent, DialogTitle, Typography, Button, Link } from '@mui/material';

interface JoinWaitlistFormProps {
    open: boolean;
    handleClose: () => void;
  }

const PrivacyPolicyModal: React.FC<JoinWaitlistFormProps> = ({
    open,
    handleClose,
  }) => {

  return (
    <Box>
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>Casavi Privacy Policy</DialogTitle>
        <DialogContent dividers>
          <Typography paragraph>
            Effective Date: April 2, 2024
          </Typography>
          <Typography gutterBottom variant="h6">
            Introduction
          </Typography>
          <Typography paragraph>
            {`Casavi, Inc. ("Casavi", "we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our mobile application, or engage with our other services (collectively, the "Services"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the Services.`}
          </Typography>
          <Typography gutterBottom variant="h6">
            Information We Collect
          </Typography>
          <Typography paragraph>
            We may collect information about you in a variety of ways. The information we may collect via the Services includes:
          </Typography>
          <Typography paragraph>
            a. Personal Data: Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, such as your age, gender, and interests, that you voluntarily give to us when you register with the Services or when you choose to participate in various activities related to the Services.
          </Typography>
          <Typography paragraph>
            b. Derivative Data: Information our servers automatically collect when you access the Services, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the Services.
          </Typography>
          <Typography paragraph>
            c. Financial Data: Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services.
          </Typography>
          <Typography gutterBottom variant="h6">
            Use of Your Information
          </Typography>
          <Typography paragraph>
            Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Services to:
          </Typography>
          {/* Continue adding paragraphs for each section */}
          <Typography gutterBottom variant="h6">
            Disclosure of Your Information
          </Typography>
          <Typography paragraph>
            We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
          </Typography>
          <Typography paragraph>
            By Law or to Protect Rights: If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
            Third-Party Service Providers: We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, customer service, and marketing assistance.
            Third-Party Websites
          </Typography>
          <Typography paragraph>
            The Services may contain links to third-party websites and applications of interest, including advertisements and external services, that are not affiliated with us. Once you have used these links to leave the Services, any information you provide to these third parties is not covered by this Privacy Policy.
          </Typography>
          <Typography gutterBottom variant="h6">
            Security of Your Information
          </Typography>
          <Typography paragraph>
            We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
          </Typography>
          <Typography gutterBottom variant="h6">
            Policy for Children
          </Typography>
            <Typography paragraph>
                We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.
            </Typography>
          <Typography gutterBottom variant="h6">
            Changes to This Privacy Policy
          </Typography>
            <Typography paragraph>
            We may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.
            </Typography>
          <Typography gutterBottom variant="h6">
            Contact Us
          </Typography>
          <Typography paragraph>
            If you have questions or comments about this Privacy Policy, please contact us at{' '}
            <Link href="mailto:info@casavi.ca" sx={{ color: 'inherit', textDecoration: 'none' }}>
              info@casavi.ca
            </Link>.
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default PrivacyPolicyModal;
