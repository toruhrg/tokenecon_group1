import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout.tsx'
import Home from './pages/Home.tsx'
import Problem from './pages/Problem.tsx'
import Compare from './pages/Compare.tsx'
import HowItWorks from './pages/HowItWorks.tsx'
import Campaigns from './pages/Campaigns.tsx'
import CampaignDetail from './pages/CampaignDetail.tsx'
import Donate from './pages/Donate.tsx'
import Token from './pages/Token.tsx'
import Governance from './pages/Governance.tsx'
import Roadmap from './pages/Roadmap.tsx'
import Verify from './pages/Verify.tsx'
import NpoDashboard from './pages/NpoDashboard.tsx'
import About from './pages/About.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="problem" element={<Problem />} />
        <Route path="compare" element={<Compare />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="campaigns/:id" element={<CampaignDetail />} />
        <Route path="donate/:id" element={<Donate />} />
        <Route path="token" element={<Token />} />
        <Route path="governance" element={<Governance />} />
        <Route path="roadmap" element={<Roadmap />} />
        <Route path="verify" element={<Verify />} />
        <Route path="npo" element={<NpoDashboard />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
