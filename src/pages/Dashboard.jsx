import { useEffect, useState } from "react";

import DashboardLayout from "../components/layout/DashboardLayout";
import Header from "../components/layout/Header";

import FileUpload from "../components/FileUpload";
import DatasetOverview from "../components/DatasetOverview";
import StatisticsTable from "../components/StatisticsTable";
import CategoryChart from "../components/CategoryChart";
import ChatPanel from "../components/ChatPanel";
import DataQuality from "../components/dashboard/DataQuality";
import OutlierSummary from "../components/dashboard/OutlierSummary";
import { getDataset } from "../services/api";

const STORAGE_KEY = "ai-analyst:dataset-id";

function Dashboard() {
  const [dataset, setDataset] = useState(null);
  const [restoring, setRestoring] = useState(
    () => Boolean(localStorage.getItem(STORAGE_KEY)),
  );

  // Reopen the last dataset after a page reload. The backend keeps
  // uploads on disk, so this also works after the server restarts.
  useEffect(() => {
    const savedId = localStorage.getItem(STORAGE_KEY);

    if (!savedId) {
      return;
    }

    getDataset(savedId)
      .then(setDataset)
      .catch(() => localStorage.removeItem(STORAGE_KEY))
      .finally(() => setRestoring(false));
  }, []);

  const handleUploadSuccess = (data) => {
    localStorage.setItem(STORAGE_KEY, data.dataset_id);
    setDataset(data);
  };

  const handleNewUpload = () => {
    localStorage.removeItem(STORAGE_KEY);
    setDataset(null);
  };

  const analysis = dataset?.analysis;

  const categoricalAnalysis = analysis?.categoricals;

  const firstCategoricalColumn = categoricalAnalysis
    ? Object.keys(categoricalAnalysis)[0]
    : null;

  const categoryData = firstCategoricalColumn
    ? Object.entries(categoricalAnalysis[firstCategoricalColumn]).map(
        ([name, value]) => ({
          name,
          value,
        }),
      )
    : [];

  return (
    <DashboardLayout>
      <Header
        filename={dataset?.filename}
        onNewUpload={dataset ? handleNewUpload : null}
      />

      {restoring && <p>Loading your last dataset...</p>}

      {!dataset && !restoring && (
        <FileUpload onUploadSuccess={handleUploadSuccess} />
      )}

      {analysis && (
        <>
          <DatasetOverview analysis={analysis} />
          <div className="dashboard-grid">
            <DataQuality profile={analysis.profile} />

            <OutlierSummary outliers={analysis.outliers} />
          </div>

          <StatisticsTable statistics={analysis.statistics} />

          <CategoryChart data={categoryData} />
        </>
      )}
    </DashboardLayout>
  );
}

export default Dashboard;
