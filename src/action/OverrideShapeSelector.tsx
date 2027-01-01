import 正方形 from "@mui/icons-material/CheckBoxOutlineBlank";
import 圓形 from "@mui/icons-material/RadioButtonUnchecked";
import type { FormControlProps } from "@mui/material";
import { MenuItem, Select } from "@mui/material";
import { Control } from "owlbear-utils";
import type { FC } from "react";
import type { AuraShape } from "../types/AuraShape";
import { isAuraShape } from "../types/AuraShape";

interface OverrideShapeSelectorProps {
    value: string | undefined;
    onChange: (value: AuraShape | undefined) => void;
}

export const OverrideShapeSelector: FC<
    OverrideShapeSelectorProps & Omit<FormControlProps, "onChange">
> = ({ value, onChange, ...props }) => (
    <Control {...props} label="指定形狀" fullWidth>
        <Select
            size="small"
            value={value ?? "none"}
            onChange={(event) => {
                const value = event.target.value;
                onChange(isAuraShape(value) ? value : undefined);
            }}
        >
            <MenuItem value="none">
                <em>不指定（依照格線設定）</em>
            </MenuItem>
            <MenuItem value="circle">
                <圓形
                    fontSize="small"
                    sx={{ verticalAlign: "text-bottom", mr: 1 }}
                />
                圓形
            </MenuItem>
            <MenuItem value="square">
                <正方形
                    fontSize="small"
                    sx={{ verticalAlign: "text-bottom", mr: 1 }}
                />
                正方形
            </MenuItem>
        </Select>
    </Control>
);
