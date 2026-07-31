function createDateObject(date) {
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    era: "AD",
  };
}

function getThisMonthRange() {
  const now = new Date();

  return {
    start: createDateObject(new Date(now.getFullYear(), now.getMonth(), 1)),
    end: createDateObject(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
  };
}

function getPreviousMonthRange() {
  const now = new Date();

  return {
    start: createDateObject(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
    end: createDateObject(new Date(now.getFullYear(), now.getMonth(), 0)),
  };
}

function getLastFinancialYearRange() {
  const now = new Date();

  let startYear;
  let endYear;

  if (now.getMonth() >= 3) {
    // Current FY: Apr YYYY -> Mar YYYY+1
    startYear = now.getFullYear() - 1;
    endYear = now.getFullYear();
  } else {
    // Current FY: Apr YYYY-1 -> Mar YYYY
    startYear = now.getFullYear() - 2;
    endYear = now.getFullYear() - 1;
  }

  return {
    start: {
      year: startYear,
      month: 4,
      day: 1,
      era: "AD",
    },
    end: {
      year: endYear,
      month: 3,
      day: 31,
      era: "AD",
    },
  };
}

function formatDateRange(dateRange) {
  if (!dateRange?.start || !dateRange?.end) {
    return {
      startDate: "",
      endDate: "",
    };
  }

  const format = ({ day, month, year }) =>
    `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;

  return {
    startDate: format(dateRange.start),
    endDate: format(dateRange.end),
  };
}

export {
  getThisMonthRange,
  getPreviousMonthRange,
  getLastFinancialYearRange,
  formatDateRange,
};
