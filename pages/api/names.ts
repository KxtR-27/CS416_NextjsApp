import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";
import { fetchNames, user } from "../util/fetch-names"

const handler: NextApiHandler = async (_req, res) => {
    const names = await fetchNames()
	return res.status(200).json(names);
};

export default handler;
