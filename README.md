# 🚗 Raviraj Car Driving School Website

A modern, mobile-first lead generation website for Raviraj Car Driving School built with Next.js, Tailwind CSS, and Decap CMS.

## 📋 Project Overview

- **Type**: Lead Generation Website
- **Tech Stack**: Next.js, TypeScript, Tailwind CSS, Decap CMS
- **Hosting**: Vercel
- **CMS**: Git-based content management (no database required)
- **Target**: Generate WhatsApp leads for a 10-day car driving course

## 🎯 Course Details

- **Duration**: 10 Days
- **Price**: ₹3000 (Updated due to fuel price increases)
- **Location**: Choudhary Colony, Manasa, Dist-Neemuch, M.P., 458110
- **WhatsApp**: +91 9755777002
- **GitHub**: [smsvedang/ravirajcardriving](https://github.com/smsvedang/ravirajcardriving)
- **Designed by**: Vedang Soni

## 🏗️ Project Structure

```
raviraj-driving-school/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with metadata
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   └── components/
│       ├── HeroSection.tsx    # Hero with CTA
       ├── PriceNotice.tsx    # Price update banner
       ├── WhyChooseUs.tsx    # Features showcase
       ├── VideoSection.tsx   # Embedded video
       ├── PricingSection.tsx # Pricing display
       ├── TestimonialsSection.tsx
       ├── LocationSection.tsx # Map & address
       ├── CTASection.tsx     # Call-to-action
       ├── FloatingWhatsApp.tsx
       └── Footer.tsx         # Footer with credits
├── public/
│   ├── content/
│   │   ├── site.json          # Site configuration
│   │   └── testimonials.json  # Testimonials
│   └── admin/
│       ├── index.html         # CMS admin panel
│       └── config.yml         # Decap CMS config
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

## 🎨 Design Features

- **Colors**: 
  - Primary: Yellow (#FFC107)
  - Secondary: Black (#000000)
  - Background: White
- **Mobile-First**: Fully responsive design
- **Speed**: Optimized for Lighthouse 90+
- **Accessibility**: Semantic HTML, ARIA labels

## 📄 Pages & Sections

### Home Page (/)
1. **Hero Section** - Main CTA with WhatsApp & Call buttons
2. **Why Choose Us** - 6 feature cards
3. **Video Section** - Training video embed
4. **Pricing Section** - Single package display
5. **Testimonials** - Student reviews with ratings
6. **Location** - Map & contact details
7. **CTA Section** - Final call-to-action
8. **Floating WhatsApp Button** - Sticky WhatsApp widget

## 🛠️ Content Management

### Edit Content

Content is stored in JSON files that can be edited via:

1. **Decap CMS** - Visit `/admin` (requires GitHub OAuth setup)
   - Edit hero text, price, features
   - Manage testimonials
   - Update contact information

2. **Direct File Editing**
   - `public/content/site.json` - Main configuration
   - `public/content/testimonials.json` - Student reviews

### Structure

**site.json**
```json
{
  "heroTitle": "Learn Car Driving in 10 Days",
  "price": "2500",
  "maxPrice": "3000",
  "phone": "919755777002",
  "features": [...],
  "address": "..."
}
```

**testimonials.json**
```json
[
  {
    "id": 1,
    "name": "Student Name",
    "text": "Testimonial text",
    "rating": 5
  }
]
```

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/raviraj-driving-school
   git push -u origin main
   ```

2. Connect to Vercel
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically

### Enable Decap CMS

1. Update `/public/admin/config.yml`:
   ```yaml
   backend:
     name: github
     repo: YOUR_USERNAME/raviraj-driving-school
   ```

2. Set up GitHub OAuth (Netlify/Decap App)
3. Visit `/admin` to manage content

## 📊 Lead Tracking

All CTA buttons redirect to:
```
https://wa.me/919755777002?text=Hi%20I%20want%20to%20learn%20driving
```

Monitor WhatsApp messages for incoming leads.

## 📱 Features

- ✅ WhatsApp lead generation
- ✅ Mobile-optimized design
- ✅ Fast loading (SSG)
- ✅ SEO optimized
- ✅ Git-based CMS (no database)
- ✅ GitHub Auth
- ✅ One-click Vercel deployment
- ✅ Sticky WhatsApp button
- ✅ Click-to-call integration

## 🔍 SEO

- Meta tags configured
- Open Graph tags for social sharing
- Structured headings (H1, H2)
- Mobile-friendly
- Fast load times

## 🔐 Security

- No sensitive data storage
- No payment processing
- GitHub authentication for CMS
- No external API dependencies
- Static site generation

## 📈 Performance Metrics

Target: 
- Load time < 2 seconds
- Lighthouse score > 90
- Mobile-first optimization

## 🚀 Next Steps

1. **Link with GitHub**: Push to your GitHub repository
2. **Deploy to Vercel**: Import the GitHub repo
3. **Configure Decap CMS**: Set up GitHub OAuth
4. **Customize Content**: Update `public/content/site.json`
5. **Start Collecting Leads**: Share link on social media

## 📞 Contact

- **Phone**: +91 9755777002
- **WhatsApp**: +91 9755777002
- **Location**: Choudhary Colony, Manasa, Dist-Neemuch, M.P., 458110

## � Design & Development

**Designed by**: [Vedang Soni](https://github.com/smsvedang)  
**Repository**: [github.com/smsvedang/ravirajcardriving](https://github.com/smsvedang/ravirajcardriving)

### Recent Updates
- ✅ Price updated to ₹3000 (from ₹2500) due to international fuel price increases
- ✅ Price notice banner added
- ✅ Footer with copyright and designer credits
- ✅ GitHub repository linked
- ✅ Decap CMS configured with correct repo

## 📝 License

© Raviraj Car Driving School. All rights reserved.  
Website designed and developed by Vedang Soni.
