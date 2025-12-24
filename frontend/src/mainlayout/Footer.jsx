import React from "react";
import {
  Box,
  Container,
  Flex,
  Heading,
  Text,
  Stack,
  Collapse,
  Button,
  useDisclosure,
  useBreakpointValue,
  Divider,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

const FooterSection = ({ title, links }) => {
  const { isOpen, onToggle } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, md: false });

  return (
    <Box width={{ base: "95%", sm: "90%", md: "85%", lg: "80%" }}>
      {isMobile ? (
        <>
          <Button
            onClick={onToggle}
            variant="ghost"
            colorScheme="gray.400"
            w="full"
            justifyContent="space-between"
            textAlign="left"
            _hover={{ textDecoration: "none" }}
            rightIcon={isOpen ? "-" : "+"}
          >
            {title}
          </Button>
          <Divider />
          <Collapse in={isOpen}>
            <Stack spacing={2} pl={4}>
              {links.map(({ text, href }, index) => (
                <Text
                  key={index}
                  fontSize="13px"
                  _hover={{ color: "primaryColor" }} // Add hover effect here
                >
                  <Link to={href} style={{ textDecoration: "none" }}>
                    {text}
                  </Link>
                </Text>
              ))}
            </Stack>
          </Collapse>
        </>
      ) : (
        <Stack spacing={2}>
          <Heading as="h3" textTransform="uppercase" letterSpacing="wider">
            {title}
          </Heading>
          {links.map(({ text, href }, index) => (
            <Text
              key={index}
              fontSize="13px"
              _hover={{ color: "primaryColor" }}
            >
              <Link to={href} style={{ textDecoration: "none" }}>
                {text}
              </Link>
            </Text>
          ))}
        </Stack>
      )}
    </Box>
  );
};

const Footer = () => {
  return (
    <Box as="footer" pt={10}>
      <Box>
        <Box
          paddingY="10"
          width={{ base: "95%", sm: "90%", md: "85%", lg: "80%" }}
          marginX="auto"
        >
          <Flex
            direction={{ base: "column", md: "row" }}
            justify={{ md: "space-between" }}
            gap={8}
          >
            <Box flexBasis="20%">
              <Heading>Pinnacle</Heading>
              <Text color="gray.500">Call Us Directly</Text>
              <Text textAlign="justify" color={"black"} as="h3">
                +977-9800000000
              </Text>
            </Box>

            <Flex
              flexBasis="60%"
              justify="space-between"
              alignItems="flex-start"
              direction={{ base: "column", md: "row" }}
              gap={8}
            >
              <FooterSection
                title="Company"
                links={[
                  { text: "Home", href: "/" },
                  { text: "About Us", href: "/about-us" },
                  { text: "Services", href: "/services" },
                  { text: "Team", href: "/our-team" },
                  { text: "Careers", href: "/careers" },
                  { text: "Portfolio", href: "/portfolio" },
                  { text: "Blog", href: "/blog" },
                ]}
              />
              <FooterSection
                title="Quick Links"
                links={[
                  { text: "Link A", href: "/link-a" },
                  { text: "Link B", href: "/link-b" },
                ]}
              />
              <FooterSection
                title="Contacts"
                links={[
                  { text: "Address", href: "/address" },
                  { text: "Email", href: "/email" },
                  { text: "Phone", href: "/phone" },
                ]}
              />
            </Flex>
          </Flex>
          <Divider borderColor="gray.700" my={6} />
          <Text fontSize="xs" textAlign="center" color="gray.500">
            © {new Date().getFullYear()} Pinnacle. All rights reserved.
          </Text>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
