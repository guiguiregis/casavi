import FaqSection from "@/app/components/FaqSection";
import FeatureSection from "@/app/components/FeatureSection";
import "@fontsource/poppins"; // Defaults to weight 400 with all styles included.
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import HomeSection from "@/app/components/HomeSection";
import JoinWaitlistForm from "@/app/components/JoinWaitlistForm";
import PricingSection from "@/app/components/PricingSection";
import SendMailModal from "@/app/components/sendMailModal";
import {
  navItems,
  featuresTitles,
  pricing,
  faqs,
  waitlistForm,
  sendMailModal,
  footerItems,
  features,
} from "@/app/utils/data";
import { Container } from "@mui/material";
import { useRouter } from "next/router";
import { useState } from "react";

const LanguagePage = () => {
  const router = useRouter();
  const { lang } = router.query;
  const [open, setOpen] = useState(false);
  const [openSendModal, setOpenSendModal] = useState(false);
  const availableLanguages = ["en", "es"];
  const locale = availableLanguages.includes(lang as string) ? lang || "" : "en";
  console.log("LOCALE",locale);
  
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setOpenSendModal(false);
  };

  return (
    <>
      <Header
        handleClickOpen={handleClickOpen}
        navItems={navItems}
        locale={locale as string}
      />
      <Container maxWidth="xl">
        <HomeSection setOpen={setOpen} navItems={navItems} locale={locale as string} />
        <FeatureSection
          features={features}
          featureTitle={featuresTitles[0]}
          locale={locale as string}
        />
        <PricingSection
          pricings={pricing}
          setOpen={setOpenSendModal}
          featureTitle={featuresTitles[1]}
          locale={locale as string}
        />
        <FaqSection
          faqs={faqs}
          featureTitle={featuresTitles[2]}
          locale={locale as string}
        />
        <JoinWaitlistForm
          locale={locale as string}
          open={open}
          handleClickOpen={handleClickOpen}
          handleClose={handleClose}
          waitlistForm={waitlistForm[0]}
        />
        <SendMailModal
          open={openSendModal}
          handleClose={handleClose}
          sendMailModal={sendMailModal[0]}
          locale={locale as string}
        />
      </Container>
      <Footer footerItems={footerItems} navItems={navItems} locale={locale as string} />
    </>
  );
};

export default LanguagePage;
