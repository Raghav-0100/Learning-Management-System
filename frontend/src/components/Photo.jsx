import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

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
  return (
    <div>
<h1>Photo</h1>
<h4>Add a nice photo of yourself for your profile.</h4>
{/* <img data-purpose="image-preview" src="https://img-c.udemycdn.com/user/200_H/anonymous_3.png" alt="" height="5" width="5" style="max-height:1rem;" ></img> */}
       <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      sx={{backgroundColor: "#6d28d2"}}
      startIcon={<CloudUploadIcon />}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        onChange={(event) => console.log(event.target.files)}
        multiple
      />
    </Button>
    </div>
  )
}

export default Photo