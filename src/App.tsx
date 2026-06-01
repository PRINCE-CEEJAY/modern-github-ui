import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import RepoHeader from './components/RepoHeader';
import FileList from './components/FileList';
import RightPanel from './components/RightPanel';
import AIAssistant from './components/AIAssistant';

function changeBackground() {
  const slides = Array.from({ length: 5 }, (_, i) => `/spaces/space-${i}.webp`);
  let index = 0;
  setInterval(() => {
    document.body.style.background = `url(${slides[index].toString()})`;
    index++;
    if (index >= slides.length) {
      index = 0;
    }
  }, 5000);
}

changeBackground();

export default function App() {
  return (
    <div className={`min-h-screen relative px-8 py-8 bg-cover bg-center`}>
      <div className='max-w-350 mx-auto grid grid-cols-[260px_1fr_320px] gap-6 relative z-10'>
        <aside className='sidebar-hidden-mobile'>
          <Sidebar />
        </aside>

        <main className='space-y-6'>
          <Topbar />
          <div className='glass-card p-5'>
            <RepoHeader />
            <div className='mt-4'>
              <FileList />
            </div>
          </div>
        </main>

        <aside>
          <RightPanel />
        </aside>
      </div>

      <AIAssistant />
    </div>
  );
}
