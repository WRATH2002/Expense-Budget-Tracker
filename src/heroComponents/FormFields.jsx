"use client";

// import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  Tag,
  TagGroup,
  TextArea,
  TextField,
  ErrorMessage,
  Calendar,
  DateField,
  DatePicker,
  ListBox,
  Select,
  Switch,
} from "@heroui/react";
import { Plus } from "@gravity-ui/icons";
import {
  Add01Icon,
  ArrowDataTransferHorizontalIcon,
  ArrowDownLeft01Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMemo, useState } from "react";

export function FormFields({ bankOption }) {
  const [selected, setSelected] = useState(new Set(["expense"]));
  const isInvalid = useMemo(
    () => Array.from(selected).length === 0,
    [selected],
  );
  const [transactionType, setTransactionType] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {};

    // Convert FormData to plain object
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });
    console.log(selected.values().next().value);
    data.type = selected.values().next().value;
    console.log(data);

    // alert("Form submitted successfully!");
  };

  return (
    <Form className="w-full max-w-96" onSubmit={onSubmit}>
      <Fieldset>
        <Fieldset.Legend className="text-[22px] font-[sb]">
          Add New Transaction
        </Fieldset.Legend>
        <Description className="text-[#9f9fa9]">
          Please provide some information about the transaction.
        </Description>
        {/* <TagGroup aria-label="Tags" selectionMode="single">
          <TagGroup.List>
            <Tag id="default-news">
              News
            </Tag>
            <Tag id="default-travel">
              Travel
            </Tag>
            <Tag id="default-gaming">
              Gaming
            </Tag>
            <Tag id="default-shopping">
              Shopping
            </Tag>
          </TagGroup.List>
        </TagGroup> */}
        <FieldGroup className="mt-[50px]">
          <TagGroup
            selectedKeys={selected}
            selectionMode="single"
            onSelectionChange={(keys) => setSelected(keys)}
          >
            <Label className="text-[12px] text-[#9f9fa9]">
              Transaction Type <span className="text-[#ff5656cc]">*</span>
            </Label>
            <TagGroup.List>
              <Tag
                id="expense"
                className="text-[14px] flex justify-center items-center h-[34px] px-[15px] bg-[#18181b]"
              >
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={40}
                  strokeWidth={3}
                  className="text-[40px]"
                />
                Expense
              </Tag>
              <Tag
                id="income"
                className="text-[14px] flex justify-center items-center h-[34px] px-[15px] bg-[#18181b]"
              >
                <HugeiconsIcon
                  icon={ArrowDownLeft01Icon}
                  size={40}
                  strokeWidth={3}
                  className="text-[40px]"
                />
                Income
              </Tag>
              <Tag
                id="transfer"
                className="text-[14px] flex justify-center items-center h-[34px] px-[15px] bg-[#18181b]"
              >
                <HugeiconsIcon
                  icon={ArrowDataTransferHorizontalIcon}
                  size={40}
                  strokeWidth={3}
                  className="text-[40px]"
                />
                Transfer
              </Tag>
            </TagGroup.List>
            {/* <Description>Select at least one category</Description> */}

            {!!isInvalid && (
              <ErrorMessage>Please select Transaction Type</ErrorMessage>
            )}
          </TagGroup>
          <DatePicker isRequired={true} className="w-full" name="date">
            <Label className="text-[12px] text-[#9f9fa9]">Date</Label>
            <DateField.Group fullWidth>
              <DateField.Input className="text-[14px]">
                {(segment) => <DateField.Segment segment={segment} />}
              </DateField.Input>
              <DateField.Suffix>
                <DatePicker.Trigger>
                  <DatePicker.TriggerIndicator />
                </DatePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>
            <DatePicker.Popover>
              <Calendar aria-label="Event date">
                <Calendar.Header>
                  <Calendar.YearPickerTrigger>
                    <Calendar.YearPickerTriggerHeading />
                    <Calendar.YearPickerTriggerIndicator />
                  </Calendar.YearPickerTrigger>
                  <Calendar.NavButton slot="previous" />
                  <Calendar.NavButton slot="next" />
                </Calendar.Header>
                <Calendar.Grid>
                  <Calendar.GridHeader>
                    {(day) => <Calendar.HeaderCell>{day}</Calendar.HeaderCell>}
                  </Calendar.GridHeader>
                  <Calendar.GridBody>
                    {(date) => <Calendar.Cell date={date} />}
                  </Calendar.GridBody>
                </Calendar.Grid>
                <Calendar.YearPickerGrid>
                  <Calendar.YearPickerGridBody>
                    {({ year }) => <Calendar.YearPickerCell year={year} />}
                  </Calendar.YearPickerGridBody>
                </Calendar.YearPickerGrid>
              </Calendar>
            </DatePicker.Popover>
          </DatePicker>
          <TextField
            isRequired
            name="label"
            // validate={(value) => {
            //   if (value.length < 3) {
            //     return "Name must be at least 3 characters";
            //   }

            //   return null;
            // }}
          >
            <Label className="text-[12px] text-[#9f9fa9]">Label</Label>
            <Input
              placeholder="eg. Home renovation quotation"
              className="text-[14px]"
            />
            <FieldError />
          </TextField>
          <TextField isRequired name="amount" type="tel">
            <Label className="text-[12px] text-[#9f9fa9]">Amount</Label>
            <Input placeholder="eg. 3546.22" className="text-[14px]" />
            <FieldError />
          </TextField>
          <div className="w-full flex justify-between items-center">
            <Select
              className="flex-1"
              placeholder="Select one"
              name="fromAccount"
              isRequired={
                selected.values().next().value == "expense"
                  ? true
                  : selected.values().next().value == "transfer"
                    ? true
                    : false
              }
            >
              <Label className="text-[12px] text-[#9f9fa9]">From Account</Label>
              <Select.Trigger>
                <Select.Value className="text-[14px]" />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover className="rounded-xl">
                <ListBox className="text-[14px]">
                  <ListBox.Item id="florida" textValue="Florida">
                    Florida
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="delaware" textValue="Delaware">
                    Delaware
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="california" textValue="California">
                    California
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="texas" textValue="Texas">
                    Texas
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="new-york" textValue="New York">
                    New York
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="washington" textValue="Washington">
                    Washington
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
            <Select
              className="flex-1 ml-[20px]"
              placeholder="Select one"
              name="toAccount"
              isRequired={
                selected.values().next().value == "income"
                  ? true
                  : selected.values().next().value == "transfer"
                    ? true
                    : false
              }
            >
              <Label className="text-[12px] text-[#9f9fa9]">To Account</Label>
              <Select.Trigger>
                <Select.Value className="text-[14px]" />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover className="rounded-xl">
                <ListBox className="text-[14px]">
                  <ListBox.Item id="florida" textValue="Florida">
                    Florida
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="delaware" textValue="Delaware">
                    Delaware
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="california" textValue="California">
                    California
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="texas" textValue="Texas">
                    Texas
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="new-york" textValue="New York">
                    New York
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                  <ListBox.Item id="washington" textValue="Washington">
                    Washington
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
          </div>
          <TextField
            // isRequired
            name="description"
            // validate={(value) => {
            //   if (value.length < 10) {
            //     return "Bio must be at least 10 characters";
            //   }

            //   return null;
            // }}
          >
            <Label className="text-[12px] text-[#9f9fa9]">Description</Label>
            <TextArea
              placeholder="Tell us about yourself..."
              className="text-[14px]"
            />
            {/* <Description>Minimum 10 characters</Description> */}
            <FieldError />
          </TextField>
        </FieldGroup>

        <div className="w-full">
          <Switch className="w-full flex justify-between items-center">
            <Switch.Content className="w-full flex justify-between items-start">
              <div className="flex flex-col justify-start items-start">
                <Label className="text-[14px] text-[#ffffff]">
                  Consider in budget
                </Label>
                <Description>
                  The transaction will be included in the budget calculation
                  process.
                </Description>
              </div>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch.Content>
          </Switch>
        </div>
        <div className="w-full">
          <Switch className="w-full flex justify-between items-center">
            <Switch.Content className="w-full flex justify-between items-start">
              <div className="flex flex-col justify-start items-start">
                <Label className="text-[14px] text-[#ffffff]">
                  Split transaction
                </Label>
                <Description>
                  The transaction will be splitted in between selected persons.
                </Description>
              </div>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
            </Switch.Content>
          </Switch>
        </div>

        <Fieldset.Actions>
          <Button fullWidth type="submit" className="rounded-xl text-[14px]">
            <HugeiconsIcon
              icon={Add01Icon}
              size={20}
              strokeWidth={2}
              className="text-[10px]"
            />
            Add Transaction
          </Button>
          {/* <Button type="submit" className="rounded-xl">
            <FloppyDisk />
            Save changes
          </Button> */}
          {/* <Button type="reset" className="rounded-xl" variant="secondary">
            Cancel
          </Button> */}
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
