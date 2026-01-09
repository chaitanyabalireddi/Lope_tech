# EmailJS Setup Instructions

This contact form uses EmailJS to send emails directly from the browser without a backend server.

## Step 1: Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (you can send up to 200 emails per month for free)

## Step 2: Set Up Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions to connect your email account
5. Copy the **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

**Subject:** New Contact Form Submission from {{from_name}}

**Content:**
```
Hello,

You have received a new contact form submission:
        
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
This email was sent from your Lope Tech contact form.
```

4. Copy the **Template ID** (you'll need this later)

## Step 4: Get Public Key

1. Go to **Account** → **General** in the dashboard
2. Find your **Public Key** (also called API Key)
3. Copy it (you'll need this later)

## Step 5: Configure Environment Variables

1. Create a `.env` file in the root of your project
2. Add the following variables:

```
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Replace the placeholder values with your actual EmailJS credentials

## Step 6: Test the Form

1. Start your development server: `npm run dev`
2. Navigate to the contact section
3. Fill out and submit the form
4. Check your email inbox for the test message

## Notes

- The free tier allows 200 emails per month
- Make sure to keep your `.env` file out of version control (it should already be in `.gitignore`)
- For production, you'll need to add these environment variables to your hosting platform (Vercel, Netlify, etc.)

## Alternative: Direct Email Link

If you prefer not to use EmailJS, you can modify the form to use a `mailto:` link, but this will require the user to have their email client configured.



