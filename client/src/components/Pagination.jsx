import { Button, HStack, Text } from "@chakra-ui/react";

const Pagination = ({ page, totalPages, onPageChange }) => (
  <HStack spacing={4} justify="flex-end" mt={4}>
    <Button size="sm" onClick={() => onPageChange(page - 1)} isDisabled={page === 1}>
      Previous
    </Button>
    <Text>
      Page {page} / {totalPages || 1}
    </Text>
    <Button size="sm" onClick={() => onPageChange(page + 1)} isDisabled={page >= totalPages}>
      Next
    </Button>
  </HStack>
);

export default Pagination;
