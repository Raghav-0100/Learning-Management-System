import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Box, TextField, Button, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';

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

function Photo() {
  const [previewImage, setPreviewImage] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setPreviewImage(imageURL);
      setFileName(file.name);
    }
  };

  const handleCancelUpload = () => {
    setPreviewImage(null);
    setFileName('');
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
        maxHeight: 1000,
        margin: '0 auto',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa',
          fontFamily: 'Inter, sans-serif'
      }}
    >
      <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#333',  fontFamily: 'Inter, sans-serif' }}>
        Photo
      </Typography>
      <Typography variant="body1" sx={{ color: '#666' ,  fontFamily: 'Inter, sans-serif'}}>
        Add a nice photo of yourself for your profile.
      </Typography>

      <Box
        sx={{
          width: '100%',
          maxWidth: 400,
          maxHeight:'100%',
          height: 200,
          border: '1px solid #ccc',
          borderRadius: '8px',
          backgroundColor: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
            fontFamily: 'Inter, sans-serif'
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
            No image uploaded yet
          </Typography>
        )}
      </Box>
    
          <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          width: '100%',
            fontFamily: 'Inter, sans-serif'
        }}
      >
        <TextField
          fullWidth
          label="File Name"
          value={fileName}
          id="outlined-size-small"
          defaultValue="Small"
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
            Cancel
          </Button>
        ) : (
          <Button
            component="label"
            variant="contained"
            sx={{ backgroundColor: '#6d28d2', color: '#fff' }}
            startIcon={<CloudUploadIcon />}
          >
            Upload
            <VisuallyHiddenInput
              type="file"
              onChange={handleFileChange}
            />
          </Button>
        )}
      </Box>

      <Button
            component="label"
            variant="contained"
            sx={{ backgroundColor: '#6d28d2', color: '#fff', mr:60 }}
            startIcon={<CloudUploadIcon />}
          >
            Save
            <VisuallyHiddenInput
              type="file"
              onChange={handleFileChange}
            />
          </Button>

    </Box>
  );
}

export default Photo;
