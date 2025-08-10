import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export class ErrorLogWriter {
  private lines: string[] = [];

  write(record: any) {
    this.lines.push(JSON.stringify(record));
  }

  async finalize() {
    const outputDir = path.join(__dirname, '../../output'); 
    await mkdir(outputDir, { recursive: true });

    const filePath = path.join(outputDir, 'errors.jsonl');
    await writeFile(filePath, this.lines.join('\n'), 'utf-8');
  }
}
