import { Description, Label, SearchField } from "@heroui/react";

export function SearchFieldInput() {
  return (
    <SearchField name="search-users" className="w-full">
      {/* <Label className="text-[12px] text-[#9f9fa9]">Search users</Label> */}
      <SearchField.Group className="w-full">
        <SearchField.SearchIcon />
        <SearchField.Input
          className="w-full text-[14px]"
          placeholder="Search users..."
        />
        <SearchField.ClearButton />
      </SearchField.Group>
      {/* <Description>Search by name, email, or username</Description> */}
    </SearchField>
  );
}
