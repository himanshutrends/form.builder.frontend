# ⚡ Quick Start Guide

Get up and running with the Form Builder in 5 minutes!

## 🚀 Installation (2 minutes)

```bash
# 1. Navigate to project
cd form.builder.frontend

# 2. Install dependencies (if not already done)
npm install

# 3. Start dev server
npm run dev
```

✅ Server running at: **http://localhost:3000**

---

## 🎯 First Steps (3 minutes)

### 1. Open the App
Navigate to **http://localhost:3000** in your browser.

You'll be automatically redirected to `/home` (the dashboard).

### 2. See the Sample Form
You'll see one form already there:
- **"Customer Feedback Form"** (Published)
- Click the three-dots menu → "Edit" to see the builder

### 3. Create Your First Form

**Click "Create New Form"** button (top right)

You'll be taken to the builder with:
- **Left sidebar**: Field types to add
- **Empty canvas**: Where your form appears
- **Right sidebar**: Settings panel

### 4. Add Some Fields

Click these buttons in the left sidebar:
1. **"Short Answer"** - A text input appears
2. **"Email"** - An email field appears
3. **"Multiple Choice"** - A radio button field appears

### 5. Configure a Field

1. **Click on the "Short Answer" field** in the canvas
2. **Right sidebar updates** with settings
3. Change the label to: "Full Name"
4. Toggle "Required Field" ON
5. Add helper text: "Please enter your full name"

### 6. Customize Multiple Choice

1. **Click the Multiple Choice field**
2. In the right sidebar, find "Options"
3. Change "Option 1" to "Yes"
4. Change "Option 2" to "No"
5. Click "Add Option" and type "Maybe"

### 7. Reorder Fields

1. **Hover over any field**
2. **Grab the grip handle** (vertical dots icon)
3. **Drag up or down** to reorder

### 8. Save Your Form

**Click "Save"** in the header

You'll see a success toast: "Form saved successfully!"

### 9. Publish Your Form

**Click "Publish"** in the header

A dialog appears with:
- **Public URL**: Copy and share with anyone
- **Embed Code**: Add to your website

### 10. Test Your Public Form

1. **Copy the Public URL** (or click "Open Form")
2. **Open in a new tab**
3. **Fill out the form**
4. **Click Submit**
5. You'll see a success page!

### 11. View Responses

1. **Go back to Dashboard** (click the back arrow)
2. **Click three-dots** on your form
3. **Select "Analytics"**
4. **Submissions Tab**: See your response in a table
5. **Analytics Tab**: See charts (will show once you have more data)

---

## 🎨 Try These Field Types

Go back to the builder and try adding:

### Basic Fields
- 📝 **Short Answer** - Single line text
- 📄 **Long Answer** - Multi-line text
- 📧 **Email** - With validation
- 📱 **Phone Number** - Phone input
- 🔗 **Website URL** - URL with validation
- 🔢 **Number** - Numeric input with min/max

### Choice Fields
- ⭕ **Multiple Choice** - Radio buttons
- ☑️ **Checkboxes** - Select multiple
- 📋 **Dropdown** - Select menu
- 🏷️ **Multi-Select** - Tag-style selection

### Advanced Fields
- 📅 **Date** - Date picker
- ⏰ **Time** - Time picker
- 📎 **File Upload** - Upload files
- ⭐ **Rating** - Star or heart rating
- 🎚️ **Slider** - Range slider

---

## 💡 Pro Tips

### Keyboard Shortcuts
- **Click a field** → Edit settings
- **Drag grip handle** → Reorder
- **Click duplicate icon** → Duplicate field
- **Click trash icon** → Delete field

### Best Practices
1. **Save frequently** - Click Save after major changes
2. **Preview before publishing** - Use the Preview button
3. **Test your form** - Fill it out yourself before sharing
4. **Clear field names** - Use descriptive labels
5. **Helper text** - Add guidance for complex fields

### Common Workflows

**Quick Survey:**
1. Add Multiple Choice fields
2. Set all as Required
3. Publish and share

**Contact Form:**
1. Add: Name (Input), Email, Message (Textarea)
2. Set all as Required
3. Publish

**Feedback Form:**
1. Add: Name, Email, Rating, Comments
2. Use helper text on Rating
3. Make only Rating required

---

## 📱 Mobile Testing

The builder is optimized for desktop, but public forms work great on mobile:

1. Publish your form
2. Copy the public URL
3. Open on your phone
4. Try filling it out!

---

## 🆘 Troubleshooting

### Data Disappeared?
- Data is in-memory - resets when you restart the server
- This is expected (it's using mock data)

### Can't See Settings Panel?
- Make sure your screen is wide enough (≥1024px)
- Or the panel is hidden on smaller screens

### Form Not Saving?
- Check browser console for errors
- Try refreshing and saving again

### Can't Access Public Form?
- Make sure you clicked "Publish" (not just Save)
- Check the URL is correct

---

## 🎓 Learn More

- **Full Documentation**: See `README.md`
- **Project Summary**: See `PROJECT_SUMMARY.md`
- **Type Definitions**: See `lib/types.ts`

---

## 🚀 What's Next?

Now that you're familiar with the basics:

1. **Create more forms** with different field types
2. **Experiment with settings** - change everything!
3. **Test public forms** - share with friends
4. **View analytics** - collect multiple responses
5. **Check the code** - learn how it's built

### Ready for Production?

To make this production-ready:
1. Add a database (Prisma + PostgreSQL)
2. Add authentication (NextAuth)
3. Deploy to Vercel

See `README.md` for detailed instructions!

---

**🎉 You're all set! Happy form building!**

Questions? Check the README or open an issue.
