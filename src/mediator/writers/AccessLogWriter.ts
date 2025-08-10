import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export class AccessLogWriter {
  private records: any[] = [];

  write(record: any) {
    this.records.push(record);
  }

  async finalize() {
    const outputDir = path.join(__dirname, '../../output'); 
    await mkdir(outputDir, { recursive: true });

    const filePath = path.join(outputDir, 'access_logs.json');
    await writeFile(filePath, JSON.stringify(this.records, null, 2), 'utf-8');
  }
}
