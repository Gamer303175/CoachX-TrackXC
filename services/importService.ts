
import { Athlete, Meet, Result } from '../types';

// Simple CSV row parser that handles quoted fields containing commas and escaped quotes.
const parseCsvRow = (row: string): string[] => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"') {
            if (inQuotes && row[i + 1] === '"') { // Handle escaped quote ""
                current += '"';
                i++; // Skip the next quote
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            values.push(current);
            current = '';
        } else {
            current += char;
        }
    }
    values.push(current);
    return values;
};


export const parseOdfData = (fileContent: string): { athletes: Athlete[], meets: Meet[], results: Result[] } => {
    const lines = fileContent.split(/\r?\n/);
    
    const data = {
        athletes: [] as Athlete[],
        meets: [] as Meet[],
        results: [] as Result[],
    };

    let currentSection: 'athletes' | 'meets' | 'results' | null = null;
    let headers: string[] = [];

    for (const line of lines) {
        const trimmedLine = line.trim();
        if (!trimmedLine) continue;

        if (trimmedLine.startsWith('#')) {
            const upperLine = trimmedLine.toUpperCase();
            if (upperLine.includes('ATHLETES')) {
                currentSection = 'athletes';
            } else if (upperLine.includes('MEETS')) {
                currentSection = 'meets';
            } else if (upperLine.includes('RESULTS')) {
                currentSection = 'results';
            } else {
                currentSection = null; // It's a comment line, reset section
            }
            headers = []; // Reset headers for new section
            continue;
        }

        if (!currentSection) continue;
        
        const values = parseCsvRow(trimmedLine);

        if (headers.length === 0) {
            headers = values;
            continue;
        }
        
        if (values.length !== headers.length) continue; // Skip malformed rows

        const obj: { [key: string]: any } = {};
        headers.forEach((header, index) => {
            obj[header] = values[index];
        });

        try {
            if (currentSection === 'athletes') {
                if (obj.id && obj.firstName) {
                    data.athletes.push({
                        id: obj.id,
                        firstName: obj.firstName,
                        lastName: obj.lastName || undefined,
                        age: obj.age && !isNaN(Number(obj.age)) ? Number(obj.age) : undefined,
                    });
                }
            } else if (currentSection === 'meets') {
                if (obj.id && obj.name && obj.date && obj.location) {
                    data.meets.push({
                        id: obj.id,
                        name: obj.name,
                        date: obj.date,
                        location: obj.location,
                    });
                }
            } else if (currentSection === 'results') {
                if (obj.id && obj.athleteId && obj.meetId && obj.event && obj.mark) {
                    data.results.push({
                        id: obj.id,
                        athleteId: obj.athleteId,
                        meetId: obj.meetId,
                        event: obj.event,
                        mark: obj.mark,
                        notes: obj.notes || undefined,
                    });
                }
            }
        } catch (e) {
            console.error("Error parsing row object:", obj, e);
        }
    }

    return data;
};
