import React from "react";
import { SearchFieldInput } from "../heroComponents/SearchFieldInput";
import { TableView } from "../heroComponents/TableView";

export default function Accounts() {
  return (
    <div className="w-full h-full p-[20px] flex flex-col justify-start items-start font-[sr]">
      <SearchFieldInput />
      <TableView />
    </div>
  );
}
