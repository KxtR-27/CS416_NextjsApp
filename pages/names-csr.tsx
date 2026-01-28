import { NextPage } from "next";
import { useEffect, useState } from "react";
import { fetchNames, user } from "./util/fetch-names";

const NamesCSR: NextPage = () => {
	const [names, setNames] = useState<user[]>();

	useEffect(() => {
		const fetchData = async () => {
			const names = await fetchNames();
			setNames(names);
		};

		fetchData();
	});

	const output = names?.map((item: user, index: number) => {
		return (
			<li key={`name-${index}`}>
				{item.id} : {item.name}
			</li>
		);
	});

	return <ul>{output}</ul>;
};

export default NamesCSR;
