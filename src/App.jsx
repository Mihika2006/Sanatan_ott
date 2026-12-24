import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { INITIAL_PROFILES } from './data/mockData';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Profiles from './pages/Profiles';
import AgeGroup from './pages/AgeGroup';
import MainLayout from './components/MainLayout';
import Watch from './pages/Watch';
import Player from './pages/Player';
import Play from './pages/Play';
import Astro from './pages/Astro';
import Gurukul from './pages/Gurukul';
import Yatra from './pages/Yatra';
import Me from './pages/Me';
import Plans from './pages/Plans';
import TvView from './pages/TvView';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [lang, setLang] = useState('hi');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [activeProfile, setActiveProfile] = useState(INITIAL_PROFILES[0]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const wrapInLayout = (page) => (
    <MainLayout
      activeProfile={activeProfile}
      theme={theme}
      toggleTheme={toggleTheme}
      lang={lang}
      setLang={setLang}
    >
      {page}
    </MainLayout>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/tv"
          element={
          <TvView
            lang={lang}
            setLang={setLang}
            theme={theme}
            toggleTheme={toggleTheme}
            activeProfile={activeProfile}
            setActiveProfile={setActiveProfile}
          />
          }
        />
        <Route
          path="/"
          element={<Splash theme={theme} toggleTheme={toggleTheme} lang={lang} setLang={setLang} />}
        />
        <Route path="/login" element={<Login lang={lang} />} />
        <Route
          path="/profiles"
          element={
            <Profiles
              profiles={profiles}
              activeProfile={activeProfile}
              setActiveProfile={setActiveProfile}
              lang={lang}
            />
          }
        />
        <Route
          path="/age-group"
          element={<AgeGroup profiles={profiles} setProfiles={setProfiles} lang={lang} />}
        />

        {/* Watch & Playback */}
        <Route path="/watch" element={wrapInLayout(<Watch lang={lang} activeProfile={activeProfile} />)} />
        <Route path="/player/:id" element={wrapInLayout(<Player lang={lang} />)} />
        <Route path="/play/:id" element={<Play lang={lang} />} />

        {/* Phase 4: Astro, Gurukul & Yatra */}
        <Route path="/astro" element={wrapInLayout(<Astro lang={lang} activeProfile={activeProfile} />)} />
        <Route path="/gurukul" element={wrapInLayout(<Gurukul lang={lang} activeProfile={activeProfile} />)} />
        <Route path="/yatra" element={wrapInLayout(<Yatra lang={lang} activeProfile={activeProfile} />)} />

        {/* Phase 5 Placeholder */}
        <Route
          path="/me"
          element={wrapInLayout(
          <Me
            lang={lang}
            setLang={setLang}
            theme={theme}
            toggleTheme={toggleTheme}
            activeProfile={activeProfile}
          />
          )}
        />

        <Route
         path="/me"
         element={wrapInLayout(<Me activeProfile={activeProfile} lang={lang} setLang={setLang} profiles={profiles} />)}
        />
        <Route path="/plans" element={wrapInLayout(<Plans lang={lang} />)} />
      </Routes>
    </BrowserRouter>
  );
}