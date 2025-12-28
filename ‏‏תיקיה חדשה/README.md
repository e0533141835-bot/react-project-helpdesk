# 🚀 Elite Support - Enterprise Ticketing System

**Elite Support** היא פלטפורמת ניהול פניות (Ticketing) מקצועית בטכנולוגיית Full-Stack, הבנויה עם **React** ו-**TypeScript**. המערכת מספקת תהליך עבודה יעיל לארגונים לניהול פניות לקוחות, תקלות טכניות ומשימות תמיכה פנימיות, תוך שימוש בארכיטקטורה מאובטחת מבוססת תפקידים (RBAC).

---

## ✨ Key Features

### 🔐 ניהול הרשאות ותפקידים (RBAC)
- **דשבורד מנהל (Admin)**: שליטה מלאה במערכת - ניהול משתמשים (CRUD), הגדרת סטטוסים ורמות עדיפות, וצפייה בכל הפניות.
- **דשבורד סוכן (Agent)**: טיפול בפניות המשויכות לסוכן, עדכון סטטוסים ותקשורת מול הלקוח.
- **דשבורד לקוח (Customer)**: פתיחת פניות חדשות, מעקב אחר היסטוריית פניות אישית וצ'אט מול התמיכה.

### ⚙️ פונקציונליות ליבה
- **מחזור חיי פנייה דינמי**: מעקב בזמן אמת אחר שלבי הטיפול (פתוח, בטיפול, סגור).
- **מערכת תגובות (Chat)**: תקשורת מובנית בתוך כל פנייה המאפשרת דיאלוג רציף בין הלקוח לסוכן.
- **סינון מתקדם**: חיבור למנוע חיפוש ופילטור פניות לפי סטטוס, סוכן מטפל או נושא.
- **ממשק UI/UX מודרני**: עיצוב נקי ומגיב (Responsive) שנבנה עם **Material UI (MUI)**.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript (Type-Safe development)
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **Routing**: React Router DOM v6 (Data APIs & Protected Routes)
- **State Management**: React Context API (`AuthContext`, `TicketContext`)
- **Networking**: Axios עם Request Interceptors לניהול אוטומטי של JWT
- **Form Handling**: React Hook Form
- **Notifications**: SweetAlert2

---

## 📁 Project Structure

```text
src/
├── components/        # רכיבי UI (פופאפים, פילטרים, טפסים ייעודיים)
├── context/           # ניהול סטייט גלובלי (AuthProvider, TicketProvider)
├── pages/             # דפי המערכת (Login, Register, Dashboard, StartPage)
├── routs/             # הגדרת נתיבים ולוגיקת Protected Routes
├── services/          # שכבת ה-API (Axios instances וקריאות לשרת)
├── interfaces.tsx     # הגדרות TypeScript (Interfaces) מרכזיות
└── App.tsx            # נקודת הכניסה הראשית



🚀 Getting Started
Prerequisites
Node.js (v16 ומעלה)

Backend Server (רצוי שירוץ על כתובת http://localhost:4000)

Installation & Run
Clone the repository:

Bash

git clone [your-repository-url]
cd elite-support-frontend
Install dependencies:

Bash

npm install
Start the development server:

Bash

npm run dev
🏗 Architecture Insights
Auth Interceptor: המערכת משתמשת ב-Interceptor של Axios (בקובץ basicApi.tsx) שמצמיד אוטומטית את ה-JWT Token מתוך ה-localStorage לכל בקשה היוצאת לשרת.

URL-Driven UI: מצבי ה-UI (כמו פתיחת פנייה חדשה או צפייה בתגובות) מסונכרנים עם ה-URL (לדוגמה: /tickets/new), מה שמאפשר שיתוף קישורים ישירים וחוויית ניווט טובה יותר.

Contextual State: הפרדה בין נתוני המשתמש (AuthContext) לנתוני הפניות (TicketContext) מבטיחה ביצועים אופטימליים וקוד נקי.

Elite Support — Empowering support teams, satisfying customers.