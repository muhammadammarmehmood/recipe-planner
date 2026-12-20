import { RouterProvider } from 'react-router-dom';
import './App.css'
import CuisineOnboarding from './components/UserCuisinePreference/CuisineOnBoarding';
import { useCuisinePreference } from './components/UserCuisinePreference/UserCuisinePreference';
import { router } from './route';

function App() {
  const { preference, savePreference } = useCuisinePreference();
  if (preference == null) {
    return <CuisineOnboarding onSelect={savePreference}></CuisineOnboarding>
  }

  return <RouterProvider router={router} />;
}

export default App
