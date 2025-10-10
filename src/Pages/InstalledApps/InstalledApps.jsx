import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredApp } from '../../Utility/AddToDB';
import InstalledApp from '../InstalledApp/InstalledApp';

const InstalledApps = () => {
    const [applist, setAppList] = useState([])
    const data = useLoaderData()
    console.log(data)
    useEffect(()=>{
        const storedAppData = getStoredApp();
        const convertedStoredApp = storedAppData.map(id=>parseInt(id))
        const installedAppList = data.filter(app => convertedStoredApp.includes(app.id));
        setAppList(installedAppList);
    },[data])
    return (
			<>
				<h1 className=" my-8 text-2xl">({applist.length})Apps Found</h1>
				<div className='gap-5'>
					{applist.map(app => (
						<InstalledApp key={app.id} singleApp={app}></InstalledApp>
					))}
				</div>
			</>
		);
};

export default InstalledApps;