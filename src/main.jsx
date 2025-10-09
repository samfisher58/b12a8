import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Root from './page/layout/RootLayout.jsx';
import ErrorPage from './page/ErrorPage.jsx';
import Home from './page/Home.jsx';
import Apps from './page/Apps.jsx';
import Installation from './page/Installation.jsx';
import AppDetails from './page/AppDetails.jsx';

const router = createBrowserRouter([
	{
		path: '/',
		Component: Root,
		errorElement: <ErrorPage></ErrorPage>,

		children: [
			{
				index: true,
				path: '/',
				Component: Home,
				loader: () => fetch('trendingApps.json'),
			},
			{
				path: '/apps',
				Component: Apps,
				loader: () => fetch('appsData.json'),
			},
			{
				path: '/installation',
				Component: Installation,
			},
			{
				path: '/apps/:appId',
				loader: () => fetch('appsData.json'),
				Component: AppDetails,
			},
		],
	},
]);

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<RouterProvider router={router} />,
	</StrictMode>
);
