import { ArrowRightFromSquare, TrashBin } from "@gravity-ui/icons";
import { Button, Description, Label, Modal } from "@heroui/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function AccountRelatedSetting({ userSignOut }) {
  return (
    <div className="bg-surface p-[20px] pt-[5px] rounded-xl mt-[20px] flex flex-col justify-start items-start w-full">
      <Modal>
        <Modal.Trigger className="group flex items-center gap-3 select-none mt-[-2px] w-full">
          <div className="w-full bg-transparent mt-[15px] px-0 flex justify-between items-center gap-7">
            <div className="flex flex-row justify-start items-center flex-1">
              <ArrowRightFromSquare className="text-[20px]" />
              <Label className="text-[14px] w-full ml-[15px]">Sign Out</Label>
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
                  onClick={() => {}}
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
      <Modal>
        <Modal.Trigger className="group flex items-center gap-3 select-none mt-[15px] w-full">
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
                  This will permanently delete your account and remove all your
                  data from our servers. This action is irreversible.
                </Description>
              </Modal.Header>
              <Modal.Footer>
                <Button
                  className="w-full rounded-xl"
                  slot="close"
                  variant="tertiary"
                  onClick={() => {}}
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
  );
}
