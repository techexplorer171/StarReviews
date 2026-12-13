import { useState } from 'react';
import styles from './CustomersPage.module.css';
import Head_Top from '../../components/Head/Head';
import CardTop from './TopCard/TopCard';
import CustomerTable, { type Customer, type CustomerFilter } from './Table/CustomerTable';

// Replace this with real data / API call later
const ALL_CUSTOMERS: Customer[] = [
    {
        id: '1',
        name: 'Sarah Chen',
        since: 'Oct 2023',
        email: 'sarah@example.com',
        phone: '+1 555 123 4567',
        rating: 4.8,
        reviewCount: 12,
        status: 'reviewer',
        lastActivity: '2 hours ago',
    },
    {
        id: '2',
        name: 'Marcus Lee',
        since: 'Jan 2024',
        email: 'marcus@example.com',
        phone: '+1 555 987 6543',
        reviewCount: 0,
        status: 'new',
        lastActivity: '1 day ago',
    },
];

const CustomersPage = () => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<CustomerFilter>('all');
    const [page, setPage] = useState(1);
    const pageSize = 10;

    // 1. Filter + search
    const filtered = ALL_CUSTOMERS.filter((c) => {
        const matchesFilter = filter === 'all' || c.status === filter;
        const q = search.toLowerCase();
        const matchesSearch =
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.email.toLowerCase().includes(q) ||
            c.phone.includes(q);
        return matchesFilter && matchesSearch;
    });

    // 2. Only send the current page to the table
    const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className={styles.container}>

            <CardTop />

            <CustomerTable
                customers={paged}
                totalCount={filtered.length}
                page={page}
                pageSize={pageSize}
                search={search}
                filter={filter}
                onSearchChange={(value) => {
                    setSearch(value);
                    setPage(1);
                }}
                onFilterChange={(value) => {
                    setFilter(value);
                    setPage(1);
                }}
                onPageChange={setPage}
                onRowAction={(customer) => console.log('row action', customer)}
            />
        </div>
    );
};

export default CustomersPage;