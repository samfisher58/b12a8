import React from 'react';
import { createBrowserRouter,} from 'react-router';
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import EveryApps from '../Pages/EveryApps/EveryApps';
import About from '../Pages/About/About';
import AppDetails from '../Pages/AppDetails/AppDetails';
import InstalledApps from '../Pages/InstalledApps/InstalledApps';
  

export const router = createBrowserRouter([
	{
		path: '/',
		Component: Root,
		errorElement: <ErrorPage></ErrorPage>,
		children: [
			{
				index: true,
				loader: () => fetch('/appsData.json'),
				path: '/',
				Component: Home,
			},
			{
				Component: EveryApps,
				path: '/allApps',
				loader: () => fetch('/appsData.json'),
			},
			{
				path: '/about',
				Component: About,
			},
			{
				path: '/appDetails/:id',
				loader: () => fetch('/appsData.json'),
				Component: AppDetails,
			},
			{
				path: '/installation',
				Component: InstalledApps,
				loader: () => fetch('/appsData.json'),
			},
		],
	},
	
]);