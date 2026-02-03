import React from 'react';
import Navigation from '../navigation';
// import Outlet
import { Outlet } from 'react-router-dom';//导入Outlet组件
const Root = () => {
    return (
        <>
            <Navigation/>
            {/* Add an Outlet*/}
            <Outlet/>{/*使用Outlet渲染子路由组件*/}
        </>
    );
};

export default Root;