import React from "react";
import { VStack, Text, Heading } from "@chakra-ui/react";

const HeadingText = ({ mainHeading, subHeading, highlightWord }) => {
  const renderHighlightedHeading = () => {
    if (!highlightWord) return mainHeading;

    const parts = mainHeading.split(highlightWord);

    return parts.length > 1 ? (
      <>
        {parts[0]}
        <Text as="span" color="copper">
          {highlightWord}
        </Text>
        {parts[1]}
      </>
    ) : (
      mainHeading
    );
  };

  return (
    <VStack
      spacing={2}
      align="flex-start"
      justify="flex-end"
      color="black"
      py="10"
    >
      <Heading as="h1">{renderHighlightedHeading()}</Heading>
      <Text fontSize="lg">{subHeading}</Text>
    </VStack>
  );
};

export default HeadingText;
