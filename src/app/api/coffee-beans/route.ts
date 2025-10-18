import { NextResponse } from 'next/server';
import { fetchFromSpreadsheet, convertToCoffeeBeans, spreadsheetConfig } from '@/lib/spreadsheet';
import { coffeeBeans } from '@/data/mockData';

export async function GET() {
  try {
    // Try to fetch from spreadsheet first
    const spreadsheetData = await fetchFromSpreadsheet(spreadsheetConfig.ranges.coffeeBeans);
    
    if (spreadsheetData.length > 0) {
      const beans = convertToCoffeeBeans(spreadsheetData);
      return NextResponse.json({ coffeeBeans: beans, source: 'spreadsheet' });
    }
    
    // Fallback to mock data if spreadsheet is not available
    return NextResponse.json({ coffeeBeans, source: 'mock' });
  } catch (error) {
    console.error('Error fetching coffee beans:', error);
    // Return mock data as fallback
    return NextResponse.json({ coffeeBeans, source: 'mock' });
  }
}
