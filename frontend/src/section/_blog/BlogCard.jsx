import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Text,
  HStack,
  Tag,
} from "@chakra-ui/react";
import { FaCalendarAlt, FaUser, FaClock, FaShareAlt } from "react-icons/fa";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getblog } from "../../features/Blog/blogSlice";

const BlogItem = ({
  id,
  src,
  alt,
  title,
  content,
  date,
  author,
  readTime,
  tags,
}) => {
  const navigate = useNavigate();

  const handleReadMore = () => {
    navigate(`/blog/${id}`);
  };

  return (
    <Box
      mb={8}
      p={6}
      borderRadius="lg"
      boxShadow="sm"
      transition="transform 0.3s, color 0.3s"
      _hover={{ color: "secondaryColor" }}
      role="group"
    >
      <Flex direction={["column", "row"]} align="center">
        <Box
          overflow="hidden"
          transition="transform 0.3s"
          _groupHover={{ transform: "rotate(-5deg) scale(1.05)" }}
        >
          <Image
            src={src}
            alt={alt}
            boxSize={["100%", "150px"]}
            objectFit="cover"
            borderRadius="lg"
            mb={[4, 0]}
            flexShrink={0}
            transition="transform 0.3s"
          />
        </Box>
        <Box textAlign={["center", "left"]} ml={[0, 6]} flex="1">
          <Heading as="h3" size="lg" mb={3} color="secondaryColor">
            {title}
          </Heading>
          <Text fontSize="md" mb={2} lineHeight="tall">
            {content.substring(0, 100)}...
          </Text>
          <HStack spacing={4} mb={4}>
            <HStack spacing={1}>
              <FaCalendarAlt />
              <Text fontSize="sm">{date}</Text>
            </HStack>
            <HStack spacing={1}>
              <FaUser />
              <Text fontSize="sm">{author}</Text>
            </HStack>
            <HStack spacing={1}>
              <FaClock />
              <Text fontSize="sm">{readTime}</Text>
            </HStack>
          </HStack>
          <HStack spacing={2} mb={4}>
            {tags.map((tag, index) => (
              <Tag key={index} colorScheme="secondaryColor" size="sm">
                {tag}
              </Tag>
            ))}
          </HStack>
          <Flex
            justifyContent={["center", "space-between"]}
            alignItems="center"
          >
            <Button
              color="secondaryColor"
              variant="link"
              size="lg"
              onClick={handleReadMore}
            >
              Read More
            </Button>
            <Button
              leftIcon={<FaShareAlt />}
              color="secondaryColor"
              variant="ghost"
              size="sm"
            >
              Share
            </Button>
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};

const BlogCard = () => {
  const dispatch = useDispatch();
  const { allBlog } = useSelector((state) => state.blog);

  useEffect(() => {
    dispatch(getblog());
  }, [dispatch]);

  return (
    <Box className="containerClass" py={10}>
      {/* Ensure allBlog is defined and is an array before mapping */}
      {allBlog && allBlog.length > 0 ? (
        allBlog.map((blog, index) => (
          <BlogItem
            key={index}
            // id={blog._id}
            src={blog.image || "https://via.placeholder.com/150"}
            alt={blog.title}
            title={blog.title}
            content={blog.content}
            date={blog.date || "Unknown date"}
            author={blog.author || "Unknown author"}
            readTime={blog.readTime || "Unknown read time"}
            tags={blog.tags || []}
          />
        ))
      ) : (
        <Text>No blogs available</Text>
      )}
    </Box>
  );
};

export default BlogCard;
