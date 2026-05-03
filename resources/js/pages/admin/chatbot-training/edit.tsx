import React, { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import chatbot from '@/routes/admin/investasi/chatbot';
import { ArrowLeft, Save, TestTube, Plus, X } from 'lucide-react';

interface TrainingData {
    id: number;
    category: string;
    question: string;
    answer: string;
    keywords: string[];
    priority: number;
    is_active: boolean;
}

interface PageProps {
    trainingData: TrainingData;
    categories: string[];
    [key: string]: any;
}

export default function Edit() {
    const { trainingData, categories } = usePage<PageProps>().props;
    const [keywords, setKeywords] = useState<string[]>(trainingData.keywords || []);
    const [newKeyword, setNewKeyword] = useState('');
    const [testMessage, setTestMessage] = useState('');
    const [testResult, setTestResult] = useState<any>(null);
    const [isTestLoading, setIsTestLoading] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        category: trainingData.category,
        question: trainingData.question,
        answer: trainingData.answer,
        keywords: trainingData.keywords || [],
        priority: trainingData.priority,
        is_active: trainingData.is_active,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(chatbot.training.update(trainingData.id).url);
    };

    const addKeyword = () => {
        if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
            const updatedKeywords = [...keywords, newKeyword.trim()];
            setKeywords(updatedKeywords);
            setData('keywords', updatedKeywords);
            setNewKeyword('');
        }
    };

    const removeKeyword = (index: number) => {
        const updatedKeywords = keywords.filter((_, i) => i !== index);
        setKeywords(updatedKeywords);
        setData('keywords', updatedKeywords);
    };

    const testAnswer = async () => {
        if (!testMessage.trim()) return;
        
        setIsTestLoading(true);
        try {
            const response = await fetch(chatbot.test().url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({ message: testMessage }),
            });
            
            const result = await response.json();
            setTestResult(result);
        } catch (error) {
            console.error('Test error:', error);
        } finally {
            setIsTestLoading(false);
        }
    };

    return (
        <AdminLayout title="Edit Training Data" currentPage="chatbot">
            <Head title="Edit Training Data" />
            
            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-4 mb-4">
                        <Link
                            href={chatbot.training.index().url}
                            className="flex items-center text-gray-600 hover:text-gray-900"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Kembali
                        </Link>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Edit Training Data</h1>
                    <p className="text-gray-600 mt-2">
                        Edit data training untuk meningkatkan kecerdasan chatbot
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow p-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Kategori */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Kategori *
                                    </label>
                                    <select
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white"
                                        required
                                    >
                                        <option value="">Pilih Kategori</option>
                                        {categories.map((category) => (
                                            <option key={category} value={category}>
                                                {category.charAt(0).toUpperCase() + category.slice(1)}
                                            </option>
                                        ))}
                                        <option value="new">+ Kategori Baru</option>
                                    </select>
                                    {data.category === 'new' && (
                                        <input
                                            type="text"
                                            placeholder="Nama kategori baru"
                                            className="mt-2 w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                            onChange={(e) => setData('category', e.target.value)}
                                        />
                                    )}
                                    {errors.category && (
                                        <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                                    )}
                                </div>

                                {/* Pertanyaan */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Pertanyaan *
                                    </label>
                                    <textarea
                                        value={data.question}
                                        onChange={(e) => setData('question', e.target.value)}
                                        rows={3}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                        placeholder="Contoh: Apa saja peluang investasi di Balikpapan?"
                                        required
                                    />
                                    {errors.question && (
                                        <p className="mt-1 text-sm text-red-600">{errors.question}</p>
                                    )}
                                </div>

                                {/* Jawaban */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Jawaban *
                                    </label>
                                    <textarea
                                        value={data.answer}
                                        onChange={(e) => setData('answer', e.target.value)}
                                        rows={8}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                        placeholder="Berikan jawaban yang lengkap dan informatif..."
                                        required
                                    />
                                    <p className="mt-1 text-sm text-gray-500">
                                        Gunakan format Markdown untuk styling (bold, list, dll)
                                    </p>
                                    {errors.answer && (
                                        <p className="mt-1 text-sm text-red-600">{errors.answer}</p>
                                    )}
                                </div>

                                {/* Keywords */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Keywords
                                    </label>
                                    <div className="flex gap-2 mb-2">
                                        <input
                                            type="text"
                                            value={newKeyword}
                                            onChange={(e) => setNewKeyword(e.target.value)}
                                            placeholder="Tambah keyword"
                                            className="flex-1 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
                                        />
                                        <button
                                            type="button"
                                            onClick={addKeyword}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {keywords.map((keyword, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                                            >
                                                {keyword}
                                                <button
                                                    type="button"
                                                    onClick={() => removeKeyword(index)}
                                                    className="ml-2 text-blue-600 hover:text-blue-800"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Keywords membantu chatbot mengenali pertanyaan serupa
                                    </p>
                                </div>

                                {/* Prioritas */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Prioritas (1-10)
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={data.priority}
                                        onChange={(e) => setData('priority', parseInt(e.target.value))}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white"
                                    />
                                    <p className="mt-1 text-sm text-gray-500">
                                        Prioritas tinggi (8-10) akan diprioritaskan dalam pencarian
                                    </p>
                                    {errors.priority && (
                                        <p className="mt-1 text-sm text-red-600">{errors.priority}</p>
                                    )}
                                </div>

                                {/* Status */}
                                <div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">Aktif</span>
                                    </label>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Training data yang tidak aktif tidak akan digunakan oleh chatbot
                                    </p>
                                </div>

                                {/* Submit Button */}
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                    >
                                        <Save className="h-4 w-4 mr-2" />
                                        {processing ? 'Menyimpan...' : 'Update'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Test Panel */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6 sticky top-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                Test Chatbot
                            </h3>
                            
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Test Message
                                    </label>
                                    <textarea
                                        value={testMessage}
                                        onChange={(e) => setTestMessage(e.target.value)}
                                        rows={3}
                                        className="w-full rounded-lg border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-gray-900 bg-white placeholder-gray-500"
                                        placeholder="Ketik pertanyaan untuk test..."
                                    />
                                </div>
                                
                                <button
                                    type="button"
                                    onClick={testAnswer}
                                    disabled={isTestLoading || !testMessage.trim()}
                                    className="w-full inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                                >
                                    <TestTube className="h-4 w-4 mr-2" />
                                    {isTestLoading ? 'Testing...' : 'Test'}
                                </button>
                                
                                {testResult && (
                                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                                        <h4 className="font-medium text-gray-900 mb-2">Hasil Test:</h4>
                                        {testResult.result ? (
                                            <div className="space-y-2">
                                                <div className="text-sm">
                                                    <span className="font-medium">Confidence:</span> {testResult.result.confidence}
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium">Source:</span> {testResult.result.source}
                                                </div>
                                                <div className="text-sm">
                                                    <span className="font-medium">Answer:</span>
                                                    <div className="mt-1 p-2 bg-white rounded border text-xs">
                                                        {testResult.result.answer}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className="text-sm text-gray-600">
                                                Tidak ada hasil dari training data. Akan menggunakan AI.
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                                <h4 className="font-medium text-blue-900 mb-2">Tips:</h4>
                                <ul className="text-sm text-blue-800 space-y-1">
                                    <li>• Gunakan pertanyaan yang natural</li>
                                    <li>• Tambahkan variasi keywords</li>
                                    <li>• Jawaban harus lengkap dan informatif</li>
                                    <li>• Prioritas tinggi untuk FAQ penting</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}