import DisabledVisible from "@mui/icons-material/DisabledVisible";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import type { FormControlProps } from "@mui/material";
import { MenuItem, Select } from "@mui/material";
import { Control } from "owlbear-utils";
import { usePlayerStorage } from "../state/usePlayerStorage";

const EVERYONE = "everyone";
const NOBODY = "nobody";

interface VisibilitySelectorProps {
    onChange: (value: string | null | undefined) => void;
    value: string | null | undefined;
}

export function VisibilitySelector({
    onChange,
    value,
    ...props
}: VisibilitySelectorProps & Omit<FormControlProps, "onChange">) {
    const playerId = usePlayerStorage((s) => s.playerId);
    const textValue = value ?? (value === undefined ? EVERYONE : NOBODY);
    const visibilityControlledByOther =
        value && value !== playerId && value !== "!" + playerId;
    return (
        <Control {...props} label="可見性">
            <Select
                size="small"
                value={textValue}
                onChange={(e) => {
                    const value = e.target.value;
                    onChange(
                        value === EVERYONE
                            ? undefined
                            : value === NOBODY
                            ? null
                            : value,
                    );
                }}
            >
                <MenuItem value={EVERYONE}>
                    <Visibility
                        style={{
                            marginRight: 8,
                            verticalAlign: "middle",
                        }}
                    />
                    所有人可見
                </MenuItem>
                <MenuItem value={playerId}>
                    <DisabledVisible
                        style={{
                            marginRight: 8,
                            verticalAlign: "middle",
                        }}
                    />
                    僅自己可見
                </MenuItem>
                <MenuItem value={"!" + playerId}>
                    <DisabledVisible
                        style={{
                            marginRight: 8,
                            verticalAlign: "middle",
                        }}
                    />
                    所有人可見 Except Me
                </MenuItem>
                <MenuItem value={NOBODY}>
                    <VisibilityOff
                        style={{
                            marginRight: 8,
                            verticalAlign: "middle",
                        }}
                    />
                    不可見
                </MenuItem>
                {visibilityControlledByOther && (
                    <MenuItem disabled value={value}>
                        <em>可見性由其他玩家控制</em>
                    </MenuItem>
                )}
            </Select>
        </Control>
    );
}
