import { AbstractHandler } from '../AbstractHandler';

const allowedLevels = ['info', 'warning', 'critical'];

export class LevelValidator extends AbstractHandler {
    protected process(record: any): any {
        if (!allowedLevels.includes(record.level)) {
            throw new Error('Invalid error level');
        }
        return record;
    }
}
