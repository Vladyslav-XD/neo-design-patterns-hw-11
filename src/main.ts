import { readFile } from 'fs/promises';
import path from 'path';
import { buildAccessLogChain } from './chain/chains/AccessLogChain';
import { buildTransactionChain } from './chain/chains/TransactionChain';
import { buildSystemErrorChain } from './chain/chains/SystemErrorChain';
import { ProcessingMediator } from './mediator/ProcessingMediator';
import { DataRecord } from './models/DataRecord';

const handlerMap = {
    access_log: buildAccessLogChain,
    transaction: buildTransactionChain,
    system_error: buildSystemErrorChain,
};

async function main() {
    const filePath = path.join(__dirname, 'data', 'records.json'); 
    const file = await readFile(filePath, 'utf-8');
    const records: DataRecord[] = JSON.parse(file);

    const mediator = new ProcessingMediator();

    let successCount = 0;
    let rejectedCount = 0;

    for (const record of records) {
        const builder = handlerMap[record.type];
        if (!builder) {
            mediator.onRejected(record, 'Unknown record type');
            rejectedCount++;
            continue;
        }

        try {
            const handler = builder();
            const processed = handler.handle(record);
            mediator.onSuccess(processed);
            successCount++;
        } catch (err: any) {
            mediator.onRejected(record, err.message);
            rejectedCount++;
        }
    }

    await mediator.finalize();
    console.log(`[INFO] Завантажено записів: ${records.length}`);
    console.log(`[INFO] Успішно оброблено: ${successCount}`);
    console.log(`[WARN] Відхилено з помилками: ${rejectedCount}`);
    console.log(`[INFO] Звіт збережено у директорії output/`);
}

main().catch((err) => console.error('[FATAL]', err));
