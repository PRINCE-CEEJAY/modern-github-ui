export default function Topbar() {
  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <div className='glass-card px-3 py-2 flex items-center gap-3'>
          <div className='text-slate-400'>🔍</div>
          <input
            className='bg-transparent outline-none text-sm placeholder:text-slate-400'
            placeholder='Search or jump to...'
          />
          <div className='ml-3 text-xs px-2 py-1 pill'>K</div>
        </div>

        <div className='flex items-center gap-2'>
          <button className='neon-btn'>
            Fork <span className='text-xs text-slate-300/80 ml-1'>1.2k</span>
          </button>
          <button className='neon-btn'>
            Star <span className='text-xs text-slate-300/80 ml-1'>24.5k</span>
          </button>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        <div className='text-sm text-slate-400'>Your Avatar</div>
        <div className='w-9 h-9 rounded-full bg-linear-to-br from-purple-500 to-pink-400 flex items-center justify-center'>
          U
        </div>
      </div>
    </div>
  );
}
