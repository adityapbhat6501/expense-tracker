import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
    version: 1,
    tables: [
        tableSchema({
            name: 'accounts',
            columns: [
                { name: 'name', type: 'string' },
                { name: 'type', type: 'string' }, // wallet, bank, credit, cash, savings
                { name: 'currency', type: 'string' },
                { name: 'balance', type: 'number' },
                { name: 'opening_balance', type: 'number' },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ],
        }),
        tableSchema({
            name: 'transactions',
            columns: [
                { name: 'amount', type: 'number' },
                { name: 'currency', type: 'string' },
                { name: 'date', type: 'number' },
                { name: 'merchant', type: 'string', isOptional: true },
                { name: 'notes', type: 'string', isOptional: true },
                { name: 'is_recurring', type: 'boolean' },
                { name: 'account_id', type: 'string', isIndexed: true },
                { name: 'category_id', type: 'string', isIndexed: true },
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ],
        }),
        tableSchema({
            name: 'categories',
            columns: [
                { name: 'name', type: 'string' },
                { name: 'icon', type: 'string', isOptional: true },
                { name: 'color', type: 'string', isOptional: true },
                { name: 'parent_id', type: 'string', isOptional: true, isIndexed: true },
                { name: 'is_system', type: 'boolean' }, // to prevent deletion of default categories
            ],
        }),
        tableSchema({
            name: 'budgets',
            columns: [
                { name: 'amount', type: 'number' },
                { name: 'period_type', type: 'string' }, // monthly, weekly
                { name: 'start_date', type: 'number' },
                { name: 'alert_threshold', type: 'number', isOptional: true },
                { name: 'category_id', type: 'string', isIndexed: true },
            ],
        }),
    ],
});
