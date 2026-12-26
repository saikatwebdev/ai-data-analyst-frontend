const formatNumber = (value) =>
  typeof value === "number" ? value.toFixed(2) : "–";

function StatisticsTable({ statistics }) {
  const columns = Object.keys(statistics || {});

  if (columns.length === 0) {
    return null;
  }

  return (
    <div>
      <h2>Numerical Statistics</h2>

      <table>
        <thead>
          <tr>
            <th>Column</th>
            <th>Mean</th>
            <th>Median</th>
            <th>Std</th>
            <th>Min</th>
            <th>Max</th>
          </tr>
        </thead>

        <tbody>
          {columns.map((column) => {
            const stats = statistics[column];

            return (
              <tr key={column}>
                <td>{column}</td>
                <td>{formatNumber(stats.mean)}</td>
                <td>{formatNumber(stats.median)}</td>
                <td>{formatNumber(stats.std)}</td>
                <td>{formatNumber(stats.min)}</td>
                <td>{formatNumber(stats.max)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StatisticsTable;