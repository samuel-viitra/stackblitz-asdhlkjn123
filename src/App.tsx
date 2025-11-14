import { useState, useMemo } from 'react';
import Chart from 'react-apexcharts';
import mockData from './mock_data.json';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 28;
  const totalPages = 34;

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return mockData.slice(startIndex, endIndex);
  }, [currentPage]);

  const chartOptions = {
    tooltip: {
      enabled: true,
      followCursor: true,
    },
    chart: {
      type: 'treemap' as const,
      toolbar: {
        show: true,
      },
    },
    title: {
      text: `User Followers Distribution (Page ${currentPage} of ${totalPages})`,
      align: 'center' as const,
    },
    legend: {
      show: true,
      position: 'bottom' as const,
      horizontalAlign: 'center' as const,
      fontSize: '14px',
      markers: {
        offsetX: -5,
        offsetY: 1,
      },
      itemMargin: {
        horizontal: 10,
        vertical: 5,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '12px',
      },
      formatter: function (text: string, op: any) {
        return [text, op.value];
      },
    },
    plotOptions: {
      treemap: {
        enableShades: true,
        shadeIntensity: 0.5,
        reverseNegativeShade: true,
      },
    },
  };

  const chartSeries = [
    {
      data: currentData.map((user) => ({
        x: user.name,
        y: user.followers,
      })),
    },
  ];

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const getPaginationButtons = () => {
    const buttons: number[] = [];
    const maxVisible = 7;
    const halfVisible = Math.floor(maxVisible / 2);

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(i);
      }
    } else {
      buttons.push(1);

      if (currentPage <= halfVisible + 1) {
        for (let i = 2; i <= maxVisible - 1; i++) {
          buttons.push(i);
        }
      } else if (currentPage >= totalPages - halfVisible) {
        for (let i = totalPages - maxVisible + 2; i < totalPages; i++) {
          buttons.push(i);
        }
      } else {
        for (let i = currentPage - halfVisible; i <= currentPage + halfVisible; i++) {
          buttons.push(i);
        }
      }

      buttons.push(totalPages);
    }

    return [...new Set(buttons)].sort((a, b) => a - b);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>
        User Followers Treemap
      </h1>

      <div style={{ marginBottom: '20px' }}>
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="treemap"
          height={600}
        />
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          marginTop: '20px',
          flexWrap: 'wrap',
        }}
      >
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          style={{
            padding: '8px 12px',
            fontSize: '14px',
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            opacity: currentPage === 1 ? 0.5 : 1,
            border: '1px solid #ccc',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
        >
          ←
        </button>

        {getPaginationButtons().map((page, index, array) => {
          const showEllipsis = index > 0 && page - array[index - 1] > 1;
          return (
            <div key={`pagination-${page}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              {showEllipsis && (
                <span style={{ padding: '8px 4px', fontSize: '14px', color: '#999' }}>...</span>
              )}
              <button
                onClick={() => handlePageClick(page)}
                style={{
                  padding: '8px 12px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  border: currentPage === page ? '1px solid #007bff' : '1px solid #ccc',
                  backgroundColor: currentPage === page ? '#007bff' : '#f5f5f5',
                  color: currentPage === page ? '#fff' : '#000',
                  borderRadius: '4px',
                  transition: 'all 0.2s',
                }}
              >
                {page}
              </button>
            </div>
          );
        })}

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          style={{
            padding: '8px 12px',
            fontSize: '14px',
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
            opacity: currentPage === totalPages ? 0.5 : 1,
            border: '1px solid #ccc',
            backgroundColor: '#f5f5f5',
            borderRadius: '4px',
            transition: 'all 0.2s',
          }}
        >
          →
        </button>
      </div>

      <div
        style={{
          textAlign: 'center',
          marginTop: '20px',
          color: '#666',
        }}
      >
        Showing items {(currentPage - 1) * itemsPerPage + 1} -{' '}
        {Math.min(currentPage * itemsPerPage, mockData.length)} of{' '}
        {mockData.length}
      </div>
    </div>
  );
}

export default App;
