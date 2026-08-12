import React from "react";
import ConversionLogRow from "./ConversionLogRow";

function ConversionLogPanel({  
  log,
  onDeleteLogEntry,
  onClearLog
}) {
  return (
    <div className="conversionLogPanel">
      <div className="conversionLogPanelHeader">
        <span className="pinnedPairsLabel">CONVERSION LOG</span>
        <div className="logClearShell">
          <span className="logCount">{log.length} LOGGED</span>
          <button
            className="clearAllButton"
            onClick={onClearLog}
            disabled={log.length === 0}
          >
             CLEAR ALL
          </button>
        </div>
    </div>
    <div className="conversionLogList">
    {log.length === 0 ? (
        <p className="logEmptyState">No conversions logged yet.</p>
    ) : (
        log.map((entry) => (
            <ConversionLogRow
                key={entry.id}
                entry={entry}
                onDelete={onDeleteLogEntry}
            />
        ))
    )}
    </div>
  </div>
  );
}

export default ConversionLogPanel;