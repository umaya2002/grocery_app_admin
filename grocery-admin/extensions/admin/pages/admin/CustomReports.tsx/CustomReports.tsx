import React, { useState, useCallback } from 'react';

interface ReportData {
  id: string;
  name: string;
  value: number;
  change: number;
}

type DateRange = 'last-7-days' | 'last-30-days' | 'last-90-days';

const CustomReports: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateRange>('last-30-days');
  const [reportData, setReportData] = useState<ReportData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleDateRangeChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setDateRange(e.target.value as DateRange);
  }, []);

  const exportReport = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      // Simulate export logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Report exported for:', dateRange);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setLoading(false);
    }
  }, [dateRange]);

  return (
    <div className="custom-reports-page">
      <div className="page-header">
        <h1>Custom Reports</h1>
        <div className="page-actions">
          <select 
            value={dateRange} 
            onChange={handleDateRangeChange}
            className="date-range-select"
          >
            <option value="last-7-days">Last 7 Days</option>
            <option value="last-30-days">Last 30 Days</option>
            <option value="last-90-days">Last 90 Days</option>
          </select>
          <button 
            className="btn btn-primary"
            onClick={exportReport}
            disabled={loading}
          >
            {loading ? 'Exporting...' : 'Export Report'}
          </button>
        </div>
      </div>
      
      <div className="reports-content">
        <div className="report-section">
          <h3>Sales Analytics - {dateRange}</h3>
          <div className="report-chart">
            {/* Add your chart component here */}
            <p>Chart placeholder for {dateRange}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomReports;