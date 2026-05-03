import React from 'react';
import { Card as MuiCard, CardContent, CardMedia, Typography, Button, CardActions } from '@mui/material';

const Card = ({ title, description, image }) => {
  const handleAlert = () => {
    alert(title);
  };

  return (
    <MuiCard sx={{ maxWidth: 345, borderRadius: 2, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="180"
        image={image}
        alt={title}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
        <Button 
          variant="contained" 
          onClick={handleAlert}
          sx={{ borderRadius: 20 }} // Робимо кнопку більш закругленою
        >
          Дізнатися більше
        </Button>
      </CardActions>
    </MuiCard>
  );
};
export default Card;