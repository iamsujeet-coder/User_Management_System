import { useEffect, useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Avatar,
  Box,
  Button,
  Heading,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { getUserById } from "../api/userApi";

const UserDetailsPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      if (!id) {
        return;
      }
      try {
        const data = await getUserById(id);
        setUser(data);
      } catch {
        toast.error("Could not fetch user details");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) {
    return <Box p={6}>Loading details...</Box>;
  }

  if (!user) {
    return <Box p={6}>User not found.</Box>;
  }

  return (
    <Box bg="white" borderRadius="lg" p={6} boxShadow="md">
      <Stack direction={{ base: "column", md: "row" }} spacing={6} align="center" mb={6}>
        <Avatar name={`${user.firstName} ${user.lastName}`} size="xl" />
        <Box>
          <Heading size="lg">
            {user.firstName} {user.lastName}
          </Heading>
          <Text color="gray.500">{user.role}</Text>
        </Box>
      </Stack>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} mb={4}>
        <Box p={4} borderWidth={1} borderRadius="md">
          <Text fontWeight="bold" mb={2}>
            Email
          </Text>
          <Text>{user.email}</Text>
        </Box>
        <Box p={4} borderWidth={1} borderRadius="md">
          <Text fontWeight="bold" mb={2}>
            Phone
          </Text>
          <Text>{user.phone}</Text>
        </Box>
        <Box p={4} borderWidth={1} borderRadius="md">
          <Text fontWeight="bold" mb={2}>
            Gender
          </Text>
          <Text>{user.gender}</Text>
        </Box>
        <Box p={4} borderWidth={1} borderRadius="md">
          <Text fontWeight="bold" mb={2}>
            Status
          </Text>
          <Text>{user.status || "Active"}</Text>
        </Box>
      </SimpleGrid>

      <Box p={4} borderWidth={1} borderRadius="md" mb={6}>
        <Text fontWeight="bold" mb={2}>
          About
        </Text>
        <Text>{user.bio || "No bio available."}</Text>
      </Box>

      <Stack direction={{ base: "column", md: "row" }} spacing={4}>
        <Button as={RouterLink} to="/" variant="outline">
          Back
        </Button>
        <Button as={RouterLink} to={`/users/${user._id}/edit`} colorScheme="red">
          Edit User
        </Button>
      </Stack>
    </Box>
  );
};

export default UserDetailsPage;
