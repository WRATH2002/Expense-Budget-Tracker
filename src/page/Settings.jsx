import { Moon, Sun, Rocket } from "@gravity-ui/icons";
import {
  Avatar,
  Description,
  Label,
  Meter,
  Slider,
  Alert,
  Button,
  CloseButton,
  Spinner,
  ColorSwatchPicker,
  Switch,
  Modal,
} from "@heroui/react";
import { ArrowRight01Icon, RupeeIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React, { useRef, useState } from "react";

// const colors = [
//   // Reds & Pinks
//   "#EF4444", // Red
//   "#F43F5E", // Rose
//   "#EC4899", // Pink
//   "#D946EF", // Fuchsia

//   // Purples
//   "#A855F7", // Purple
//   "#8B5CF6", // Violet
//   "#6366F1", // Indigo

//   // Blues
//   "#3B82F6", // Blue
//   "#0EA5E9", // Sky
//   "#06B6D4", // Cyan

//   // Greens
//   "#14B8A6", // Teal
//   "#10B981", // Emerald
//   "#22C55E", // Green
//   "#84CC16", // Lime

//   // Yellows & Oranges
//   "#EAB308", // Yellow
//   "#FACC15", // Amber
//   "#F59E0B", // Amber Dark
//   "#F97316", // Orange
//   "#FB923C", // Light Orange

//   // Warm Colors
//   "#EA580C", // Orange Deep
//   "#DC2626", // Dark Red

//   // Extras
//   "#A3E635", // Lime Bright
//   "#2DD4BF", // Teal Bright
//   "#38BDF8", // Sky Bright
//   "#818CF8", // Indigo Light
// ];

const colors = [
  // Reds & Pinks
  "#EF4444", // Red
  "#F43F5E", // Rose
  "#EC4899", // Pink
  "#D946EF", // Fuchsia

  // Purples
  "#A855F7", // Purple
  "#8B5CF6", // Violet
  "#6366F1", // Indigo

  // Blues
  "#3B82F6", // Blue
  "#0EA5E9", // Sky
  "#06B6D4", // Cyan

  // Greens
  "#14B8A6", // Teal
  "#10B981", // Emerald
  "#22C55E", // Green
  "#84CC16", // Lime

  // Yellows & Oranges
  "#EAB308", // Yellow
  "#FACC15", // Amber
  "#F59E0B", // Amber Dark
  "#F97316", // Orange
  "#FB923C", // Light Orange

  // Warm Colors
  "#EA580C", // Orange Deep
  "#DC2626", // Dark Red

  // Extras
  "#A3E635", // Lime Bright
  "#2DD4BF", // Teal Bright
  "#38BDF8", // Sky Bright
  "#818CF8", // Indigo Light
];

const icons = {
  darkMode: {
    off: Moon,
    on: Sun,
    selectedControlClass: "",
  },
};

export default function Settings() {
  const [monthlyIncome, setMonthlyIncome] = useState(50000);
  const [monthlyBudget, setMonthlyBudget] = useState(15000);
  const budgetRef = useRef(monthlyBudget);

  return (
    <div className="w-full h-[100svh] overflow-y-scroll p-[25px] flex flex-col justify-start items-start font-[sr] pb-[200px]">
      <div className="w-full flex justify-between items-center mb-[20px]">
        {/* <Avatar>
          <Avatar.Image
            alt="Blue"
            src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
          />
          <Avatar.Fallback>B</Avatar.Fallback>
        </Avatar> */}
        <div className="relative">
          <Avatar>
            <Avatar.Image
              alt="Online User"
              src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
            />
            <Avatar.Fallback>HP</Avatar.Fallback>
          </Avatar>
          <span className="absolute right-0 bottom-0 size-3 rounded-full bg-green-500 ring-2 ring-background" />
        </div>
        <div className="flex flex-1 pl-[20px] flex-col justify-center items-start">
          <Label className="text-[#ffffff] text-[14px]">Himadri Purkait</Label>
          <Description className="text-[#9f9fa9] text-[12px]">
            purkaithimadritemp@gmail.com
          </Description>
        </div>
      </div>

      <Meter
        aria-label="Storage"
        size="sm"
        className="w-full mb-[20px]"
        value={60}
      >
        <Label className="text-[#9f9fa9] text-[12px]">Storage</Label>
        <Meter.Output className="text-[#9f9fa9] text-[12px]" />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Alert className="rounded-xl py-[15px] mb-[20px]">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>New features available</Alert.Title>
          <Alert.Description className="text-[#9f9fa9] text-[12px]">
            Check out our latest updates including dark mode support and
            improved accessibility features.
          </Alert.Description>
        </Alert.Content>
        <CloseButton />
      </Alert>

      {/* <Label className=" text-[14px] mb-[10px]">Select profile theme</Label>
      <ColorSwatchPicker>
        {colors.map((color) => (
          <ColorSwatchPicker.Item key={color} color={color}>
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator />
          </ColorSwatchPicker.Item>
        ))}
      </ColorSwatchPicker> */}

      <div className="w-full flex justify-between items-center">
        <Label className="text-[14px]">Theme</Label>
        {Object.entries(icons).map(([key, value]) => (
          <Switch key={key} defaultSelected aria-label={key} size="md">
            {({ isSelected }) => (
              <Switch.Content>
                <Switch.Control
                  className={isSelected ? value.selectedControlClass : ""}
                >
                  <Switch.Thumb>
                    <Switch.Icon>
                      {isSelected ? (
                        <value.on className="size-3 text-inherit opacity-100" />
                      ) : (
                        <value.off className="size-3 text-inherit opacity-70" />
                      )}
                    </Switch.Icon>
                  </Switch.Thumb>
                </Switch.Control>
              </Switch.Content>
            )}
          </Switch>
        ))}
      </div>

      <div className="bg-surface p-[20px] pt-[5px] rounded-xl mt-[20px]">
        <Modal>
          <Modal.Trigger className="group flex items-center gap-3 select-none">
            <div className="w-full bg-transparent mt-[10px] px-0 flex justify-between items-center gap-7">
              <div className="flex flex-col justify-start items-start flex-1">
                <Label className="text-[14px] w-full">Monthly Budget</Label>
                <Description className="text-[#9f9fa9] text-[12px] w-full">
                  Set your Monthly Budget to track er expense and for better
                  Savings
                </Description>
              </div>
              <div className=" ml-[20px] flex justify-end items-center text-[#9f9fa9]">
                <HugeiconsIcon
                  icon={RupeeIcon}
                  size={13}
                  strokeWidth={2}
                  className=" mr-[5px]"
                />
                <Label className="text-[#9f9fa9]">{monthlyBudget}</Label>
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={20}
                  strokeWidth={2}
                  className=" ml-[10px]"
                />
              </div>
            </div>
          </Modal.Trigger>

          <Modal.Backdrop variant="opaque">
            <Modal.Container placement={"bottom"} className="mb-[160px]">
              <Modal.Dialog className="sm:max-w-[360px]">
                <Modal.CloseTrigger />
                <Modal.Header>
                  {/* <Modal.Icon className="bg-default text-foreground">
                  <Rocket className="size-5" />
                </Modal.Icon> */}
                  <Modal.Heading className="mt-[-8px]">
                    Set your Monthly Budget :
                  </Modal.Heading>
                  <Description className="text-[12px] mt-[-8px] pr-[30px]">
                    Set your Monthly Budget to track er expense and for better
                    Savings
                  </Description>
                </Modal.Header>
                <Modal.Body className="mt-[30px]">
                  <Slider
                    className="w-full "
                    minValue={0}
                    maxValue={monthlyIncome}
                    defaultValue={monthlyBudget}
                    step={100}
                    // value={tempBudget}
                    // onChange={setTempBudget}
                    onChange={(value) => {
                      budgetRef.current = value;
                    }}
                  >
                    <Label className="text-[#9f9fa9] text-[12px]">Budget</Label>
                    <Slider.Output />
                    <Slider.Track>
                      <Slider.Fill />
                      <Slider.Thumb />
                    </Slider.Track>
                  </Slider>
                </Modal.Body>
                <Modal.Footer>
                  <Button
                    className="w-full rounded-xl"
                    slot="close"
                    onClick={(e) => {
                      console.log("clicked", e);
                      setMonthlyBudget(budgetRef.current);
                    }}
                  >
                    Save
                  </Button>
                  <Button
                    className="w-full rounded-xl ml-[15px]"
                    slot="close"
                    variant="tertiary"
                    onClick={() => {
                      console.log("clicked");
                    }}
                  >
                    Cancel
                  </Button>
                </Modal.Footer>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>
      {/* <Slider className="w-full " defaultValue={30}>
        <Label className="text-[#9f9fa9] text-[12px]">Volume</Label>
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider> */}
    </div>
  );
}
