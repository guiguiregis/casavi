/* eslint-disable @next/next/no-img-element */
import { Box, Button, Dialog, DialogActions, DialogContent, Typography } from '@mui/material';
import React from 'react';

interface SuccessDialogProps {
    onClose: () => void;
    open: boolean;
    locale: string;
}

const SuccessDialog: React.FC<SuccessDialogProps> = ({ onClose,open,locale }) => {
    return (
        <Dialog
        open={open}
        onClose={onClose}
        fullWidth={true}
        maxWidth="xs"
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "16px",
            maxWidth: "238px",
            height: "184px",
          },
        }}
      >
        <DialogContent sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pt: 2,
          pb:0
        }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src="/images/confirmation.svg"
              alt="Confirmation"
              width="46"
              height="46"
            />
          </Box>
          <Typography
            align="center"
            sx={{
              mt: 2,
              fontFamily: "Poppins",
              fontStyle: "normal",
              fontWeight: "medium",
              fontSize: "12px",
              color: "#333333",
            }}
          >
            {locale === 'es' ? 'Tu mensaje ha sido enviado con éxito!' : 'Your message has been successfully sent!'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={onClose}
            fullWidth
            sx={{
              m: 1,
              height: "38px",
              fontSize: "12px",
              borderRadius: "8px",
              backgroundColor: "#F5F5F5",
              color: "#3B404A",
              fontFamily: "Poppins, sans-serif",
              fontWeight: "medium",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#F5F5F5aa",
              },
            }}
          >
            {locale === 'es' ? 'Regresar al inicio' : 'Back to Site'}
          </Button>
        </DialogActions>
      </Dialog>
    );
};

export default SuccessDialog;