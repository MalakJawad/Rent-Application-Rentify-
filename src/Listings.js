import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardMedia, CardContent, Typography, Button, Grid } from "@mui/material";

const mockData = [
  {
    id: 1,
    name: "Cozy Studio",
    location: "Downtown",
    price: "$800/month",
    description: "A modern studio perfect for individuals or couples.",
    image: "https://via.placeholder.com/300x200?text=Cozy+Studio",
  },
  {
    id: 2,
    name: "Luxury Apartment",
    location: "Uptown",
    price: "$1500/month",
    description: "Spacious and luxurious apartment with all amenities.",
    image: "https://via.placeholder.com/300x200?text=Luxury+Apartment",
  },
];

function Listings() {
  const [apartments, setApartments] = useState([]);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => setApartments(mockData), 1000);
  }, []);

  return (
    <div>
      <Typography variant="h4" gutterBottom>
        Available Apartments
      </Typography>
      <Grid container spacing={3}>
        {apartments.map((apt) => (
          <Grid item xs={12} sm={6} md={4} key={apt.id}>
            <Card>
              <CardMedia
                component="img"
                alt={apt.name}
                height="200"
                image={apt.image}
              />
              <CardContent>
                <Typography variant="h6">{apt.name}</Typography>
                <Typography variant="body2">{apt.location}</Typography>
                <Typography variant="subtitle1">{apt.price}</Typography>
                <Typography variant="body2" style={{ marginBottom: "10px" }}>
                  {apt.description}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  component={Link}
                  to={`/details/${apt.id}`}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default Listings;
