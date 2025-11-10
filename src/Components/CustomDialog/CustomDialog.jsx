import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "./CustomDialog.scss";

const CustomDialog = ({ open, title, children, onClose, onConfirm, confirmText }) => {
  return (
    <Dialog   className="custom-dialog" open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle className="dialog-title" sx={{ m: 0, p: 2 }}>
        {title}
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className="dialog-content" dividers>
        {children}
      </DialogContent>

      <DialogActions className="dialog-actions">
        {onConfirm && (
          <Button className="dialog-button" variant="contained" color="primary" onClick={onConfirm}>
            {confirmText || "Confirm"}
          </Button>
        )}
        <Button className="confirm-btn" onClick={onClose} color="inherit">Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default CustomDialog;
