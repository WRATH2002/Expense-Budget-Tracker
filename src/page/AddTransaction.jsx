import React from "react";
import { TextInputField } from "../heroComponents/TextInputField";
import { DatePickerInputField } from "../heroComponents/DatePickerInputField";
import { FormFields } from "../heroComponents/FormFields";
import { dummyBanks } from "../utils/constants";
// import { CustomRenderFunction } from "../CustomRenderFunction";

export default function AddTransaction() {
  return (
    <div className="w-full h-[100svh] overflow-y-scroll p-[25px] flex flex-col justify-start items-start font-[sr] pb-[200px]">
      <div className="w-full flex flex-col justify-start items-start gap-3">
        {/* <DatePickerInputField label={"Date"} />
        <TextInputField label={"Transaction Label"} /> */}
        <FormFields bankOption={dummyBanks} />
      </div>
    </div>
  );
}
