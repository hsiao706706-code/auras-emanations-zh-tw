# 光環與靈氣（Auras and Emanations）繁體中文化

這是 [Auras and Emanations](https://github.com/desain/owlbear-emanation) 的繁體中文化版本，供 Owlbear Rodeo 使用。可替任何角色棋子新增多種樣式的光環，並依照場景格線與距離測量方式調整光環形狀。

![功能展示](https://github.com/user-attachments/assets/685f5be5-b248-456b-87ab-153e9764a074)

## 安裝

**繁體中文版安裝：** 在 Owlbear Rodeo 的擴充功能管理中新增自訂擴充功能，貼上以下 Manifest 網址：

`https://hsiao706706-code.github.io/auras-emanations-zh-tw/manifest.json`

本倉庫是 Auras and Emanations 的繁體中文化分支，安裝後是獨立發布的相容版本，並非能直接修改原版 iframe 的通用補丁。原版與中文化版本請勿同時啟用，以免功能重複。

## 功能特色

- ✨ 使用形狀、著色器效果或圖片建立光環。
- 🟩 依照格線類型及距離測量方式顯示正確的光環形狀。
- ↔️ 棋子縮放後自動調整光環大小。
- 🎨 管理多個光環，並自訂顏色、不透明度及樣式。
- 🛠️ 建立常用光環預設，快速套用效果。

## 使用說明

完整操作方式請參閱[繁體中文使用說明](docs/content/how-to-use.md)。

主要操作包含：

1. 選取一個或多個角色棋子，使用右鍵選單的「新增光環」建立光環。
2. 透過「編輯光環」或操作面板的「編輯」分頁調整樣式、大小、顏色及不透明度。
3. 在「預設」分頁建立個人預設與預設群組。
4. 在「設定」分頁啟用或停用右鍵選單及進階選項。
5. GM 可在場景設定中調整光環是否貼合格線及指定形狀。

## 光環樣式

目前支援以下樣式：

| 介面名稱 | 原始樣式識別字 |
| --- | --- |
| 簡約 | `Simple` |
| 圖片 | `Image` |
| 氣泡 | `Bubble` |
| 光暈 | `Glow` |
| 範圍指示 | `Range` |
| 靈體軌跡 | `Spirits` |
| 扭曲 | `Distort` |
| 純色 | `Solid` |

## 提供給其他擴充功能的 API

其他擴充功能可以透過 Owlbear Rodeo 的本機廣播訊息建立光環。訊息類型與欄位名稱必須維持原始英文識別字，不可翻譯：

```typescript
interface CreateAurasMessage {
    type: "CREATE_AURAS";
    sources: string[];
    size: number;
    style?:
        | "Simple"
        | "Image"
        | "Bubble"
        | "Glow"
        | "Range"
        | "Spirits"
        | "Distort"
        | "Solid";
    color?: string;
    opacity?: number;
    visibleTo?: string | null;
    layer?: Layer;
    blendMode?: BlendMode;
    imageBuildParams?: {
        image: ImageContent;
        grid: ImageGrid;
    };
}
```

傳送方式：

```typescript
await OBR.broadcast.sendMessage("com.desain.emanation/message", message, {
    destination: "LOCAL",
});
```

## 開發

本專案使用 TypeScript、React、Vite 與 pnpm。

安裝依賴：

```bash
pnpm install
```

啟動開發伺服器：

```bash
pnpm dev
```

執行型別檢查與正式建置：

```bash
pnpm build
```

執行程式碼檢查：

```bash
pnpm lint
```

## 原作者與授權

本專案修改自 [desain/owlbear-emanation](https://github.com/desain/owlbear-emanation)，原作者為 **desain**。本中文化版本保留原專案的 GPL-3.0 授權，詳情請參閱 [LICENSE](LICENSE)。

此版本主要修改介面文字與使用說明；程式邏輯、Owlbear Rodeo SDK 識別字及跨擴充功能 API 欄位維持原樣。
