import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import EveryApp from '../EveryApp/EveryApp';

const EveryApps = () => {
	const data = useLoaderData();
	console.log(data);

	return (
		<div>
			<div className="text-center my-8">
				<h1 className="text-5xl font-bold mb-5">Our All Applications</h1>
				<p>
					Explore All Apps on the Market developed by us. We code for Millions
				</p>
				<div className="flex justify-between">
					<div className="flex gap-1">
						<span>({data.length})</span> <h3>Apps Found</h3>
					</div>
					<input type="text" name="" id="" placeholder="Search app" />
				</div>

				<Suspense fallback={<div>Loading...</div>}>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
						{data.map(singleApp => (
							<EveryApp key={singleApp.id} singleApp={singleApp} />
						))}
					</div>
				</Suspense>
			</div>
		</div>
	);
};

export default EveryApps;