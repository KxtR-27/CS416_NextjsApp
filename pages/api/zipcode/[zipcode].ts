import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";

const handler: NextApiHandler = async (req, res) => {
	return res.status(200).json({
		zipcode: req.query.zipcode,
		weather: "sunny",
		temp: 35,
	});
};

export default handler;
