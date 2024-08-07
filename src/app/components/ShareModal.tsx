import React from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Button,
  Typography,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailIcon from "@mui/icons-material/Email";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import LinkIcon from "@mui/icons-material/Link";
import IconComponent from "./IconComponent";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  title: string;
  description: string;
  imageUrl: string;
}

const ShareModal: React.FC<ShareModalProps> = ({
  open,
  onClose,
  shareUrl,
  title,
  description,
  imageUrl,
}) => {

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    alert("Lien copié dans le presse-papiers!");
  };

  // Generate URLs for sharing with rich media content
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description);
  const encodedImageUrl = encodeURIComponent(imageUrl);

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedDescription}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&via=yourusername&hashtags=example`;
  const whatsappShareUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
  const emailShareUrl = `mailto:?subject=${encodedTitle}&body=${encodedDescription}%20${encodedUrl}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      sx={{
        zIndex: 9999,
      }}
    >
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        Share Listing
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {/* <Typography variant="body2" sx={{ mb: 2 }}>
          Partager
        </Typography> */}
        <Box sx={{ display: "flex", justifyContent: "space-around", mb: 2 }}>
          <IconButton
            sx={{
              color: "#8771D1",
            }}
            href={whatsappShareUrl}
            target="_blank"
          >
            <WhatsAppIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{
              color: "#8771D1",
            }}
            href={facebookShareUrl}
            target="_blank"
          >
            <FacebookIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{
              color: "#8771D1",
            }}
            href={emailShareUrl}
            target="_blank"
          >
            <EmailIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{
              color: "#8771D1",
              ":hover": {
                backgroundColor: "transparent",
              },
            }}
            href={twitterShareUrl}
            target="_blank"
          >
            {/* <LinkIcon fontSize="large" /> */}
            <IconComponent
              src="/images/logo-blue.png"
              alt="Discover"
              width={24}
              height={24}
            />
          </IconButton>
            <IconButton
                sx={{
                color: "#8771D1",
                }}
                href={linkedinShareUrl}
                target="_blank"
            >
                <LinkedInIcon fontSize="large" />
            </IconButton>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(0, 0, 0, 0.12)",
            borderRadius: "8px",
            padding: "8px",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              //border: "1px solid rgba(0, 0, 0, 0.12)",
              borderRadius: "4px",
              padding: "8px",
              width: "100%",
              mr: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {shareUrl}
          </Typography>
          <Button
            onClick={copyToClipboard}
            sx={{
              backgroundColor: "#8771D1",
              textTransform: "none",
              whiteSpace: "nowrap",
              padding: "8px",
              color: "#fff",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#594698",
              },
            }}
          >
            Copy
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;
