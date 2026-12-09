import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';
import StatsGrid from '../../components/Dashboard/StatsGrid';
import RecentMessagesTable from '../../components/Dashboard/RecentMessagesTable';

export default function Admin({ stats, recentMessages }) {
    return (
        <div className="space-y-6">
            <Head title="Admin Dashboard" />
            <StatsGrid stats={stats} />
            <RecentMessagesTable messages={recentMessages} />
        </div>
    );
}

Admin.layout = (page) => (
    <AdminLayout title="Admin Dashboard">{page}</AdminLayout>
);
