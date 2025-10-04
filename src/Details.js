import React from "react";
import { useParams } from "react-router-dom";
import { Typography} from "@mui/material";
import Slider from "react-slick";

const apartments = {
  1: {
    name: "Cozy Studio",
    description: "A cozy studio perfect for a single person or a couple.",
    features: ["Modern design", "Prime location", "Fully furnished"],
    images: [
      "https://via.placeholder.com/400x300?text=Living+Room",
      "https://via.placeholder.com/400x300?text=Bedroom",
      "https://via.placeholder.com/400x300?text=Kitchen",
    ],
  },
  2: {
    name: "Luxury Apartment",
    description: "A luxurious apartment with premium features.",
    features: ["Swimming pool", "Gym", "24/7 Security"],
    images: [
      "https://via.placeholder.com/400x300?text=Balcony",
      "https://via.placeholder.com/400x300?text=Living+Room",
      "https://via.placeholder.com/400x300?text=Kitchen",
    ],
  },
};

function Details() {
  const { id } = useParams();
  const apartment = apartments[id];

  return apartment ? (
    <div>
      <Typography variant="h4">{apartment.name}</Typography>
      <Typography variant="body1" gutterBottom>
        {apartment.description}
      </Typography>
      <Typography variant="h6">Features:</Typography>
      <ul>
        {apartment.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <Slider dots={true} infinite={true}>
        {apartment.images.map((img, index) => (
          <div key={index}>
            <img src={img} alt={`Slide ${index + 1}`} style={{ width: "100%" }} />
          </div>
        ))}
      </Slider>
    </div>
  ) : (
    <Typography variant="h6">Apartment not found.</Typography>
  );
}

export default Details;
