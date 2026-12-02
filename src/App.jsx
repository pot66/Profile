import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom';

import {
  certificates as certificatesData,
  education as educationData,
  experience as experienceData,
  profile as profileData,
  projects as projectsData,
  skills as skillsData,
  socialLinks as socialLinksData,
} from './data';
import { useActiveSection, useScrollPosition } from './hooks';
import {
  Certificates,
  Contact,
  Experience,
  Hero,
  Projects,
  Skills,
} from './sections';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import { NAV_ITEMS } from './utils/constants';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ImageViewer = lazy(() => import('./components/ImageViewer'));
const CertificateModal = lazy(() => import('./components/CertificateModal'));

function PortfolioView() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const { isScrolled } = useScrollPosition(24);
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [viewerState, setViewerState] = useState({ images: [], index: 0 });

  useEffect(() => {
    if (!slug) {
      setSelectedProject(null);
      return;
    }
    const matched = projectsData.find((item) => item.slug === slug);
    setSelectedProject(matched || null);
  }, [slug]);

  const handleOpenProject = useCallback(
    (project) => {
      setSelectedProject(project);
      navigate(`/projects/${project.slug}`, { replace: false });
    },
    [navigate]
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (slug) {
      navigate('/', { replace: false });
    }
  }, [navigate, slug]);

  const handleOpenImage = useCallback((images, index = 0) => {
    if (!Array.isArray(images) || images.length === 0) return;
    setViewerState({ images, index });
  }, []);

  const handleCloseImage = useCallback(() => {
    setViewerState({ images: [], index: 0 });
  }, []);

  const handleOpenCertificateImage = useCallback(() => {
    if (!selectedCertificate) return;
    handleOpenImage(
      [
        {
          src: selectedCertificate.image,
          caption: `${selectedCertificate.name} — ${selectedCertificate.organization}`,
        },
      ],
      0
    );
  }, [selectedCertificate, handleOpenImage]);

  return (
    <div className="relative isolate min-h-screen text-[#F8FAFC]">
      <div
        aria-hidden="true"
        className="page-ambient-bg pointer-events-none fixed inset-0 -z-10 transition-colors duration-300"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#7657E8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        ข้ามไปยังเนื้อหาหลัก
      </a>

      <Navbar
        brand={profileData.brand}
        activeSection={activeSection}
        isScrolled={isScrolled}
      />

      <main id="main-content">
        <Hero profile={profileData} socialLinks={socialLinksData} />
        <Projects projects={projectsData} onSelectProject={handleOpenProject} />
        <Skills skillGroups={skillsData} />
        <Experience education={educationData} experience={experienceData} />
        <Certificates
          certificates={certificatesData}
          onOpenImage={handleOpenImage}
          onSelectCertificate={setSelectedCertificate}
        />
        <Contact socialLinks={socialLinksData} />
      </main>

      <BackToTop />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={handleCloseProject}
          />
        )}

        {selectedCertificate && (
          <CertificateModal
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
            onOpenImage={handleOpenCertificateImage}
            disableEscape={viewerState.images.length > 0}
          />
        )}

        {viewerState.images.length > 0 && (
          <ImageViewer
            images={viewerState.images}
            initialIndex={viewerState.index}
            onClose={handleCloseImage}
          />
        )}
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<PortfolioView />} />
        <Route path="/projects/:slug" element={<PortfolioView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  );
}
