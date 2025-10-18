# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration for the Kasumba Coffee website.

## Prerequisites

1. A Google account
2. Access to Google Cloud Console
3. A Google Sheets document with your data

## Step 1: Create a Google Sheets Document

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Kasumba Coffee Data"
4. Create the following sheets:

### Products Sheet
Create a sheet named "Products" with these columns:
- A: ID
- B: Name
- C: Description
- D: Price
- E: Category
- F: Image
- G: Featured (TRUE/FALSE)
- H: Available (TRUE/FALSE)

### CoffeeBeans Sheet
Create a sheet named "CoffeeBeans" with these columns:
- A: ID
- B: Name
- C: Origin
- D: Roast
- E: Description
- F: Price
- G: Weight
- H: Image
- I: Available (TRUE/FALSE)

### Content Sheet
Create a sheet named "Content" with these columns:
- A: Key (e.g., "hero.title", "about.description")
- B: Value (the actual content)
- C: Type (text, html, or json)

## Step 2: Set Up Google Sheets API

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

4. Create API credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the API key

## Step 3: Configure Environment Variables

Create a `.env.local` file in your project root with:

```env
NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY=your_api_key_here
NEXT_PUBLIC_GOOGLE_SHEETS_ID=your_spreadsheet_id_here
```

To find your spreadsheet ID:
1. Open your Google Sheets document
2. Look at the URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
3. Copy the SPREADSHEET_ID part

## Step 4: Make Your Spreadsheet Public

1. In your Google Sheets document, click "Share"
2. Click "Change to anyone with the link"
3. Set permission to "Viewer"
4. Click "Done"

## Step 5: Test the Integration

1. Start your development server: `npm run dev`
2. Visit `http://localhost:3000/api/products`
3. You should see your spreadsheet data in JSON format

## Data Format Examples

### Products Sheet Example:
```
ID | Name | Description | Price | Category | Image | Featured | Available
1 | Americano | Rich espresso with hot water | 25000 | coffee | /images/americano.jpg | TRUE | TRUE
2 | Cappuccino | Perfect balance of espresso, steamed milk, and foam | 30000 | coffee | /images/cappuccino.jpg | TRUE | TRUE
```

### CoffeeBeans Sheet Example:
```
ID | Name | Origin | Roast | Description | Price | Weight | Image | Available
1 | Ethiopian Yirgacheffe | Ethiopia | light | Bright and floral with notes of bergamot | 45000 | 250g | /images/ethiopian.jpg | TRUE
```

### Content Sheet Example:
```
Key | Value | Type
hero.title | Welcome to Kasumba Coffee | text
hero.subtitle | Where every cup tells a story | text
about.description | Kasumba Coffee was born from a passion... | text
```

## Troubleshooting

1. **API Key Issues**: Make sure your API key is correct and the Google Sheets API is enabled
2. **Permission Issues**: Ensure your spreadsheet is publicly accessible
3. **Data Format Issues**: Check that your data matches the expected column structure
4. **CORS Issues**: The Google Sheets API should work without CORS issues for public sheets

## Security Notes

- Never commit your `.env.local` file to version control
- The API key is safe to use in client-side code for public sheets
- For production, consider using server-side API routes for sensitive data

## Fallback Behavior

If the spreadsheet is not available or there's an error, the website will automatically fall back to the mock data defined in `src/data/mockData.ts`.
