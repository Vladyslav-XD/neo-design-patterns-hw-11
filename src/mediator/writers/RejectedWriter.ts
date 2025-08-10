import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export class RejectedWriter {
  private lines: string[] = [];

  write(record: any, error: string) {
    this.lines.push(JSON.stringify({ record, error }));
  }

  async finalize() {
    const outputDir = path.join(__dirname, '../../output');
    await mkdir(outputDir, { recursive: true });

    const filePath = path.join(outputDir, 'rejected.jsonl');
    await writeFile(filePath, this.lines.join('\n'), 'utf-8');
  }
}
