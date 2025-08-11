export function dateStringToDate(dateStr) {
    if (typeof dateStr === 'string') {
        let [yearStr, monthStr, dayStr] = dateStr.split('/');
        if (yearStr !== undefined && monthStr && dayStr) {
            const year = parseInt(yearStr);
            const month = parseInt(monthStr);
            const day = parseInt(dayStr);
            return new Date(year, month - 1, day);
        }
    }
    throw new Error('Invalid date format ' + dateStr);
}
//# sourceMappingURL=utils.js.map