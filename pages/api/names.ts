import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";

type user = {
	id: string;
	name: string;
};

const handler: NextApiHandler = async (_req, res) => {
	const url = "https://www.usemodernfullstack.dev/api/v1/users";

	try {
		const names = fetch(url)
			.then(response => response.json())
			.then(data => data as user[])
			.then(users =>
				users.map(item => {
					return { id: item.id, name: item.name };
				}),
			);

		return res.status(200).json(names);
	} catch (error) {
		return res.status(500);
	}
};

export default handler;
