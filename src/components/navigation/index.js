import React, { useEffect, useState } from 'react';
import { getPetTypes } from '../../api/petfinder';
import Logo from '../../assets/logo.svg';
import Search from '../search';
import { NavLink } from 'react-router-dom';
// Import NavLink

const Navigation = () => {
  const [petTypes, setPetTypes] = useState([]);

  useEffect(() => {
    async function getPetTypesData() {
      const { types } = await getPetTypes();
      setPetTypes(types);
    }

    getPetTypesData();
  }, []);

  return (
    <nav>
      <div className="nav-logo">
        <img src={Logo} alt="Petlover" />
        <Search />
      </div>
      <ul className="nav-links">
        <li key="all">
          {/* 1. NavLink to="/": 指向首页
          2. end 属性: 确保路由完全匹配 "/" 时才高亮 (防止去 /dog 时这里也高亮)
          3. className: 使用回调函数处理高亮样式
        */}
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? 'nav-link nav-link-active' : 'nav-link'}
          >
            All Pets
          </NavLink>
        </li>

        {petTypes
          ? petTypes.map((type) => (
            <li key={type.name}>
              <NavLink
                /* 修改点：直接使用 type.name 并转为小写。
                   例如 type.name 是 "Dog" -> 生成路径 "/dog" 
                */
                to={`/${type.name.toLowerCase()}`}
                className={({ isActive }) => isActive ? 'nav-link nav-link-active' : 'nav-link'}
              >
                {type.name}s
              </NavLink>
            </li>
          ))
          : 'Loading...'}
      </ul>
    </nav>
  );
};

export default Navigation;
