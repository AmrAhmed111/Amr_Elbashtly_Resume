import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';
import StatsGrid from '../../components/Dashboard/StatsGrid';
import RecentMessagesTable from '../../components/Dashboard/RecentMessagesTable';

export default function Admin({ stats, recentMessages }) {
    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <StatsGrid stats={stats} />
            <RecentMessagesTable messages={recentMessages} />
        </AdminLayout>
    );
}
