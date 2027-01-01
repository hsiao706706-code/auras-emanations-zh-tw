import type { FormControlProps } from "@mui/material";
import { MenuItem, Select } from "@mui/material";
import { Control } from "owlbear-utils";
import type { FC } from "react";
import { usePlayerStorage } from "../state/usePlayerStorage";
import type { AuraStyleType } from "../types/AuraStyle";
import { isAuraStyleType, STYLE_TYPES } from "../types/AuraStyle";

const ADVANCED_STYLES = new Set<AuraStyleType>(["Custom", "Solid"]);\n\nconst STYLE_NAMES: Record<AuraStyleType, string> = {\n    Simple: "簡約",\n    Image: "圖片",\n    Bubble: "氣泡",\n    Glow: "光暈",\n    Range: "範圍指示",\n    Spirits: "靈體軌跡",\n    Distort: "扭曲",\n    Custom: "自訂效果",\n    Solid: "純色",\n};

interface StyleSelectorProps {
    value: AuraStyleType;
    onChange: (styleType: AuraStyleType) => void;
}

export const StyleSelector: FC<
    StyleSelectorProps & Omit<FormControlProps, "onChange">
> = ({ value, onChange, ...props }) => {
    const showAdvancedOptions = usePlayerStorage(
        (store) => store.showAdvancedOptions,
    );
    return (
        <Control {...props} label="樣式">
            <Select
                size="small"
                value={value}
                onChange={(e) => {
                    const value = e.target.value;
                    if (isAuraStyleType(value)) {
                        onChange(value);
                    }
                }}
            >
                {STYLE_TYPES.map((styleType) =>
                    showAdvancedOptions ||
                    !ADVANCED_STYLES.has(styleType) ||
                    styleType === value ? (
                        <MenuItem key={styleType} value={styleType}>
                            {styleType}
                        </MenuItem>
                    ) : null,
                )}
            </Select>
        </Control>
    );
};
