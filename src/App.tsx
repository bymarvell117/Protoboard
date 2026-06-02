import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toolbar } from './components/ui/Toolbar'
import { SimulatorPage } from './pages/SimulatorPage'
import { TutorialsPage } from './pages/TutorialsPage'
import { OhmsLaw } from './components/tutorials/chapters/OhmsLaw'
import { MeasureVoltage } from './components/tutorials/chapters/MeasureVoltage'
import { MeasureCurrent } from './components/tutorials/chapters/MeasureCurrent'
import { MeasureResistance } from './components/tutorials/chapters/MeasureResistance'
import { MultimeterWarnings } from './components/tutorials/chapters/MultimeterWarnings'

const App: React.FC = () => (
  <BrowserRouter>
    <div className="flex flex-col h-screen bg-gray-950 text-gray-100 font-ui overflow-hidden">
      <Toolbar />
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<SimulatorPage />} />
          <Route path="/tutorials" element={<TutorialsPage />}>
            <Route index element={<Navigate to="ohms-law" replace />} />
            <Route path="ohms-law" element={<OhmsLaw />} />
            <Route path="measure-voltage" element={<MeasureVoltage />} />
            <Route path="measure-current" element={<MeasureCurrent />} />
            <Route path="measure-resistance" element={<MeasureResistance />} />
            <Route path="multimeter-warnings" element={<MultimeterWarnings />} />
          </Route>
        </Routes>
      </div>
    </div>
  </BrowserRouter>
)

export default App
