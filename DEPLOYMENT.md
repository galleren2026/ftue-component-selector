# Deployment Guide: FTUE Component Selection Tool

## Quick Publishing Options

### Option 1: GitHub Pages (Recommended - Free & Fast)

**Step 1: Create GitHub Repository**
1. Go to https://github.com/new
2. Create a new repository (e.g., `ftue-component-selector`)
3. Keep it **Public** or **Private** (both work with GitHub Pages)
4. Don't initialize with README (we already have our files)

**Step 2: Push to GitHub**
```bash
cd "/Users/galleren/Library/CloudStorage/OneDrive-amazon.com/Cline/active-work/FTUE_Component_Selector_Tool"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ftue-component-selector.git

# Push to GitHub
git push -u origin main
```

**Step 3: Enable GitHub Pages**
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **main** branch
4. Click **Save**
5. Wait 1-2 minutes for deployment

**Your URL will be:**
```
https://YOUR_USERNAME.github.io/ftue-component-selector/
```

---

### Option 2: Amazon S3 Static Website (Internal Hosting)

**Step 1: Create S3 Bucket**
```bash
# Create bucket (choose a unique name)
aws s3 mb s3://audible-ftue-component-selector --region us-east-1

# Enable static website hosting
aws s3 website s3://audible-ftue-component-selector \
  --index-document index.html \
  --error-document index.html
```

**Step 2: Upload Files**
```bash
cd "/Users/galleren/Library/CloudStorage/OneDrive-amazon.com/Cline/active-work/FTUE_Component_Selector_Tool"

# Upload all files
aws s3 sync . s3://audible-ftue-component-selector \
  --exclude ".git/*" \
  --exclude ".DS_Store" \
  --exclude "*.md" \
  --acl public-read
```

**Step 3: Configure Bucket Policy**
Create a bucket policy for public read access:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::audible-ftue-component-selector/*"
  }]
}
```

**Your URL will be:**
```
http://audible-ftue-component-selector.s3-website-us-east-1.amazonaws.com
```

---

### Option 3: Netlify (Free, No AWS Required)

**Step 1: Install Netlify CLI**
```bash
npm install -g netlify-cli
```

**Step 2: Deploy**
```bash
cd "/Users/galleren/Library/CloudStorage/OneDrive-amazon.com/Cline/active-work/FTUE_Component_Selector_Tool"

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

Follow the prompts. You'll get a URL like:
```
https://ftue-component-selector-abc123.netlify.app
```

---

### Option 4: Vercel (Alternative Free Hosting)

**Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

**Step 2: Deploy**
```bash
cd "/Users/galleren/Library/CloudStorage/OneDrive-amazon.com/Cline/active-work/FTUE_Component_Selector_Tool"

# Login and deploy
vercel
```

You'll get a URL like:
```
https://ftue-component-selector.vercel.app
```

---

### Option 5: Share via OneDrive (Temporary)

**For immediate sharing with limited stakeholders:**

1. Right-click the `FTUE_Component_Selector_Tool` folder in OneDrive
2. Click **Share** → **Anyone with the link can view**
3. Copy the link
4. Share with stakeholders

**Note:** They'll need to download the folder and open `index.html` locally. Not ideal for professional sharing.

---

## Recommended Approach

**For Audible Internal Use:**

### GitHub Pages (Best for quick prototypes)
- ✅ Free
- ✅ Fast (2 minutes to deploy)
- ✅ Easy to update (just push to GitHub)
- ✅ Automatic HTTPS
- ✅ Works with Amazon SSO (if repo is public)

### S3 + CloudFront (Best for production)
- ✅ Full control
- ✅ Can integrate with Amazon SSO
- ✅ Can add custom domain (component-selector.audible.com)
- ✅ Better for internal tools
- ⚠️ Requires more setup

---

## Updating the Tool

Once deployed, to update:

### If using GitHub Pages:
```bash
cd "/Users/galleren/Library/CloudStorage/OneDrive-amazon.com/Cline/active-work/FTUE_Component_Selector_Tool"

# Make your changes, then:
git add .
git commit -m "Update: description of changes"
git push
```

### If using S3:
```bash
aws s3 sync . s3://audible-ftue-component-selector \
  --exclude ".git/*" \
  --exclude ".DS_Store" \
  --acl public-read
```

### If using Netlify/Vercel:
```bash
netlify deploy --prod
# or
vercel --prod
```

---

## Custom Domain (Optional)

To use `component-selector.audible.com`:

1. **Request DNS entry** from Audible IT
2. **Configure CNAME** to point to:
   - GitHub Pages: `YOUR_USERNAME.github.io`
   - CloudFront: Your distribution domain
   - Netlify: Your Netlify domain

3. **Update tool** with custom domain in README

---

## Security Notes

- ✅ Tool has no backend - all processing is client-side
- ✅ No user data is collected or transmitted
- ✅ LocalStorage is only used for auto-save (stays on user's browser)
- ✅ Can be safely hosted on public URLs
- ⚠️ Logo files are included - ensure Audible branding guidelines are followed

---

## Troubleshooting

### GitHub Pages not loading CSS/JS
- Check that file paths are relative (e.g., `./styles.css` not `/styles.css`)
- Clear browser cache
- Check repository settings ensure Pages is enabled

### S3 403 Forbidden
- Check bucket policy allows public read
- Verify ACLs are set to public-read
- Check bucket is configured for static website hosting

### Assets not loading
- Ensure all files are uploaded
- Check Audible_Logos folder is included
- Verify relative paths in HTML

---

## Next Steps

1. Choose your deployment method (recommend GitHub Pages for speed)
2. Deploy using steps above
3. Test the URL in different browsers
4. Share URL with stakeholders
5. Gather feedback
6. Iterate and redeploy as needed

**Need help?** Contact the Design System team or create a ticket.
