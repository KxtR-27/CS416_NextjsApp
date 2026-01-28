import { GetStaticProps, GetStaticPropsContext, InferGetServerSidePropsType, NextPage, PreviewData } from "next";
import { fetchNames, user } from "./util/fetch-names";
import { ParsedUrlQuery } from "querystring";

const NamesSSG: NextPage = ({ names }: InferGetServerSidePropsType<typeof getStaticProps>) => {
	const output = names.map((item: user, index: number) => {
		return (
			<li key={`name-${index}`}>
				{item.id} : {item.name}
			</li>
		);
	});

	return <ul>{output}</ul>;
};

const getStaticProps: GetStaticProps = async (_context: GetStaticPropsContext<ParsedUrlQuery, PreviewData>) => {
	const names = await fetchNames();

	return {
		props: {
			names,
            revalidate: 30
		},
	};
};

export default NamesSSG;
export { getStaticProps };
