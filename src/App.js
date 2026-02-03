import HomePage from './pages/home';
import SearchPage from './pages/search';
import PetDetailsPage from './pages/detail';
import PetDetailsNotFound from './pages/petDetailsNotFound';
import Root from './components/root';

//导入react-router核心组件 
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
// create router with JSX Route elements


function App() {
  //创建路由对象
  const appRouter = createBrowserRouter(
    createRoutesFromElements(
   <Route path="/" element={<Root />}>
  {/* 首页路由 */}
    <Route index element={<HomePage />} /> 
  {/* 分类页，复用homePage，但是带参数 */}
    <Route path=":type" element={<HomePage />} />
  {/* 详情页 需要类型和ID */}
    <Route path="pet/:id" element={<PetDetailsPage />} />
  {/* 搜索页 */}
    <Route path="search" element={<SearchPage />} />
  {/* 详情页未找到 */}
    <Route path="pet-details-not-found" element={<PetDetailsNotFound />} />
  </Route>
  ));
  return (
    <RouterProvider router={appRouter} />
  );
}

export default App;
