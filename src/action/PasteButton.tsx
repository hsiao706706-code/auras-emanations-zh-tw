import PasteIcon from "@mui/icons-material/ContentPaste";
import type { ButtonProps } from "@mui/material";
import { Button } from "@mui/material";
import { complain } from "owlbear-utils";
import type { FC } from "react";
import type { CreateAurasMessage} from "../utils/messaging";
import { isCreateAuraMessage } from "../utils/messaging";

type PasteButtonProps = {
    onPaste: (message: CreateAurasMessage) => void;
} & Omit<ButtonProps, "onPaste">;

export const PasteButton: FC<PasteButtonProps> = ({ onPaste, ...props }) => (
    <Button
        {...props}
        variant="outlined"
        startIcon={<PasteIcon />}
        onClick={async () => {
            let clipboardText = "";
            try {
                clipboardText = await navigator.clipboard.readText();
                if (!clipboardText) {
                    throw new Error("Clipboard text empty");
                }
            } catch (e) {
                complain("無法讀取剪貼簿文字");
                console.log(e);
                return;
            }

            try {
                const parsed: unknown = JSON.parse(clipboardText);
                if (isCreateAuraMessage(parsed)) {
                    onPaste(parsed);
                } else {
                    throw new Error("Invalid message format");
                }
            } catch (e) {
                complain("無法解析剪貼簿內容");
                console.log(e);
            }
        }}
    >
        Paste
    </Button>
);
