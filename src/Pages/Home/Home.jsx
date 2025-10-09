import React from 'react';
import Apps from '../Apps/Apps';
import Banner from '../../Components/Banner/Banner';
import { useLoaderData } from 'react-router';
// import AllApps from '../AllApps/AllApps';

const Home = () => {
    const appsData = useLoaderData ();
    console.log(appsData);
	return (
		<div>
			<Banner></Banner>
			<Apps appsData={appsData}></Apps>
			{/* <AllApps appsData={appsData}></AllApps> */}
		</div>
	);
};

export default Home;
