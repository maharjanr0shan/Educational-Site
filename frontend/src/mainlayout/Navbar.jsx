import {
  Box,
  Flex,
  Heading,
  HStack,
  Text,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  useDisclosure,
  useBreakpointValue,
  VStack,
  Divider,
} from "@chakra-ui/react";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isDesktop = useBreakpointValue({ base: false, lg: true });

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about-us", label: "About" },
    { to: "/services", label: "Services" },
    { to: "/our-team", label: "Our Team" },
    { to: "/careers", label: "Careers" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <Box backgroundColor="white">
      <Flex
        alignItems="center"
        justifyContent="space-between"
        height="9vh"
        className="containerClass"
      >
        <Heading>Pinnacle</Heading>

        {isDesktop && (
          <HStack
            spacing={4}
            justifyContent="center"
            width={{ base: "100%", md: "auto" }}
          >
            {navLinks.map(({ to, label }, index) => (
              <React.Fragment key={to}>
                <Link to={to}>
                  <Text
                    fontSize="l"
                    textTransform="uppercase"
                    fontWeight="600"
                    color={isActive(to) ? "primaryColor" : "black"}
                    _hover={{ color: "primaryColor" }}
                  >
                    {label}
                  </Text>
                </Link>
                {index < navLinks.length - 1 && (
                  <Divider orientation="vertical" />
                )}
              </React.Fragment>
            ))}
          </HStack>
        )}

        {!isDesktop && (
          <>
            <IconButton
              icon={<GiHamburgerMenu />}
              aria-label="Open menu"
              variant="ghost"
              onClick={onOpen}
            />

            <Drawer placement="right" onClose={onClose} isOpen={isOpen}>
              <DrawerOverlay bg="silver" /> {/* Custom Overlay Color */}
              <DrawerContent>
                <DrawerHeader borderBottomWidth="1px">
                  <Heading>Pinnacle</Heading>
                </DrawerHeader>
                <DrawerBody>
                  <VStack spacing={4} align="start">
                    {navLinks.map(({ to, label }) => (
                      <Link key={to} to={to} onClick={onClose}>
                        <Text
                          fontSize="l"
                          textTransform="uppercase"
                          fontWeight="600"
                          color={isActive(to) ? "primaryColor" : "black"}
                          _hover={{ color: "primaryColor" }}
                        >
                          {label}
                        </Text>
                      </Link>
                    ))}
                  </VStack>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </>
        )}
      </Flex>
    </Box>
  );
};

export default Navbar;
