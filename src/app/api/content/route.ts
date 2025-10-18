import { NextResponse } from 'next/server';
import { fetchFromSpreadsheet, convertToContent, updateContentWithSpreadsheetData, spreadsheetConfig } from '@/lib/spreadsheet';
import { siteContent } from '@/data/mockData';

export async function GET() {
  try {
    // Try to fetch from spreadsheet first
    const spreadsheetData = await fetchFromSpreadsheet(spreadsheetConfig.ranges.content);
    
    if (spreadsheetData.length > 0) {
      const contentData = convertToContent(spreadsheetData);
      const updatedContent = updateContentWithSpreadsheetData(siteContent, contentData);
      return NextResponse.json({ content: updatedContent, source: 'spreadsheet' });
    }
    
    // Fallback to mock data if spreadsheet is not available
    return NextResponse.json({ content: siteContent, source: 'mock' });
  } catch (error) {
    console.error('Error fetching content:', error);
    // Return mock data as fallback
    return NextResponse.json({ content: siteContent, source: 'mock' });
  }
}
