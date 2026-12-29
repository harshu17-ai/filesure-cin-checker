import './Results.css'

function Results({ results = [] }) {
  const total = results.length
  const valid = results.filter((item) => item.status === 'Valid').length
  const invalid = results.filter((item) => item.status !== 'Valid').length

  function escapeCsvValue(value) {
    const text = String(value ?? '')
    return `"${text.replace(/"/g, '""')}"`
  }

  function handleExportCsv() {
    if (results.length === 0) {
      return
    }

    const headers = ['Identifier', 'Type', 'Status', 'Error Message']
    const rows = results.map((item) => [
      item.identifier || '',
      item.type || '',
      item.status || '',
      item.errorMessage || '',
    ])

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvValue).join(','))
      .join('\r\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'FileSure-Validation-Results.csv'
    document.body.appendChild(link)
    link.click()
    link.remove()

    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  return (
    <section className="results" aria-labelledby="results-title">
      <div className="results__summary" aria-label="Validation summary">
        <article className="results__card">
          <span className="results__card-label">Total Identifiers</span>
          <strong className="results__card-value">{total}</strong>
        </article>

        <article className="results__card results__card--valid">
          <span className="results__card-label">Valid</span>
          <strong className="results__card-value">{valid}</strong>
        </article>

        <article className="results__card results__card--invalid">
          <span className="results__card-label">Invalid</span>
          <strong className="results__card-value">{invalid}</strong>
        </article>
      </div>

      <div className="results__table-card">
        <div className="results__table-header">
          <h2 id="results-title" className="results__title">
            Validation Results
          </h2>
          <button
            type="button"
            className="results__export-button"
            onClick={handleExportCsv}
            disabled={results.length === 0}
          >
            Export CSV
          </button>
        </div>

        <div className="results__table-wrapper">
          <table className="results__table">
            <thead>
              <tr>
                <th scope="col">Identifier</th>
                <th scope="col">Type (CIN/LLPIN)</th>
                <th scope="col">Status</th>
                <th scope="col">Error Message</th>
              </tr>
            </thead>
            <tbody>
              {results.length === 0 ? (
                <tr>
                  <td colSpan={4} className="results__no-error">
                    No identifiers entered. Enter one CIN or LLPIN per line and select Validate.
                  </td>
                </tr>
              ) : (
                results.map((item, index) => (
                  <tr key={`${item.identifier || 'unrecognized'}-${index}`}>
                    <td className="results__identifier">
                      {item.identifier || '—'}
                    </td>
                    <td>
                      {item.type ? (
                        <span className="results__type">{item.type}</span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td>
                      <span
                        className={`results__status results__status--${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td
                      className={
                        item.status === 'Valid'
                          ? 'results__no-error'
                          : 'results__error'
                      }
                    >
                      {item.errorMessage || '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Results
