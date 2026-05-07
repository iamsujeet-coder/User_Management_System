import { Box, Container, Flex, Heading } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const Layout = ({ children }) => {
  return (
    <Container maxW="container.xl" py={6}>
      <Box bg="gray.900" color="white" borderRadius="lg" p={4} mb={6} boxShadow="md">
        <Flex align="center" justify="center">
          <Heading size="md">User Management System</Heading>
        </Flex>
      </Box>
      <Box>{children}</Box>
    </Container>
  );
};

export default Layout;
