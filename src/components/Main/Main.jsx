import React from 'react';
import Card from '../Card/Card';
import { Container, Grid } from '@mui/material';

const Main = ({ items }) => {
  return (
    <Container sx={{ py: 5 }}> 
      
      <Grid container spacing={4}>
        
        {items.map((item) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
            <Card 
              title={item.title} 
              description={item.description} 
              image={item.image} 
            />
          </Grid>
        ))}

      </Grid>
    </Container>
  );
};

export default Main;