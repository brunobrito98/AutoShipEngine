# Deploy to Render

## Quick Deploy

1. **Push your code to GitHub**
   - Create a new repository on GitHub
   - Push this project to the repository

2. **Create a Render account**
   - Go to https://render.com
   - Sign up for a free account

3. **Deploy from Dashboard**
   - Click "New +" and select "Web Service"
   - Connect your GitHub repository
   - Render will automatically detect the `render.yaml` configuration

4. **Alternative: Manual Setup**
   If you prefer manual configuration:
   - Name: `autoship-pro` (or your preferred name)
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Plan: Free (or select your preferred plan)

## Environment Variables

The app will automatically use Render's `PORT` environment variable. No additional environment variables are required for basic functionality.

If you want to add email functionality later, you'll need to add:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`

## After Deployment

Your site will be live at: `https://autoship-pro.onrender.com` (or your chosen service name)

The app is fully functional and ready to start receiving quote requests!

## Notes

- Free tier services may spin down after inactivity (takes ~30 seconds to wake up)
- For production use, consider upgrading to a paid plan for 24/7 uptime
- The shipping calculator works entirely client-side, so it's instant
- Contact form submissions currently log to console (add backend email handling as needed)
