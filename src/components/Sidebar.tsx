const items = [
  { label: 'Code', count: null, active: true },
  { label: 'Issues', count: 135 },
  { label: 'Pull requests', count: 48 },
  { label: 'Discussions', count: null },
  { label: 'Actions', count: null },
  { label: 'Projects', count: 7 },
  { label: 'Wiki' },
  { label: 'Security' },
  { label: 'Insights' },
  { label: 'Packages' },
  { label: 'Settings' },
];

export default function Sidebar() {
  return (
    <div className='glass-card p-4 flex flex-col gap-4'>
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 rounded-md bg-linear-to-br from-neon/80 to-teal-400 flex items-center justify-center text-black font-bold'>
          GH
        </div>
        <div>
          <div className='text-sm font-semibold'>GitHub</div>
          <div className='text-xs text-slate-400'>Futuristic UI</div>
        </div>
      </div>

      <nav className='mt-2 flex flex-col gap-1'>
        {items.map((i) => (
          <div
            key={i.label}
            className={`sidebar-link ${i.active ? 'active' : ''}`}
          >
            <div className='w-8 h-8 bg-white/3 rounded-md flex items-center justify-center text-sm'>
              🔹
            </div>
            <div className='flex-1'>{i.label}</div>
            {i.count ? (
              <div className='text-xs px-2 py-0.5 rounded-md bg-white/2 text-slate-200'>
                {i.count}
              </div>
            ) : null}
          </div>
        ))}
      </nav>

      <div className='mt-auto'>
        <div className='glass-card p-3 flex items-center gap-3'>
          <div className='w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-teal-300 flex items-center justify-center text-black'>
            AI
          </div>
          <div className='text-sm'>
            <div className='font-semibold'>
              AI Assistant{' '}
              <span className='text-xs text-green-300 ml-1'>BETA</span>
            </div>
            <div className='text-xs text-slate-400'>Code health check</div>
          </div>
        </div>
      </div>
    </div>
  );
}
