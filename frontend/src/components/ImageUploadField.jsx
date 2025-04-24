import React, { useRef } from 'react';
import { Box, TextField, Button } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const ImageUploadField = ({ courseForm, setCourseForm }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setCourseForm({ ...courseForm, image: e.target.files[0] });
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <TextField
        fullWidth
        label="Image Name"
        value={courseForm.image ? courseForm.image.name : ''}
        size="small"
        variant="outlined"
        InputProps={{
          readOnly: true,
        }}
      />
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <Button
        variant="contained"
        sx={{ backgroundColor: '#6d28d2', color: '#fff' }}
        startIcon={<CloudUploadIcon />}
        onClick={() => fileInputRef.current.click()}
      >
        Upload
      </Button>
    </Box>
  );
};

export default ImageUploadField;
