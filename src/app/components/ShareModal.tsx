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
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import LinkIcon from "@mui/icons-material/Link";
import IconComponent from "./IconComponent";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ open, onClose, shareUrl }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    alert("Lien copié dans le presse-papiers!");
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth sx={{
        zIndex: 9999
    }}>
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
            href={`https://wa.me/?text=${shareUrl}`}
            target="_blank"
          >
            <WhatsAppIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{ 
                color: "#8771D1",
             }}
            href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
            target="_blank"
          >
            <FacebookIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{ 
                color: "#8771D1",
             }}
            href={`mailto:?subject=Check this out&body=${shareUrl}`}
            target="_blank"
          >
            <EmailIcon fontSize="large" />
          </IconButton>
          <IconButton
            sx={{ 
                color: "#8771D1",
                ':hover': {
                    backgroundColor: "transparent"
                }
             }}
            href={`https://twitter.com/intent/tweet?url=${shareUrl}`}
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
