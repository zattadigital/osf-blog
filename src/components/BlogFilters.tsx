'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Category } from '@/types';
import debounce from 'lodash/debounce';

interface BlogFiltersProps {
  categories: Category[];
}

export default function BlogFilters({ categories }: BlogFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams?.get('search') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams?.get('category') ?? '');

  const createQueryString = useCallback((params: Record<string, string>) => {
    const newParams = new URLSearchParams(searchParams?.toString() ?? '');
    Object.entries(params).forEach(([name, value]) => {
      if (value) {
        newParams.set(name, value);
      } else {
        newParams.delete(name);
      }
    });
    return newParams.toString();
  }, [searchParams]);

  const updateFilters = (params: Record<string, string>) => {
    const queryString = createQueryString(params);
    router.push(`/blog${queryString ? `?${queryString}` : ''}`);
  };

  const handleSearch = () => {
    updateFilters({ search, category: selectedCategory });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    updateFilters({ search, category: value });
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center mb-8">
      <div className="flex-1 relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Pesquisar posts..."
            className="w-full px-4 py-2 pr-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
          <button
            onClick={handleSearch}
            className="absolute right-2 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="w-full md:w-64">
        <select
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white"
        >
          <option value="">Todas as categorias</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
} 