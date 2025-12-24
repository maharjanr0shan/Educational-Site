import { Box } from "@chakra-ui/react";
import React from "react";

const MapsIframe = () => {
  return (
    <Box w="100%" h="350px">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14134.065952909976!2d85.32395955!3d27.670427399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19c50daa2fb1%3A0x6f197fa38097b530!2sPatan%20Darbar%20Square!5e0!3m2!1sen!2snp!4v1724912427270!5m2!1sen!2snp"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Patan Darbar Square Location"
      ></iframe>
    </Box>
  );
};

export default MapsIframe;
