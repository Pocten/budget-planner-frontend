/** What is left of a budget: records of its days, both ends included. Dates are compared as written (YYYY-MM-DD). */
export function remainingBudget(budget, records) {
  return records.reduce((left, record) => {
    const day = record.date.slice(0, 10);
    if (day < budget.startDate || day > budget.endDate) return left;
    const amount = parseFloat(record.amount);
    return record.type === "INCOME" ? left + amount : left - amount;
  }, budget.totalAmount);
}

/** Today in the browser's own time zone, as a date field expects it. */
export function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
