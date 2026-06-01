import React from 'react';

export default function RepoHeader() {
  return (
    <>
      <div className='flex items-start justify-between'>
        <div>
          <div className='flex items-center gap-3'>
            <h2 className='text-2xl font-semibold'>
              google / material-design-icons{' '}
              <span className='pill text-xs ml-3'>Public</span>
            </h2>
          </div>
          <div className='text-sm text-slate-400 mt-1'>
            Material Design icons by Google. Access 5,000+ customizable icons.
          </div>
        </div>

        <div className='flex items-center gap-2'>
          <div className='glass-card p-3 text-sm text-slate-300'>
            Go to file
          </div>
          <div className='neon-btn'>Code</div>
        </div>
      </div>

      <div className='mt-4 highlight-banner'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center'>
            ⭐
          </div>
          <div>
            <div className='font-semibold'>youre absolutely right</div>
            <div className='text-sm text-slate-300'>
              This repo is looking amazing! Keep shipping! 🚀
            </div>
          </div>
        </div>
        <div>
          <button className='neon-btn'>Keep vibing ✨</button>
        </div>
      </div>
    </>
  );
}
