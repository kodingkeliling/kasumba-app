// Spreadsheet API integration for Kasumba Coffee
// This file contains utilities for fetching data from Google Sheets

export interface SpreadsheetConfig {
  spreadsheetId: string;
  apiKey: string;
  ranges: {
    products: string;
    coffeeBeans: string;
    content: string;
  };
}

// Configuration for Google Sheets API
export const spreadsheetConfig: SpreadsheetConfig = {
  spreadsheetId: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_ID || '',
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_SHEETS_API_KEY || '',
  ranges: {
    products: 'Products!A:H', // Adjust range based on your sheet structure
    coffeeBeans: 'CoffeeBeans!A:I',
    content: 'Content!A:C',
  },
};

// Types for spreadsheet data
export interface SpreadsheetProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured: boolean;
  available: boolean;
}

export interface SpreadsheetCoffeeBean {
  id: string;
  name: string;
  origin: string;
  roast: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  available: boolean;
}

export interface SpreadsheetContent {
  key: string;
  value: string;
  type: 'text' | 'html' | 'json';
}

// Function to fetch data from Google Sheets
export async function fetchFromSpreadsheet(range: string): Promise<any[][]> {
  if (!spreadsheetConfig.spreadsheetId || !spreadsheetConfig.apiKey) {
    console.warn('Google Sheets configuration not found. Using mock data.');
    return [];
  }

  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetConfig.spreadsheetId}/values/${range}?key=${spreadsheetConfig.apiKey}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.values || [];
  } catch (error) {
    console.error('Error fetching from spreadsheet:', error);
    return [];
  }
}

// Function to convert spreadsheet rows to product objects
export function convertToProducts(rows: any[][]): SpreadsheetProduct[] {
  if (rows.length < 2) return []; // Need at least header and one data row
  
  const headers = rows[0];
  const dataRows = rows.slice(1);
  
  return dataRows.map((row, index) => ({
    id: row[0] || `product-${index}`,
    name: row[1] || '',
    description: row[2] || '',
    price: parseFloat(row[3]) || 0,
    category: row[4] || 'coffee',
    image: row[5] || '',
    featured: row[6]?.toLowerCase() === 'true',
    available: row[7]?.toLowerCase() !== 'false',
  }));
}

// Function to convert spreadsheet rows to coffee bean objects
export function convertToCoffeeBeans(rows: any[][]): SpreadsheetCoffeeBean[] {
  if (rows.length < 2) return [];
  
  const headers = rows[0];
  const dataRows = rows.slice(1);
  
  return dataRows.map((row, index) => ({
    id: row[0] || `bean-${index}`,
    name: row[1] || '',
    origin: row[2] || '',
    roast: row[3] || 'medium',
    description: row[4] || '',
    price: parseFloat(row[5]) || 0,
    weight: row[6] || '250g',
    image: row[7] || '',
    available: row[8]?.toLowerCase() !== 'false',
  }));
}

// Function to convert spreadsheet rows to content objects
export function convertToContent(rows: any[][]): SpreadsheetContent[] {
  if (rows.length < 2) return [];
  
  const headers = rows[0];
  const dataRows = rows.slice(1);
  
  return dataRows.map((row) => ({
    key: row[0] || '',
    value: row[1] || '',
    type: (row[2] as 'text' | 'html' | 'json') || 'text',
  }));
}

// Main function to fetch all data
export async function fetchAllData() {
  try {
    const [productsData, coffeeBeansData, contentData] = await Promise.all([
      fetchFromSpreadsheet(spreadsheetConfig.ranges.products),
      fetchFromSpreadsheet(spreadsheetConfig.ranges.coffeeBeans),
      fetchFromSpreadsheet(spreadsheetConfig.ranges.content),
    ]);

    return {
      products: convertToProducts(productsData),
      coffeeBeans: convertToCoffeeBeans(coffeeBeansData),
      content: convertToContent(contentData),
    };
  } catch (error) {
    console.error('Error fetching all data:', error);
    return {
      products: [],
      coffeeBeans: [],
      content: [],
    };
  }
}

// Function to update content dynamically
export function updateContentWithSpreadsheetData(
  content: any,
  spreadsheetContent: SpreadsheetContent[]
) {
  const updatedContent = { ...content };
  
  spreadsheetContent.forEach((item) => {
    if (item.type === 'json') {
      try {
        const parsedValue = JSON.parse(item.value);
        // Update nested content based on key structure
        const keys = item.key.split('.');
        let current = updatedContent;
        
        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) current[keys[i]] = {};
          current = current[keys[i]];
        }
        
        current[keys[keys.length - 1]] = parsedValue;
      } catch (error) {
        console.error('Error parsing JSON content:', error);
      }
    } else {
      // Simple key-value replacement
      const keys = item.key.split('.');
      let current = updatedContent;
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = item.value;
    }
  });
  
  return updatedContent;
}
