import {
  Box,
  Flex,
  Text,
  Button,
  Input,
  Textarea,
  useColorModeValue,
  Center,
  Heading,
} from "@chakra-ui/react";
import React from "react";
import MapsIframe from "../../components/MapsIframe";
import HeadingText from "../../components/Heading";
import PrimaryButton from "../../components/PrimaryButton";

const Contact = () => {
  return (
    <>
      <Flex w="100%" h="250px" borderRadius="md" overflow="hidden">
        <MapsIframe />
      </Flex>

      <Flex
        backgroundColor="primaryColor"
        w="85%"
        mx="auto"
        justifyContent={"center"}
        flexDirection={{ base: "column", lg: "row" }}
        p={6}
        gap={5}
        mt={-20}
        zIndex={1}
        position="relative"
      >
        <Box
          width={"100%"}
          lineHeight={"1.8"}
          textColor={"white"}
          mt={"30px"}
          direction={{ base: "row", sm: "column" }}
        >
          <Text fontSize={"30px"} fontWeight="bold">
            Brooklyn, New York
          </Text>
          <Text>
            849 Diamond Str, 07th Floor, NY 10012, New York, United States of
            America
          </Text>
          <br />
          <Text>
            <b>Email:</b> info@consulte.co
          </Text>
        </Box>
        <Box
          width={"100%"}
          lineHeight={"1.8"}
          textColor={"white"}
          mt={"30px"}
          direction={{ base: "row", sm: "column" }}
        >
          <Text fontSize={"20px"} fontWeight={"extrabold"}>
            Call directly :
          </Text>
          <Text fontSize={40} fontWeight={"bold"}>
            +1 212-226-3126{" "}
          </Text>
          <br />
          <Text fontSize={"20px"} fontWeight={"bold"}>
            Branch Offices:
          </Text>
          <Text>
            Allentown, PA | Atlanta, GA | Chicago, IL | Dallas, TX | Edison, NJ
            | Houston, TX
          </Text>
          <br />
          <Text fontSize={"20px"} fontWeight={"bold"}>
            Work Hours:
          </Text>
          <Text>Mon - Sat: 8:00 AM - 5:00 PM, Sunday closed</Text>
        </Box>
      </Flex>

      <Flex flexDirection="column" alignItems="center" mt={10}>
        <HeadingText
          mainHeading={"Contact Us"}
          subHeading={"We are always here to help you"}
          highlightWord={"Contact"}
        />
        <Flex
          className="containerClass"
          align="center"
          justify="center"
          id="contact"
          direction="column"
        >
          <Box borderRadius="lg" p={8} width="100%" lineHeight={8}>
            <Flex gap="3" py={"10px"} direction={{ base: "column", sm: "row" }}>
              <Input placeholder="Name*" isRequired />
              <Input placeholder="Email Address*" isRequired />
              <Input
                type="email"
                name="email"
                placeholder="Subject Optional"
                isRequired
              />
            </Flex>
            <Textarea
              marginTop={"10px"}
              name="message"
              placeholder="Your Message"
              rows={10}
              resize="none"
            />
            <Center mt={5}>
              <PrimaryButton buttonText="Send Message" />
            </Center>
          </Box>
        </Flex>
      </Flex>
    </>
  );
};

export default Contact;
