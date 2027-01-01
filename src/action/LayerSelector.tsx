import type { FormControlProps } from "@mui/material";
import { MenuItem, Select } from "@mui/material";
import type { Layer } from "@owlbear-rodeo/sdk";
import { Control, isLayer, LAYERS } from "owlbear-utils";
import type { FC } from "react";
import { usePlayerStorage } from "../state/usePlayerStorage";
import { LAYER_ICONS } from "./layerIcons";

interface LayerSelectorProps {
    value: Layer;
    disabled: boolean;
    onChange: (layer: Layer) => void;
}

const LAYER_TRANSLATIONS: Record<string, string> = {
    ATTACHMENT: "附加物",
    CHARACTER: "角色",
    DRAWING: "繪圖",
    FOG: "戰爭迷霧",
    MAP: "地圖",
    MOUNT: "坐騎",
    NOTE: "筆記",
    POINTER: "指示器",
    PROP: "物件",
    RULER: "測量尺",
    TEXT: "文字",
    GRID: "格線",
    CONTROL: "控制項",
    POST_PROCESS: "後製效果",
    POPOVER: "彈出視窗",
};
const LAYER_NAMES = LAYERS.map((layer) => LAYER_TRANSLATIONS[layer] ?? layer);

export const LayerSelector: FC<
    LayerSelectorProps & Omit<FormControlProps, "onChange">
> = ({ value, onChange, disabled, ...props }) => {
    const showAdvancedOptions = usePlayerStorage(
        (store) => store.showAdvancedOptions,
    );
    return (
        <Control {...props} label="圖層">
            <Select
                size="small"
                value={value}
                disabled={disabled}
                onChange={(e) => {
                    const value = e.target.value;
                    if (isLayer(value)) {
                        onChange(value);
                    }
                }}
            >
                {LAYERS.map((layer, i) => {
                    const { icon: Icon, isAdvanced } = LAYER_ICONS[layer];

                    // 未啟用進階選項時，除非目前已選取，否則不顯示進階圖層
                    if (isAdvanced && !showAdvancedOptions && value !== layer) {
                        return null;
                    }

                    return (
                        <MenuItem key={layer} value={layer}>
                            <Icon
                                style={{
                                    marginRight: 8,
                                    verticalAlign: "middle",
                                }}
                            />

                            {LAYER_NAMES[i]}
                        </MenuItem>
                    );
                })}
            </Select>
        </Control>
    );
};
