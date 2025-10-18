# Kasumba Coffee Website

A modern, responsive website for Kasumba Coffee shop built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, minimalist design inspired by Blue Bottle Coffee
- 📱 **Responsive**: Fully responsive design that works on all devices
- ☕ **Coffee Focus**: Dedicated sections for coffee products and beans
- 📊 **Spreadsheet Integration**: Dynamic content management via Google Sheets
- 🚀 **Performance**: Optimized for speed and SEO
- 🎯 **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Custom components
- **Icons**: Lucide React
- **Data Source**: Google Sheets API + Mock data fallback

## Getting Started

### Prerequisites

- Node.js 20.x
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kasumba-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional for spreadsheet integration):
```bash
cp .env.example .env.local
# Edit .env.local with your Google Sheets API credentials
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Hero.tsx          # Hero section
│   ├── Navigation.tsx    # Navigation bar
│   ├── FeaturedProducts.tsx
│   ├── About.tsx
│   ├── CoffeeBeans.tsx
│   └── Footer.tsx
├── data/                 # Mock data and types
│   └── mockData.ts
└── lib/                  # Utility functions
    ├── spreadsheet.ts    # Google Sheets integration
    └── utils.ts
```

## Google Sheets Integration

The website supports dynamic content management through Google Sheets. See [SPREADSHEET_SETUP.md](./SPREADSHEET_SETUP.md) for detailed setup instructions.

### Data Structure

- **Products**: Coffee drinks, food items, and desserts
- **Coffee Beans**: Single-origin beans with detailed information
- **Content**: Dynamic text content for the website

## Color Scheme

Based on the Kasumba Coffee logo:
- **Primary Dark**: #363636 (Dark gray from logo)
- **Primary Light**: #F5F5F5 (Light gray from logo)
- **Accent Brown**: #8B4513 (Coffee brown)
- **Cream**: #FDF5E6 (Warm cream)
- **Gold**: #DAA520 (Accent gold)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

The website is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

For other platforms, run `npm run build` and deploy the `.next` folder.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary to Kasumba Coffee.

## Support

For support or questions, please contact the development team.