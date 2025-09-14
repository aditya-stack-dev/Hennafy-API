/**
 * Converts a list to a paginated response.
 * @param {Array} list - The full list of items.
 * @param {number} page - Current page number (1-based).
 * @param {number} limit - Number of items per page.
 * @returns {Object} Paginated response object.
 */
function paginate(list, page = 1, limit = 10) {
    const totalItems = list.length;
    const totalPages = Math.ceil(totalItems / limit);
    const currentPage = Math.max(1, Math.min(page, totalPages || 1));
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const items = list.slice(startIndex, endIndex);

    return {
        items,
        meta: {
            totalItems,
            totalPages,
            currentPage,
            pageSize: limit,
            hasNextPage: currentPage < totalPages,
            hasPrevPage: currentPage > 1,
        },
    };
}

module.exports = paginate;