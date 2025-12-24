import React from "react";
import HeadingText from "../../components/Heading";
import PortfolioGrid from "../../components/PortfolioGrid";
import { Box } from "@chakra-ui/react";

const PortfolioCards = () => {
  return (
    <>
      <Box className="containerClass">
        <HeadingText
          mainHeading={"See Our Successful Projects"}
          subHeading={"Our Latest Projects"}
          highlightWord={"Projects"}
        />
      </Box>
      <PortfolioGrid />
    </>
  );
};

export default PortfolioCards;
