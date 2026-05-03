import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import chatbot from '@/routes/admin/investasi/chatbot';
import { 
    Plus, 
    Search, 
    Filter, 
    Edit, 
    Trash2, 
    Eye, 
    BarChart3,
    MessageSquare,
    Upload,
    Download,
    TestTube
} from 'lucide-react';

interface TrainingData {
    id: number;
    category: string;
    question: string;
    answer: string;
    keywords: string[];
    priority: number;
    is_active: boolean;
    creator?: {
        name: string;
    };
    created_at: string;
    updated_at: string;
}

interface Analytics {
    total_conversations: number;
    training_data_usage: {
        count: number;
        percentage: number;
    };
    ai_responses: {
        count: number;
        percentage: number;
    };
    average_confidence: number;
    user_satisfaction: {
        positive: number;
        negative: number;
        rate: number;
    };
}

interface PageProps {
    trainingData: {
        data: TrainingData[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    categories: string[];
    analytics: Analytics;
    filters: {
        category?: string;
        status?: string;
        search?: string;
    };
    [key: string]: any;
}

export default function Index() {
    const { trainingData, categories, analytics, filters } = usePage<PageProps>().props;
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category || '');
    const [selectedStatus, setSelectedStatus] = useState(filters.status || '');

    const handleSearch = () => {
        router.get(chatbot.training.index().url, {
            search: searchTerm,
            category: selectedCategory,
            status: selectedStatus,
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus training data ini?')) {
            router.delete(chatbot.training.destroy(id).url);
        }
    };

    const getCategoryBadgeColor = (category: string) => {
        const colors: { [key: string]: string } = {
            'investasi': 'bg-blue-100 text-blue-800',
            'regulasi': 'bg-green-100 text-green-800',
            'infrastruktur': 'bg-purple-100 text-purple-800',
            'lokasi': 'bg-orange-100 text-orange-800',
            'kontak': 'bg-red-100 text-red-800',
            'prosedur': 'bg-yellow-100 text-yellow-800',
            'umum': 'bg-gray-100 text-gray-800',
        };
        return colors[category] || 'bg-gray-100 text-gray-800';
    };

    return (
        <AdminLayout title="Training Chatbot AI" currentPage="chatbot">
            <Head title="Training Chatbot AI" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Training Chatbot AI</h1>
                    <p className="text-gray-600 mt-2">
                        Kelola dan latih chatbot AI untuk memberikan respons yang lebih akurat
                    </p>
                </div>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <MessageSquare className="h-8 w-8 text-blue-600" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Total Percakapan</p>
                                <p className="text-2xl font-bold text-gray-900">{analytics.total_conversations}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <BarChart3 className="h-8 w-8 text-green-600" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Training Data Digunakan</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {analytics.training_data_usage.percentage.toFixed(1)}%
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <TestTube className="h-8 w-8 text-purple-600" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Confidence Score</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {analytics.average_confidence || 0}
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <Eye className="h-8 w-8 text-orange-600" />
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Kepuasan User</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {analytics.user_satisfaction.rate.toFixed(1)}%
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href={chatbot.training.create().url}
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Tambah Training Data
                        </Link>
                        
                        <Link
                            href={chatbot.analytics().url}
                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <BarChart3 className="h-4 w-4 mr-2" />
                            Analytics
                        </Link>
                        
                        <Link
                            href={chatbot.conversations().url}
                            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                        >
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Conversations
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Cari
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Cari pertanyaan atau jawaban..."
                                    className="pl-10 w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Kategori
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white"
                            >
                                <option value="">Semua Kategori</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category.charAt(0).toUpperCase() + category.slice(1)}
                                    </option>
                                ))}
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Status
                            </label>
                            <select
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white"
                            >
                                <option value="">Semua Status</option>
                                <option value="active">Aktif</option>
                                <option value="inactive">Tidak Aktif</option>
                            </select>
                        </div>
                        
                        <div className="flex items-end">
                            <button
                                onClick={handleSearch}
                                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <Filter className="h-4 w-4 mx-auto" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Training Data Table */}
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Kategori
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Pertanyaan
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Prioritas
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Dibuat
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {trainingData.data.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryBadgeColor(item.category)}`}>
                                                {item.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900 max-w-xs truncate">
                                                {item.question}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">
                                                Keywords: {item.keywords.join(', ')}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className={`w-2 h-2 rounded-full mr-2 ${
                                                    item.priority >= 8 ? 'bg-red-400' : 
                                                    item.priority >= 6 ? 'bg-yellow-400' : 'bg-green-400'
                                                }`}></div>
                                                <span className="text-sm text-gray-900">{item.priority}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                item.is_active 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {item.is_active ? 'Aktif' : 'Tidak Aktif'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <div>{new Date(item.created_at).toLocaleDateString('id-ID')}</div>
                                            <div className="text-xs">{item.creator?.name}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end space-x-2">
                                                <Link
                                                    href={chatbot.training.edit(item.id).url}
                                                    className="text-blue-600 hover:text-blue-900"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {trainingData.last_page > 1 && (
                        <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-700">
                                    Menampilkan {((trainingData.current_page - 1) * trainingData.per_page) + 1} sampai{' '}
                                    {Math.min(trainingData.current_page * trainingData.per_page, trainingData.total)} dari{' '}
                                    {trainingData.total} hasil
                                </div>
                                <div className="flex space-x-1">
                                    {Array.from({ length: trainingData.last_page }, (_, i) => i + 1).map((page) => (
                                        <Link
                                            key={page}
                                            href={`${chatbot.training.index().url}?page=${page}&search=${encodeURIComponent(searchTerm)}&category=${encodeURIComponent(selectedCategory)}&status=${encodeURIComponent(selectedStatus)}`}
                                            className={`px-3 py-2 text-sm rounded-md ${
                                                page === trainingData.current_page
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                            }`}
                                        >
                                            {page}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}