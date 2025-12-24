import { Box, Grid, GridItem, Image, Text } from "@chakra-ui/react";
import React from "react";

const PortfolioGridItem = ({ src, alt, colSpan, rowSpan, description }) => {
  return (
    <GridItem colSpan={colSpan} rowSpan={rowSpan} position="relative">
      <Image src={src} alt={alt} boxSize="100%" objectFit="cover" />
      <Box
        position="absolute"
        bottom="0"
        left="0"
        right="0"
        top="0"
        bg="rgba(67, 103, 146, 0.7)"
        color="white"
        display="flex"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        opacity="0"
        transition="opacity 0.3s"
        _hover={{ opacity: 1 }}
      >
        <Text p={4}>{description}</Text>
      </Box>
    </GridItem>
  );
};

const PortfolioGrid = () => {
  return (
    <Box mx="auto">
      <Grid
        templateRows={{ base: "repeat(4, 40vh)", md: "repeat(2, 40vh)" }}
        templateColumns={{ base: "repeat(1, 1fr)", md: "repeat(4, 1fr)" }}
        gap="1"
      >
        <PortfolioGridItem
          src="https://images.unsplash.com/photo-1665686306265-c52ee9054479"
          alt="Portfolio Image 1"
          colSpan={{ base: 1, md: 1 }}
          rowSpan={{ base: 1, md: 1 }}
          description="Project Description 1"
        />
        <PortfolioGridItem
          src="https://images.unsplash.com/photo-1532619187608-e5375cab36aa"
          alt="Portfolio Image 2"
          colSpan={{ base: 1, md: 1 }}
          rowSpan={{ base: 1, md: 1 }}
          description="Project Description 2"
        />
        <PortfolioGridItem
          src="https://plus.unsplash.com/premium_photo-1661274038674-4af6db432393"
          alt="Portfolio Image 3"
          colSpan={{ base: 1, md: 2 }}
          rowSpan={{ base: 1, md: 2 }}
          description="Project Description 3"
        />
        <PortfolioGridItem
          src="https://images.unsplash.com/photo-1543269865-cbf427effbad"
          alt="Portfolio Image 4"
          colSpan={{ base: 1, md: 2 }}
          rowSpan={{ base: 1, md: 1 }}
          description="Project Description 4"
        />
      </Grid>
    </Box>
  );
};

export default PortfolioGrid;
