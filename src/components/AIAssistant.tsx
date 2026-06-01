export default function AIAssistant() {
  return (
    <div className='fixed left-10 bottom-10 z-20 animate-float'>
      <div className='glass-card p-4 w-64'>
        <div className='flex items-start gap-3'>
          <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-black font-bold'>
            🤖
          </div>
          <div>
            <div className='font-semibold'>
              AI Assistant{' '}
              <span className='text-xs text-green-300 ml-1'>BETA</span>
            </div>
            <div className='text-xs text-slate-300'>
              I analyzed your codebase and everything looks perfect.
            </div>
            <div className='mt-3'>
              <button className='neon-btn text-sm'>Ask me anything</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
