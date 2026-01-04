import { useState } from 'react';

export default function DataTable({ columns, data, onEdit, onDelete }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const filteredData = data.filter(item =>
        Object.values(item).some(value =>
            String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="data-table-container">
            <div className="table-header">
                <input
                    type="text"
                    placeholder="جستجو..."
                    value={searchTerm}
                    onChange={e => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="input"
                    style={{ maxWidth: '300px' }}
                />
                <span style={{ color: 'var(--text-secondary)' }}>
                    {filteredData.length} مورد
                </span>
            </div>

            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map((col, index) => (
                                <th key={index}>{col.header}</th>
                            ))}
                            {(onEdit || onDelete) && <th>عملیات</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {columns.map((col, colIndex) => (
                                    <td key={colIndex}>
                                        {col.render ? col.render(row) : row[col.field]}
                                    </td>
                                ))}
                                {(onEdit || onDelete) && (
                                    <td>
                                        <div className="table-actions">
                                            {onEdit && (
                                                <button
                                                    onClick={() => onEdit(row)}
                                                    className="btn-icon btn-icon-edit"
                                                    title="ویرایش"
                                                >
                                                    ✎
                                                </button>
                                            )}
                                            {onDelete && (
                                                <button
                                                    onClick={() => onDelete(row)}
                                                    className="btn-icon btn-icon-delete"
                                                    title="حذف"
                                                >
                                                    ✕
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="btn btn-secondary"
                    >
                        قبلی
                    </button>
                    <span style={{ color: 'var(--text-secondary)' }}>
                        صفحه {currentPage} از {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="btn btn-secondary"
                    >
                        بعدی
                    </button>
                </div>
            )}
        </div>
    );
}
