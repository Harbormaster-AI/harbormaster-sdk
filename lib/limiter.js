class Limiter {
    filter;
    scopeType;
    startIndex;
    pageSize;
    amountLeft;
    ownerId;

    getFilter() {
        return this.filter;
    }

    setFilter(filter) {
        this.filter = filter;
    }

    addFilter(filterType, filterValue) {
        const expression = `${filterType}=${filterValue}`;

        if (!this.filter) {
            this.filter = expression;
        } else {
            this.filter += ' and ' + expression;
        }

        return this.filter;
    }

    setPageSize(pageSize) {
        this.pageSize = pageSize;
    }

    getPageSize() {
        return this.pageSize;
    }

    setScopeType(scopeType) {
        this.scopeType = scopeType;
    }
}

module.exports = Limiter;