import {
  FaPhoneAlt,
  FaRocket,
  FaBullhorn,
  FaPaintBrush,
  FaSearch,
  FaMobileAlt,
  FaJava,
  FaPython,
  FaMoneyBillWave,
} from "react-icons/fa";
import { MdDevices } from "react-icons/md";
import { IoPeopleSharp } from "react-icons/io5";
import { DiDjango } from "react-icons/di";
import { Box, ListItem, UnorderedList, Flex, Text } from "@chakra-ui/react";
import React from "react";
import HeadingText from "../../components/Heading";
import PrimaryButton from "../../components/PrimaryButton";

const ServiceCard = ({ icon: Icon, title, para }) => (
  <Box
    width={{ base: "100%", lg: "320px" }}
    height="500px"
    p="20px"
    border="1px"
    borderColor="gray.400"
    transition="0.5s"
    _hover={{ transform: "scale(1.05)" }}
  >
    <Flex py="20px" justifyContent={"center"}>
      <Icon fontSize="50px" />
    </Flex>
    <Text
      fontSize="25px"
      fontWeight={"bold"}
      fontFamily={"'Bricolage Grotesque', sans-serif"}
      textAlign={"center"}
    >
      {title}
    </Text>
    <Text
      pb="20px"
      pt="20px"
      textAlign={"center"}
      fontSize={{ base: "14px", md: "16px" }}
    >
      {para}
    </Text>
    <Text
      textAlign={"center"}
      fontSize={"20px"}
      pb={"10px"}
      fontFamily={"'Bricolage Grotesque', sans-serif"}
      fontWeight="bold"
    >
      Requirements
    </Text>
    <Box pl={"20px"}>
      <UnorderedList fontSize={{ base: "14px", md: "16px" }}>
        <ListItem>Lorem ipsum dolor sit amet</ListItem>
        <ListItem>Consectetur adipiscing elit</ListItem>
        <ListItem>Integer molestie lorem at massa</ListItem>
        <ListItem>Facilisis in pretium nisl aliquet</ListItem>
      </UnorderedList>
    </Box>
    <Flex
      justifyContent={"center"}
      color={"white"}
      fontWeight={"bold"}
      pt={"50px"}
    >
      <PrimaryButton
        buttonText="Apply Now"
        onClick={() =>
          (window.location.href =
            "mailto:example@email.com?subject=Job%20Application.")
        }
      />
    </Flex>
  </Box>
);

const ProductCard = ({ icon: Icon, title, para }) => (
  <Box
    width="320px"
    height="300px"
    p="20px"
    border="1px"
    borderColor="gray.400"
    transition="0.5s"
    shadow="xl"
    _hover={{ bg: "silver", color: "black", transform: "scale(1.05)" }}
  >
    <Flex py="20px" justifyContent={"center"}>
      <Icon fontSize="50px" />
    </Flex>
    <Text
      fontSize="25px"
      fontWeight={"bold"}
      fontFamily={"'Bricolage Grotesque', sans-serif"}
      textAlign={"center"}
    >
      {title}
    </Text>
    <Text
      pb="20px"
      pt="20px"
      textAlign={"center"}
      fontSize={{ base: "14px", md: "16px" }}
    >
      {para}
    </Text>
  </Box>
);

const CareersCard = () => {
  return (
    <>
      <Box className="containerClass">
        <Box textAlign="center" width={"100%"}>
          <HeadingText
            mainHeading="Join Us"
            subHeading="We are always looking for talented individuals to join our growing team"
            highlightWord="Join"
          />
        </Box>

        <Flex
          width="100%"
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
          gap={{ base: "20px", lg: "40px" }}
          direction="row"
        >
          <ServiceCard
            icon={MdDevices}
            title="Web Development"
            para="Build and maintain high-quality websites and web applications."
          />
          <ServiceCard
            icon={FaBullhorn}
            title="Digital Marketing"
            para="Develop and implement effective digital marketing strategies."
          />
          <ServiceCard
            icon={FaPaintBrush}
            title="Graphics Designing"
            para="Create visually appealing graphics for digital and print media."
          />
          <ServiceCard
            icon={FaSearch}
            title="SEO"
            para="Making website come first in google when searching"
          />
          <ServiceCard
            icon={FaMobileAlt}
            title="App Development"
            para="Develop and maintain mobile applications for Android and iOS"
          />
          <ServiceCard
            icon={FaJava}
            title="Java"
            para="It is most demanding programming language"
          />
          <ServiceCard
            icon={FaPython}
            title="Python"
            para="It is most demanding programming language"
          />
          <ServiceCard
            icon={DiDjango}
            title="DiDjango"
            para="It is most demanding programming language"
          />
        </Flex>
      </Box>
      <Flex pt={"50px"} direction="column" alignItems="center">
        <HeadingText mainHeading="Why Work With Us" highlightWord="Work" />
        <Flex
          width="100%"
          justifyContent="center"
          alignItems="center"
          flexWrap="wrap"
          gap={{ base: "20px", lg: "40px" }}
          px={{ base: "10px", md: "70px" }}
          py={"50px"}
        >
          <ProductCard
            icon={FaMoneyBillWave}
            title="Competitive Salary"
            para="Build and maintain high-quality websites and web applications."
          />
          <ProductCard
            icon={FaRocket}
            title="Growth Opportunities"
            para="Build and maintain high-quality websites and web applications."
          />
          <ProductCard
            icon={IoPeopleSharp}
            title="Work-life balance"
            para="Build and maintain high-quality websites and web applications."
          />
        </Flex>
      </Flex>
    </>
  );
};

export default CareersCard;
