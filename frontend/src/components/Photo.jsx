import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Box, TextField, Button, Typography, Snackbar, Alert } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

function Photo({ profileId ,onImageUpload}) {
  const {t,i18n}=useTranslation();
  const [previewImage, setPreviewImage] = useState(null);
  const [fileName, setFileName] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setPreviewImage(imageURL);
      setFileName(file.name);
      setImageFile(file); 
    }
  };

  const handleCancelUpload = () => {
    setPreviewImage(null);
    setFileName('');
    setImageFile(null);
  };

  const handleSaveChanges = async () => {
    if (!imageFile) return;
  
    const formData = new FormData();
    formData.append("image", imageFile);
  
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("JWT token not found.");
      return;
    }
  
   
    const payloadBase64 = token.split('.')[1];
    const decodedPayload = JSON.parse(atob(payloadBase64));
    const userId = decodedPayload.userId;
  
    if (!userId) {
      console.error("userId not found in token.");
      return;
    }
  
    try {
 
      const profileRes = await axios.get(`http://localhost:5002/profile/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true
      });
  
      const profileId = profileRes.data._id;
  
      if (!profileId) {
        console.error("Profile ID not found in profile response.");
        return;
      }
  
      const uploadRes = await axios.post(
        `http://localhost:5002/profile/upload/${profileId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
          withCredentials: true,
        }
      );
  
      console.log(" Profile image saved:", uploadRes.data);
      setShowSuccess(true);
      handleCancelUpload();


if (onImageUpload) {
  onImageUpload();
}

    } catch (error) {
      console.error(" Failed to upload image", error.response?.data || error.message);
    }
  };
  
  
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        p: 3,
        maxWidth: 600,
        margin: '0 auto',
        border:'none',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Inter, sans-serif',
        outline:'none',
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 'bold', fontFamily: 'Georgia, Times New Roman, Times, serif',
          color:'#202040' }}>
        {t('Photo.title1')}
      </Typography>
      <Typography variant="body1" sx={{ color: '#666' }}>
      {t('Photo.title2')}
      </Typography>

      <Box
        sx={{
          width: '100%',
          maxWidth: 400,
          height: 200,
          border: '1px solid #ccc',
          borderRadius: '8px',
          backgroundColor: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {previewImage ? (
          <img
            src={previewImage}
            alt="Uploaded Preview"
            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: '8px' }}
          />
        ) : (
          <Typography variant="body2" sx={{ color: '#999' }}>
             {t('Photo.title3')}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
        <TextField
          fullWidth
          label= {t('Photo.title4')}
          value={fileName}
          size="small"
          variant="outlined"
          InputProps={{
            readOnly: true,
          }}
        />
        {previewImage ? (
          <Button
            variant="contained"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={handleCancelUpload}
          >
             {t('Photo.title5')}
          </Button>
        ) : (
          <Button
            component="label"
            variant="contained"
            sx={{ backgroundColor: '#6d28d2', color: '#fff' }}
            startIcon={<CloudUploadIcon />}
          >
            {t('Photo.title6')}
            <VisuallyHiddenInput
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
          </Button>
        )}
      </Box>

      <Button
        variant="contained"
        sx={{ backgroundColor: '#6d28d2', color: '#fff', alignSelf: 'flex-start' }}
        startIcon={<CloudUploadIcon />}
        onClick={handleSaveChanges}
      >
        {t('Photo.title7')}
      </Button>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Profile photo uploaded successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Photo;
