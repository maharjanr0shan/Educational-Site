import { Button } from "@chakra-ui/react";
import React from "react";

const PrimaryButton = ({ buttonText, onClick }) => {
  return (
    <Button
      width={{ base: "150px", lg: "200px" }}
      textAlign={"center"}
      height={"auto"}
      fontSize={{ base: "15px", lg: "20px" }}
      bg="secondaryColor"
      p={"20px"}
      fontWeight={"bold"}
      color={"white"}
      textTransform={"uppercase"}
      _hover={{ bg: "copper" }}
      onClick={onClick}
    >
      {buttonText}
    </Button>
  );
};

export default PrimaryButton;
