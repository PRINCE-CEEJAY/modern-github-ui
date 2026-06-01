import React from 'react';

export default function RightPanel() {
  return (
    <div className='flex flex-col gap-4'>
      <div className='glass-card p-4 space-y-3'>
        <div className='card-header'>
          <div>
            <div className='font-semibold'>About</div>
            <div className='text-xs text-slate-400'>
              Material Design icons by Google. Access 5,000+ customizable icons.
            </div>
          </div>
        </div>

        <div className='flex gap-2 flex-wrap'>
          <div className='pill'>icon</div>
          <div className='pill'>material-design</div>
          <div className='pill'>google</div>
        </div>

        <div className='thin-sep'></div>

        <div className='text-sm'>
          <div className='flex items-center justify-between text-xs text-slate-300'>
            <span>24.5k stars</span>
            <span>1.2k forks</span>
          </div>
        </div>
      </div>

      <div className='glass-card p-4'>
        <div className='flex items-center justify-between'>
          <div>
            <div className='text-sm font-semibold'>Releases</div>
            <div className='text-xs text-slate-400'>
              v7.0.0 <span className='pill ml-2'>Latest</span>
            </div>
          </div>
          <div className='text-xs text-slate-400'>2 days ago</div>
        </div>
      </div>
    </div>
  );
}
