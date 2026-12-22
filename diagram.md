# המסלול של השאלה "יש בזה אגוזים?"

```mermaid
sequenceDiagram
    participant Phone as טלפון (הסועד)
    participant Pages as Pages (חדר האוכל)
    participant Worker as Worker (המטבח)
    Phone->>Pages: פותח את האתר
    Pages-->>Phone: index.html
    Note over Phone: לחיצה על "יש בזה אגוזים?"
    Phone->>Worker: GET ?dish=1
    Worker-->>Phone: JSON עם התשובה של השף
    Note over Phone: התשובה מופיעה ליד המנה
```

האתר מגיע פעם אחת מ-Pages. מאותו רגע הדפדפן בטלפון שואל את ה-Worker ישירות.
