import type {
    FormControlProps} from "@mui/material";
import {
    ListItemText,
    MenuItem,
    Select,
    Typography,
} from "@mui/material";
import type { BlendMode } from "@owlbear-rodeo/sdk";
import { BLEND_MODES, Control, isBlendMode } from "owlbear-utils";
import type { FC } from "react";
import { usePlayerStorage } from "../state/usePlayerStorage";

const BLEND_MODE_DESCRIPTIONS: Record<
    BlendMode,
    { description: string; isAdvanced: boolean }
> = {
    CLEAR: {
        description: "清除光環繪製位置的背景內容",
        isAdvanced: true,
    },
    SRC: {
        description: "只繪製光環，不顯示背景",
        isAdvanced: true,
    },
    DST: {
        description: "只顯示背景，不繪製光環",
        isAdvanced: true,
    },
    SRC_OVER: {
        description: "預設：將光環繪製在背景上方",
        isAdvanced: false,
    },
    DST_OVER: {
        description: "將背景繪製在光環上方",
        isAdvanced: true,
    },
    SRC_IN: {
        description: "只顯示與背景重疊部分的光環",
        isAdvanced: true,
    },
    DST_IN: {
        description: "只顯示與光環重疊部分的背景",
        isAdvanced: true,
    },
    SRC_OUT: {
        description: "只顯示未與背景重疊的光環部分",
        isAdvanced: true,
    },
    DST_OUT: {
        description: "只顯示未與光環重疊的背景部分",
        isAdvanced: true,
    },
    SRC_ATOP: {
        description:
            "重疊處顯示光環，其餘位置顯示背景",
        isAdvanced: true,
    },
    DST_ATOP: {
        description:
            "重疊處顯示背景，其餘位置顯示光環",
        isAdvanced: true,
    },
    XOR: {
        description: "只顯示光環與背景彼此未重疊的部分",
        isAdvanced: true,
    },
    PLUS: {
        description: "將光環與背景顏色相加（提亮）",
        isAdvanced: false,
    },
    MODULATE: {
        description: "將光環與背景顏色相乘",
        isAdvanced: true,
    },
    SCREEN: {
        description: "透過反轉、相乘再反轉來提亮",
        isAdvanced: false,
    },
    OVERLAY: {
        description: "結合色彩增值與濾色，以增加對比",
        isAdvanced: false,
    },
    DARKEN: {
        description: "保留較暗的顏色",
        isAdvanced: true,
    },
    LIGHTEN: {
        description: "保留較亮的顏色",
        isAdvanced: true,
    },
    COLOR_DODGE: {
        description:
            "以反轉後的光環顏色除以背景顏色（提亮）",
        isAdvanced: false,
    },
    COLOR_BURN: {
        description:
            "以光環顏色除以反轉後的背景顏色，再反轉結果（變暗）",
        isAdvanced: false,
    },
    HARD_LIGHT: {
        description: "依光環顏色結合色彩增值與濾色",
        isAdvanced: true,
    },
    SOFT_LIGHT: {
        description: "柔和地混合光環與背景",
        isAdvanced: true,
    },
    DIFFERENCE: {
        description: "以較亮顏色減去較暗顏色",
        isAdvanced: true,
    },
    EXCLUSION: {
        description: "類似差值模式，但對比較低",
        isAdvanced: true,
    },
    MULTIPLY: {
        description: "將光環與背景顏色相乘 (darken)",
        isAdvanced: false,
    },
    HUE: {
        description:
            "使用光環的色相，以及背景的飽和度與亮度",
        isAdvanced: false,
    },
    SATURATION: {
        description:
            "使用光環的飽和度，以及背景的色相與亮度",
        isAdvanced: false,
    },
    COLOR: {
        description:
            "使用光環的顏色，以及背景的亮度",
        isAdvanced: false,
    },
    LUMINOSITY: {
        description:
            "使用光環的亮度，以及背景的顏色",
        isAdvanced: false,
    },
};

const BLEND_MODE_NAMES: Record<BlendMode, string> = {
    CLEAR: "清除",
    SRC: "僅顯示光環",
    DST: "僅顯示背景",
    SRC_OVER: "光環覆蓋背景（預設）",
    DST_OVER: "背景覆蓋光環",
    SRC_IN: "光環與背景重疊部分",
    DST_IN: "背景與光環重疊部分",
    SRC_OUT: "光環未重疊部分",
    DST_OUT: "背景未重疊部分",
    SRC_ATOP: "光環置於背景上方（限重疊處）",
    DST_ATOP: "背景置於光環上方（限重疊處）",
    XOR: "排除重疊部分",
    PLUS: "加亮",
    MODULATE: "調變",
    SCREEN: "濾色",
    OVERLAY: "覆疊",
    DARKEN: "變暗",
    LIGHTEN: "變亮",
    COLOR_DODGE: "加亮顏色",
    COLOR_BURN: "加深顏色",
    HARD_LIGHT: "強烈光源",
    SOFT_LIGHT: "柔光",
    DIFFERENCE: "差值",
    EXCLUSION: "排除",
    MULTIPLY: "色彩增值",
    HUE: "色相",
    SATURATION: "飽和度",
    COLOR: "顏色",
    LUMINOSITY: "明度",
};

interface BlendModeSelectorProps {
    value: BlendMode;
    onChange: (blendMode: BlendMode) => void;
}

export const BlendModeSelector: FC<
    BlendModeSelectorProps & Omit<FormControlProps, "onChange">
> = ({ value, onChange, ...props }) => {
    const showAdvancedOptions = usePlayerStorage(
        (store) => store.showAdvancedOptions,
    );
    return (
        <Control {...props} label="混合模式">
            <Select
                size="small"
                value={value}
                onChange={(e) => {
                    const value = e.target.value;
                    if (isBlendMode(value)) {
                        onChange(value);
                    }
                }}
            >
                {BLEND_MODES.filter(
                    (blendMode) =>
                        showAdvancedOptions ||
                        !BLEND_MODE_DESCRIPTIONS[blendMode].isAdvanced ||
                        value === blendMode,
                ).map((blendMode) => (
                    <MenuItem key={blendMode} value={blendMode}>
                        <ListItemText
                            primary={BLEND_MODE_NAMES[blendMode]}
                            secondary={
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{
                                        whiteSpace: "normal",
                                        wordBreak: "break-word",
                                        maxWidth: 320,
                                    }}
                                >
                                    {
                                        BLEND_MODE_DESCRIPTIONS[blendMode]
                                            .description
                                    }
                                </Typography>
                            }
                            primaryTypographyProps={{ sx: { fontWeight: 500 } }}
                        />
                    </MenuItem>
                ))}
            </Select>
        </Control>
    );
};
