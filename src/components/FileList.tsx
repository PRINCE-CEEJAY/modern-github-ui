import { files } from '../data/files';
function FileRow({ f }) {
  return (
    <div className='file-row'>
      <div className='flex items-center gap-3'>
        <div className='w-9 h-9 rounded-md bg-white/3 flex items-center justify-center text-sm'>
          {f.type === 'dir' ? '📁' : '📄'}
        </div>
        <div>
          <div className='font-medium'>{f.name}</div>
          <div className='text-xs text-slate-400'>{f.meta}</div>
        </div>
      </div>
      <div className='text-xs text-slate-400'>{f.updated}</div>
    </div>
  );
}

export default function FileList() {
  return (
    <div className='space-y-2'>
      <div className='flex items-center gap-3'>
        <div className='pill'>main</div>
        <div className='text-xs text-slate-400'>7 Branches</div>
        <div className='text-xs text-slate-400'>123 Tags</div>
      </div>

      <div className='mt-3 space-y-1'>
        {files.map((f) => (
          <FileRow
            key={f.name}
            f={f}
          />
        ))}
      </div>
    </div>
  );
}
