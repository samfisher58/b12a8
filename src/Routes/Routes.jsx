import React from 'react';
import { createBrowserRouter,} from 'react-router';
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import EveryApps from '../Pages/EveryApps/EveryApps';

export const router = createBrowserRouter([
	{
		path: '/',
		Component: Root,
		errorElement: <ErrorPage></ErrorPage>,
		children: [
			{
				index: true,
				loader: () => fetch('appsData.json'),
				path: '/',
				Component: Home,
			},
			{
				Component: EveryApps,
				path: '/allApps',
				loader: () => fetch('appsData.json'),
			},
		],
	},
]);