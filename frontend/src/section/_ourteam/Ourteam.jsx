import {
  Flex,
  Heading,
  Image,
  Stack,
  Text,
  IconButton,
  Box,
  Grid,
} from "@chakra-ui/react";
import { FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import HeadingText from "../../components/Heading";

const SocialIcons = () => (
  <Flex
    position="absolute"
    bottom="10px"
    right="20px"
    transition="transform 0.5s ease"
    transform="translateX(500px)"
    gap="3"
    className="social-icons"
  >
    <IconButton
      aria-label="Twitter"
      icon={<FaTwitter />}
      isRound
      size="sm"
      colorScheme="twitter"
    />
    <IconButton
      aria-label="LinkedIn"
      icon={<FaLinkedin />}
      isRound
      size="sm"
      colorScheme="linkedin"
    />
    <IconButton
      aria-label="Instagram"
      icon={<FaInstagram />}
      isRound
      size="sm"
      colorScheme="red"
    />
  </Flex>
);

const TeamCard = ({ name, username, imageUrl }) => (
  <Stack
    p={4}
    position="relative"
    w={{ base: "90%", sm: "80%", md: "70%" }} // Adjust the width here
    mx="auto" // Center the card
    _hover={{
      ".social-icons": { transform: "translateX(0)" },
    }}
  >
    <Box position="relative" overflow="hidden" w="100%" h="100%">
      <Image objectFit="cover" w="100%" h="100%" src={imageUrl} alt={name} />
      <SocialIcons />
    </Box>
    <Stack flex={1} p={1} pt={2}>
      <Heading size="sm">{name}</Heading>
      <Text fontWeight="medium" color="gray.500" size="sm" mb={4}>
        @{username}
      </Text>
    </Stack>
  </Stack>
);

const OurTeamComponent = () => {
  const teamMembers = [
    {
      name: "Lindsey James",
      username: "lindsey_jam3s",
      imageUrl:
        "https://images.unsplash.com/photo-1520810627419-35e362c5dc07?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&ixid=eyJhcHBfaWQiOjE3Nzg0fQ",
    },
    {
      name: "John Doe",
      username: "john_doe",
      imageUrl:
        "https://images.unsplash.com/photo-1520810627419-35e362c5dc07?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&ixid=eyJhcHBfaWQiOjE3Nzg0fQ",
    },
    {
      name: "John Doe",
      username: "john_doe",
      imageUrl:
        "https://images.unsplash.com/photo-1520810627419-35e362c5dc07?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&ixid=eyJhcHBfaWQiOjE3Nzg0fQ",
    },
    {
      name: "John Doe",
      username: "john_doe",
      imageUrl:
        "https://images.unsplash.com/photo-1520810627419-35e362c5dc07?ixlib=rb-1.2.1&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&ixid=eyJhcHBfaWQiOjE3Nzg0fQ",
    },
    // Repeat for other team members
  ];

  return (
    <Box className="containerClass">
      <HeadingText
        mainHeading="Meet Our Team"
        subHeading="Our Team"
        highlightWord="Team"
      />
      <Grid
        justifyContent="center"
        templateColumns={{
          base: "repeat(1, 1fr)",
          md: "repeat(3, 1fr)",
        }}
        gap={6}
        width="100%"
        margin="auto"
      >
        {teamMembers.map((member, index) => (
          <TeamCard
            key={index}
            name={member.name}
            username={member.username}
            imageUrl={member.imageUrl}
          />
        ))}
      </Grid>
    </Box>
  );
};

export default OurTeamComponent;
