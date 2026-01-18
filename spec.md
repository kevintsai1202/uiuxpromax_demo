# 專案規格書 (Spec)

## 1. 架構與選型
- **前端框架**: React 18 + Vite (提供高效開發體驗與組件化架構)
- **語言**: TypeScript (確保型別安全，符合 SOLID 原則)
- **樣式**: Vanilla CSS (CSS Variables) 搭配 CSS 3D Transforms 實現立體感與動畫
- **狀態管理**: React Context API 或 Zustand (本專案採用 Zustand 以利測試與解耦)
- **測試框架**: Vitest + React Testing Library
- **圖示庫**: React Icons (或自行繪製 SVG 以達科技感)
- **部署**: GitHub Pages

## 2. 資料模型 (Data Model)
### TodoItem
```typescript
interface TodoItem {
  id: string;          // UUID
  content: string;     // 待辦事項內容
  isCompleted: boolean; // 完成狀態
  createdAt: number;   // 建立時間 (Timestamp)
  priority: 'low' | 'medium' | 'high'; // 優先級
}
```

## 3. 關鍵流程 (Key Processes)
1. **新增待辦事項**: 使用者輸入文字 -> 按下 Enter 或 3D 提交按鈕 -> 產生 3D 卡片動畫 -> 更新列表。
2. **切換狀態**: 點擊 3D Checkbox -> 觸發發光/變色特效 -> 更新資料狀態。
3. **刪除事項**: 點擊刪除 -> 卡片粉碎或縮小飛出動畫 -> 從 DOM 移除 -> 更新 Store。
4. **篩選視圖**: 切換 全部/未完成/已完成 -> 3D 列表重新排列 (Flip 動畫)。

## 4. 虛擬碼 (Pseudo Code)
```typescript
class TodoService {
  items = [];
  
  add(content) {
    const item = new TodoItem(content);
    validate(item);
    this.items.push(item);
    Storage.save(this.items);
    return item;
  }
  
  toggle(id) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      item.isCompleted = !item.isCompleted;
      Storage.save(this.items);
    }
  }
}
```

## 5. 系統脈絡圖 (System Context Diagram)
```mermaid
graph TD
    User((使用者))
    subgraph "Tech 3D Todo App"
        UI[3D 使用者介面]
        Store[狀態管理 Store]
        LocalDB[(LocalStorage)]
    end
    
    User -->|互動操作| UI
    UI -->|Action| Store
    Store -->|Persist| LocalDB
    Store -->|Update| UI
```

## 6. 容器/部署概觀 (Container/Deployment Overview)
- **Static Hosting**: 編譯為靜態檔案 (HTML/CSS/JS)。
- **User Device**: 在使用者瀏覽器執行，無後端伺服器依賴 (Client-side only)。

## 7. 模組關係圖 (Module Relationship Diagram)
```mermaid
classDiagram
    class App
    class TodoList
    class TodoItem
    class TodoInput
    class UseTodoStore
    class StorageHelper
    
    App --> TodoInput
    App --> TodoList
    TodoList --> TodoItem
    TodoInput ..> UseTodoStore
    TodoItem ..> UseTodoStore
    UseTodoStore --> StorageHelper
```

## 8. 序列圖 (Sequence Diagram) - 新增任務
```mermaid
sequenceDiagram
    participant User
    participant UI as TodoInput Component
    participant Store as TodoStore
    participant DB as LocalStorage
    
    User->>UI: 輸入任務並確認
    UI->>Store: addTodo(content)
    Store->>Store: validate & create object
    Store->>DB: save(newTodoList)
    Store-->>UI: update state
    UI-->>User: 顯示 3D 卡片出現動畫
```

## 9. ER 圖 (ER Diagram)
*由於是單一物件列表，結構較簡單*
```mermaid
erDiagram
    USER ||--o{ TODO_ITEM : manages
    TODO_ITEM {
        string id PK
        string content
        boolean isCompleted
        long createdAt
        string priority
    }
```

## 10. 類別圖 (Class Diagram) - 核心邏輯
```mermaid
classDiagram
    class TodoItem {
        +String id
        +String content
        +Boolean isCompleted
        +Long createdAt
        +toggle()
    }
    
    class TodoCheckList {
        +List~TodoItem~ items
        +add(content)
        +remove(id)
        +toggle(id)
        +getFiltered(filter)
    }
    
    TodoCheckList "1" *-- "*" TodoItem
```

## 11. 流程圖 (Flowchart) - 任務生命週期
```mermaid
graph LR
    Start((開始)) --> Input[輸入內容]
    Input --> Valid{檢核內容?}
    Valid -- No --> Error[顯示錯誤特效] --> Input
    Valid -- Yes --> Create[建立任務]
    Create --> Active[進行中狀態]
    Active --> UserAction{使用者操作}
    UserAction -- 完成 --> Done[已完成狀態]
    UserAction -- 刪除 --> Deleted((結束))
    Done -- 取消完成 --> Active
    Done -- 刪除 --> Deleted
```

## 12. 狀態圖 (State Diagram) - 任務狀態
```mermaid
stateDiagram-v2
    [*] --> Active: Create
    Active --> Completed: Check
    Completed --> Active: Uncheck
    Active --> [*]: Delete
    Completed --> [*]: Delete
```
