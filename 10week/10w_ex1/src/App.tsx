import UseCallbackPage from './07-useCallback-memo/UseCallbackPage';
import UseMemoPage from './08-useMemo/UseMemoPage';

import './App.css';

export default function App() {
  return (
    <main className='flex flex-col justify-center items-center h-dvh'>
      {/* <UseCallbackPage /> */}
      <UseMemoPage />

    </main>
  );
}