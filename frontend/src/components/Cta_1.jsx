import { Box, HStack, Text, Heading, VStack } from "@chakra-ui/react";
import React from "react";

const Cta_1 = () => {
  return (
    <Box
      minH="200px"
      backgroundColor="primaryColor"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <HStack
        spacing={{ base: 4, sm: 8 }}
        align="center"
        color="white"
        className="containerClass"
        justifyContent="space-between"
        flexDirection={{ base: "column", md: "row" }}
        textAlign={{ base: "center", md: "left" }}
      >
        <VStack
          spacing={2}
          align={{ base: "center", md: "flex-start" }}
          width="100%"
        >
          <Box>
            <Text as="h2">Book an appointment quickly? </Text>
            <Heading as="h1" display="inline" fontSize="inherit">
              Call us now!
            </Heading>
          </Box>
          <Text fontSize={{ base: "sm", md: "md" }}>
            We provide dedicated support 24/7 for any of your questions.
          </Text>
        </VStack>
        <Heading
          as="h2"
          textAlign={{ base: "center", md: "right" }}
          mt={{ base: 4, md: 0 }}
          width={{ base: "100%", md: "auto" }}
          whiteSpace="nowrap"
        >
          +977-9800000000
        </Heading>
      </HStack>
    </Box>
  );
};

export default Cta_1;
