import {
  Moon,
  Sun,
  Rocket,
  ArrowRightFromSquare,
  TrashBin,
} from "@gravity-ui/icons";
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
  Checkbox,
  Separator,
  Drawer,
  toast,
  Toast,
} from "@heroui/react";
import { ArrowRight01Icon, RupeeIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { signOut } from "firebase/auth";
import React, { useEffect, useRef, useState } from "react";
import { auth } from "../firebase";
import { firebaseFirestorePathInfo } from "../utils/constants";
import firebase, { db } from "../firebase";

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

export default function Settings({ userInfo }) {
  const incomeRef = useRef(userInfo?.monthlyIncome);
  const budgetRef = useRef(userInfo?.monthlyBudget);

  useEffect(() => {
    incomeRef.current = userInfo?.monthlyIncome;
    budgetRef.current = userInfo?.monthlyBudget;
  }, [userInfo?.monthlyBudget, userInfo?.monthlyIncome]);

  const userSignOut = () => {
    signOut(auth)
      .then(() => console.log("Signed Out Successfully"))
      .catch((error) => console.log(error));
  };

  function updateBasicInfo(attribute, value, message) {
    const user = firebase.auth().currentUser;
    console.log(value);
    db.collection(firebaseFirestorePathInfo?.userSpaceCollection)
      .doc(user?.uid)
      .set(
        {
          [attribute]: value,
        },
        { merge: true },
      )
      .then(() => {
        toast.success("Operation completed");
      })
      .catch((error) => {
        toast.danger("Something went wrong");
      });
  }

  return (
    <>
      <Toast.Provider
        className="z-[9999] rounded-lg font-[sm] mb-[70px]"
        placement="bottom"
      />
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
            <Label className="text-[#ffffff] text-[14px]">
              {userInfo?.name}
            </Label>
            <Description className="text-[#9f9fa9] text-[12px]">
              {userInfo?.email}
            </Description>
          </div>
        </div>
        {/* <Meter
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
      </Meter> */}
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
        <div className="bg-surface p-[20px] pt-[5px] rounded-xl mt-[20px] flex flex-col justify-start items-start w-full">
          <Checkbox
            variant="secondary"
            name="description-notifications"
            className="mt-[12px] "
          >
            <Checkbox.Content>
              <Checkbox.Control>
                <Checkbox.Indicator />
              </Checkbox.Control>
              Email notifications
            </Checkbox.Content>
            {/* <Description>
            Get notified when someone mentions you in a comment
          </Description> */}
          </Checkbox>
          <Separator className="my-4" />
          <Modal>
            <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px]">
              <div className="w-full bg-transparent mt-[0px] px-0 flex justify-between items-center gap-7">
                <div className="flex flex-col justify-start items-start flex-1">
                  <Label className="text-[14px] w-full">Monthly Income</Label>
                  <Description className="text-[#9f9fa9] text-[12px] w-full mt-[3px]">
                    Set your Monthly Budget to track er expense and for better
                    Savings
                  </Description>
                </div>
                <div className=" ml-[10px] flex justify-end items-center text-[#9f9fa9]">
                  <HugeiconsIcon
                    icon={RupeeIcon}
                    size={11}
                    strokeWidth={2}
                    className=" mr-[3px]"
                  />
                  <Label className="text-[#9f9fa9] text-[12px]">
                    {userInfo?.monthlyIncome}
                  </Label>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={16}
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
                      Set your Monthly Income :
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
                      maxValue={1000000}
                      defaultValue={userInfo?.monthlyIncome}
                      step={100}
                      // value={tempBudget}
                      // onChange={setTempBudget}
                      onChange={(value) => {
                        incomeRef.current = value;
                      }}
                    >
                      <Label className="text-[#9f9fa9] text-[12px]">
                        Budget
                      </Label>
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
                        updateBasicInfo(
                          "monthlyIncome",
                          incomeRef.current,
                          "Monthly Income updated successfully!",
                        );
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
          <Separator className="my-4" />
          <Modal>
            <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px]">
              <div className="w-full bg-transparent mt-[0px] px-0 flex justify-between items-center gap-7">
                <div className="flex flex-col justify-start items-start flex-1">
                  <Label className="text-[14px] w-full">Monthly Budget</Label>
                  <Description className="text-[#9f9fa9] text-[12px] w-full mt-[3px]">
                    Set your Monthly Budget to track er expense and for better
                    Savings
                  </Description>
                </div>
                <div className=" ml-[10px] flex justify-end items-center text-[#9f9fa9]">
                  <HugeiconsIcon
                    icon={RupeeIcon}
                    size={11}
                    strokeWidth={2}
                    className=" mr-[3px]"
                  />
                  <Label className="text-[#9f9fa9] text-[12px]">
                    {userInfo?.monthlyBudget}
                  </Label>
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={16}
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
                      maxValue={userInfo?.monthlyIncome}
                      defaultValue={userInfo?.monthlyBudget}
                      step={100}
                      // value={tempBudget}
                      // onChange={setTempBudget}
                      onChange={(value) => {
                        budgetRef.current = value;
                      }}
                    >
                      <Label className="text-[#9f9fa9] text-[12px]">
                        Budget
                      </Label>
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
                        updateBasicInfo(
                          "monthlyBudget",
                          budgetRef.current,
                          "Monthly Budget updated successfully!",
                        );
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
        <div className="bg-surface p-[20px] pt-[5px] rounded-xl mt-[20px] flex flex-col justify-start items-start w-full">
          <Modal>
            <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px] w-full">
              <div className="w-full bg-transparent mt-[15px] px-0 flex justify-between items-center gap-7">
                <div className="flex flex-row justify-start items-center flex-1">
                  <ArrowRightFromSquare className="text-[20px]" />
                  <Label className="text-[14px] w-full ml-[15px]">
                    Sign Out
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

            <Modal.Backdrop variant="opaque">
              <Modal.Container placement={"bottom"} className="mb-[160px]">
                <Modal.Dialog className="sm:max-w-[360px]">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading className="mt-[-8px]">
                      Sign out of your account?
                    </Modal.Heading>
                    <Description className="text-[12px] mt-[0px] mb-[10px] pr-[30px]">
                      You'll need to sign in again to access your account. Any
                      unsaved changes will be lost.
                    </Description>
                  </Modal.Header>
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
                        userSignOut();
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
          <Separator className="my-4" />
          <Modal>
            <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px] w-full">
              <div className="w-full bg-transparent mt-[2px] px-0 flex justify-between items-center gap-7">
                <div className="flex flex-row justify-start items-center flex-1 text-[#ff383c]">
                  <TrashBin className="text-[20px]" />
                  <Label className="text-[14px] w-full ml-[15px] text-[#ff383c]">
                    Delete Account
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

            <Modal.Backdrop variant="opaque">
              <Modal.Container placement={"bottom"} className="mb-[160px]">
                <Modal.Dialog className="sm:max-w-[360px]">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading className="mt-[-8px]">
                      Delete your account?
                    </Modal.Heading>
                    <Description className="text-[12px] mt-[0px] mb-[10px] pr-[30px]">
                      This will permanently delete your account and remove all
                      your data from our servers. This action is irreversible.
                    </Description>
                  </Modal.Header>
                  <Modal.Footer>
                    <Button
                      className="w-full rounded-xl"
                      slot="close"
                      variant="tertiary"
                      onClick={() => {
                        console.log("clicked");
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="w-full rounded-xl ml-[15px]"
                      slot="close"
                      onClick={(e) => {}}
                      variant="danger"
                    >
                      Delete Account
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
    </>
  );
}
