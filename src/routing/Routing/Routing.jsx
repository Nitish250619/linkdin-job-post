
// src/Routing.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '../../pages/HomePage';
import LinkedInPosts from '../../pages/LinkedInPosts';
import ColdEmails from '../../pages/ColdEmails';
import RecruiterOutreach from '../../pages/RecruiterOutreach';
import ReferralRequests from '../../pages/ReferralRequests';
import JobBoards from '../../pages/JobBoards';
import NotFound from '../../pages/NotFound';
import CompanyCarrerPortals from '../../components/CompanyCarrerPortals/CompanyCarrerPortals';
import RemoteJobBoards from '../../components/RemoteJobBoards/RemoteJobBoards';
import GeneralJobBoards from '../../components/GeneralJobBoards/GeneralJobBoards';

const Routing = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/linkedin-posts" element={<LinkedInPosts />} />
      <Route path="/cold-emails" element={<ColdEmails />} />
      <Route path="/recruiter-outreach" element={<RecruiterOutreach />} />
      <Route path="/referral-requests" element={<ReferralRequests />} />
      <Route path="/job-boards" element={<JobBoards />} />
      <Route path="/career-portals" element={<CompanyCarrerPortals />} />
      <Route path="/remote-job-boards" element={<RemoteJobBoards />} />
      <Route path="/general-job-boards" element={<GeneralJobBoards />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default Routing;
