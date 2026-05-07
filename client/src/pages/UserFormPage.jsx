import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Stack,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { createUser, getUserById, updateUser } from "../api/userApi";

const schema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
  gender: z.enum(["Male", "Female", "Other"]),
  status: z.enum(["Active", "InActive"]),
  role: z.string().min(2, "Role is required"),
  address: z.string().max(250, "Address should be under 250 characters").optional(),
  bio: z.string().max(500, "Bio should be under 500 characters").optional(),
});

const UserFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = useMemo(() => Boolean(id), [id]);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      gender: "Male",
      status: "Active",
      role: "",
      address: "",
      bio: "",
    },
  });

  useEffect(() => {
    if (!isEditMode || !id) {
      return;
    }

    const fetchUser = async () => {
      setLoading(true);
      try {
        const user = await getUserById(id);
        reset(user);
      } catch {
        toast.error("Could not load user data");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, isEditMode, reset]);

  const onSubmit = async (values) => {
    try {
      if (isEditMode && id) {
        await updateUser(id, values);
        toast.success("User updated successfully");
      } else {
        await createUser(values);
        toast.success("User added successfully");
      }
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (!error.response) {
          toast.error("Backend server not reachable. Please start backend and check MongoDB.");
          return;
        }
        const message = error.response?.data?.message || "Failed to save user";
        toast.error(message);
        return;
      }
      toast.error("Could not save user");
    }
  };

  if (loading) {
    return <Box p={6}>Loading user details...</Box>;
  }

  return (
    <Box bg="white" borderRadius="lg" p={6} boxShadow="md">
      <Heading size="lg" mb={6}>
        {isEditMode ? "Edit User" : "Add New User"}
      </Heading>
      <Box as="form" onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={4}>
          <FormControl isInvalid={Boolean(errors.firstName)}>
            <FormLabel>First name</FormLabel>
            <Input placeholder="Enter First Name" {...register("firstName")} />
            <FormErrorMessage>{errors.firstName?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.lastName)}>
            <FormLabel>Last name</FormLabel>
            <Input placeholder="Enter Last Name" {...register("lastName")} />
            <FormErrorMessage>{errors.lastName?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.email)}>
            <FormLabel>Email address</FormLabel>
            <Input type="email" placeholder="Enter Email" {...register("email")} />
            <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.phone)}>
            <FormLabel>Mobile</FormLabel>
            <Input placeholder="Enter Mobile" {...register("phone")} />
            <FormErrorMessage>{errors.phone?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.gender)}>
            <FormLabel>Select Your Gender</FormLabel>
            <Select {...register("gender")}> 
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </Select>
            <FormErrorMessage>{errors.gender?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.status)}>
            <FormLabel>Select Your Status</FormLabel>
            <Select {...register("status")}> 
              <option value="Active">Active</option>
              <option value="InActive">InActive</option>
            </Select>
            <FormErrorMessage>{errors.status?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.role)}>
            <FormLabel>Role</FormLabel>
            <Input placeholder="Enter Role" {...register("role")} />
            <FormErrorMessage>{errors.role?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.address)}>
            <FormLabel>Location</FormLabel>
            <Input placeholder="Enter Your Location" {...register("address")} />
            <FormErrorMessage>{errors.address?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={Boolean(errors.bio)}>
            <FormLabel>Short Bio</FormLabel>
            <Textarea rows={4} placeholder="Tell us about the user" {...register("bio")} />
            <FormErrorMessage>{errors.bio?.message}</FormErrorMessage>
          </FormControl>

          <HStack spacing={4} pt={4}>
            <Button as={RouterLink} to="/" variant="outline">
              Cancel
            </Button>
            <Button colorScheme="red" type="submit" isLoading={isSubmitting}>
              {isEditMode ? "Update User" : "Submit"}
            </Button>
          </HStack>
        </Stack>
      </Box>
    </Box>
  );
};

export default UserFormPage;
