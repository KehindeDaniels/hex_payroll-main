// components/Pagination.tsx
import { generatePagination } from '@/utils/helpers';
import React from 'react';
import { BsArrowLeft } from 'react-icons/bs';
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from 'react-icons/md';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    count: number;
    onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, count, totalPages, onPageChange }) => {
    const pages = generatePagination(currentPage, totalPages);

    return (
        <div className="flex items-center space-x-2">
            <button
                className="flex justify-center items-center size-6 bg-[#E2E8F0] border rounded-[2px] cursor-pointer"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                <MdKeyboardArrowLeft />
            </button>

            {pages.map((page, index) => (
                <button
                    key={index}
                    className={`size-6 text-[12px] flex justify-center items-center rounded-full ${page === currentPage ? 'bg-black text-white' : 'text-black'
                        }`}
                    onClick={() => typeof page === 'number' && onPageChange(page)}
                    disabled={page === '...'}
                >
                    {page}
                </button>
            ))}

            <button
                className="size-6 border rounded flex justify-center items-center cursor-pointer"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={count === undefined || currentPage === totalPages}
            >
                <MdKeyboardArrowRight />
            </button>
        </div>
    );
};
