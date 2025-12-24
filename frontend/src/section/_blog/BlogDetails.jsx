import { useParams } from "react-router-dom";
import { Box, Heading, Text } from "@chakra-ui/react";

const BlogDetails = () => {
  const { id } = useParams(); // Get the blog id from the URL

  const blogPost = {
    title: `Blog Title ${id}`,
    description: `This is the detailed description of Blog Post ${id}. Here you would have more content and details.`,
    date: "September 4, 2024",
    author: "John Doe",
    readTime: "5 min read",
  };

  return (
    <Box className="containerClass" py={10}>
      <Heading as="h1" size="xl" mb={4}>
        {blogPost.title}
      </Heading>
      <Text fontSize="lg" mb={2}>
        {blogPost.description}
      </Text>
      <Text fontSize="sm" color="gray.500">
        {blogPost.date} • {blogPost.author} • {blogPost.readTime}
      </Text>
    </Box>
  );
};

export default BlogDetails;
