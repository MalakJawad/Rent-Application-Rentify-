import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { Home, Apartment, Info, Email } from "@mui/icons-material";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" style={{ flexGrow: 1 }}>
          Apartments for Rent
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/" startIcon={<Home />}>
            Home
          </Button>
          <Button color="inherit" component={Link} to="/listings" startIcon={<Apartment />}>
            Listings
          </Button>
          <Button color="inherit" component={Link} to="/about" startIcon={<Info />}>
            About Us
          </Button>
          <Button color="inherit" component={Link} to="/contact" startIcon={<Email />}>
            Contact
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
