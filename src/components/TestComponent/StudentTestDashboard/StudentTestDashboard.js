import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import SubmitTest from './SubmitTest/SubmitTest';
import ViewResult from './ViewResult/ViewResult';   
import AttemptStats from './AttemptStats/AttemptStats';
import ResultsByTest from './ResultsByTest/ResultsByTest';
import ResultsBySubject from './ResultsBySubject/ResultsBySubject';
import TestAverages from './TestAverages/TestAverages';


const Dashboard = () => {
  const testSeriesId = '64fdc82c9a73c28a6dc23bb5';
  const studentId = '66a4c3f2e3b5f729dc1f7c88';
  const subject = 'Math';

  return (
    <Router>
      <nav className="p-4 bg-blue-500 text-white flex gap-4">
        <Link to="/submit">Submit Test</Link>
        <Link to="/result">View Result</Link>
        <Link to="/attempts">Attempt Stats</Link>
        <Link to="/by-test">Results by Test</Link>
        <Link to="/by-subject">Results by Subject</Link>
        <Link to="/averages">Test Averages</Link>
      </nav>

      <div className="p-4">
        <Routes>
          <Route path="/submit" element={<SubmitTest testSeriesId={testSeriesId} studentId={studentId} />} />
          <Route path="/result" element={<ViewResult testSeriesId={testSeriesId} studentId={studentId} />} />
          <Route path="/attempts" element={<AttemptStats />} />
          <Route path="/by-test" element={<ResultsByTest testSeriesId={testSeriesId} />} />
          <Route path="/by-subject" element={<ResultsBySubject subject={subject} />} />
          <Route path="/averages" element={<TestAverages />} />
        </Routes>
      </div>
    </Router>
  );
};

export default Dashboard;
