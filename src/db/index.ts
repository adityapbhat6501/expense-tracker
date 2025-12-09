import { Database } from '@nozbe/watermelondb';
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';

import Account from './models/Account';
import Budget from './models/Budget';
import Category from './models/Category';
import Transaction from './models/Transaction';
import { schema } from './schema';

// We use LokiJSAdapter for Expo Go compatibility.
// For production with native builds, we can switch back to SQLiteAdapter.
const adapter = new LokiJSAdapter({
    schema,
    useWebWorker: false,
    useIncrementalIndexedDB: true,
    onSetUpError: error => {
        console.error('Database failed to load', error);
    }
});

// Then, make a Watermelon database from it!
const database = new Database({
    adapter,
    modelClasses: [
        Account,
        Transaction,
        Category,
        Budget,
    ],
});

export default database;
