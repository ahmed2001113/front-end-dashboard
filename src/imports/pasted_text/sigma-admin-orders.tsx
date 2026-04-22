Design a clean, premium Arabic RTL admin dashboard page for Sigma focused on Orders and Order Details.

STYLE:
- Extremely clean, minimal, premium
- More clean than typical dashboards
- Plenty of white space
- Rounded corners 16px
- Soft subtle shadows
- Line icons only
- Font: Cairo
- Slightly larger readable typography
- Primary color: #713dad
- Background: #f4f5fa
- Arabic RTL layout everywhere
- Desktop-first
- Collapsible sidebar on the right

VERY IMPORTANT RTL RULE:
- The entire UI must be fully Arabic RTL, not just Arabic text.
- All layouts, tables, filters, cards, forms, and action order must follow RTL.
- Tables must start from the right side.
- The first visible column in any table must be on the far right.
- The action column must be on the far left.
- All labels, titles, and content must be aligned to the right by default.

PAGE TITLE:
الطلبات

PAGE STRUCTURE:
This page must include:
1) Orders list page
2) Full order details page or detailed order panel
3) Editable order state workflow

====================================

1) ORDERS LIST PAGE

Top filter bar:
- الجامعة
- الكلية
- التخصص
- السنة
- المادة
- الكورس
- الطالب
- الحالة
- طريقة الدفع
- التاريخ

The academic hierarchy must always be respected in this exact order:
جامعة → كلية → تخصص → سنة → مادة → كورس

Use a dense RTL table with these columns:
- رقم الطلب
- الطالب
- المنتج
- طريقة الدفع
- الحالة
- التاريخ
- العملية

Rows must be clickable.
Clicking a row opens the full order details page.

Add compact status tabs inside the page:
- الكل
- تحت المراجعة
- مكتملة
- معلقة
- ملغية
- طلبات القسط
- طلبات السيلز
- طلبات التعديل
- طلبات التفعيل
- طلبات الدكتور المعلقة

====================================

2) ORDER DETAILS PAGE

This is the main detailed page that opens when the admin clicks a row.

The order can contain:
- one course
- multiple courses
- one material
- multiple materials
- a mix of courses and other items

Each order item must be shown separately inside the same order.

For each item show:
- اسم المادة / الكورس
- اسم الدكتور
- سعر الدكتور
- سعر السنتر
- السعر النهائي
- إمكانية تعديل السعر
- حالة العنصر

The order page must clearly show that one order can include more than one course or more than one item.

====================================

3) PAYMENT METHOD SECTION

Show payment method clearly.

Allowed payment methods:
- فودافون كاش
- تحويل بنكي
- كاش

Use a clean selector or read-only display depending on the order state.

If the order status is:
- تحت المراجعة → payment method should be editable
- مكتملة → payment method should be shown as selected and locked
- معلقة / طلبات قسط → payment method should still be visible and editable if needed by admin

====================================

4) DISCOUNT SECTION

The admin must be able to apply:
- نسبة خصم يدوية
- خصم حجمي
- أو باكدج

Important distinction:
- الخصومات الحجمية = discount based on quantity threshold
  example: if the student buys 2 materials, even if they are not the same, he gets 5% discount
- الباكدج = predefined bundle created by admin

Show a clean selector for:
- خصم يدوي
- خصم حجمي
- باكدج

When the admin selects volume discount, show:
- نسبة الخصم
- عدد العناصر المطلوبة
- الوصف

When the admin selects package, show:
- اسم الباكدج
- المواد / الكورسات included
- نسبة الخصم

====================================

5) CASH / INSTALLMENT SECTION

The admin must be able to select:
- كاش
- قسط

If the admin selects قسط, show an installment panel with a table including:
- تاريخ الدفع
- المبلغ
- الحالة
- ملاحظات

Status values:
- مدفوع
- غير مدفوع

Include:
- زر إضافة قسط جديد
- زر حفظ
- زر رفع الوصل

The admin must be able to upload the receipt for installment or payment proof.

If the order status is مكتملة:
- the installment/payment data must still appear
- but in read-only mode
- values are already selected and not waiting for new input

====================================

6) SUMMARY AREA

Show a clear summary card section including:
- إجمالي الطلب
- إجمالي الخصم
- الإجمالي النهائي
- المدفوع
- المتبقي

The summary should update based on:
- selected payment method
- discounts
- installment values
- multiple order items

====================================

7) ACTIONS

Available actions should depend on the order state.

For تحت المراجعة:
- قبول
- رفض
- تعديل
- حفظ
- تحويل إلى قسط
- رفع الوصل

For مكتملة:
- عرض فقط
- طباعة
- تحميل الفاتورة
- عرض الوصل
- مراجعة التفاصيل

For معلقة:
- استكمال
- تعديل
- حفظ
- تحويل إلى قسط

====================================

8) EXPENSE / PAYMENT LOGIC

If the order contains multiple items:
- calculate each item separately
- show doctor share
- show center share
- allow admin to edit both values

Each item must display:
- سعر الدكتور
- سعر السنتر
- إجمالي العنصر

====================================

9) TABLE / RTL BEHAVIOR

All tables in this page must be RTL.
The visual order from right to left must be respected everywhere.
Do not create any left-to-right table structure.
All columns must appear correctly in Arabic order.
The action column must always be on the far left.

====================================

UX RULES:
- Keep the page compact and highly organized
- No clutter
- No unnecessary tabs outside this page
- Use drawers or modals only when helpful
- Use cards for summary and editable sections
- Use tables for itemized order data
- Keep everything Arabic RTL
- Make the order page feel operational and powerful

GOAL:
Create a complete Arabic RTL order management page where the admin can review the order, apply volume discounts or bundles, manage multiple items in one order, select payment method, switch between cash and installment, add installments, upload receipts, and edit doctor/center pricing when needed.