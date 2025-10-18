import { NextResponse } from 'next/server';
import { fetchFromSpreadsheet, convertToProducts, spreadsheetConfig } from '@/lib/spreadsheet';
import { allProducts } from '@/data/mockData';

export async function GET() {
  try {
    // Try to fetch from spreadsheet first
    const spreadsheetData = await fetchFromSpreadsheet(spreadsheetConfig.ranges.products);
    
    if (spreadsheetData.length > 0) {
      const products = convertToProducts(spreadsheetData);
      return NextResponse.json({ products, source: 'spreadsheet' });
    }
    
    // Fallback to mock data if spreadsheet is not available
    return NextResponse.json({ products: allProducts, source: 'mock' });
  } catch (error) {
    console.error('Error fetching products:', error);
    // Return mock data as fallback
    return NextResponse.json({ products: allProducts, source: 'mock' });
  }
}
