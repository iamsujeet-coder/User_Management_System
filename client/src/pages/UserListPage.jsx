import { useEffect, useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Avatar,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  IconButton,
  Input,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Spinner,
  Stack,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Tag,
  Text,
  VStack,
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { deleteUser, getCsvExportUrl, getUsers, searchUsers } from "../api/userApi";
import Pagination from "../components/Pagination";

const LIMIT = 8;

const UserListPage = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const isSearchMode = useMemo(() => search.trim().length > 0, [search]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = isSearchMode
        ? await searchUsers(search, page, LIMIT)
        : await getUsers(page, LIMIT);
      setUsers(response.data);
      setTotalPages(response.pagination.totalPages);
    } catch {
      toast.error("Could not load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) {
      return;
    }
    try {
      await deleteUser(id);
      toast.success("User deleted");
      fetchUsers();
    } catch {
      toast.error("Failed to delete user");
    }
  };

  return (
    <Box bg="white" borderRadius="lg" p={6} boxShadow="md">
      <Flex direction={{ base: "column", md: "row" }} justify="space-between" gap={4} mb={4}>
        <Stack direction={{ base: "column", md: "row" }} spacing={3} w={{ base: "100%", md: "auto" }}>
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(event) => {
              setPage(1);
              setSearch(event.target.value);
            }}
            maxW={{ base: "100%", md: "280px" }}
          />
          <Button colorScheme="blue" onClick={() => setPage(1)}>
            Search
          </Button>
        </Stack>

        <HStack spacing={3} flexWrap="wrap">
          <Button as={RouterLink} to="/users/new" colorScheme="red">
            + Add User
          </Button>
          <Button as="a" href={getCsvExportUrl()} colorScheme="red" variant="outline">
            Export To CSV
          </Button>
        </HStack>
      </Flex>

      <Box overflowX="auto">
        <TableContainer>
          <Table variant="simple" size="sm">
            <Thead bg="gray.900">
              <Tr>
                <Th color="white">ID</Th>
                <Th color="white">FullName</Th>
                <Th color="white">Email</Th>
                <Th color="white">Gender</Th>
                <Th color="white">Status</Th>
                <Th color="white">Profile</Th>
                <Th color="white" textAlign="center">
                  Action
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {loading ? (
                <Tr>
                  <Td colSpan={7} textAlign="center" py={10}>
                    <Spinner />
                  </Td>
                </Tr>
              ) : users.length === 0 ? (
                <Tr>
                  <Td colSpan={7} textAlign="center" py={8}>
                    <Text>No users found.</Text>
                  </Td>
                </Tr>
              ) : (
                users.map((user, index) => (
                  <Tr key={user._id}>
                    <Td>{index + 1 + (page - 1) * LIMIT}</Td>
                    <Td>{`${user.firstName} ${user.lastName}`}</Td>
                    <Td>{user.email}</Td>
                    <Td>{user.gender === "Female" ? "F" : user.gender === "Male" ? "M" : "O"}</Td>
                    <Td>
                      <Tag colorScheme={user.status === "Active" ? "green" : "gray"}>
                        {user.status || "Active"}
                      </Tag>
                    </Td>
                    <Td>
                      <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
                    </Td>
                    <Td textAlign="center">
                      <Menu>
                        <MenuButton as={Button} size="sm" variant="ghost" rightIcon={<ChevronDownIcon />}>
                          ⋮
                        </MenuButton>
                        <MenuList>
                          <MenuItem as={RouterLink} to={`/users/${user._id}`}>
                            View
                          </MenuItem>
                          <MenuItem as={RouterLink} to={`/users/${user._id}/edit`}>
                            Edit
                          </MenuItem>
                          <MenuItem onClick={() => handleDelete(user._id)} color="red.500">
                            Delete
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </Box>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </Box>
  );
};

export default UserListPage;
