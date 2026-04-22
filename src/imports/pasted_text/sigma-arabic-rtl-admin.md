Update the existing Sigma Arabic RTL admin dashboard.

IMPORTANT GLOBAL RULES:
- This is an improvement of an existing dashboard, not a new system
- Keep the same visual style and overall structure
- Entire UI must be fully Arabic RTL, not just Arabic text
- All layouts, tables, filters, cards, and action order must follow RTL
- Tables must start from the right side
- The first visible column in any table must be on the far right
- The action column must be on the far left
- All labels, titles, and content must be aligned to the right by default
- Use Cairo font
- Slightly increase typography size for better readability
- Use primary color #713dad
- Use background color #f4f5fa
- Keep the design clean, premium, minimal, and highly organized
- Rounded corners 16px
- Line icons only
- Desktop-first
- Sidebar collapsible

GENERAL UX RULES:
- Every table row must be clickable
- Every table must also have a visible "view" button
- Row click and view button both open the same detail page
- Use full pages for detailed workflows
- Use modals for add/edit actions
- Use step forms where needed
- Keep navigation fast and simple
- Reduce clutter
- Use tables for data-heavy screens

==================================================
1) ORDERS MODULE
==================================================

A) ALL ORDERS TABLE
Columns:
- رقم الطلب
- اسم الطالب
- جامعة الطالب
- التخصص
- إجمالي الطلب
- المنتج
- طريقة الدفع
- العملية

B) ORDERS UNDER REVIEW
Columns:
- رقم الطلب
- تاريخ الطلب
- اسم الطالب
- رقم الطالب
- إجمالي الطلب
- التخصص
- حالة الطلب
- المنتج
- طريقة الدفع
- العملية

Actions:
- تم التعامل
- view
- edit
- approve
- reject

C) COMPLETED ORDERS
Columns:
- رقم الطلب
- تاريخ الطلب
- اسم الطالب
- رقم الطالب
- إجمالي الطلب
- التخصص
- السنة
- المنتج
- طريقة الدفع
- العملية

D) PENDING ORDERS
Use the same columns as Under Review.

E) DOCTOR PENDING ORDERS
Columns:
- رقم الطلب
- تاريخ الطلب
- اسم الطالب
- رقم الطالب
- عدد المواد
- حالة الطلب
- العملية

F) INSTALLMENT ORDERS
Columns:
- رقم الطلب
- تاريخ الطلب
- اسم الطالب
- رقم الطالب
- الإجمالي
- التخصص
- الفرقة
- المنتج
- العملية

G) CANCELLED ORDERS
Use the same data structure as their matching order type, but clearly marked as rejected / cancelled.

H) ORDER MODIFICATION REQUESTS
Columns:
- رقم طلب التعديل
- رقم الطلب الأصلي
- الطالب
- المواد المطلوب إضافتها
- المواد المطلوب حذفها
- الحالة
- تاريخ الطلب
- العملية

ORDER DETAILS PAGE:
When the user opens an order, show:
- معلومات الطالب
- ملاحظات
- المواد المطلوب إضافتها
- الطلب القديم
- الموافقة على الطلب أو الرفض
- سبب الرفض

Inside the order details page:
- The order may contain more than one course or more than one item
- Each item has its own سعر الدكتور and سعر السنتر
- The admin can edit these prices
- The admin can choose payment method:
  - فودافون كاش
  - تحويل بنكي
  - كاش
- If the order is under review, all payment and discount fields are editable
- If the order is completed, the same data is shown but read-only

DISCOUNT LOGIC:
- Allow manual percentage discount
- Allow volume discount
- Allow bundle/package selection

Volume discount means:
- if the student buys 2 materials, even if they are not the same, the order can receive a discount such as 5%

Installment section:
- تاريخ الدفع
- المبلغ
- الحالة
- ملاحظات
- رفع الوصل

Installment statuses:
- مدفوع
- غير مدفوع

The admin must be able to:
- add new installment
- save
- upload receipt

==================================================
2) USERS MODULE
==================================================

Add User form fields:
- الاسم
- البريد الإلكتروني
- رقم الهاتف
- رقم الواتساب
- الصلاحية
- كلمة المرور

Role dropdown should include:
- طالب
- دكتور
- and any role existing in the system

Users table must be clickable and also have a view button.

==================================================
3) ACADEMIC CONTENT MODULE
==================================================

A) MATERIALS TABLE
Columns:
- رقم المادة
- اسم المادة
- صورة المادة
- الجامعة
- الكلية
- السنة الدراسية
- الفصل الدراسي
- اسم الدكتور
- سعر السنتر
- سعر الدكتور
- الفرقة
- التخصص
- العملية

Actions:
- تعديل
- حذف
- view

ADD MATERIAL FORM:
- اسم المادة
- صورة المادة
- تفاصيل المادة
- الدكتور
- الفرقة
- الجامعة
- الكلية
- التخصص
- سعر السنتر
- سعر المحاضر
- تاريخ البداية
- تاريخ النهاية
- تطبيق الخصم
- العام الدراسي
- الفصل الدراسي

B) NOTES / الملازم
Table columns:
- كود الملزمة
- المادة
- الجامعة
- الكلية
- الفرقة
- التخصص
- الملف
- الحالة
- الإحصائيات
  - المشاهدات
  - التحميلات
- العملية

Actions:
- تعديل
- حذف
- view

ADD NEW NOTE as a step form:

Step 1: اختيار المادة
- الجامعة
- الكلية
- التخصص
- السنة الدراسية
- المادة

Step 2: الملزمة
- اسم القسم
- اسم الملزمة
- الوصف
- ملف الملزمة
- الحالة
- مجاني أو مدفوع

Important:
- In Step 2, the admin can add multiple notes as separate items inside the same step
- Add a page for notes
- Add a separate page for notes requests

C) QUESTION BANK
Table columns:
- كود بنك الأسئلة
- اسم المادة
- الجامعة
- الكلية
- التخصص
- الفرقة
- الكورس
- الحالة
- العملية

Actions:
- view
- edit
- delete

ADD QUESTION BANK:
- اسم بنك الأسئلة
- وصف بنك الأسئلة
- الجامعة
- الكلية
- التخصص
- الفرقة
- الترم
- المادة
- الكورس

D) COURSES
ADD COURSE:
- اسم الجامعة
- اسم الكلية
- اسم التخصص
- الفرقة
- الترم
- عنوان الكورس
- نوع المحاضرة dropdown:
  - نظري
  - عملي
  - مراجعة
  - اختبار
- الوصف
- رفع الملف
- اختيار إذا كانت الملزمة مجانية أو لا
- بعدها رفع الفيديو

E) EXAMS
Exam table columns:
- كود الاختبار
- العنوان
- المادة
- المحاضرة
- الحالة
- الدرجة الكلية
- الوقت المحدد
- العملية

Actions:
- edit
- delete
- view

ADD NEW EXAM:
- عنوان الاختبار
- الوصف
- الجامعة
- الكلية
- التخصص
- الفرقة
- الترم
- المادة
- الكورس
- الدرجات الكلية
- الوقت المحدد للاختبار

QUESTIONS inside exam:
- نص السؤال
- فيديو شرح السؤال link (optional)
- صورة السؤال optional
- درجة السؤال
- 4 اختيارات
- تحديد الإجابة الصحيحة
- ability to keep adding more questions

==================================================
4) RTL TABLE BEHAVIOR
==================================================

All tables must be fully RTL.
Do not mirror only the text.
The whole table structure must be RTL.
The first visible column is on the far right.
The action column is on the far left.
All table content and controls must follow Arabic RTL flow.

==================================================
GOAL
==================================================

Improve the existing dashboard into a clean, premium, fully functional Arabic RTL admin dashboard with:
- orders
- editable order details
- payment method selection
- installment management
- discounts
- add user
- materials
- notes
- question bank
- courses
- exams
- step forms
- row click + view button behavior
- full RTL tables
- clean and readable UI