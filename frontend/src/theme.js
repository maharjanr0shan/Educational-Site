import { extendTheme } from "@chakra-ui/react";

const colors = {
  black: "#191919",
  white: "#fefefe",
  primaryColor: "#364171", //delft blue
  secondaryColor: "#436792", //lapis blue
  copper: "#ac6f2c",
  silver: "#cfcac9",
};

const fonts = {
  heading: "'Bricolage Grotesque', sans-serif",
  body: "'Roboto Slab', sans-serif",
};

const styles = {
  global: {
    h1: {
      fontSize: "2.5rem !important",
    },
    h2: {
      fontSize: "2.0rem !important",
    },
    h3: {
      fontSize: "1.5rem !important",
    },
  },
};

const theme = extendTheme({ colors, fonts, styles });

export default theme;
