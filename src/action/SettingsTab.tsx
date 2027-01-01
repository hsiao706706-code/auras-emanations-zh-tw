import {
    Divider,
    FormControlLabel,
    FormGroup,
    FormHelperText,
    Switch,
    Typography,
} from "@mui/material";
import { version } from "../../package.json";
import { usePlayerStorage } from "../state/usePlayerStorage";
import { updateSceneMetadata } from "../types/metadata/SceneMetadata";
import { OverrideShapeSelector } from "./OverrideShapeSelector";
import { SceneReadyGate } from "./SceneReadyGate";

export function SettingsTab() {
    const sceneMetadata = usePlayerStorage((store) => store.sceneMetadata);
    const enableContextMenu = usePlayerStorage(
        (store) => store.enableContextMenu,
    );
    const setContextMenuEnabled = usePlayerStorage(
        (store) => store.setContextMenuEnabled,
    );
    const role = usePlayerStorage((store) => store.role);
    const showAdvancedOptions = usePlayerStorage(
        (store) => store.showAdvancedOptions,
    );
    const setShowAdvancedOptions = usePlayerStorage(
        (store) => store.setShowAdvancedOptions,
    );
    return (
        <>
            <Typography variant="h6">個人設定</Typography>
            <FormHelperText sx={{ mb: 2 }}>
                這些設定僅套用於你，並儲存在你的瀏覽器中。
            </FormHelperText>
            <FormGroup sx={{ mb: 2 }}>
                <FormControlLabel
                    control={
                        <Switch
                            checked={enableContextMenu}
                            onChange={(_, enabled) =>
                                setContextMenuEnabled(enabled)
                            }
                        />
                    }
                    label="啟用右鍵選單"
                />
                <FormHelperText>
                    啟用右鍵選單項目，以便在棋子上新增或編輯光環。
                </FormHelperText>
                <FormControlLabel
                    control={
                        <Switch
                            checked={showAdvancedOptions}
                            onChange={(_, enabled) =>
                                setShowAdvancedOptions(enabled)
                            }
                        />
                    }
                    label="顯示進階選項"
                />
                <FormHelperText>
                    在介面中顯示進階選項，例如額外圖層、混合模式與光環樣式。
                </FormHelperText>
            </FormGroup>
            {role === "GM" && (
                <>
                    <Divider sx={{ mb: 2 }}></Divider>
                    <Typography variant="h6">場景設定</Typography>
                    <FormHelperText sx={{ mb: 2 }}>
                        這些設定會套用至整個場景，且只有 GM 可以看見。
                    </FormHelperText>
                    <SceneReadyGate>
                        <FormGroup sx={{ mb: 2 }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={sceneMetadata.gridMode}
                                        onChange={(_, gridMode) =>
                                            updateSceneMetadata({ gridMode })
                                        }
                                    />
                                }
                                label="光環貼合格線"
                            />
                            <FormHelperText>
                                讓支援格線的光環樣式依照格線形狀顯示。
                            </FormHelperText>
                        </FormGroup>
                        <OverrideShapeSelector
                            value={sceneMetadata.shapeOverride}
                            onChange={(shapeOverride) =>
                                void updateSceneMetadata({ shapeOverride })
                            }
                        />
                    </SceneReadyGate>
                </>
            )}
            <Typography
                sx={{ mt: 1 }}
                color="textSecondary"
                variant="subtitle2"
            >
                光環與靈氣 版本 {version}
            </Typography>
        </>
    );
}
