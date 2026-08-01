import {
  ArrowDownToLine,
  ArrowDownToSquare,
  ArrowUpFromSquare,
} from "@gravity-ui/icons";
import {
  Button,
  DateField,
  DateRangePicker,
  Description,
  Label,
  Modal,
  Radio,
  RadioGroup,
  RangeCalendar,
  toast,
} from "@heroui/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { typeOfExport } from "../utils/constants";
import { useRef } from "react";

export default function TransactionRelatedSetting({ allTransactions }) {
  const [dateRange, setDateRange] = useState(null);
  const [value, setValue] = useState("");
  const [showDateRange, setShowDateRange] = useState(false);

  const fileInputRef = useRef(null);

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);

        console.log("Imported Data:", importedData);

        toast.success("Transactions imported successfully.");
      } catch (error) {
        toast.danger("Failed to import transactions.", error.message);
      }

      // Allow selecting the same file again
      e.target.value = "";
    };

    reader.readAsText(file);
  };

  function exportTransactions(transactions, dateRange) {
    try {
      if (!dateRange?.start || !dateRange?.end) {
        toast.danger("Please select a date range.");
        return;
      }

      const startDate = `${dateRange.start.year}-${String(
        dateRange.start.month,
      ).padStart(2, "0")}-${String(dateRange.start.day).padStart(2, "0")}`;

      const endDate = `${dateRange.end.year}-${String(
        dateRange.end.month,
      ).padStart(2, "0")}-${String(dateRange.end.day).padStart(2, "0")}`;

      const filteredTransactions = transactions.filter((transaction) => {
        return transaction.date >= startDate && transaction.date <= endDate;
      });

      const exportData = {
        type: "dateRange",
        startDate,
        endDate,
        transactions: filteredTransactions,
        platform: "expenso",
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "expensoTransactions_export.json";

      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      toast.success("Transactions exported successfully.");
    } catch (error) {
      toast.danger("Failed to export transactions.", error.message);
    }
  }

  return (
    <>
      <div className="bg-surface p-[20px] pt-[5px] rounded-xl mt-[20px] flex flex-col justify-start items-start w-full">
        <Modal>
          <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px] w-full">
            <div className="w-full bg-transparent mt-[15px] px-0 flex justify-between items-center gap-7">
              <div className="flex flex-row justify-start items-center flex-1">
                <ArrowDownToSquare className="text-[20px]" />
                <Label className="text-[14px] w-full ml-[15px]">
                  Import Transactions
                </Label>
              </div>
              <div className=" ml-[10px] flex justify-end items-center text-[#9f9fa9]">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={2}
                  className=" ml-[10px]"
                />
              </div>
            </div>
          </Modal.Trigger>

          <Modal.Backdrop variant="blur">
            <Modal.Container placement={"bottom"} className="mb-[130px]">
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading className="mt-[-8px] text-[20px] font-[ssb]">
                    Import Transactions
                  </Modal.Heading>
                  <Description className="text-[12px] mt-[0px] mb-[10px] pr-[30px]">
                    Upload the exported JSON file to import transactions into
                    your account. Please ensure the file is in the correct
                    format.
                  </Description>
                </Modal.Header>
                <Modal.Body>
                  <div className="w-full flex justify-center items-center">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={handleFileImport}
                    />

                    {/* Custom button/div */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 w-full rounded-xl h-[100px] bg-[#27272a] text-white rounded-lg cursor-pointer hover:bg-blue-700 transition"
                    >
                      Import Transactions
                    </div>
                  </div>
                </Modal.Body>
                <Modal.Footer>
                  <Button
                    className="w-full rounded-xl"
                    slot="close"
                    variant="tertiary"
                    onClick={() => {
                      console.log("clicked");
                    }}
                  >
                    Stay Signed In
                  </Button>
                  <Button
                    className="w-full rounded-xl ml-[15px]"
                    slot="close"
                    onClick={(e) => {
                      //   userSignOut();
                    }}
                    variant="danger"
                  >
                    Sign Out
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
        <Modal>
          <Modal.Trigger className="group flex items-center gap-3 select-none mt-[15px] w-full">
            <div className="w-full bg-transparent mt-[2px] px-0 flex justify-between items-center gap-7">
              <div className="flex flex-row justify-start items-center flex-1 **:">
                <ArrowUpFromSquare className="text-[20px]" />
                <Label className="text-[14px] w-full ml-[15px] ">
                  Export Transactions
                </Label>
              </div>
              <div className=" ml-[10px] flex justify-end items-center text-[#9f9fa9]">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={2}
                  className=" ml-[10px]"
                />
              </div>
            </div>
          </Modal.Trigger>

          <Modal.Backdrop variant="blur">
            <Modal.Container placement={"bottom"} className="mb-[130px]">
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading className="mt-[-8px] text-[20px] font-[ssb]">
                    Export Transactions
                  </Modal.Heading>
                  <Description className="text-[12px] mt-[0px] mb-[10px] pr-[30px]">
                    Please select aany of the option to export the Transactions
                    in JSON file. you can use this to import in other account.
                  </Description>
                  <RadioGroup
                    name="plan-controlled"
                    value={value}
                    onChange={setValue}
                    variant="secondary"
                    className={
                      "" + (showDateRange ? " mb-[0px]" : " mb-[20px]")
                    }
                  >
                    <Label className="text-[#9f9fa9] text-[12px] mt-[5px]">
                      Choose any option
                    </Label>
                    {typeOfExport?.map((data, index) => {
                      return (
                        <Radio
                          key={data?.title}
                          value={data?.title}
                          onClick={() => {
                            if (data?.isRange) {
                              setDateRange(data?.getRange());
                              setShowDateRange(false);
                            } else {
                              setDateRange(null);
                              setShowDateRange(true);
                            }
                          }}
                        >
                          <Radio.Content
                            className={
                              "w-full flex justify-between items-center" +
                              (index != 0 ? " mt-[-5px]" : " mt-[0px]")
                            }
                          >
                            <div className="flex flex-row justify-start items-center">
                              <Radio.Control className="mr-[10px]">
                                <Radio.Indicator />
                              </Radio.Control>
                              {data?.title}
                            </div>
                            <div>
                              {/* {formatDateRange(data?.getRange())?.startDate}-{} */}
                            </div>
                          </Radio.Content>
                        </Radio>
                      );
                    })}
                  </RadioGroup>
                  {showDateRange && (
                    <DateRangePicker
                      className="w-80"
                      endName="endDate"
                      startName="startDate"
                      value={dateRange}
                      onChange={setDateRange}
                      className="mb-[20px]"
                    >
                      {/* <Label className="text-[#9f9fa9] text-[12px] mt-[10px]">
                        Select Date Range
                      </Label> */}
                      <DateField.Group variant="secondary" fullWidth>
                        <DateField.Input className="text-[14px]" slot="start">
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateRangePicker.RangeSeparator />
                        <DateField.Input className="text-[14px]" slot="end">
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateField.Suffix>
                          <DateRangePicker.Trigger>
                            <DateRangePicker.TriggerIndicator />
                          </DateRangePicker.Trigger>
                        </DateField.Suffix>
                      </DateField.Group>
                      <DateRangePicker.Popover>
                        <RangeCalendar aria-label="Select Date Range">
                          <RangeCalendar.Header>
                            <RangeCalendar.YearPickerTrigger>
                              <RangeCalendar.YearPickerTriggerHeading />
                              <RangeCalendar.YearPickerTriggerIndicator />
                            </RangeCalendar.YearPickerTrigger>
                            <RangeCalendar.NavButton slot="previous" />
                            <RangeCalendar.NavButton slot="next" />
                          </RangeCalendar.Header>
                          <RangeCalendar.Grid>
                            <RangeCalendar.GridHeader>
                              {(day) => (
                                <RangeCalendar.HeaderCell>
                                  {day}
                                </RangeCalendar.HeaderCell>
                              )}
                            </RangeCalendar.GridHeader>
                            <RangeCalendar.GridBody>
                              {(date) => <RangeCalendar.Cell date={date} />}
                            </RangeCalendar.GridBody>
                          </RangeCalendar.Grid>
                          <RangeCalendar.YearPickerGrid>
                            <RangeCalendar.YearPickerGridBody>
                              {({ year }) => (
                                <RangeCalendar.YearPickerCell year={year} />
                              )}
                            </RangeCalendar.YearPickerGridBody>
                          </RangeCalendar.YearPickerGrid>
                        </RangeCalendar>
                      </DateRangePicker.Popover>
                    </DateRangePicker>
                  )}
                </Modal.Header>
                <Modal.Footer>
                  <Button
                    className="w-full rounded-xl"
                    slot="close"
                    variant="tertiary"
                    onClick={() => {
                      console.log("clicked");
                      setDateRange(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    isDisabled={dateRange ? false : true}
                    className="w-full rounded-xl ml-[15px]"
                    slot="close"
                    onClick={(e) => {
                      exportTransactions(allTransactions, dateRange);
                    }}
                    // variant="danger"
                  >
                    Export JSON
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
        <Modal>
          <Modal.Trigger className="group flex items-center gap-3 select-none mt-[15px] w-full">
            <div className="w-full bg-transparent mt-[2px] px-0 flex justify-between items-center gap-7">
              <div className="flex flex-row justify-start items-center flex-1 **:">
                <ArrowDownToLine className="text-[20px]" />
                <Label className="text-[14px] w-full ml-[15px] ">
                  Download Expense Report
                </Label>
              </div>
              <div className=" ml-[10px] flex justify-end items-center text-[#9f9fa9]">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={2}
                  className=" ml-[10px]"
                />
              </div>
            </div>
          </Modal.Trigger>

          <Modal.Backdrop variant="blur">
            <Modal.Container placement={"bottom"} className="mb-[130px]">
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading className="mt-[-8px] text-[20px] font-[ssb]">
                    Export Transactions
                  </Modal.Heading>
                  <Description className="text-[12px] mt-[0px] mb-[10px] pr-[30px]">
                    Please select aany of the option to export the Transactions
                    in JSON file. you can use this to import in other account.
                  </Description>
                  <RadioGroup
                    name="plan-controlled"
                    value={value}
                    onChange={setValue}
                    variant="secondary"
                    className={
                      "" + (showDateRange ? " mb-[0px]" : " mb-[20px]")
                    }
                  >
                    <Label className="text-[#9f9fa9] text-[12px] mt-[5px]">
                      Choose any option
                    </Label>
                    {typeOfExport?.map((data, index) => {
                      return (
                        <Radio
                          key={data?.title}
                          value={data?.title}
                          onClick={() => {
                            if (data?.isRange) {
                              setDateRange(data?.getRange());
                              setShowDateRange(false);
                            } else {
                              setDateRange(null);
                              setShowDateRange(true);
                            }
                          }}
                        >
                          <Radio.Content
                            className={
                              "w-full flex justify-between items-center" +
                              (index != 0 ? " mt-[-5px]" : " mt-[0px]")
                            }
                          >
                            <div className="flex flex-row justify-start items-center">
                              <Radio.Control className="mr-[10px]">
                                <Radio.Indicator />
                              </Radio.Control>
                              {data?.title}
                            </div>
                            <div>
                              {/* {formatDateRange(data?.getRange())?.startDate}-{} */}
                            </div>
                          </Radio.Content>
                        </Radio>
                      );
                    })}
                  </RadioGroup>
                  {showDateRange && (
                    <DateRangePicker
                      className="w-80"
                      endName="endDate"
                      startName="startDate"
                      value={dateRange}
                      onChange={setDateRange}
                      className="mb-[20px]"
                    >
                      {/* <Label className="text-[#9f9fa9] text-[12px] mt-[10px]">
                        Select Date Range
                      </Label> */}
                      <DateField.Group variant="secondary" fullWidth>
                        <DateField.Input className="text-[14px]" slot="start">
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateRangePicker.RangeSeparator />
                        <DateField.Input className="text-[14px]" slot="end">
                          {(segment) => <DateField.Segment segment={segment} />}
                        </DateField.Input>
                        <DateField.Suffix>
                          <DateRangePicker.Trigger>
                            <DateRangePicker.TriggerIndicator />
                          </DateRangePicker.Trigger>
                        </DateField.Suffix>
                      </DateField.Group>
                      <DateRangePicker.Popover>
                        <RangeCalendar aria-label="Select Date Range">
                          <RangeCalendar.Header>
                            <RangeCalendar.YearPickerTrigger>
                              <RangeCalendar.YearPickerTriggerHeading />
                              <RangeCalendar.YearPickerTriggerIndicator />
                            </RangeCalendar.YearPickerTrigger>
                            <RangeCalendar.NavButton slot="previous" />
                            <RangeCalendar.NavButton slot="next" />
                          </RangeCalendar.Header>
                          <RangeCalendar.Grid>
                            <RangeCalendar.GridHeader>
                              {(day) => (
                                <RangeCalendar.HeaderCell>
                                  {day}
                                </RangeCalendar.HeaderCell>
                              )}
                            </RangeCalendar.GridHeader>
                            <RangeCalendar.GridBody>
                              {(date) => <RangeCalendar.Cell date={date} />}
                            </RangeCalendar.GridBody>
                          </RangeCalendar.Grid>
                          <RangeCalendar.YearPickerGrid>
                            <RangeCalendar.YearPickerGridBody>
                              {({ year }) => (
                                <RangeCalendar.YearPickerCell year={year} />
                              )}
                            </RangeCalendar.YearPickerGridBody>
                          </RangeCalendar.YearPickerGrid>
                        </RangeCalendar>
                      </DateRangePicker.Popover>
                    </DateRangePicker>
                  )}
                </Modal.Header>
                <Modal.Footer>
                  <Button
                    className="w-full rounded-xl"
                    slot="close"
                    variant="tertiary"
                    onClick={() => {
                      console.log("clicked");
                      setDateRange(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    isDisabled={dateRange ? false : true}
                    className="w-full rounded-xl ml-[15px]"
                    slot="close"
                    onClick={(e) => {
                      exportTransactions(allTransactions, dateRange);
                    }}
                    // variant="danger"
                  >
                    Export JSON
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>
    </>
  );
}
