
import { Athlete, Meet, Result } from '../types';

const sanitizeCsvValue = (value: any): string => {
    if (value === null || value === undefined) {
        return '';
    }
    const str = String(value);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        const escapedStr = str.replace(/"/g, '""');
        return `"${escapedStr}"`;
    }
    return str;
};

const arrayToCsvRow = (arr: any[]): string => {
    return arr.map(sanitizeCsvValue).join(',');
};

const triggerDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

const sanitizeFilename = (name: string) => {
    return name.replace(/[^a-z0-9_]/gi, '_').toLowerCase();
}

export const exportAllData = (athletes: Athlete[], meets: Meet[], results: Result[]) => {
    let content = '# ATHLETES\n';
    const athleteHeaders = ['id', 'firstName', 'lastName', 'age'];
    content += arrayToCsvRow(athleteHeaders) + '\n';
    athletes.forEach(a => {
        content += arrayToCsvRow([a.id, a.firstName, a.lastName, a.age]) + '\n';
    });

    content += '\n# MEETS\n';
    const meetHeaders = ['id', 'name', 'date', 'location'];
    content += arrayToCsvRow(meetHeaders) + '\n';
    meets.forEach(m => {
        content += arrayToCsvRow([m.id, m.name, m.date, m.location]) + '\n';
    });

    content += '\n# RESULTS\n';
    const resultHeaders = ['id', 'athleteId', 'meetId', 'event', 'mark', 'notes'];
    content += arrayToCsvRow(resultHeaders) + '\n';
    results.forEach(r => {
        content += arrayToCsvRow([r.id, r.athleteId, r.meetId, r.event, r.mark, r.notes]) + '\n';
    });

    triggerDownload(content, 'all_data_export.txt');
};

export const exportAthleteData = (athlete: Athlete, results: Result[], meets: Meet[]) => {
    const meetsMap = new Map(meets.map(m => [m.id, m]));
    const fullName = `${athlete.firstName} ${athlete.lastName || ''}`.trim();

    let content = `# RESULTS FOR ATHLETE: ${fullName}\n`;
    const headers = ['Meet Name', 'Meet Date', 'Event', 'Mark', 'Notes'];
    content += arrayToCsvRow(headers) + '\n';

    results
      .filter(r => r.athleteId === athlete.id)
      .sort((a,b) => {
          const meetA = meetsMap.get(a.meetId);
          const meetB = meetsMap.get(b.meetId);
          return new Date(meetA?.date || 0).getTime() - new Date(meetB?.date || 0).getTime();
      })
      .forEach(r => {
        const meet = meetsMap.get(r.meetId);
        content += arrayToCsvRow([meet?.name, meet?.date, r.event, r.mark, r.notes]) + '\n';
    });

    triggerDownload(content, `athlete_${sanitizeFilename(fullName)}_export.txt`);
};

export const exportMeetData = (meet: Meet, results: Result[], athletes: Athlete[]) => {
    const athletesMap = new Map(athletes.map(a => [a.id, a]));

    let content = `# RESULTS FROM MEET: ${meet.name} (${meet.date})\n`;
    const headers = ['Athlete Name', 'Event', 'Mark', 'Notes'];
    content += arrayToCsvRow(headers) + '\n';

    results
      .filter(r => r.meetId === meet.id)
      .forEach(r => {
        const athlete = athletesMap.get(r.athleteId);
        const fullName = athlete ? `${athlete.firstName} ${athlete.lastName || ''}`.trim() : 'Unknown';
        content += arrayToCsvRow([fullName, r.event, r.mark, r.notes]) + '\n';
    });

    triggerDownload(content, `meet_${sanitizeFilename(meet.name)}_export.txt`);
};


export const exportEventData = (event: string, results: Result[], athletes: Athlete[], meets: Meet[]) => {
    const athletesMap = new Map(athletes.map(a => [a.id, a]));
    const meetsMap = new Map(meets.map(m => [m.id, m]));

    let content = `# RESULTS FOR EVENT: ${event}\n`;
    const headers = ['Athlete Name', 'Meet Name', 'Meet Date', 'Mark', 'Notes'];
    content += arrayToCsvRow(headers) + '\n';

    results
      .filter(r => r.event === event)
      .forEach(r => {
        const athlete = athletesMap.get(r.athleteId);
        const meet = meetsMap.get(r.meetId);
        const fullName = athlete ? `${athlete.firstName} ${athlete.lastName || ''}`.trim() : 'Unknown';
        content += arrayToCsvRow([fullName, meet?.name, meet?.date, r.mark, r.notes]) + '\n';
    });

    triggerDownload(content, `event_${sanitizeFilename(event)}_export.txt`);
};
